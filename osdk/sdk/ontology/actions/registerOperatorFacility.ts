import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerOperatorFacility {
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
    facilityName: {
      displayName: 'FacilityName';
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
    gridConnectionCapacityMw: {
      displayName: 'GridConnectionCapacityMw';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    isDecommissioning: {
      displayName: 'IsDecommissioning';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    licenseExpiryDate: {
      displayName: 'LicenseExpiryDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reactorCount: {
      displayName: 'ReactorCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Registers a new SMR generation facility in the operator's compliance scope with license and capacity details.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly gridConnectionCapacityMw?: ActionParam.PrimitiveType<'double'> | null;

    readonly isDecommissioning?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly licenseExpiryDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly reactorCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new SMR generation facility in the operator's compliance scope with license and capacity details.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerOperatorFacility.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerOperatorFacility.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new SMR generation facility in the operator's compliance scope with license and capacity details.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} facilityName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [gridConnectionCapacityMw]
 * @param {ActionParam.PrimitiveType<"boolean">} [isDecommissioning]
 * @param {ActionParam.PrimitiveType<"timestamp">} licenseExpiryDate
 * @param {ActionParam.PrimitiveType<"integer">} reactorCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerOperatorFacility extends ActionDefinition<registerOperatorFacility.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerOperatorFacility';
    description: "Registers a new SMR generation facility in the operator's compliance scope with license and capacity details.";
    displayName: 'Register Operator Facility';
    modifiedEntities: {
      SmrOperatorFacility: {
        created: true;
        modified: false;
      };
    };
    parameters: registerOperatorFacility.ParamsDefinition;
    rid: 'ri.action.register-operator-facility';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-operator-facility';

    signatures: registerOperatorFacility.Signatures;
  };
  apiName: 'registerOperatorFacility';
  type: 'action';
  unsanitizedApiName: 'register-operator-facility';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerOperatorFacility: registerOperatorFacility = {
  apiName: 'registerOperatorFacility',
  type: 'action',
  unsanitizedApiName: 'register-operator-facility',
  osdkMetadata: $osdkMetadata,
};
