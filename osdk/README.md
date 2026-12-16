<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-credits — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-credits-v1`
- **Display Name**: Itonami Credit Ledger Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `creditLedgerItonamiToRepositoryAnchor` -> `gov.RepositoryAnchor`, `creditLedgerItonamiToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 10 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CreditAccount` (PK: `entityId`) — A wallet-bound account holding stablecoin credit balance within the Itonami ledger.
- `StablecoinIssuance` (PK: `entityId`) — A minting event that issues GCC stablecoin tokens to a credit account.
- `WasmMembrane` (PK: `entityId`) — A compiled ClojureScript WASM artifact published to the Kotoba registry for on-chain or edge execution.
- `SiweSession` (PK: `entityId`) — An EIP-4361 Sign-In with Ethereum session used for wallet authentication.
- `CreditRoute` (PK: `entityId`) — A routing rule that governs how credit flows between accounts and membranes.
- `KotobaRegistry` (PK: `entityId`) — The central registry tracking published Kotoba S-form artifacts and their provenance.
