import type { CashError } from "../../interfaces/cashError.interface.ts";

// Mock database for cash errors
const cashErrors: CashError[] = [
  {
    id: "1",
    message: "Error in cash reconciliation",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    message: "Discrepancy in cash count",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Service to retrieve all cash errors
export const getCashErrorService = (): CashError[] => {
  return cashErrors;
};