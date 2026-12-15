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
    activeStatus: {
      displayName: 'ActiveStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    careCategory: {
      displayName: 'CareCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    caregiverAttestationId: {
      displayName: 'CaregiverAttestationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    consentId: {
      displayName: 'ConsentId';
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
    recipientDid: {
      displayName: 'RecipientDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recipientId: {
      displayName: 'RecipientId';
      multiplicity: false;
      nullable: false;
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
   * Enroll a new individual into a care program, validating consent record existence and age eligibility (2+).
   */
  export interface Params {
    readonly activeStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly careCategory: ActionParam.PrimitiveType<'string'>;

    readonly caregiverAttestationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly consentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly consentOnFile?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enrollmentTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly recipientDid: ActionParam.PrimitiveType<'string'>;

    readonly recipientId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enroll a new individual into a care program, validating consent record existence and age eligibility (2+).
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
 * Enroll a new individual into a care program, validating consent record existence and age eligibility (2+).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [activeStatus]
 * @param {ActionParam.PrimitiveType<"string">} careCategory
 * @param {ActionParam.PrimitiveType<"string">} [caregiverAttestationId]
 * @param {ActionParam.PrimitiveType<"string">} [consentId]
 * @param {ActionParam.PrimitiveType<"boolean">} [consentOnFile]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} enrollmentTimestamp
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} recipientDid
 * @param {ActionParam.PrimitiveType<"string">} recipientId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enrollCareRecipient extends ActionDefinition<enrollCareRecipient.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enrollCareRecipient';
    description: 'Enroll a new individual into a care program, validating consent record existence and age eligibility (2+).';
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
