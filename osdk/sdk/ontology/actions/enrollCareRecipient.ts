import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enrollCareRecipient {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    ageBand: {
      displayName: 'AgeBand';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    consentOnFile: {
      displayName: 'ConsentOnFile';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    displayName: {
      displayName: 'DisplayName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    enrollmentTimestamp: {
      displayName: 'EnrollmentTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    privacyEnvelopeRequired: {
      displayName: 'PrivacyEnvelopeRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    programId: {
      displayName: 'ProgramId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recipientId: {
      displayName: 'RecipientId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Enroll a new individual into the care system, validating age band and initiating consent collection.
   */
  export interface Params {
    readonly ageBand: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly consentOnFile?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly displayName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enrollmentTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly privacyEnvelopeRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly programId?: ActionParam.PrimitiveType<'string'> | null;

    readonly recipientId: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enroll a new individual into the care system, validating age band and initiating consent collection.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enrollCareRecipient.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enrollCareRecipient.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enroll a new individual into the care system, validating age band and initiating consent collection.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} ageBand
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"boolean">} [consentOnFile]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} displayName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} enrollmentTimestamp
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"boolean">} [privacyEnvelopeRequired]
 * @param {ActionParam.PrimitiveType<"string">} [programId]
 * @param {ActionParam.PrimitiveType<"string">} recipientId
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enrollCareRecipient extends ActionDefinition<enrollCareRecipient.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enrollCareRecipient';
    description: 'Enroll a new individual into the care system, validating age band and initiating consent collection.';
    displayName: 'Enroll Care Recipient';
    modifiedEntities: {
      CareRecipient: {
        created: true;
        modified: false;
      };
    };
    parameters: enrollCareRecipient.ParamsDefinition;
    rid: 'ri.action.enroll-care-recipient';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enroll-care-recipient';

    signatures: enrollCareRecipient.Signatures;
  };
  apiName: 'enrollCareRecipient';
  type: 'action';
  unsanitizedApiName: 'enroll-care-recipient';
  osdkMetadata: typeof $osdkMetadata;
}

export const enrollCareRecipient: enrollCareRecipient = {
  apiName: 'enrollCareRecipient',
  type: 'action',
  unsanitizedApiName: 'enroll-care-recipient',
  osdkMetadata: $osdkMetadata,
};
