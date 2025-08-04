import { gql } from "apollo-server";

export const createCustodianTypeDefs = gql`
  type Mutation {
    createCustodian(name: String!, email: String!): Custodian!
  }

  type Custodian {
    id: ID!
    name: String!
    email: String!
    createdAt: String!
  }
`;