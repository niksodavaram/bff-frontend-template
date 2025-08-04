import { gql } from "apollo-server";

export const getCashErrorTypeDefs = gql`
  type Query {
    getCashErrors: [CashError!]!
  }

  type CashError {
    id: ID!
    message: String!
    createdAt: String!
    updatedAt: String
  }
`;