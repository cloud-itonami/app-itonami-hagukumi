import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace grantConsentRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consentId: {
      displayName: 'ConsentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consentTimestamp: {
      displayName: 'ConsentTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    envelopeRequired: {
      displayName: 'EnvelopeRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    revokedTimestamp: {
      displayName: 'RevokedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    scopeCategories: {
      displayName: 'ScopeCategories';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    subjectDid: {
      displayName: 'SubjectDid';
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
   * Create a new privacy consent record for a care recipient, mandating envelope encryption for sensitive observation scopes.
   */
  export interface Params {
    readonly consentId: ActionParam.PrimitiveType<'string'>;

    readonly consentTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly envelopeRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly revokedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly scopeCategories?: ActionParam.PrimitiveType<'string'> | null;

    readonly subjectDid: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new privacy consent record for a care recipient, mandating envelope encryption for sensitive observation scopes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: grantConsentRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<grantConsentRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new privacy consent record for a care recipient, mandating envelope encryption for sensitive observation scopes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} consentId
 * @param {ActionParam.PrimitiveType<"timestamp">} consentTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} [envelopeRequired]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} revokedTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [scopeCategories]
 * @param {ActionParam.PrimitiveType<"string">} subjectDid
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface grantConsentRecord extends ActionDefinition<grantConsentRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'grantConsentRecord';
    description: 'Create a new privacy consent record for a care recipient, mandating envelope encryption for sensitive observation scopes.';
    displayName: 'Grant Consent Record';
    modifiedEntities: {
      ConsentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: grantConsentRecord.ParamsDefinition;
    rid: 'ri.action.grant-consent-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'grant-consent-record';

    signatures: grantConsentRecord.Signatures;
  };
  apiName: 'grantConsentRecord';
  type: 'action';
  unsanitizedApiName: 'grant-consent-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const grantConsentRecord: grantConsentRecord = {
  apiName: 'grantConsentRecord',
  type: 'action',
  unsanitizedApiName: 'grant-consent-record',
  osdkMetadata: $osdkMetadata,
};
