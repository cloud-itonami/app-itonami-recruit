<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-recruit — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-recruit-v1`
- **Display Name**: Murakumo Recruit Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `recruitMurakumoToRepositoryAnchor` -> `gov.RepositoryAnchor`, `recruitMurakumoToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `JobPosting` (PK: `entityId`) — A recruitment posting anchored to a corporate DID, representing the artifact that must pass all Murakumo gates before publication.
- `MurakumoCell` (PK: `entityId`) — A single cell within the Murakumo specification (22 cells total) that defines gate requirements and write permissions for a collection.
- `GateAttestation` (PK: `entityId`) — An attestation record proving that a specific gate has been satisfied by a qualified actor, binding to a validation digest.
- `CellPlan` (PK: `entityId`) — The computed output of the cell-plan pure function, containing either a blocked status with missing gates or a ready status with effect sequences.
- `DataSourceAllowlistEntry` (PK: `entityId`) — An entry in the actor manifest declaring which data sources the recruit actor is permitted to ingest from.
- `RecruitActor` (PK: `entityId`) — The actor boundary declaration for the recruit subject, identifying the DID and its governance scope.
