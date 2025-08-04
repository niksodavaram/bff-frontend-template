# Usage Guide: @Sinclair TypeBox

> **Purpose:**  
> This document explains how to use [TypeBox](https://github.com/sinclairzx81/typebox) for runtime type validation and static typing in our codebase.  
>  
> _For more details, refer to the [TypeBox docs](https://github.com/sinclairzx81/typebox)._


## Table of Contents

- [What is TypeBox?](#what-is-typebox)
- [Installation](#installation)
- [Basic Usage](#basic-usage)
- [Advanced Usage](#advanced-usage)
  - [Composing Schemas](#composing-schemas)
  - [Custom Validation](#custom-validation)
  - [Converting TypeBox Schema into TypeScript Type](#converting-typebox-schema-into-typescript-type)
    - [Why this Conversion is Useful?](#why-this-conversion-is-useful)
    - [Example Usage ](#example-usage)
    - [Summary](#summary)
- [Best Practices](#best-practices)
- [Common Pitfalls](#common-pitfalls)
- [References](#references)


---

## What is TypeBox?

**TypeBox** provides a way to create JSON Schema objects in TypeScript that can be used for both static type checking and runtime validation.

**Why do we use it?**
- Ensures schemas are DRY and type-safe
- Supports both compile-time and runtime validation
- Integrates well with validation libraries (e.g., Ajv)

---

## Installation

If not already present in your package:

```sh
yarn add @sinclair/typebox
# or
npm install @sinclair/typebox
```

## Basic Usage 
### Defina a Schema
```typescript
import { Type, Static } from '@sinclair/typebox';

const User = Type.Object({
  id: Type.String({ format: 'uuid' }),
  name: Type.String(),
  age: Type.Optional(Type.Number({ minimum: 0 })),
});

type User = Static<typeof User>; // TypeScript type inferred from schema
```
### Validate at Runtime 
```typescript
import Ajv from 'ajv';
import addFormats from 'ajv-formats';

const ajv = new Ajv();
addFormats(ajv);

const validate = ajv.compile(User);

const data = { id: 'c0ffee-cafe-babe-beef', name: 'Alice', age: 42 };
if (validate(data)) {
  // data is valid and type-safe!
} else {
  console.error(validate.errors);
}
```

## Advanced Usage
### Composing Schemas
```typescript
const Address = Type.Object({
  street: Type.String(),
  city: Type.String(),
  country: Type.String(),
});

const UserWithAddress = Type.Intersect([
  User,
  Type.Object({ address: Address }),
]);
```
### Custom Validation
```typescript
const Password = Type.String({ minLength: 8, pattern: '^(?=.*[A-Z]).+$' });
```
### Converting TypeBox Schema into TypeScript Type
* Static is a helper from TypeBox
* It converts a TypeBox into a TypeScript type. For Example, given this Schema:
```typescript
export const CashError = Type.Object({
  id: Type.String(),
  message: Type.String(),
  createdAt: Type.String(),
  updatedAt: Type.Optional(Type.String()),
});
```
* If you want to use this structure as a TypeScript type elsewhere in your code (for function arguments, responses, etc), you’d have to manually write it like this:
```typescript
type CashErrorType = {
  id: string;
  message: string;
  createdAt: string;
  updatedAt?: string;
};
```
* But with TypeBox, you don't need to write this manually- Just use:
```typescript
export type CashErrorType = Static<typeof CashError>;
```
* Now, TypeScript will infer the type for you, and always keep it in sync with your schema!

#### Why this Conversion is Useful?
* DRY (Don't Repeat Yourself):
You only define your structure once (in the TypeBox schema).
No need to maintain separate types and schemas.
* Type Safety: If you update the schema, the TypeScript type automatically updates everywhere.
* Type Inference: 
   - You can use these types for: 
      - Function parameters/returns
      - Component props
      - API responses
      - Anywhere you'd use a TypeScript Type!
#### Example Usage 
```typescript
import { CashErrorType } from "./schemas";

function handleError(error: CashErrorType) {
  // Type-safe access to error.id, error.message, etc.
}
```
#### Summary
* Static<typeof CashError> extracts the TypeScript type from your TypeBox schema.
* This keeps your runtime validation and your compile-time types in sync.
* Highly recommended in TypeScript projects using TypeBox!

## Best Practices 
* Always use TypeBox for shared DTOs and API payloads.
 Infer types with Static<typeof Schema> to ensure static typing.
 * Validate all external data (e.g., API input) with Ajv using TypeBox schemas.
 * Keep schemas close to where they are used to ease maintenance.

 ## Common Pitfalls
 * Forgetting to keep schema and type definitions in sync (always use Static<typeof ...>).
 * Not validating at runtime—TypeScript types alone are not enough!
 * Using incompatible Ajv plugins or options.

 ## References 
 * https://github.com/sinclairzx81/typebox
 * https://ajv.js.org/
 * Internal Coding Standards





