export const REPO_FULL_NAME = "network-awai/kotobase-delegation-rootkeys" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-kotobase-delegation-rootkeys-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.kotobasedelegationrootkeys" as const;
export const ONTOLOGY_API_NAME = "networkAwaiKotobaseDelegationRootkeys" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kotobase Delegation Root Keys" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking biscuit delegation root key rotation chains, genesis key pinning, and published mirror integrity for the kotobase network-awai edge distribution system." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kotobase-delegation-rootkeys-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DelegationRootKey": "entityId",
  "RotationChain": "entityId",
  "PublishedMirror": "entityId",
  "EdgePin": "entityId",
  "TipRecord": "entityId",
  "KeyArtifact": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-rotation-key": {
    "objectType": "DelegationRootKey",
    "primaryKey": "entityId"
  },
  "verify-chain-integrity": {
    "objectType": "RotationChain",
    "primaryKey": "entityId"
  },
  "pin-genesis-key": {
    "objectType": "EdgePin",
    "primaryKey": "entityId"
  },
  "sync-mirror-artifacts": {
    "objectType": "PublishedMirror",
    "primaryKey": "entityId"
  },
  "promote-tip-record": {
    "objectType": "TipRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
