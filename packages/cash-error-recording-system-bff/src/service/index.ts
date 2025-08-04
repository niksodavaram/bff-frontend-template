import { createCashErrorService } from "./cashError/createCashError.service.ts";
import { deleteCashErrorService } from "./cashError/deleteCashError.service.ts";
import { getCashErrorService } from "./cashError/getCashError.service.ts";
import { patchCashErrorService } from "./cashError/patchCashError.service.ts";
import { createCustodianService } from "./custodian/createCustodian.service.ts";
import { getCustodianService } from "./custodian/getCustodian.service.ts";

export const cashErrorServices = [
    createCashErrorService,
    getCashErrorService,
    deleteCashErrorService,
    patchCashErrorService,
    createCustodianService,
    getCustodianService



]