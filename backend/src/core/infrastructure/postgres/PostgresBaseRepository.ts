import { Pool } from "pg";

export abstract class PostgresBaseRepository {
  constructor(protected pool: Pool) {}
}
