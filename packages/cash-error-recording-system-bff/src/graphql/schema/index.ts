import { createSecureContext } from "tls";
import { createCashErrorTypeDefs } from "./cashError/createCashError.schema.ts";
import { deleteCashErrorTypeDefs } from "./cashError/deleteCashError.schema.ts";
import { getCashErrorTypeDefs } from "./cashError/getCashError.schema.ts";
import { patchCashErrorTypeDefs } from "./cashError/patchCashError.schema.ts";
import { createCustodianTypeDefs } from "./custodian/createCustodian.schema.ts";
import { getCustodianTypeDefs } from "./custodian/getCustodian.schema.ts";

export const cashErrorSchemas = [
    createCashErrorTypeDefs,
    getCashErrorTypeDefs,
    patchCashErrorTypeDefs,
    deleteCashErrorTypeDefs,
    createCustodianTypeDefs,
    getCustodianTypeDefs

]