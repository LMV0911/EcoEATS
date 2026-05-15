import Fastify from "fastify";
import cors from "@fastify/cors";
import staticFiles from "@fastify/static";
import path from "path";
import fs from "fs";
import { InMemoryRepository } from "./src/core/infrastructure/InMemoryRepository";
import { PostgresRepository } from "./src/core/infrastructure/postgresRepository";
import { IRepository } from "./src/core/application/ports";
import { AuthLoginUseCase } from "./src/core/application/usecases/AuthLoginUseCase";
import {
  PlaceOrderUseCase,
  PlaceOrderRequest,
} from "./src/core/application/usecases/PlaceOrderUseCase";
import { SaveReviewUseCase } from "./src/core/application/usecases/SaveReviewUseCase";
import { GetRestaurantDetailsUseCase } from "./src/core/application/usecases/GetRestaurantDetailsUseCase";
import { OrderStatus } from "./src/core/domain/entities";

const fastify = Fastify({ logger: true });

const usePostgres = !!process.env.DATABASE_URL;
const repo: IRepository = usePostgres
  ? new PostgresRepository()
  : new InMemoryRepository();

const authLoginUseCase = new AuthLoginUseCase(repo);
const placeOrderUseCase = new PlaceOrderUseCase(repo);
const saveReviewUseCase = new SaveReviewUseCase(repo);
const getRestaurantDetailsUseCase = new GetRestaurantDetailsUseCase(repo);

async function start() {
  await fastify.register(cors);
  await fastify.register(staticFiles, {
    root: path.join(__dirname, "uploads"),
    prefix: "/uploads/",
  });

  // ROUTES
  fastify.post<{ Body: { email?: string; password?: string } }>(
    "/api/auth/login",
    async (request, reply) => {
      const { email, password } = request.body;
      if (!email || !password)
        return reply.status(400).send({ error: "Email and password required" });
      const result = await authLoginUseCase.execute(email, password);
      if (result.isFailure)
        return reply.status(401).send({ error: result.error });
      return result.value;
    },
  );

  fastify.get("/api/restaurants", async () => {
    return await repo.getRestaurants();
  });

  fastify.get<{ Params: { idOrSlug: string } }>(
    "/api/restaurants/:idOrSlug",
    async (request, reply) => {
      const { idOrSlug } = request.params;
      const result = await getRestaurantDetailsUseCase.execute(idOrSlug);
      if (result.isFailure)
        return reply.status(404).send({ error: result.error });
      return result.value;
    },
  );

  fastify.post<{ Body: PlaceOrderRequest }>(
    "/api/orders",
    async (request, reply) => {
      const result = await placeOrderUseCase.execute(request.body);
      if (result.isFailure)
        return reply.status(400).send({ error: result.error });
      return reply.status(201).send(result.value);
    },
  );

  fastify.get("/api/orders", async () => {
    return await repo.getOrders();
  });

  // Simple status update
  fastify.patch<{ Params: { id: string }; Body: { status: OrderStatus } }>(
    "/api/orders/:id/status",
    async (request, reply) => {
      const { id } = request.params;
      const { status } = request.body;
      const order = await repo.getOrderById(id);
      if (!order) return reply.status(404).send("Order not found");
      order.status = status;
      await repo.saveOrder(order);
      return order;
    },
  );

  fastify.get<{ Params: { userId: string } }>(
    "/api/couriers/:userId/earnings",
    async (request) => {
      const { userId } = request.params;
      const earnings = await repo.getCourierEarnings(userId);
      return { earnings };
    },
  );

  try {
    await fastify.listen({ port: 3002, host: "0.0.0.0" });
    console.log("FASTIFY BACKEND RUNNING ON PORT 3002");
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
}

start();
