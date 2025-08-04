// src/graphql/schema/cashError/__tests__/createCashError.schema.test.ts
import { createCashErrorTypeDefs } from '../createCashError.schema.ts';

describe('createCashErrorTypeDefs', () => {
  it('should define the correct schema', () => {
    const schema = createCashErrorTypeDefs.loc?.source.body;

    // Test mutation definition
    expect(schema).toContain('type Mutation {');
    expect(schema).toContain('createCashError(message: String!): CashError!');

    // Test CashError type definition
    expect(schema).toContain('type CashError {');
    expect(schema).toContain('id: ID!');
    expect(schema).toContain('message: String!');
    expect(schema).toContain('createdAt: String!');
    expect(schema).toContain('updatedAt: String');
  });
});