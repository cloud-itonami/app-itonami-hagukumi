import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CareSessionAttestation } from './CareSessionAttestation.js';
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

export namespace CareProgram {
  export type PropertyKeys =
    | 'activeStatus'
    | 'attestationId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastModified'
    | 'maturityLevel'
    | 'programId'
    | 'programName'
    | 'recipientId'
    | 'stateMachinePath'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly attestingProgram: $SingleLinkAccessor<CareSessionAttestation>;
    readonly enrollingProgram: $SingleLinkAccessor<CareRecipient>;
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
     *   display name: 'AttestationId'
     */
    readonly attestationId: $PropType['string'] | undefined;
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
     *   display name: 'LastModified'
     */
    readonly lastModified: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaturityLevel'
     */
    readonly maturityLevel: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProgramId'
     */
    readonly programId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProgramName'
     */
    readonly programName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecipientId'
     */
    readonly recipientId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StateMachinePath'
     */
    readonly stateMachinePath: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CareProgram, CareProgram.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CareProgram.Props = keyof CareProgram.Props,
  > = $Osdk.Instance<CareProgram, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CareProgram.Props = keyof CareProgram.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CareProgram extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CareProgram';
  primaryKeyApiName: 'programId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CareProgram.ObjectSet;
    props: CareProgram.Props;
    linksType: CareProgram.Links;
    strictProps: CareProgram.StrictProps;
    requiredProps: 'programId';
    apiName: 'CareProgram';
    description: 'Definition of a care program cell (childcare, eldercare, chronic continuity, meal delivery, respite support) with state machine configuration.';
    displayName: 'Care Program';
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
      attestingProgram: $ObjectMetadata.Link<CareSessionAttestation, false>;
      enrollingProgram: $ObjectMetadata.Link<CareRecipient, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'programId';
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
       *   display name: 'AttestationId'
       */
      attestationId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'LastModified'
       */
      lastModified: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaturityLevel'
       */
      maturityLevel: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProgramId'
       */
      programId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProgramName'
       */
      programName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecipientId'
       */
      recipientId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StateMachinePath'
       */
      stateMachinePath: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CareProgram';
    status: 'ACTIVE';
    titleProperty: 'programId';
    type: 'object';
    visibility: undefined;
  };
}

export const CareProgram = {
  type: 'object',
  apiName: 'CareProgram',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'programId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CareProgram',
  },
} satisfies CareProgram & { internalDoNotUseMetadata: { rid: string } } as CareProgram;
