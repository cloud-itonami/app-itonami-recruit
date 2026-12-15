import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishJobPosting {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    collectionTarget: {
      displayName: 'CollectionTarget';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    corporateDid: {
      displayName: 'CorporateDid';
      multiplicity: false;
      nullable: false;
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    planId: {
      displayName: 'PlanId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    postingId: {
      displayName: 'PostingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    title: {
      displayName: 'Title';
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
   * Write a job posting to the DID-anchored collection, only permitted when a :ready cell-plan exists.
   */
  export interface Params {
    readonly collectionTarget: ActionParam.PrimitiveType<'string'>;

    readonly corporateDid: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly planId?: ActionParam.PrimitiveType<'string'> | null;

    readonly postingId: ActionParam.PrimitiveType<'string'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Write a job posting to the DID-anchored collection, only permitted when a :ready cell-plan exists.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishJobPosting.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishJobPosting.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Write a job posting to the DID-anchored collection, only permitted when a :ready cell-plan exists.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} collectionTarget
 * @param {ActionParam.PrimitiveType<"string">} corporateDid
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"string">} [planId]
 * @param {ActionParam.PrimitiveType<"string">} postingId
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishJobPosting extends ActionDefinition<publishJobPosting.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishJobPosting';
    description: 'Write a job posting to the DID-anchored collection, only permitted when a :ready cell-plan exists.';
    displayName: 'Publish Job Posting';
    modifiedEntities: {
      JobPosting: {
        created: true;
        modified: false;
      };
    };
    parameters: publishJobPosting.ParamsDefinition;
    rid: 'ri.action.publish-job-posting';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-job-posting';

    signatures: publishJobPosting.Signatures;
  };
  apiName: 'publishJobPosting';
  type: 'action';
  unsanitizedApiName: 'publish-job-posting';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishJobPosting: publishJobPosting = {
  apiName: 'publishJobPosting',
  type: 'action',
  unsanitizedApiName: 'publish-job-posting',
  osdkMetadata: $osdkMetadata,
};
