import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueCareSessionAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationId: {
      displayName: 'AttestationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    attestingActorDid: {
      displayName: 'AttestingActorDid';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    envelopeCipher: {
      displayName: 'EnvelopeCipher';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordingProhibited: {
      displayName: 'RecordingProhibited';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    reviewId: {
      displayName: 'ReviewId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sessionTimestamp: {
      displayName: 'SessionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    telepresenceActive: {
      displayName: 'TelepresenceActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create a new XChaCha20-envelope-encrypted care session attestation record, enforcing plaintext prohibition and G2 recording ban.
   */
  export interface Params {
    readonly attestationId: ActionParam.PrimitiveType<'string'>;

    readonly attestingActorDid?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly envelopeCipher: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly recordingProhibited: ActionParam.PrimitiveType<'boolean'>;

    readonly reviewId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sessionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly telepresenceActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new XChaCha20-envelope-encrypted care session attestation record, enforcing plaintext prohibition and G2 recording ban.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueCareSessionAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueCareSessionAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new XChaCha20-envelope-encrypted care session attestation record, enforcing plaintext prohibition and G2 recording ban.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attestationId
 * @param {ActionParam.PrimitiveType<"string">} [attestingActorDid]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} envelopeCipher
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} recordingProhibited
 * @param {ActionParam.PrimitiveType<"string">} [reviewId]
 * @param {ActionParam.PrimitiveType<"timestamp">} sessionTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [telepresenceActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueCareSessionAttestation extends ActionDefinition<issueCareSessionAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueCareSessionAttestation';
    description: 'Create a new XChaCha20-envelope-encrypted care session attestation record, enforcing plaintext prohibition and G2 recording ban.';
    displayName: 'Issue Care Session Attestation';
    modifiedEntities: {
      CareSessionAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: issueCareSessionAttestation.ParamsDefinition;
    rid: 'ri.action.issue-care-session-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-care-session-attestation';

    signatures: issueCareSessionAttestation.Signatures;
  };
  apiName: 'issueCareSessionAttestation';
  type: 'action';
  unsanitizedApiName: 'issue-care-session-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueCareSessionAttestation: issueCareSessionAttestation = {
  apiName: 'issueCareSessionAttestation',
  type: 'action',
  unsanitizedApiName: 'issue-care-session-attestation',
  osdkMetadata: $osdkMetadata,
};
