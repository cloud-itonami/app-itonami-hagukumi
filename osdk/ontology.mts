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

export const objCareProgram = defineObject({
  apiName: "CareProgram",
  displayName: "Care Program",
  pluralDisplayName: "Care Programs",
  description: "A governed care program instance within the hagukumi actor, covering one of the five care modalities (childcare, eldercare, chronic-continuity, meal-delivery, respite-support).",
  primaryKeyPropertyApiName: "programId",
  titlePropertyApiName: "programId",
  implementsInterfaces: interfaceMapping,
  properties: {
    programId: str(),
    programName: str(),
    careModality: str(),
    isActive: bool(),
    activationTimestamp: ts(),
    enrollmentCapacity: int(),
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

export const objCareRecipient = defineObject({
  apiName: "CareRecipient",
  displayName: "Care Recipient",
  pluralDisplayName: "Care Recipients",
  description: "An individual enrolled in one or more care programs, subject to consent and privacy invariants.",
  primaryKeyPropertyApiName: "recipientId",
  titlePropertyApiName: "recipientId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recipientId: str(),
    displayName: str(),
    ageBand: str(),
    enrollmentTimestamp: ts(),
    consentOnFile: bool(),
    privacyEnvelopeRequired: bool(),
    programId: str(),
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

export const objCareSessionAttestation = defineObject({
  apiName: "CareSessionAttestation",
  displayName: "Care Session Attestation",
  pluralDisplayName: "Care Session Attestations",
  description: "An encrypted attestation record for a completed care session, bound by SHA-256 validation digest.",
  primaryKeyPropertyApiName: "attestationId",
  titlePropertyApiName: "attestationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    attestationId: str(),
    sessionTimestamp: ts(),
    durationMinutes: int(),
    envelopeEncrypted: bool(),
    caregiverAttestationId: str(),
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

export const objCaregiverAttestation = defineObject({
  apiName: "CaregiverAttestation",
  displayName: "Caregiver Attestation",
  pluralDisplayName: "Caregiver Attestations",
  description: "A registered attestation by a caregiver confirming competency and authorization for care delivery.",
  primaryKeyPropertyApiName: "caregiverAttestationId",
  titlePropertyApiName: "caregiverAttestationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    caregiverAttestationId: str(),
    caregiverName: str(),
    credentialLevel: str(),
    attestationTimestamp: ts(),
    isAuthorized: bool(),
    programId: str(),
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

export const objConsentRecord = defineObject({
  apiName: "ConsentRecord",
  displayName: "Consent Record",
  pluralDisplayName: "Consent Records",
  description: "A governed consent record authorizing care delivery for a recipient under the privacy invariant.",
  primaryKeyPropertyApiName: "consentId",
  titlePropertyApiName: "consentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    consentId: str(),
    consentScope: str(),
    grantedTimestamp: ts(),
    expiryTimestamp: ts(),
    isRevocable: bool(),
    recipientId: str(),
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

export const objSilenCareReview = defineObject({
  apiName: "SilenCareReview",
  displayName: "Silent Care Review",
  pluralDisplayName: "Silent Care Reviews",
  description: "A privacy-preserving review record for care sessions, conducted without surveillance or recording.",
  primaryKeyPropertyApiName: "reviewId",
  titlePropertyApiName: "reviewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reviewId: str(),
    reviewTimestamp: ts(),
    reviewerName: str(),
    complianceScore: dbl(),
    isCompliant: bool(),
    notesDigest: str(),
    attestationId: str(),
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

export const linkProgramEnrollsRecipient = defineLink({
  apiName: "programEnrollsRecipient",
  one: {
    object: objCareProgram,
    metadata: {
      apiName: "enrolledRecipients",
      displayName: "enrolledRecipients",
      pluralDisplayName: "enrolledRecipients",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareRecipient,
    metadata: {
      apiName: "enrollingPrograms",
      displayName: "enrollingPrograms",
      pluralDisplayName: "enrollingPrograms",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "programId",
});

export const linkRecipientHasConsent = defineLink({
  apiName: "recipientHasConsent",
  one: {
    object: objCareRecipient,
    metadata: {
      apiName: "consentRecords",
      displayName: "consentRecords",
      pluralDisplayName: "consentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConsentRecord,
    metadata: {
      apiName: "coveredRecipient",
      displayName: "coveredRecipient",
      pluralDisplayName: "coveredRecipient",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "recipientId",
});

export const linkCaregiverDeliversSession = defineLink({
  apiName: "caregiverDeliversSession",
  one: {
    object: objCaregiverAttestation,
    metadata: {
      apiName: "deliveredSessions",
      displayName: "deliveredSessions",
      pluralDisplayName: "deliveredSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareSessionAttestation,
    metadata: {
      apiName: "attestingCaregiver",
      displayName: "attestingCaregiver",
      pluralDisplayName: "attestingCaregiver",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "caregiverAttestationId",
});

export const linkSessionReviewedBy = defineLink({
  apiName: "sessionReviewedBy",
  one: {
    object: objCareSessionAttestation,
    metadata: {
      apiName: "reviews",
      displayName: "reviews",
      pluralDisplayName: "reviews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSilenCareReview,
    metadata: {
      apiName: "reviewedSession",
      displayName: "reviewedSession",
      pluralDisplayName: "reviewedSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "attestationId",
});

export const linkProgramAssignedToCaregiver = defineLink({
  apiName: "programAssignedToCaregiver",
  one: {
    object: objCareProgram,
    metadata: {
      apiName: "assignedCaregivers",
      displayName: "assignedCaregivers",
      pluralDisplayName: "assignedCaregivers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCaregiverAttestation,
    metadata: {
      apiName: "assignedPrograms",
      displayName: "assignedPrograms",
      pluralDisplayName: "assignedPrograms",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "programId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "hagukumiCareTierToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "hagukumiCareTierGovernedRecords",
      displayName: "hagukumiCareTierGovernedRecords",
      pluralDisplayName: "hagukumiCareTierGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareProgram,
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
  apiName: "hagukumiCareTierToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "hagukumiCareTierDomainItems",
      displayName: "hagukumiCareTierDomainItems",
      pluralDisplayName: "hagukumiCareTierDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareProgram,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionEnrollCareRecipient = defineCreateObjectAction({
  objectType: objCareRecipient,
  apiName: "enroll-care-recipient",
  displayName: "Enroll Care Recipient",
  description: "Enroll a new individual into the care system, validating age band and initiating consent collection.",
  status: "active",
  parameterConfiguration: {
    recipientId: reqStr(),
    displayName: reqStr(),
    ageBand: reqStr(),
    enrollmentTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateCareProgram = defineCreateObjectAction({
  objectType: objCareProgram,
  apiName: "activate-care-program",
  displayName: "Activate Care Program",
  description: "Activate a care program, setting isActive to true and recording the activation timestamp.",
  status: "active",
  parameterConfiguration: {
    programId: reqStr(),
    programName: reqStr(),
    careModality: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGrantConsentRecord = defineCreateObjectAction({
  objectType: objConsentRecord,
  apiName: "grant-consent-record",
  displayName: "Grant Consent Record",
  description: "Create and grant a consent record for a care recipient, enforcing scope and expiry parameters.",
  status: "active",
  parameterConfiguration: {
    consentId: reqStr(),
    consentScope: reqStr(),
    grantedTimestamp: reqTs(),
    expiryTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueCareSessionAttestation = defineCreateObjectAction({
  objectType: objCareSessionAttestation,
  apiName: "issue-care-session-attestation",
  displayName: "Issue Care Session Attestation",
  description: "Issue an encrypted attestation for a completed care session, computing the SHA-256 validation digest.",
  status: "active",
  parameterConfiguration: {
    attestationId: reqStr(),
    sessionTimestamp: reqTs(),
    durationMinutes: reqInt(),
    envelopeEncrypted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductSilenCareReview = defineCreateObjectAction({
  objectType: objSilenCareReview,
  apiName: "conduct-silen-care-review",
  displayName: "Conduct Silent Care Review",
  description: "Conduct a privacy-preserving review of a care session, producing a compliance score and digest.",
  status: "active",
  parameterConfiguration: {
    reviewId: reqStr(),
    reviewTimestamp: reqTs(),
    reviewerName: reqStr(),
    complianceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCaregiverAttestation = defineCreateObjectAction({
  objectType: objCaregiverAttestation,
  apiName: "register-caregiver-attestation",
  displayName: "Register Caregiver Attestation",
  description: "Register a new caregiver attestation with credential level and authorization status.",
  status: "active",
  parameterConfiguration: {
    caregiverAttestationId: reqStr(),
    caregiverName: reqStr(),
    credentialLevel: reqStr(),
    attestationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
