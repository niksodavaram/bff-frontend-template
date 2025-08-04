import { createCashErrorService } from "../../../service/cashError/createCashError.service.ts";
import { CreateCashErrorInputSchema } from "../../validation/cashError/createCashError.typebox.validation.ts";
import Ajv from "ajv";
import addFormats from "ajv-formats";

// Set up Ajv validator
const ajv = new Ajv.default();
addFormats.default(ajv); // for string formats, if needed
const validate = ajv.compile(CreateCashErrorInputSchema);

export const createCashErrorResolver = {
  Mutation: {
    createCashError: (_: unknown, { message }: { message: string }) => {
      const input = { message };
      if (!validate(input)) {
        // You can customize this error output as needed
        throw new Error(
          "Invalid input: " + ajv.errorsText(validate.errors)
        );
      }
      return createCashErrorService(message);
    },
  },
};