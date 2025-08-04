import { getCustodianService } from "../../../service/custodian/getCustodian.service.ts";

export const getCustodianResolver = {
  Query: {
    getCustodians: () => {
      return getCustodianService();
    },
  },
};