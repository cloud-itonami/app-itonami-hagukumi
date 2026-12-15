import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CaregiverAttestation } from './CaregiverAttestation.js';
import type { ConsentRecord } from './ConsentRecord.js';
import type { CareProgram } from './CareProgram.js';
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

export namespace CareRecipient {
  export type PropertyKeys =
    | 'activeStatus'
    | 'careCategory'
    | 'caregiverAttestationId'
    | 'consentId'
    | 'consentOnFile'
    | 'createdAt'
    | 'egressPermitted'
    | 'enrollmentTimestamp'
    | 'executionMode'
    | 'governanceStatus'
    | 'recipientDid'
    | 'recipientId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assignedCaregiver: $SingleLinkAccessor<CaregiverAttestation>;
    readonly enrolledRecipients: CareProgram.ObjectSet;
    readonly governingConsent: $SingleLinkAccessor<ConsentRecord>;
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
     *   display name: 'CareCategory'
     */
    readonly careCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CaregiverAttestationId'
     */
    readonly caregiverAttestationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentId'
     */
    readonly consentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentOnFile'
     */
    readonly consentOnFile: $PropType['boolean'] | undefined;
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
     *   display name: 'EnrollmentTimestamp'
     */
    readonly enrollmentTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'RecipientDid'
     */
    readonly recipientDid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecipientId'
     */
    readonly recipientId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<CareRecipient, CareRecipient.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CareRecipient.Props = keyof CareRecipient.Props,
  > = $Osdk.Instance<CareRecipient, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CareRecipient.Props = keyof CareRecipient.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CareRecipient extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CareRecipient';
  primaryKeyApiName: 'recipientId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CareRecipient.ObjectSet;
    props: CareRecipient.Props;
    linksType: CareRecipient.Links;
    strictProps: CareRecipient.StrictProps;
    requiredProps: 'recipientId';
    apiName: 'CareRecipient';
    description: 'Registry entry for an individual receiving care services under the hagukumi program, covering ages 2+ for childcare and eldercare.';
    displayName: 'Care Recipient';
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
      assignedCaregiver: $ObjectMetadata.Link<CaregiverAttestation, false>;
      enrolledRecipients: $ObjectMetadata.Link<CareProgram, true>;
      governingConsent: $ObjectMetadata.Link<ConsentRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'recipientId';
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
       *   display name: 'CareCategory'
       */
      careCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CaregiverAttestationId'
       */
      caregiverAttestationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentId'
       */
      consentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentOnFile'
       */
      consentOnFile: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'EnrollmentTimestamp'
       */
      enrollmentTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'RecipientDid'
       */
      recipientDid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecipientId'
       */
      recipientId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.CareRecipient';
    status: 'ACTIVE';
    titleProperty: 'recipientId';
    type: 'object';
    visibility: undefined;
  };
}

export const CareRecipient = {
  type: 'object',
  apiName: 'CareRecipient',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'recipientId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CareRecipient',
  },
} satisfies CareRecipient & { internalDoNotUseMetadata: { rid: string } } as CareRecipient;
