import type { CashError } from "../../interfaces/cashError.interface.ts";

// Mock database for cash errors
const cashErrors: CashError[] = [
  {
    id: "1",
    message: "Error in cash reconciliation",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Service to update a specific cash error
export const patchCashErrorService = (id: string, message: string): CashError | null => {
  const cashError = cashErrors.find((error) => error.id === id);

  if (cashError) {
    cashError.message = message;
    cashError.updatedAt = new Date().toISOString();
    return cashError;
  }

  return null; // Return null if no cash error is found
};