import type { Custodian } from "../../interfaces/custodian.interface.ts";

// Mock database for custodians
const custodians: Custodian[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john.doe@example.com",
    createdAt: new Date().toISOString(),
  },
];

// Service to create a new custodian
export const createCustodianService = (name: string, email: string): Custodian => {
  const newCustodian: Custodian = {
    id: (custodians.length + 1).toString(),
    name,
    email,
    createdAt: new Date().toISOString(),
  };

  custodians.push(newCustodian);
  return newCustodian;
};