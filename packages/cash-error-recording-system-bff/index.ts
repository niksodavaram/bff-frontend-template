import { ApolloServer } from "apollo-server";
import { createCashErrorTypeDefs } from "./src/graphql/schema/cashError/createCashError.schema.ts";
import { getCashErrorTypeDefs } from "./graphql/schema/cashError/getCashError.schema.ts";
import { patchCashErrorTypeDefs } from "./graphql/schema/cashError/patchCashError.schema.ts";
import { createCustodianTypeDefs } from "./graphql/schema/custodian/createCustodian.schema.ts";
import { getCustodianTypeDefs } from "./graphql/schema/custodian/getCustodian.schema.ts";

import { createCashErrorResolver } from "./graphql/resolver/cashError/createCashError.resolver.ts";
import { getCashErrorResolver } from "./graphql/resolver/cashError/getCashError.resolver.ts";
import { deleteCashErrorTypeDefs } from "./graphql/schema/cashError/deleteCashError.schema.ts";
import { patchCashErrorResolver } from "./graphql/resolver/cashError/patchCashError.resolver.ts";
import { createCustodianResolver } from "./graphql/resolver/custodian/createCustodian.resolver.ts";
import { deleteCashErrorResolver } from "./graphql/resolver/cashError/deleteCashError.resolver.ts";
import { getCustodianResolver } from "./graphql/resolver/custodian/getCustodian.resolver.ts";

// Combine schemas and resolvers
const typeDefs = [
  createCashErrorTypeDefs,
  getCashErrorTypeDefs,
  patchCashErrorTypeDefs,
  deleteCashErrorTypeDefs,
  createCustodianTypeDefs,
  getCustodianTypeDefs,
];

const resolvers = {
  Query: {
    ...getCashErrorResolver.Query,
    ...getCustodianResolver.Query

  },
  Mutation: {
    ...createCashErrorResolver.Mutation,
    ...patchCashErrorResolver.Mutation,
    ...deleteCashErrorResolver.Mutation,
    ...createCustodianResolver.Mutation
  },
};

// Start server
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

server.listen({ port: 4000 }).then(({ url }) => {
  console.log(`🚀 Server ready at ${url}`);
});