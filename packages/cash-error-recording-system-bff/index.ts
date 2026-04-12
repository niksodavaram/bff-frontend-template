// index.ts
import Fastify from 'fastify';
import { ApolloServer, BaseContext } from '@apollo/server';
import fastifyApollo, {
  fastifyApolloDrainPlugin,
  ApolloFastifyContextFunction,
} from '@as-integrations/fastify';

import { createCashErrorTypeDefs } from './src/graphql/schema/cashError/createCashError.schema.js';
import { getCashErrorTypeDefs } from './src/graphql/schema/cashError/getCashError.schema.js';
import { patchCashErrorTypeDefs } from './src/graphql/schema/cashError/patchCashError.schema.js';
import { deleteCashErrorTypeDefs } from './src/graphql/schema/cashError/deleteCashError.schema.js';

import { createCustodianTypeDefs } from './src/graphql/schema/custodian/createCustodian.schema.js';
import { getCustodianTypeDefs } from './src/graphql/schema/custodian/getCustodian.schema.js';

import { createCashErrorResolver } from './src/graphql/resolver/cashError/createCashError.resolver.js';
import { getCashErrorResolver } from './src/graphql/resolver/cashError/getCashError.resolver.js';
import { patchCashErrorResolver } from './src/graphql/resolver/cashError/patchCashError.resolver.js';
import { deleteCashErrorResolver } from './src/graphql/resolver/cashError/deleteCashError.resolver.js';

import { createCustodianResolver } from './src/graphql/resolver/custodian/createCustodian.resolver.js';
import { getCustodianResolver } from './src/graphql/resolver/custodian/getCustodian.resolver.js';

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
    ...getCustodianResolver.Query,
  },
  Mutation: {
    ...createCashErrorResolver.Mutation,
    ...patchCashErrorResolver.Mutation,
    ...deleteCashErrorResolver.Mutation,
    ...createCustodianResolver.Mutation,
  },
};

// Context type
interface MyContext extends BaseContext {
  // userId?: string;
}

// Context function (for now, just returns empty)
const context: ApolloFastifyContextFunction<MyContext> = async (request, reply) => {
  // In future: derive user from headers, etc.
  return {};
};

async function start() {
  const port = Number(process.env.PORT) || 4000;

  const fastify = Fastify({
    logger: true,
  });

  const apollo = new ApolloServer<MyContext>({
    typeDefs,
    resolvers,
    plugins: [fastifyApolloDrainPlugin(fastify)],
  });

  await apollo.start();

  // minimal integration that TS likes:
  await fastify.register(
    fastifyApollo(apollo),
    // TS thinks plugin options exclude `context`, but the runtime will still
    // use the default context function; we keep our typed `context` ready.
  );

  fastify.get('/healthz', async () => ({ status: 'ok' }));

  await fastify.listen({ port, host: '0.0.0.0' });
  console.log(`🚀 Server ready at http://localhost:${port}/graphql`);
}

start().catch((err) => {
  console.error(err);
  process.exit(1);
});