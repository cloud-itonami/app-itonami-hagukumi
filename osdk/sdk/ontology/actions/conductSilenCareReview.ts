import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductSilenCareReview {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceFlag: {
      displayName: 'ComplianceFlag';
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
    qualityScore: {
      displayName: 'QualityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    reviewerDid: {
      displayName: 'ReviewerDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewId: {
      displayName: 'ReviewId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewNotes: {
      displayName: 'ReviewNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reviewTimestamp: {
      displayName: 'ReviewTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Record a quality review of a care session under silent observation protocols with compliance verification.
   */
  export interface Params {
    readonly complianceFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly qualityScore: ActionParam.PrimitiveType<'double'>;

    readonly reviewerDid: ActionParam.PrimitiveType<'string'>;

    readonly reviewId: ActionParam.PrimitiveType<'string'>;

    readonly reviewNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly reviewTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a quality review of a care session under silent observation protocols with compliance verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductSilenCareReview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductSilenCareReview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a quality review of a care session under silent observation protocols with compliance verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [complianceFlag]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} qualityScore
 * @param {ActionParam.PrimitiveType<"string">} reviewerDid
 * @param {ActionParam.PrimitiveType<"string">} reviewId
 * @param {ActionParam.PrimitiveType<"string">} [reviewNotes]
 * @param {ActionParam.PrimitiveType<"timestamp">} reviewTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductSilenCareReview extends ActionDefinition<conductSilenCareReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductSilenCareReview';
    description: 'Record a quality review of a care session under silent observation protocols with compliance verification.';
    displayName: 'Conduct Silent Care Review';
    modifiedEntities: {
      SilenCareReview: {
        created: true;
        modified: false;
      };
    };
    parameters: conductSilenCareReview.ParamsDefinition;
    rid: 'ri.action.conduct-silen-care-review';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-silen-care-review';

    signatures: conductSilenCareReview.Signatures;
  };
  apiName: 'conductSilenCareReview';
  type: 'action';
  unsanitizedApiName: 'conduct-silen-care-review';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductSilenCareReview: conductSilenCareReview = {
  apiName: 'conductSilenCareReview',
  type: 'action',
  unsanitizedApiName: 'conduct-silen-care-review',
  osdkMetadata: $osdkMetadata,
};
