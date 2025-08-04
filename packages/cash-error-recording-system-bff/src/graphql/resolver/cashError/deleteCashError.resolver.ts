import { deleteCashErrorService } from "../../../service/cashError/deleteCashError.service.ts";

export const deleteCashErrorResolver = {
  Mutation: {
    deleteCashError: (_: unknown, { id }: { id: string }) => {
      return deleteCashErrorService(id);
    },
  },
};