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
    accountOpenedAt: {
      displayName: 'AccountOpenedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isBlacklisted: {
      displayName: 'IsBlacklisted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuedBalance: {
      displayName: 'IssuedBalance';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    lockedBalance: {
      displayName: 'LockedBalance';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Add a credit account to the blacklist per FiatTokenV1 Blacklistable interface.
   */
  export interface Params {
    readonly accountOpenedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBlacklisted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuedBalance: ActionParam.PrimitiveType<'double'>;

    readonly lockedBalance: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly walletAddress: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Add a credit account to the blacklist per FiatTokenV1 Blacklistable interface.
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
 * Add a credit account to the blacklist per FiatTokenV1 Blacklistable interface.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [accountOpenedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBlacklisted]
 * @param {ActionParam.PrimitiveType<"double">} issuedBalance
 * @param {ActionParam.PrimitiveType<"double">} lockedBalance
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} walletAddress
 */
export interface blacklistAccount extends ActionDefinition<blacklistAccount.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'blacklistAccount';
    description: 'Add a credit account to the blacklist per FiatTokenV1 Blacklistable interface.';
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
