import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CareSessionAttestation } from './CareSessionAttestation.js';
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

export namespace SilenCareReview {
  export type PropertyKeys =
    | 'complianceFlag'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'qualityScore'
    | 'reviewerDid'
    | 'reviewId'
    | 'reviewNotes'
    | 'reviewTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly reviewedSessions: CareSessionAttestation.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ComplianceFlag'
     */
    readonly complianceFlag: $PropType['boolean'] | undefined;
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
     *   display name: 'QualityScore'
     */
    readonly qualityScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewerDid'
     */
    readonly reviewerDid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewId'
     */
    readonly reviewId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ReviewNotes'
     */
    readonly reviewNotes: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewTimestamp'
     */
    readonly reviewTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SilenCareReview, SilenCareReview.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SilenCareReview.Props = keyof SilenCareReview.Props,
  > = $Osdk.Instance<SilenCareReview, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SilenCareReview.Props = keyof SilenCareReview.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SilenCareReview extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SilenCareReview';
  primaryKeyApiName: 'reviewId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SilenCareReview.ObjectSet;
    props: SilenCareReview.Props;
    linksType: SilenCareReview.Links;
    strictProps: SilenCareReview.StrictProps;
    requiredProps: 'reviewId';
    apiName: 'SilenCareReview';
    description: 'Quality review record for care sessions conducted under silent observation protocols, ensuring no recording or surveillance occurs.';
    displayName: 'Silent Care Review';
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
      reviewedSessions: $ObjectMetadata.Link<CareSessionAttestation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'reviewId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ComplianceFlag'
       */
      complianceFlag: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'QualityScore'
       */
      qualityScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewerDid'
       */
      reviewerDid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewId'
       */
      reviewId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewNotes'
       */
      reviewNotes: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewTimestamp'
       */
      reviewTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.SilenCareReview';
    status: 'ACTIVE';
    titleProperty: 'reviewId';
    type: 'object';
    visibility: undefined;
  };
}

export const SilenCareReview = {
  type: 'object',
  apiName: 'SilenCareReview',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'reviewId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SilenCareReview',
  },
} satisfies SilenCareReview & { internalDoNotUseMetadata: { rid: string } } as SilenCareReview;
