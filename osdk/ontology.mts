import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-credits under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCreditAccount = defineObject({
  apiName: "CreditAccount",
  displayName: "Credit Account",
  pluralDisplayName: "Credit Accounts",
  description: "A stablecoin-backed credit account tracked on the Itonami ledger, representing a wallet holder's issued balance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    walletAddress: str(),
    issuedBalance: dbl(),
    lockedBalance: dbl(),
    accountOpenedAt: ts(),
    isBlacklisted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStablecoinIssuance = defineObject({
  apiName: "StablecoinIssuance",
  displayName: "Stablecoin Issuance",
  pluralDisplayName: "Stablecoin Issuances",
  description: "A minting event for the GCC stablecoin, tracked through the MasterMinter and MintController contracts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    issuanceTxHash: str(),
    mintAmount: dbl(),
    minterAddress: str(),
    issuedAt: ts(),
    isRescuable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSiweSession = defineObject({
  apiName: "SiweSession",
  displayName: "SIWE Session",
  pluralDisplayName: "SIWE Sessions",
  description: "A Sign-In with Ethereum session used for wallet authentication in the credits appview.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nonce: str(),
    chainId: int(),
    issuedAt: ts(),
    expiresAt: ts(),
    isValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmMembrane = defineObject({
  apiName: "WasmMembrane",
  displayName: "WASM Membrane",
  pluralDisplayName: "WASM Membranes",
  description: "A compiled ClojureScript WASM membrane artifact used for credit ledger verification and SIWE validation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    membraneId: str(),
    sourceCommit: str(),
    buildTimestamp: ts(),
    isPublished: bool(),
    provenanceHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCreditRoute = defineObject({
  apiName: "CreditRoute",
  displayName: "Credit Route",
  pluralDisplayName: "Credit Routes",
  description: "A Cloudflare Worker route definition that maps HTTP paths to credit ledger operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routePath: str(),
    handlerModule: str(),
    isEnabled: bool(),
    lastDeployedAt: ts(),
    requestCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaRegistry = defineObject({
  apiName: "KotobaRegistry",
  displayName: "Kotoba Registry",
  pluralDisplayName: "Kotoba Registrys",
  description: "The Kotoba TypeScript registry that indexes credit ledger components and their S-form specifications.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registryVersion: str(),
    componentCount: int(),
    lastSyncedAt: ts(),
    isLocked: bool(),
    registryHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAccountHasIssuance = defineLink({
  apiName: "accountHasIssuance",
  one: {
    object: objCreditAccount,
    metadata: {
      apiName: "issuances",
      displayName: "issuances",
      pluralDisplayName: "issuances",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStablecoinIssuance,
    metadata: {
      apiName: "account",
      displayName: "account",
      pluralDisplayName: "account",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionAuthenticatesAccount = defineLink({
  apiName: "sessionAuthenticatesAccount",
  one: {
    object: objSiweSession,
    metadata: {
      apiName: "authenticatedAccounts",
      displayName: "authenticatedAccounts",
      pluralDisplayName: "authenticatedAccounts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCreditAccount,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMembraneVerifiesRoute = defineLink({
  apiName: "membraneVerifiesRoute",
  one: {
    object: objWasmMembrane,
    metadata: {
      apiName: "verifiedRoutes",
      displayName: "verifiedRoutes",
      pluralDisplayName: "verifiedRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCreditRoute,
    metadata: {
      apiName: "membrane",
      displayName: "membrane",
      pluralDisplayName: "membrane",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRouteServesAccount = defineLink({
  apiName: "routeServesAccount",
  one: {
    object: objCreditRoute,
    metadata: {
      apiName: "servedAccounts",
      displayName: "servedAccounts",
      pluralDisplayName: "servedAccounts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCreditAccount,
    metadata: {
      apiName: "route",
      displayName: "route",
      pluralDisplayName: "route",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistryIndexesMembrane = defineLink({
  apiName: "registryIndexesMembrane",
  one: {
    object: objKotobaRegistry,
    metadata: {
      apiName: "indexedMembranes",
      displayName: "indexedMembranes",
      pluralDisplayName: "indexedMembranes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmMembrane,
    metadata: {
      apiName: "registry",
      displayName: "registry",
      pluralDisplayName: "registry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIssueStablecoin = defineCreateObjectAction({
  objectType: objStablecoinIssuance,
  apiName: "issue-stablecoin",
  displayName: "Issue Stablecoin",
  description: "Mint new stablecoin tokens to a credit account via the MasterMinter contract.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    issuanceTxHash: reqStr(),
    mintAmount: reqDbl(),
    minterAddress: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuthenticateWallet = defineCreateObjectAction({
  objectType: objSiweSession,
  apiName: "authenticate-wallet",
  displayName: "Authenticate Wallet",
  description: "Create a new SIWE session for wallet-based authentication to the credit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nonce: reqStr(),
    chainId: reqInt(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishMembrane = defineCreateObjectAction({
  objectType: objWasmMembrane,
  apiName: "publish-membrane",
  displayName: "Publish Membrane",
  description: "Publish a compiled WASM membrane artifact with provenance and publication metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    membraneId: reqStr(),
    sourceCommit: reqStr(),
    buildTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnableRoute = defineCreateObjectAction({
  objectType: objCreditRoute,
  apiName: "enable-route",
  displayName: "Enable Route",
  description: "Activate a credit ledger route for serving requests.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routePath: reqStr(),
    handlerModule: reqStr(),
    isEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncRegistry = defineCreateObjectAction({
  objectType: objKotobaRegistry,
  apiName: "sync-registry",
  displayName: "Sync Registry",
  description: "Synchronize the Kotoba registry with the latest component definitions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registryVersion: reqStr(),
    componentCount: reqInt(),
    lastSyncedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionBlacklistAccount = defineCreateObjectAction({
  objectType: objCreditAccount,
  apiName: "blacklist-account",
  displayName: "Blacklist Account",
  description: "Add a credit account to the blacklist per FiatTokenV1 Blacklistable interface.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    walletAddress: reqStr(),
    issuedBalance: reqDbl(),
    lockedBalance: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
