import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace pinGenesisKey {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    edgeNodeId: {
      displayName: 'EdgeNodeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    fetchEndpoint: {
      displayName: 'FetchEndpoint';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pinnedGenesisDigest: {
      displayName: 'PinnedGenesisDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pinTimestamp: {
      displayName: 'PinTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Pin a genesis key digest to an edge node, establishing the trust anchor for that edge's delegation verification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly edgeNodeId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fetchEndpoint?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pinnedGenesisDigest: ActionParam.PrimitiveType<'string'>;

    readonly pinTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Pin a genesis key digest to an edge node, establishing the trust anchor for that edge's delegation verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: pinGenesisKey.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<pinGenesisKey.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Pin a genesis key digest to an edge node, establishing the trust anchor for that edge's delegation verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} edgeNodeId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [fetchEndpoint]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} pinnedGenesisDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} pinTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface pinGenesisKey extends ActionDefinition<pinGenesisKey.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'pinGenesisKey';
    description: "Pin a genesis key digest to an edge node, establishing the trust anchor for that edge's delegation verification.";
    displayName: 'Pin Genesis Key';
    modifiedEntities: {
      EdgePin: {
        created: true;
        modified: false;
      };
    };
    parameters: pinGenesisKey.ParamsDefinition;
    rid: 'ri.action.pin-genesis-key';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'pin-genesis-key';

    signatures: pinGenesisKey.Signatures;
  };
  apiName: 'pinGenesisKey';
  type: 'action';
  unsanitizedApiName: 'pin-genesis-key';
  osdkMetadata: typeof $osdkMetadata;
}

export const pinGenesisKey: pinGenesisKey = {
  apiName: 'pinGenesisKey',
  type: 'action',
  unsanitizedApiName: 'pin-genesis-key',
  osdkMetadata: $osdkMetadata,
};
