import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishMembrane {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildTimestamp: {
      displayName: 'BuildTimestamp';
      multiplicity: false;
      nullable: false;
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    membraneId: {
      displayName: 'MembraneId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    provenanceHash: {
      displayName: 'ProvenanceHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceCommit: {
      displayName: 'SourceCommit';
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
   * Publish a compiled WASM membrane artifact with provenance and publication metadata.
   */
  export interface Params {
    readonly buildTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly membraneId: ActionParam.PrimitiveType<'string'>;

    readonly provenanceHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceCommit: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publish a compiled WASM membrane artifact with provenance and publication metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishMembrane.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishMembrane.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publish a compiled WASM membrane artifact with provenance and publication metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} buildTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"string">} membraneId
 * @param {ActionParam.PrimitiveType<"string">} [provenanceHash]
 * @param {ActionParam.PrimitiveType<"string">} sourceCommit
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishMembrane extends ActionDefinition<publishMembrane.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishMembrane';
    description: 'Publish a compiled WASM membrane artifact with provenance and publication metadata.';
    displayName: 'Publish Membrane';
    modifiedEntities: {
      WasmMembrane: {
        created: true;
        modified: false;
      };
    };
    parameters: publishMembrane.ParamsDefinition;
    rid: 'ri.action.publish-membrane';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-membrane';

    signatures: publishMembrane.Signatures;
  };
  apiName: 'publishMembrane';
  type: 'action';
  unsanitizedApiName: 'publish-membrane';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishMembrane: publishMembrane = {
  apiName: 'publishMembrane',
  type: 'action',
  unsanitizedApiName: 'publish-membrane',
  osdkMetadata: $osdkMetadata,
};
