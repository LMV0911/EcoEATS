import { MemoryStore } from "./MemoryStore";

export abstract class MemoryBaseRepository {
  constructor(protected store: MemoryStore) {}
}
