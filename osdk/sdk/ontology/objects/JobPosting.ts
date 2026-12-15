import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CellPlan } from './CellPlan.js';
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

export namespace JobPosting {
  export type PropertyKeys =
    | 'collectionTarget'
    | 'corporateDid'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPublished'
    | 'planId'
    | 'postingId'
    | 'title'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly authorizingPlan: $SingleLinkAccessor<CellPlan>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CollectionTarget'
     */
    readonly collectionTarget: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CorporateDid'
     */
    readonly corporateDid: $PropType['string'] | undefined;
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
     *   display name: 'IsPublished'
     */
    readonly isPublished: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlanId'
     */
    readonly planId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PostingId'
     */
    readonly postingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Title'
     */
    readonly title: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<JobPosting, JobPosting.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof JobPosting.Props = keyof JobPosting.Props,
  > = $Osdk.Instance<JobPosting, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof JobPosting.Props = keyof JobPosting.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface JobPosting extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'JobPosting';
  primaryKeyApiName: 'postingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: JobPosting.ObjectSet;
    props: JobPosting.Props;
    linksType: JobPosting.Links;
    strictProps: JobPosting.StrictProps;
    requiredProps: 'postingId';
    apiName: 'JobPosting';
    description: 'A recruitment posting that is anchored to a corporate DID and eligible for write only through a ready cell-plan.';
    displayName: 'Job Posting';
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
      authorizingPlan: $ObjectMetadata.Link<CellPlan, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'postingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CollectionTarget'
       */
      collectionTarget: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CorporateDid'
       */
      corporateDid: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsPublished'
       */
      isPublished: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlanId'
       */
      planId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PostingId'
       */
      postingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Title'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.JobPosting';
    status: 'ACTIVE';
    titleProperty: 'postingId';
    type: 'object';
    visibility: undefined;
  };
}

export const JobPosting = {
  type: 'object',
  apiName: 'JobPosting',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'postingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.JobPosting',
  },
} satisfies JobPosting & { internalDoNotUseMetadata: { rid: string } } as JobPosting;
