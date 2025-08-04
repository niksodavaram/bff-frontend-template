// src/graphql/schema/cashError/createCashError.schema.ts
import { gql } from 'apollo-server';

export const createCashErrorTypeDefs = gql`
  type Query {
    _empty: String
  }

  type CashError {
    id: ID!
    message: String!
    createdAt: String!
    updatedAt: String
  }

  type Mutation {
    createCashError(message: String!): CashError!
  }
`;