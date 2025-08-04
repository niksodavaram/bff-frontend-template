import { getCashErrorService } from "../../../service/cashError/getCashError.service.ts";

export const getCashErrorResolver = {
  Query: {
    getCashErrors: () => {
      return getCashErrorService();
    },
  },
};