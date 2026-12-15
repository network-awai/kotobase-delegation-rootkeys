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
  description: "Common governed interface for network-awai/kotobase-delegation-rootkeys under ADR-2608130100 and ADR-0093.",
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

export const objDelegationRootKey = defineObject({
  apiName: "DelegationRootKey",
  displayName: "Delegation Root Key",
  pluralDisplayName: "Delegation Root Keys",
  description: "A cryptographic root key in the biscuit delegation chain, identified by its SHA-256 digest. Each key is signed by its predecessor and names the predecessor's digest, forming an app",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    keyDigest: str(),
    predecessorDigest: str(),
    signature: str(),
    rotationTimestamp: ts(),
    isGenesis: bool(),
    adrReference: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRotationChain = defineObject({
  apiName: "RotationChain",
  displayName: "Rotation Chain",
  pluralDisplayName: "Rotation Chains",
  description: "An ordered, append-only sequence of delegation root keys forming a single delegation lineage, anchored at a genesis key.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chainLabel: str(),
    genesisDigest: str(),
    currentTipDigest: str(),
    recordCount: int(),
    lastRotationTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublishedMirror = defineObject({
  apiName: "PublishedMirror",
  displayName: "Published Mirror",
  pluralDisplayName: "Published Mirrors",
  description: "A public HTTPS mirror of a private delegation rootkeys manifest, existing solely for availability. Mirrors cannot introduce keys; they can only withhold or serve stale records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    mirrorUrl: str(),
    sourceRepository: str(),
    isReachable: bool(),
    lastSyncTimestamp: ts(),
    stalenessThresholdSeconds: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEdgePin = defineObject({
  apiName: "EdgePin",
  displayName: "Edge Pin",
  pluralDisplayName: "Edge Pins",
  description: "A pinned genesis key digest held by an edge node. The edge pins only the genesis value, not the current key, enabling safe rotation without config changes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pinnedGenesisDigest: str(),
    edgeNodeId: str(),
    pinTimestamp: ts(),
    isVerified: bool(),
    fetchEndpoint: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTipRecord = defineObject({
  apiName: "TipRecord",
  displayName: "Tip Record",
  pluralDisplayName: "Tip Records",
  description: "The tip.edn artifact representing the newest record's digest in a rotation chain. This is an unsigned hint used to locate the current chain head.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tipDigest: str(),
    isSigned: bool(),
    fetchedTimestamp: ts(),
    chainPosition: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKeyArtifact = defineObject({
  apiName: "KeyArtifact",
  displayName: "Key Artifact",
  pluralDisplayName: "Key Artifacts",
  description: "An individual EDN artifact file in the delegation rootkeys manifest, identified by its SHA-256 content digest.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contentDigest: str(),
    artifactPath: str(),
    artifactFormat: str(),
    sizeBytes: int(),
    isTip: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkChainContainsKey = defineLink({
  apiName: "chainContainsKey",
  one: {
    object: objRotationChain,
    metadata: {
      apiName: "chainContainsKey",
      displayName: "chainContainsKey",
      pluralDisplayName: "chainContainsKey",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDelegationRootKey,
    metadata: {
      apiName: "chainContainsKey",
      displayName: "chainContainsKey",
      pluralDisplayName: "chainContainsKey",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMirrorHostsArtifact = defineLink({
  apiName: "mirrorHostsArtifact",
  one: {
    object: objPublishedMirror,
    metadata: {
      apiName: "mirrorHostsArtifact",
      displayName: "mirrorHostsArtifact",
      pluralDisplayName: "mirrorHostsArtifact",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKeyArtifact,
    metadata: {
      apiName: "mirrorHostsArtifact",
      displayName: "mirrorHostsArtifact",
      pluralDisplayName: "mirrorHostsArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEdgePinsGenesis = defineLink({
  apiName: "edgePinsGenesis",
  one: {
    object: objEdgePin,
    metadata: {
      apiName: "edgePinsGenesis",
      displayName: "edgePinsGenesis",
      pluralDisplayName: "edgePinsGenesis",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDelegationRootKey,
    metadata: {
      apiName: "edgePinsGenesis",
      displayName: "edgePinsGenesis",
      pluralDisplayName: "edgePinsGenesis",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkChainTipPointsTo = defineLink({
  apiName: "chainTipPointsTo",
  one: {
    object: objRotationChain,
    metadata: {
      apiName: "chainTipPointsTo",
      displayName: "chainTipPointsTo",
      pluralDisplayName: "chainTipPointsTo",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTipRecord,
    metadata: {
      apiName: "chainTipPointsTo",
      displayName: "chainTipPointsTo",
      pluralDisplayName: "chainTipPointsTo",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArtifactBelongsToChain = defineLink({
  apiName: "artifactBelongsToChain",
  one: {
    object: objKeyArtifact,
    metadata: {
      apiName: "artifactBelongsToChain",
      displayName: "artifactBelongsToChain",
      pluralDisplayName: "artifactBelongsToChain",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRotationChain,
    metadata: {
      apiName: "artifactBelongsToChain",
      displayName: "artifactBelongsToChain",
      pluralDisplayName: "artifactBelongsToChain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterRotationKey = defineCreateObjectAction({
  objectType: objDelegationRootKey,
  apiName: "register-rotation-key",
  displayName: "Register Rotation Key",
  description: "Register a new delegation root key record in the rotation chain, validating that the predecessor digest and signature are consistent with the existing chain.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    keyDigest: reqStr(),
    predecessorDigest: reqStr(),
    signature: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyChainIntegrity = defineCreateObjectAction({
  objectType: objRotationChain,
  apiName: "verify-chain-integrity",
  displayName: "Verify Chain Integrity",
  description: "Walk the full rotation chain from genesis to tip, verifying each key's signature against its predecessor and confirming digest continuity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chainLabel: reqStr(),
    genesisDigest: reqStr(),
    currentTipDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPinGenesisKey = defineCreateObjectAction({
  objectType: objEdgePin,
  apiName: "pin-genesis-key",
  displayName: "Pin Genesis Key",
  description: "Pin a genesis key digest to an edge node, establishing the trust anchor for that edge's delegation verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pinnedGenesisDigest: reqStr(),
    edgeNodeId: reqStr(),
    pinTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncMirrorArtifacts = defineCreateObjectAction({
  objectType: objPublishedMirror,
  apiName: "sync-mirror-artifacts",
  displayName: "Sync Mirror Artifacts",
  description: "Fetch and compare artifacts from the published mirror against the source manifest, updating reachability and staleness status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    mirrorUrl: reqStr(),
    sourceRepository: reqStr(),
    isReachable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteTipRecord = defineCreateObjectAction({
  objectType: objTipRecord,
  apiName: "promote-tip-record",
  displayName: "Promote Tip Record",
  description: "Update the tip record to point to a newer chain head after a verified rotation, ensuring edges can locate the current chain position.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tipDigest: reqStr(),
    isSigned: reqBool(),
    fetchedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
