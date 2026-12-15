export const REPO_FULL_NAME = "cloud-itonami/app-itonami-credits" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-credits-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.creditledger" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCredits" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Credit Ledger Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Itonami credit ledger domain covering stablecoin issuance, SIWE authentication, WASM membrane verification, and credit balance tracking across Cloudflare Worker appviews." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/credit-ledger-osdk/1" as const;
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
  "SiweSession": "entityId",
  "WasmMembrane": "entityId",
  "CreditRoute": "entityId",
  "KotobaRegistry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "issue-stablecoin": {
    "objectType": "StablecoinIssuance",
    "primaryKey": "entityId"
  },
  "authenticate-wallet": {
    "objectType": "SiweSession",
    "primaryKey": "entityId"
  },
  "publish-membrane": {
    "objectType": "WasmMembrane",
    "primaryKey": "entityId"
  },
  "enable-route": {
    "objectType": "CreditRoute",
    "primaryKey": "entityId"
  },
  "sync-registry": {
    "objectType": "KotobaRegistry",
    "primaryKey": "entityId"
  },
  "blacklist-account": {
    "objectType": "CreditAccount",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
