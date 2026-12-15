import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncMirrorArtifacts {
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
    isReachable: {
      displayName: 'IsReachable';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastSyncTimestamp: {
      displayName: 'LastSyncTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    mirrorUrl: {
      displayName: 'MirrorUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceRepository: {
      displayName: 'SourceRepository';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stalenessThresholdSeconds: {
      displayName: 'StalenessThresholdSeconds';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Fetch and compare artifacts from the published mirror against the source manifest, updating reachability and staleness status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReachable: ActionParam.PrimitiveType<'boolean'>;

    readonly lastSyncTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly mirrorUrl: ActionParam.PrimitiveType<'string'>;

    readonly sourceRepository: ActionParam.PrimitiveType<'string'>;

    readonly stalenessThresholdSeconds?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Fetch and compare artifacts from the published mirror against the source manifest, updating reachability and staleness status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncMirrorArtifacts.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncMirrorArtifacts.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Fetch and compare artifacts from the published mirror against the source manifest, updating reachability and staleness status.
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
 * @param {ActionParam.PrimitiveType<"boolean">} isReachable
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} mirrorUrl
 * @param {ActionParam.PrimitiveType<"string">} sourceRepository
 * @param {ActionParam.PrimitiveType<"integer">} [stalenessThresholdSeconds]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncMirrorArtifacts extends ActionDefinition<syncMirrorArtifacts.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncMirrorArtifacts';
    description: 'Fetch and compare artifacts from the published mirror against the source manifest, updating reachability and staleness status.';
    displayName: 'Sync Mirror Artifacts';
    modifiedEntities: {
      PublishedMirror: {
        created: true;
        modified: false;
      };
    };
    parameters: syncMirrorArtifacts.ParamsDefinition;
    rid: 'ri.action.sync-mirror-artifacts';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-mirror-artifacts';

    signatures: syncMirrorArtifacts.Signatures;
  };
  apiName: 'syncMirrorArtifacts';
  type: 'action';
  unsanitizedApiName: 'sync-mirror-artifacts';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncMirrorArtifacts: syncMirrorArtifacts = {
  apiName: 'syncMirrorArtifacts',
  type: 'action',
  unsanitizedApiName: 'sync-mirror-artifacts',
  osdkMetadata: $osdkMetadata,
};
