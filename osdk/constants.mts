export const REPO_FULL_NAME = "cloud-itonami/app-itonami-recruit" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-recruit-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.recruitmurakumogate" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiRecruit" as const;
export const ONTOLOGY_DISPLAY_NAME = "Recruit Murakumo Gate Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the recruit actor boundary that plans job-posting writes to a DID-anchored collection only when all seven common gates are attested." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/recruit-murakumo-gate-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RecruitActor": "actorId",
  "GateAttestation": "attestationId",
  "CellPlan": "planId",
  "JobPosting": "postingId",
  "MurakumoCell": "cellId",
  "DataSourceAllowlistEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "attest-gate": {
    "objectType": "GateAttestation",
    "primaryKey": "attestationId"
  },
  "compute-cell-plan": {
    "objectType": "CellPlan",
    "primaryKey": "planId"
  },
  "publish-job-posting": {
    "objectType": "JobPosting",
    "primaryKey": "postingId"
  },
  "register-data-source": {
    "objectType": "DataSourceAllowlistEntry",
    "primaryKey": "entryId"
  },
  "revoke-gate-attestation": {
    "objectType": "GateAttestation",
    "primaryKey": "attestationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
