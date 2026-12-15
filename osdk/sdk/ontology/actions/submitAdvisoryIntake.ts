import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitAdvisoryIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isEscalated: {
      displayName: 'IsEscalated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operatorFacilityId: {
      displayName: 'OperatorFacilityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestCategory: {
      displayName: 'RequestCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submissionTimestamp: {
      displayName: 'SubmissionTimestamp';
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
    urgencyLevel: {
      displayName: 'UrgencyLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new advisory intake record and routes it to the SmrOpsAdvisor pipeline for compliance assessment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEscalated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operatorFacilityId: ActionParam.PrimitiveType<'string'>;

    readonly requestCategory: ActionParam.PrimitiveType<'string'>;

    readonly submissionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly urgencyLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new advisory intake record and routes it to the SmrOpsAdvisor pipeline for compliance assessment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitAdvisoryIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitAdvisoryIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new advisory intake record and routes it to the SmrOpsAdvisor pipeline for compliance assessment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEscalated]
 * @param {ActionParam.PrimitiveType<"string">} operatorFacilityId
 * @param {ActionParam.PrimitiveType<"string">} requestCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} submissionTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [urgencyLevel]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitAdvisoryIntake extends ActionDefinition<submitAdvisoryIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitAdvisoryIntake';
    description: 'Creates a new advisory intake record and routes it to the SmrOpsAdvisor pipeline for compliance assessment.';
    displayName: 'Submit Advisory Intake';
    modifiedEntities: {
      SmrAdvisoryIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: submitAdvisoryIntake.ParamsDefinition;
    rid: 'ri.action.submit-advisory-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-advisory-intake';

    signatures: submitAdvisoryIntake.Signatures;
  };
  apiName: 'submitAdvisoryIntake';
  type: 'action';
  unsanitizedApiName: 'submit-advisory-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitAdvisoryIntake: submitAdvisoryIntake = {
  apiName: 'submitAdvisoryIntake',
  type: 'action',
  unsanitizedApiName: 'submit-advisory-intake',
  osdkMetadata: $osdkMetadata,
};
