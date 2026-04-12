# Cash Error Recording System BFF (GraphQL Apollo)

Backend-for-Frontend (BFF) for the Cash Error Recording System, implemented as a GraphQL API using Apollo Server v4 and TypeScript.

---

## About

This service exposes a domain-focused GraphQL API that fronts downstream services and data sources used by the Cash Error Recording System.

It provides a thin orchestration and validation layer tailored to the frontend’s needs, following a BFF pattern.

---

## Tech Stack

- **Runtime:** Node.js (ES modules)
- **Language:** TypeScript
- **GraphQL Server:** Apollo Server v4 (`@apollo/server`)
- **Schema:** SDL-first, modular type definitions per domain
- **Validation:** AJV + TypeBox
- **Testing:** Jest + ts-jest
- **Package Manager:** Yarn (monorepo under `packages/`)

---

## Domain & GraphQL API

### Entities

- **CashError**
  - Mutations: `createCashError`, `patchCashError`, `deleteCashError`
  - Queries: `getCashError` (and related query fields)
- **Custodian**
  - Mutations: `createCustodian`
  - Queries: `getCustodian`

Type definitions live under:

- `src/graphql/schema/cashError/*`
- `src/graphql/schema/custodian/*`

Resolvers live under:

- `src/graphql/resolver/cashError/*`
- `src/graphql/resolver/custodian/*`

---

## Getting Started

### Prerequisites

- Node.js 20+
- Yarn

### Installation

```bash
git clone https://github.com/niksodavaram/bff-frontend-template.git
cd bff-frontend-template
yarn install
cd packages/cash-error-recording-system-bff
yarn install
```

### Run in development

```bash
# Build TypeScript
yarn build

# Start GraphQL server (Apollo v4 standalone)
yarn start
```

By default, the server listens on `http://localhost:4000/graphql`.

---

## Scripts

From `packages/cash-error-recording-system-bff`:

- `yarn build` – compile TypeScript to `dist/`
- `yarn test` – run Jest test suite
- `yarn start` – start the compiled GraphQL server from `dist/index.js`

---

## Project Structure

```text
src/
  graphql/
    schema/
      cashError/
      custodian/
    resolver/
      cashError/
      custodian/
    validation/
  interfaces/
  service/
  utils/
index.ts
```

---

## Roadmap

- Integrate authentication / authorization into the GraphQL context
- Add data sources (REST/DB) and replace in-memory stubs
- Improve input validation and error handling
- Add production-ready logging and observability

---

## License

MIT