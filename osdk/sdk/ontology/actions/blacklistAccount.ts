import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace blacklistAccount {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    balanceUsdc: {
      displayName: 'BalanceUsdc';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    blacklisted: {
      displayName: 'Blacklisted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    walletAddress: {
      displayName: 'WalletAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a credit account as blacklisted, preventing further issuance or transfers.
   */
  export interface Params {
    readonly balanceUsdc: ActionParam.PrimitiveType<'double'>;

    readonly blacklisted: ActionParam.PrimitiveType<'boolean'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly walletAddress: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a credit account as blacklisted, preventing further issuance or transfers.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: blacklistAccount.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<blacklistAccount.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a credit account as blacklisted, preventing further issuance or transfers.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} balanceUsdc
 * @param {ActionParam.PrimitiveType<"boolean">} blacklisted
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} walletAddress
 */
export interface blacklistAccount extends ActionDefinition<blacklistAccount.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'blacklistAccount';
    description: 'Marks a credit account as blacklisted, preventing further issuance or transfers.';
    displayName: 'Blacklist Account';
    modifiedEntities: {
      CreditAccount: {
        created: true;
        modified: false;
      };
    };
    parameters: blacklistAccount.ParamsDefinition;
    rid: 'ri.action.blacklist-account';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'blacklist-account';

    signatures: blacklistAccount.Signatures;
  };
  apiName: 'blacklistAccount';
  type: 'action';
  unsanitizedApiName: 'blacklist-account';
  osdkMetadata: typeof $osdkMetadata;
}

export const blacklistAccount: blacklistAccount = {
  apiName: 'blacklistAccount',
  type: 'action',
  unsanitizedApiName: 'blacklist-account',
  osdkMetadata: $osdkMetadata,
};
