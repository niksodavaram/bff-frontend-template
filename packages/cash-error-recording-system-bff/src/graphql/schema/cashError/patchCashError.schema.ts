import { gql } from "apollo-server";

export const patchCashErrorTypeDefs = gql`
  type Mutation {
    updateCashError(id: ID!, message: String!): CashError!
  }

  type CashError {
    id: ID!
    message: String!
    createdAt: String!
    updatedAt: String
  }
`;