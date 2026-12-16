<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-hagukumi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-hagukumi-v1`
- **Display Name**: Hagukumi Care Tier Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `hagukumiCareTierToRepositoryAnchor` -> `gov.RepositoryAnchor`, `hagukumiCareTierToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CareProgram` (PK: `programId`) — A governed care program instance within the hagukumi actor, covering one of the five care modalities (childcare, eldercare, chronic-continuity, meal-delivery, respite-support).
- `CareRecipient` (PK: `recipientId`) — An individual enrolled in one or more care programs, subject to consent and privacy invariants.
- `CareSessionAttestation` (PK: `attestationId`) — An encrypted attestation record for a completed care session, bound by SHA-256 validation digest.
- `CaregiverAttestation` (PK: `caregiverAttestationId`) — A registered attestation by a caregiver confirming competency and authorization for care delivery.
- `ConsentRecord` (PK: `consentId`) — A governed consent record authorizing care delivery for a recipient under the privacy invariant.
- `SilenCareReview` (PK: `reviewId`) — A privacy-preserving review record for care sessions, conducted without surveillance or recording.
