import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateCareProgram {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeStatus: {
      displayName: 'ActiveStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    attestationId: {
      displayName: 'AttestationId';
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
    lastModified: {
      displayName: 'LastModified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    maturityLevel: {
      displayName: 'MaturityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    programId: {
      displayName: 'ProgramId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    programName: {
      displayName: 'ProgramName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recipientId: {
      displayName: 'RecipientId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    stateMachinePath: {
      displayName: 'StateMachinePath';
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
   * Set a care program cell to active status, requiring state machine validation and maturity gate check.
   */
  export interface Params {
    readonly activeStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly attestationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastModified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly maturityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly programId: ActionParam.PrimitiveType<'string'>;

    readonly programName: ActionParam.PrimitiveType<'string'>;

    readonly recipientId?: ActionParam.PrimitiveType<'string'> | null;

    readonly stateMachinePath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Set a care program cell to active status, requiring state machine validation and maturity gate check.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateCareProgram.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateCareProgram.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Set a care program cell to active status, requiring state machine validation and maturity gate check.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [activeStatus]
 * @param {ActionParam.PrimitiveType<"string">} [attestationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModified]
 * @param {ActionParam.PrimitiveType<"integer">} maturityLevel
 * @param {ActionParam.PrimitiveType<"string">} programId
 * @param {ActionParam.PrimitiveType<"string">} programName
 * @param {ActionParam.PrimitiveType<"string">} [recipientId]
 * @param {ActionParam.PrimitiveType<"string">} stateMachinePath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateCareProgram extends ActionDefinition<activateCareProgram.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateCareProgram';
    description: 'Set a care program cell to active status, requiring state machine validation and maturity gate check.';
    displayName: 'Activate Care Program';
    modifiedEntities: {
      CareProgram: {
        created: true;
        modified: false;
      };
    };
    parameters: activateCareProgram.ParamsDefinition;
    rid: 'ri.action.activate-care-program';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-care-program';

    signatures: activateCareProgram.Signatures;
  };
  apiName: 'activateCareProgram';
  type: 'action';
  unsanitizedApiName: 'activate-care-program';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateCareProgram: activateCareProgram = {
  apiName: 'activateCareProgram',
  type: 'action',
  unsanitizedApiName: 'activate-care-program',
  osdkMetadata: $osdkMetadata,
};
