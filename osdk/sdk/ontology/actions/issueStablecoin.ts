import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueStablecoin {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isRescuable: {
      displayName: 'IsRescuable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuanceTxHash: {
      displayName: 'IssuanceTxHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    mintAmount: {
      displayName: 'MintAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    minterAddress: {
      displayName: 'MinterAddress';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Mint new stablecoin tokens to a credit account via the MasterMinter contract.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRescuable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuanceTxHash: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly mintAmount: ActionParam.PrimitiveType<'double'>;

    readonly minterAddress: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mint new stablecoin tokens to a credit account via the MasterMinter contract.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueStablecoin.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueStablecoin.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mint new stablecoin tokens to a credit account via the MasterMinter contract.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRescuable]
 * @param {ActionParam.PrimitiveType<"string">} issuanceTxHash
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedAt]
 * @param {ActionParam.PrimitiveType<"double">} mintAmount
 * @param {ActionParam.PrimitiveType<"string">} minterAddress
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueStablecoin extends ActionDefinition<issueStablecoin.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueStablecoin';
    description: 'Mint new stablecoin tokens to a credit account via the MasterMinter contract.';
    displayName: 'Issue Stablecoin';
    modifiedEntities: {
      StablecoinIssuance: {
        created: true;
        modified: false;
      };
    };
    parameters: issueStablecoin.ParamsDefinition;
    rid: 'ri.action.issue-stablecoin';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-stablecoin';

    signatures: issueStablecoin.Signatures;
  };
  apiName: 'issueStablecoin';
  type: 'action';
  unsanitizedApiName: 'issue-stablecoin';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueStablecoin: issueStablecoin = {
  apiName: 'issueStablecoin',
  type: 'action',
  unsanitizedApiName: 'issue-stablecoin',
  osdkMetadata: $osdkMetadata,
};
