import { Type, Static } from '@sinclair/typebox';

// This schema can be reused for runtime validation and as a TS type
export const CreateCashErrorInputSchema = Type.Object({
  message: Type.String({ minLength: 5, maxLength: 255 }),
});

// Optional: export TS type
// Static is a helper from TypeBox and it converts a typebox schema into a typeScript type
// If you want to use this structure as a typeScript type elsewhere in your code (for function argument, response etc.)
export type CreateCashErrorInput = Static<typeof CreateCashErrorInputSchema>;