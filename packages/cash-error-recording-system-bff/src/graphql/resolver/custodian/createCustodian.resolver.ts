import { createCustodianService } from "../../../service/custodian/createCustodian.service.ts";

export const createCustodianResolver = {
  Mutation: {
    createCustodian: (_: unknown, { name, email }: { name: string; email: string }) => {
      return createCustodianService(name, email);
    },
  },
};