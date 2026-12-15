export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hagukumi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hagukumi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hagukumicaretier" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHagukumi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hagukumi Care Tier Ontology" as const;
export const ONTOLOGY_SUMMARY = "Daily-living care ontology for the Liberation Ladder L4 Care Tier covering childcare, eldercare, chronic-care continuity, meal delivery, and respite support with privacy-enforced attestation chains." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hagukumi-care-tier-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CareSessionAttestation": "attestationId",
  "CaregiverAttestation": "caregiverAttestationId",
  "ConsentRecord": "consentId",
  "SilenCareReview": "reviewId",
  "CareProgram": "programId",
  "CareRecipient": "recipientId"
} as const;
export const ACTION_BINDINGS = {
  "issue-care-session-attestation": {
    "objectType": "CareSessionAttestation",
    "primaryKey": "attestationId"
  },
  "register-caregiver-attestation": {
    "objectType": "CaregiverAttestation",
    "primaryKey": "caregiverAttestationId"
  },
  "grant-consent-record": {
    "objectType": "ConsentRecord",
    "primaryKey": "consentId"
  },
  "conduct-silen-care-review": {
    "objectType": "SilenCareReview",
    "primaryKey": "reviewId"
  },
  "enroll-care-recipient": {
    "objectType": "CareRecipient",
    "primaryKey": "recipientId"
  },
  "activate-care-program": {
    "objectType": "CareProgram",
    "primaryKey": "programId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
