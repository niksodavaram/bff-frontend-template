import { patchCashErrorService } from "../../../service/cashError/patchCashError.service.ts";

export const patchCashErrorResolver = {
  Mutation: {
    updateCashError: (_: unknown, { id, message }: { id: string; message: string }) => {
      return patchCashErrorService(id, message);
    },
  },
};