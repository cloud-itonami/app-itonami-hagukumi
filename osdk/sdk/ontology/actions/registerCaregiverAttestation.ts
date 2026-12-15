import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCaregiverAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeStatus: {
      displayName: 'ActiveStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    attestationTimestamp: {
      displayName: 'AttestationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    caregiverAttestationId: {
      displayName: 'CaregiverAttestationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    caregiverDid: {
      displayName: 'CaregiverDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    careTierLevel: {
      displayName: 'CareTierLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    programScope: {
      displayName: 'ProgramScope';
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
   * Register a new caregiver credential binding identity to care tier L4 and program scope.
   */
  export interface Params {
    readonly activeStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly attestationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly caregiverAttestationId: ActionParam.PrimitiveType<'string'>;

    readonly caregiverDid: ActionParam.PrimitiveType<'string'>;

    readonly careTierLevel: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly programScope: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new caregiver credential binding identity to care tier L4 and program scope.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCaregiverAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCaregiverAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new caregiver credential binding identity to care tier L4 and program scope.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [activeStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [attestationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} caregiverAttestationId
 * @param {ActionParam.PrimitiveType<"string">} caregiverDid
 * @param {ActionParam.PrimitiveType<"integer">} careTierLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} programScope
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCaregiverAttestation extends ActionDefinition<registerCaregiverAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCaregiverAttestation';
    description: 'Register a new caregiver credential binding identity to care tier L4 and program scope.';
    displayName: 'Register Caregiver Attestation';
    modifiedEntities: {
      CaregiverAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCaregiverAttestation.ParamsDefinition;
    rid: 'ri.action.register-caregiver-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-caregiver-attestation';

    signatures: registerCaregiverAttestation.Signatures;
  };
  apiName: 'registerCaregiverAttestation';
  type: 'action';
  unsanitizedApiName: 'register-caregiver-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCaregiverAttestation: registerCaregiverAttestation = {
  apiName: 'registerCaregiverAttestation',
  type: 'action',
  unsanitizedApiName: 'register-caregiver-attestation',
  osdkMetadata: $osdkMetadata,
};
