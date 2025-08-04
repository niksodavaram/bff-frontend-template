import { gql } from "apollo-server";

export const getCustodianTypeDefs = gql`
  type Query {
    getCustodians: [Custodian!]!
  }

  type Custodian {
    id: ID!
    name: String!
    email: String!
    createdAt: String!
  }
`;