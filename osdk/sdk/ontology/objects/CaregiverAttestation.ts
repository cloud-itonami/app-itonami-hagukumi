import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CareRecipient } from './CareRecipient.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CaregiverAttestation {
  export type PropertyKeys =
    | 'activeStatus'
    | 'attestationTimestamp'
    | 'caregiverAttestationId'
    | 'caregiverDid'
    | 'careTierLevel'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'programScope'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assignedRecipients: CareRecipient.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActiveStatus'
     */
    readonly activeStatus: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AttestationTimestamp'
     */
    readonly attestationTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CaregiverAttestationId'
     */
    readonly caregiverAttestationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CaregiverDid'
     */
    readonly caregiverDid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CareTierLevel'
     */
    readonly careTierLevel: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProgramScope'
     */
    readonly programScope: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CaregiverAttestation, CaregiverAttestation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CaregiverAttestation.Props = keyof CaregiverAttestation.Props,
  > = $Osdk.Instance<CaregiverAttestation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CaregiverAttestation.Props = keyof CaregiverAttestation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CaregiverAttestation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CaregiverAttestation';
  primaryKeyApiName: 'caregiverAttestationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CaregiverAttestation.ObjectSet;
    props: CaregiverAttestation.Props;
    linksType: CaregiverAttestation.Links;
    strictProps: CaregiverAttestation.StrictProps;
    requiredProps: 'caregiverAttestationId';
    apiName: 'CaregiverAttestation';
    description: 'Credential record binding a caregiver identity to a care tier and program scope, excluding medical procedures and legal guardianship.';
    displayName: 'Caregiver Attestation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      assignedRecipients: $ObjectMetadata.Link<CareRecipient, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'caregiverAttestationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActiveStatus'
       */
      activeStatus: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AttestationTimestamp'
       */
      attestationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CaregiverAttestationId'
       */
      caregiverAttestationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CaregiverDid'
       */
      caregiverDid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CareTierLevel'
       */
      careTierLevel: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProgramScope'
       */
      programScope: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CaregiverAttestation';
    status: 'ACTIVE';
    titleProperty: 'caregiverAttestationId';
    type: 'object';
    visibility: undefined;
  };
}

export const CaregiverAttestation = {
  type: 'object',
  apiName: 'CaregiverAttestation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'caregiverAttestationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CaregiverAttestation',
  },
} satisfies CaregiverAttestation & { internalDoNotUseMetadata: { rid: string } } as CaregiverAttestation;
