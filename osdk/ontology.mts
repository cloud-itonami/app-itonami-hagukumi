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
  description: "Common governed interface for cloud-itonami/app-itonami-hagukumi under ADR-2608130100 and ADR-0093.",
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

export const objCareSessionAttestation = defineObject({
  apiName: "CareSessionAttestation",
  displayName: "Care Session Attestation",
  pluralDisplayName: "Care Session Attestations",
  description: "XChaCha20-envelope-encrypted attestation record for a single care session, enforcing plaintext prohibition at schema level per ADR-2605181100.",
  primaryKeyPropertyApiName: "attestationId",
  titlePropertyApiName: "attestationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    attestationId: str(),
    sessionTimestamp: ts(),
    envelopeCipher: str(),
    recordingProhibited: bool(),
    telepresenceActive: bool(),
    attestingActorDid: str(),
    reviewId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCaregiverAttestation = defineObject({
  apiName: "CaregiverAttestation",
  displayName: "Caregiver Attestation",
  pluralDisplayName: "Caregiver Attestations",
  description: "Credential record binding a caregiver identity to a care tier and program scope, excluding medical procedures and legal guardianship.",
  primaryKeyPropertyApiName: "caregiverAttestationId",
  titlePropertyApiName: "caregiverAttestationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    caregiverAttestationId: str(),
    caregiverDid: str(),
    careTierLevel: int(),
    programScope: str(),
    attestationTimestamp: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConsentRecord = defineObject({
  apiName: "ConsentRecord",
  displayName: "Consent Record",
  pluralDisplayName: "Consent Records",
  description: "Privacy consent record governing data access and processing within the care substrate, mandatory for all sensitive observations.",
  primaryKeyPropertyApiName: "consentId",
  titlePropertyApiName: "consentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    consentId: str(),
    subjectDid: str(),
    consentTimestamp: ts(),
    revokedTimestamp: ts(),
    scopeCategories: str(),
    envelopeRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenCareReview = defineObject({
  apiName: "SilenCareReview",
  displayName: "Silent Care Review",
  pluralDisplayName: "Silent Care Reviews",
  description: "Quality review record for care sessions conducted under silent observation protocols, ensuring no recording or surveillance occurs.",
  primaryKeyPropertyApiName: "reviewId",
  titlePropertyApiName: "reviewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reviewId: str(),
    reviewTimestamp: ts(),
    reviewerDid: str(),
    qualityScore: dbl(),
    complianceFlag: bool(),
    reviewNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCareProgram = defineObject({
  apiName: "CareProgram",
  displayName: "Care Program",
  pluralDisplayName: "Care Programs",
  description: "Definition of a care program cell (childcare, eldercare, chronic continuity, meal delivery, respite support) with state machine configuration.",
  primaryKeyPropertyApiName: "programId",
  titlePropertyApiName: "programId",
  implementsInterfaces: interfaceMapping,
  properties: {
    programId: str(),
    programName: str(),
    stateMachinePath: str(),
    maturityLevel: int(),
    activeStatus: bool(),
    lastModified: ts(),
    attestationId: str(),
    recipientId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCareRecipient = defineObject({
  apiName: "CareRecipient",
  displayName: "Care Recipient",
  pluralDisplayName: "Care Recipients",
  description: "Registry entry for an individual receiving care services under the hagukumi program, covering ages 2+ for childcare and eldercare.",
  primaryKeyPropertyApiName: "recipientId",
  titlePropertyApiName: "recipientId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recipientId: str(),
    recipientDid: str(),
    careCategory: str(),
    enrollmentTimestamp: ts(),
    activeStatus: bool(),
    consentOnFile: bool(),
    caregiverAttestationId: str(),
    consentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAttestsToSession = defineLink({
  apiName: "attestsToSession",
  one: {
    object: objCareSessionAttestation,
    metadata: {
      apiName: "attestedSessions",
      displayName: "attestedSessions",
      pluralDisplayName: "attestedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareProgram,
    metadata: {
      apiName: "attestingProgram",
      displayName: "attestingProgram",
      pluralDisplayName: "attestingProgram",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "attestationId",
});

export const linkCaregiverAssignedTo = defineLink({
  apiName: "caregiverAssignedTo",
  one: {
    object: objCaregiverAttestation,
    metadata: {
      apiName: "assignedRecipients",
      displayName: "assignedRecipients",
      pluralDisplayName: "assignedRecipients",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareRecipient,
    metadata: {
      apiName: "assignedCaregiver",
      displayName: "assignedCaregiver",
      pluralDisplayName: "assignedCaregiver",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "caregiverAttestationId",
});

export const linkGovernsConsent = defineLink({
  apiName: "governsConsent",
  one: {
    object: objConsentRecord,
    metadata: {
      apiName: "governedRecipients",
      displayName: "governedRecipients",
      pluralDisplayName: "governedRecipients",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareRecipient,
    metadata: {
      apiName: "governingConsent",
      displayName: "governingConsent",
      pluralDisplayName: "governingConsent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "consentId",
});

export const linkReviewsSession = defineLink({
  apiName: "reviewsSession",
  one: {
    object: objSilenCareReview,
    metadata: {
      apiName: "reviewedSessions",
      displayName: "reviewedSessions",
      pluralDisplayName: "reviewedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareSessionAttestation,
    metadata: {
      apiName: "reviewingRecord",
      displayName: "reviewingRecord",
      pluralDisplayName: "reviewingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "reviewId",
});

export const linkEnrolledInProgram = defineLink({
  apiName: "enrolledInProgram",
  one: {
    object: objCareRecipient,
    metadata: {
      apiName: "enrolledRecipients",
      displayName: "enrolledRecipients",
      pluralDisplayName: "enrolledRecipients",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareProgram,
    metadata: {
      apiName: "enrollingProgram",
      displayName: "enrollingProgram",
      pluralDisplayName: "enrollingProgram",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "recipientId",
});

export const actionIssueCareSessionAttestation = defineCreateObjectAction({
  objectType: objCareSessionAttestation,
  apiName: "issue-care-session-attestation",
  displayName: "Issue Care Session Attestation",
  description: "Create a new XChaCha20-envelope-encrypted care session attestation record, enforcing plaintext prohibition and G2 recording ban.",
  status: "active",
  parameterConfiguration: {
    attestationId: reqStr(),
    sessionTimestamp: reqTs(),
    envelopeCipher: reqStr(),
    recordingProhibited: reqBool(),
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
  description: "Register a new caregiver credential binding identity to care tier L4 and program scope.",
  status: "active",
  parameterConfiguration: {
    caregiverAttestationId: reqStr(),
    caregiverDid: reqStr(),
    careTierLevel: reqInt(),
    programScope: reqStr(),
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
  description: "Create a new privacy consent record for a care recipient, mandating envelope encryption for sensitive observation scopes.",
  status: "active",
  parameterConfiguration: {
    consentId: reqStr(),
    subjectDid: reqStr(),
    consentTimestamp: reqTs(),
    revokedTimestamp: reqTs(),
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
  description: "Record a quality review of a care session under silent observation protocols with compliance verification.",
  status: "active",
  parameterConfiguration: {
    reviewId: reqStr(),
    reviewTimestamp: reqTs(),
    reviewerDid: reqStr(),
    qualityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnrollCareRecipient = defineCreateObjectAction({
  objectType: objCareRecipient,
  apiName: "enroll-care-recipient",
  displayName: "Enroll Care Recipient",
  description: "Enroll a new individual into a care program, validating consent record existence and age eligibility (2+).",
  status: "active",
  parameterConfiguration: {
    recipientId: reqStr(),
    recipientDid: reqStr(),
    careCategory: reqStr(),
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
  description: "Set a care program cell to active status, requiring state machine validation and maturity gate check.",
  status: "active",
  parameterConfiguration: {
    programId: reqStr(),
    programName: reqStr(),
    stateMachinePath: reqStr(),
    maturityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
