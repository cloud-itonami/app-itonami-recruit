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
  description: "Common governed interface for cloud-itonami/app-itonami-recruit under ADR-2608130100 and ADR-0093.",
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

export const objRecruitActor = defineObject({
  apiName: "RecruitActor",
  displayName: "Recruit Actor",
  pluralDisplayName: "Recruit Actors",
  description: "The named actor boundary declared in actor-manifest.jsonld, identified by its DID:web anchor.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    actorName: str(),
    didAnchor: str(),
    manifestUri: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGateAttestation = defineObject({
  apiName: "GateAttestation",
  displayName: "Gate Attestation",
  pluralDisplayName: "Gate Attestations",
  description: "A single attestation record proving that one of the seven common gates has been satisfied.",
  primaryKeyPropertyApiName: "attestationId",
  titlePropertyApiName: "attestationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    attestationId: str(),
    gateName: str(),
    attestedAt: ts(),
    attestedBy: str(),
    isVerified: bool(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCellPlan = defineObject({
  apiName: "CellPlan",
  displayName: "Cell Plan",
  pluralDisplayName: "Cell Plans",
  description: "The pure-function output of cell-plan: either :blocked with missing gates or :ready with an effect list.",
  primaryKeyPropertyApiName: "planId",
  titlePropertyApiName: "planId",
  implementsInterfaces: interfaceMapping,
  properties: {
    planId: str(),
    status: str(),
    effectCount: int(),
    missingGateCount: int(),
    generatedAt: ts(),
    attestationId: str(),
    cellId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJobPosting = defineObject({
  apiName: "JobPosting",
  displayName: "Job Posting",
  pluralDisplayName: "Job Postings",
  description: "A recruitment posting that is anchored to a corporate DID and eligible for write only through a ready cell-plan.",
  primaryKeyPropertyApiName: "postingId",
  titlePropertyApiName: "postingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    postingId: str(),
    title: str(),
    corporateDid: str(),
    collectionTarget: str(),
    isPublished: bool(),
    planId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoCell = defineObject({
  apiName: "MurakumoCell",
  displayName: "Murakumo Cell",
  pluralDisplayName: "Murakumo Cells",
  description: "A single cell in the 22-cell specification defined in murakumo.kotoba, representing a unit of the cell-plan computation.",
  primaryKeyPropertyApiName: "cellId",
  titlePropertyApiName: "cellId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cellId: str(),
    cellIndex: int(),
    cellType: str(),
    dependsOn: str(),
    isPure: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDataSourceAllowlistEntry = defineObject({
  apiName: "DataSourceAllowlistEntry",
  displayName: "Data Source Allowlist Entry",
  pluralDisplayName: "Data Source Allowlist Entrys",
  description: "An entry in the actor manifest's data source allowlist, declaring which external sources the recruit actor may read from.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    sourceUri: str(),
    sourceType: str(),
    accessLevel: str(),
    isApproved: bool(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorHasGateAttestation = defineLink({
  apiName: "actorHasGateAttestation",
  one: {
    object: objRecruitActor,
    metadata: {
      apiName: "gateAttestations",
      displayName: "gateAttestations",
      pluralDisplayName: "gateAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGateAttestation,
    metadata: {
      apiName: "actor",
      displayName: "actor",
      pluralDisplayName: "actor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkGateAttestationSatisfiesCellPlan = defineLink({
  apiName: "gateAttestationSatisfiesCellPlan",
  one: {
    object: objGateAttestation,
    metadata: {
      apiName: "satisfiedPlans",
      displayName: "satisfiedPlans",
      pluralDisplayName: "satisfiedPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCellPlan,
    metadata: {
      apiName: "satisfyingAttestation",
      displayName: "satisfyingAttestation",
      pluralDisplayName: "satisfyingAttestation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "attestationId",
});

export const linkCellPlanAuthorizesJobPosting = defineLink({
  apiName: "cellPlanAuthorizesJobPosting",
  one: {
    object: objCellPlan,
    metadata: {
      apiName: "authorizedPostings",
      displayName: "authorizedPostings",
      pluralDisplayName: "authorizedPostings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJobPosting,
    metadata: {
      apiName: "authorizingPlan",
      displayName: "authorizingPlan",
      pluralDisplayName: "authorizingPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "planId",
});

export const linkMurakumoCellComposesCellPlan = defineLink({
  apiName: "murakumoCellComposesCellPlan",
  one: {
    object: objMurakumoCell,
    metadata: {
      apiName: "composedPlans",
      displayName: "composedPlans",
      pluralDisplayName: "composedPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCellPlan,
    metadata: {
      apiName: "composingCell",
      displayName: "composingCell",
      pluralDisplayName: "composingCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cellId",
});

export const linkActorPermitsDataSource = defineLink({
  apiName: "actorPermitsDataSource",
  one: {
    object: objRecruitActor,
    metadata: {
      apiName: "allowedSources",
      displayName: "allowedSources",
      pluralDisplayName: "allowedSources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDataSourceAllowlistEntry,
    metadata: {
      apiName: "permittingActor",
      displayName: "permittingActor",
      pluralDisplayName: "permittingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const actionAttestGate = defineCreateObjectAction({
  objectType: objGateAttestation,
  apiName: "attest-gate",
  displayName: "Attest Gate",
  description: "Record a new attestation for a specific gate, verifying that the gate condition is satisfied.",
  status: "active",
  parameterConfiguration: {
    attestationId: reqStr(),
    gateName: reqStr(),
    attestedAt: reqTs(),
    attestedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeCellPlan = defineCreateObjectAction({
  objectType: objCellPlan,
  apiName: "compute-cell-plan",
  displayName: "Compute Cell Plan",
  description: "Invoke the cell-plan pure function to evaluate all seven gates and produce a :blocked or :ready plan.",
  status: "active",
  parameterConfiguration: {
    planId: reqStr(),
    status: reqStr(),
    effectCount: reqInt(),
    missingGateCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishJobPosting = defineCreateObjectAction({
  objectType: objJobPosting,
  apiName: "publish-job-posting",
  displayName: "Publish Job Posting",
  description: "Write a job posting to the DID-anchored collection, only permitted when a :ready cell-plan exists.",
  status: "active",
  parameterConfiguration: {
    postingId: reqStr(),
    title: reqStr(),
    corporateDid: reqStr(),
    collectionTarget: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterDataSource = defineCreateObjectAction({
  objectType: objDataSourceAllowlistEntry,
  apiName: "register-data-source",
  displayName: "Register Data Source",
  description: "Add a new data source to the actor's allowlist for governance review.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    sourceUri: reqStr(),
    sourceType: reqStr(),
    accessLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeGateAttestation = defineCreateObjectAction({
  objectType: objGateAttestation,
  apiName: "revoke-gate-attestation",
  displayName: "Revoke Gate Attestation",
  description: "Mark an existing gate attestation as no longer verified, potentially blocking dependent cell-plans.",
  status: "active",
  parameterConfiguration: {
    attestationId: reqStr(),
    gateName: reqStr(),
    attestedAt: reqTs(),
    attestedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
