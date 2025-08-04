import type { CashError } from "../../interfaces/cashError.interface.ts";

const cashErrors: CashError[] = [];

export const createCashErrorService = (message: string): CashError => {
  const newCashError: CashError = {
    id: (cashErrors.length + 1).toString(),
    message,
    createdAt: new Date().toISOString(),
  };

  cashErrors.push(newCashError);
  return newCashError;
};

// expose rest function for testing purpose only
export const resetCreateCashErrors = (): void => {
    cashErrors.length = 0; // clear the array
}