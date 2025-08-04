import { createCashErrorResolver } from "./cashError/createCashError.resolver.ts";
import { deleteCashErrorResolver } from "./cashError/deleteCashError.resolver.ts";
import { getCashErrorResolver } from "./cashError/getCashError.resolver.ts";
import { patchCashErrorResolver } from "./cashError/patchCashError.resolver.ts";
import { createCustodianResolver } from "./custodian/createCustodian.resolver.ts";
import { getCustodianResolver } from "./custodian/getCustodian.resolver.ts";

export const cashErrorResolvers = [
    createCashErrorResolver,
    getCashErrorResolver,
    patchCashErrorResolver,
    deleteCashErrorResolver,
    createCustodianResolver,
    getCustodianResolver

]