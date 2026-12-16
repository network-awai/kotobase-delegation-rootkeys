import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDelegationRootKey = defineObject({
  apiName: "DelegationRootKey",
  displayName: "Delegation Root Key",
  pluralDisplayName: "Delegation Root Keys",
  description: "A biscuit delegation root key record identified by its SHA-256 digest, representing a single entry in the rotation chain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    keyDigest: str(),
    predecessorDigest: str(),
    signature: str(),
    adrReference: str(),
    isGenesis: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRotationChain = defineObject({
  apiName: "RotationChain",
  displayName: "Rotation Chain",
  pluralDisplayName: "Rotation Chains",
  description: "An ordered sequence of delegation root keys forming a single cryptographic rotation lineage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chainDigest: str(),
    genesisDigest: str(),
    currentTipDigest: str(),
    chainLength: int(),
    lastVerifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTipRecord = defineObject({
  apiName: "TipRecord",
  displayName: "Tip Record",
  pluralDisplayName: "Tip Records",
  description: "The current tip (latest signed key) of a rotation chain, used for edge pinning and freshness checks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tipDigest: str(),
    tipSignature: str(),
    promotedAt: ts(),
    isPromoted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKeyArtifact = defineObject({
  apiName: "KeyArtifact",
  displayName: "Key Artifact",
  pluralDisplayName: "Key Artifacts",
  description: "A published key artifact file (EDN) stored in the mirror repository, identified by its content digest.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactDigest: str(),
    filePath: str(),
    format: str(),
    sizeBytes: int(),
    publishedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublishedMirror = defineObject({
  apiName: "PublishedMirror",
  displayName: "Published Mirror",
  pluralDisplayName: "Published Mirrors",
  description: "A public HTTPS mirror of a private delegation root keys manifest, providing availability without authority.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    mirrorUrl: str(),
    sourceRepository: str(),
    syncedAt: ts(),
    isSynced: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEdgePin = defineObject({
  apiName: "EdgePin",
  displayName: "Edge Pin",
  pluralDisplayName: "Edge Pins",
  description: "A pinned genesis key digest at an edge node, establishing the trust anchor for key verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pinnedDigest: str(),
    edgeNodeId: str(),
    pinSetAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsRootKey = defineLink({
  apiName: "containsRootKey",
  one: {
    object: objRotationChain,
    metadata: {
      apiName: "rootKeys",
      displayName: "rootKeys",
      pluralDisplayName: "rootKeys",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDelegationRootKey,
    metadata: {
      apiName: "rotationChain",
      displayName: "rotationChain",
      pluralDisplayName: "rotationChain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPointsToTip = defineLink({
  apiName: "pointsToTip",
  one: {
    object: objRotationChain,
    metadata: {
      apiName: "tipRecord",
      displayName: "tipRecord",
      pluralDisplayName: "tipRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTipRecord,
    metadata: {
      apiName: "rotationChains",
      displayName: "rotationChains",
      pluralDisplayName: "rotationChains",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHostsArtifact = defineLink({
  apiName: "hostsArtifact",
  one: {
    object: objPublishedMirror,
    metadata: {
      apiName: "keyArtifacts",
      displayName: "keyArtifacts",
      pluralDisplayName: "keyArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKeyArtifact,
    metadata: {
      apiName: "publishedMirror",
      displayName: "publishedMirror",
      pluralDisplayName: "publishedMirror",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPinsGenesisKey = defineLink({
  apiName: "pinsGenesisKey",
  one: {
    object: objEdgePin,
    metadata: {
      apiName: "pinnedRootKey",
      displayName: "pinnedRootKey",
      pluralDisplayName: "pinnedRootKey",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDelegationRootKey,
    metadata: {
      apiName: "edgePins",
      displayName: "edgePins",
      pluralDisplayName: "edgePins",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMirrorsChain = defineLink({
  apiName: "mirrorsChain",
  one: {
    object: objPublishedMirror,
    metadata: {
      apiName: "mirroredChains",
      displayName: "mirroredChains",
      pluralDisplayName: "mirroredChains",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRotationChain,
    metadata: {
      apiName: "publishedMirror",
      displayName: "publishedMirror",
      pluralDisplayName: "publishedMirror",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kotobaseDelegationRootkeysToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kotobaseDelegationRootkeysGovernedRecords",
      displayName: "kotobaseDelegationRootkeysGovernedRecords",
      pluralDisplayName: "kotobaseDelegationRootkeysGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDelegationRootKey,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kotobaseDelegationRootkeysToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kotobaseDelegationRootkeysDomainItems",
      displayName: "kotobaseDelegationRootkeysDomainItems",
      pluralDisplayName: "kotobaseDelegationRootkeysDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDelegationRootKey,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPinGenesisKey = defineCreateObjectAction({
  objectType: objEdgePin,
  apiName: "pin-genesis-key",
  displayName: "Pin Genesis Key",
  description: "Pin a genesis key digest at an edge node, establishing the trust anchor for rotation chain verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pinnedDigest: reqStr(),
    edgeNodeId: reqStr(),
    pinSetAt: reqTs(),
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
  description: "Promote a tip record to become the current tip of its rotation chain, updating the chain's currentTipDigest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tipDigest: reqStr(),
    tipSignature: reqStr(),
    promotedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterRotationKey = defineCreateObjectAction({
  objectType: objDelegationRootKey,
  apiName: "register-rotation-key",
  displayName: "Register Rotation Key",
  description: "Register a new delegation root key in the rotation chain, verifying its signature against the predecessor.",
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

export const actionSyncMirrorArtifacts = defineCreateObjectAction({
  objectType: objPublishedMirror,
  apiName: "sync-mirror-artifacts",
  displayName: "Sync Mirror Artifacts",
  description: "Synchronize key artifacts from the source repository to the published mirror, updating sync state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    mirrorUrl: reqStr(),
    sourceRepository: reqStr(),
    syncedAt: reqTs(),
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
  description: "Verify the cryptographic integrity of a rotation chain by checking each key's signature and predecessor binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chainDigest: reqStr(),
    genesisDigest: reqStr(),
    currentTipDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
