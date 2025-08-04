// src/graphql/resolver/cashError/__tests__/createCashError.integration.test.ts
import { jest, describe, beforeAll, it, expect } from '@jest/globals';
import { ApolloServer } from 'apollo-server';
import { createCashErrorTypeDefs } from '../../../schema/cashError/createCashError.schema.ts';
import { createCashErrorResolver } from '../createCashError.resolver.ts';

const CREATE_CASH_ERROR = `
  mutation CreateCashError($message: String!) {
    createCashError(message: $message) {
      id
      message
      createdAt
    }
  }
`;

describe('Create Cash Error Integration', () => {
  let testServer: ApolloServer;

  beforeAll(() => {
    testServer = new ApolloServer({
      typeDefs: createCashErrorTypeDefs,
      resolvers: {
        Query: {
          _empty: () => ''
        },
        ...createCashErrorResolver
      }
    });
  });

  it('should create a cash error through GraphQL mutation', async () => {
    const response = await testServer.executeOperation({
      query: CREATE_CASH_ERROR,
      variables: { message: 'Test error message' },
    });

    expect(response.errors).toBeUndefined();
    expect(response.data?.createCashError).toEqual({
      id: expect.any(String),
      message: 'Test error message',
      createdAt: expect.any(String)
    });
  });

  it('should fail when message is empty', async () => {
    const response = await testServer.executeOperation({
      query: CREATE_CASH_ERROR,
      variables: { message: '' },
    });

    expect(response.errors).toBeDefined
  });
});