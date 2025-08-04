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

// Service to delete a specific cash error
export const deleteCashErrorService = (id: string): boolean => {
  const index = cashErrors.findIndex((error) => error.id === id);

  if (index !== -1) {
    cashErrors.splice(index, 1); // Remove the cash error from the array
    return true;
  }

  return false;
};