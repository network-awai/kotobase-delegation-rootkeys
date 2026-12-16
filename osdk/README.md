<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/kotobase-delegation-rootkeys — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-kotobase-delegation-rootkeys-v1`
- **Display Name**: Delegation Root Keys
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kotobaseDelegationRootkeysToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kotobaseDelegationRootkeysToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `DelegationRootKey` (PK: `entityId`) — A biscuit delegation root key record identified by its SHA-256 digest, representing a single entry in the rotation chain.
- `RotationChain` (PK: `entityId`) — An ordered sequence of delegation root keys forming a single cryptographic rotation lineage.
- `TipRecord` (PK: `entityId`) — The current tip (latest signed key) of a rotation chain, used for edge pinning and freshness checks.
- `KeyArtifact` (PK: `entityId`) — A published key artifact file (EDN) stored in the mirror repository, identified by its content digest.
- `PublishedMirror` (PK: `entityId`) — A public HTTPS mirror of a private delegation root keys manifest, providing availability without authority.
- `EdgePin` (PK: `entityId`) — A pinned genesis key digest at an edge node, establishing the trust anchor for key verification.
