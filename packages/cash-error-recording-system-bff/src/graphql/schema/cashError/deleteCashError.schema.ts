import { gql } from "apollo-server";

export const deleteCashErrorTypeDefs = gql`
  type Mutation {
    deleteCashError(id: ID!): Boolean!
  }
`;