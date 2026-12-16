export const REPO_FULL_NAME = "cloud-itonami/app-itonami-credits" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-credits-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.creditledgeritonami" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCredits" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Credit Ledger Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Itonami credit ledger covering stablecoin issuance, WASM membranes, SIWE sessions, credit routes, and the Kotoba registry." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "creditLedgerItonamiToRepositoryAnchor",
    "fromObject": "CreditAccount",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "creditLedgerItonamiToCanonicalParent",
    "fromObject": "CreditAccount",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 10 as const;
export const SDK_PACKAGE_NAME = "@itonami/credit-ledger-itonami-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CreditAccount": "entityId",
  "StablecoinIssuance": "entityId",
  "WasmMembrane": "entityId",
  "SiweSession": "entityId",
  "CreditRoute": "entityId",
  "KotobaRegistry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "issue-stablecoin": {
    "objectType": "StablecoinIssuance",
    "primaryKey": "entityId"
  },
  "blacklist-account": {
    "objectType": "CreditAccount",
    "primaryKey": "entityId"
  },
  "enable-route": {
    "objectType": "CreditRoute",
    "primaryKey": "entityId"
  },
  "publish-membrane": {
    "objectType": "WasmMembrane",
    "primaryKey": "entityId"
  },
  "sync-registry": {
    "objectType": "KotobaRegistry",
    "primaryKey": "entityId"
  },
  "authenticate-wallet": {
    "objectType": "SiweSession",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
