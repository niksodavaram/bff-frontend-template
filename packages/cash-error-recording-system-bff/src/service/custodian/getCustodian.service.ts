import type { Custodian } from "../../interfaces/custodian.interface.ts";

// Mock database for custodians
const custodians: Custodian[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john.doe@example.com",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane.smith@example.com",
    createdAt: new Date().toISOString(),
  },
];

// Service to retrieve all custodians
export const getCustodianService = (): Custodian[] => {
  return custodians;
};