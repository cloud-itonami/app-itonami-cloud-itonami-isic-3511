import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SmrGovernorDecision } from './SmrGovernorDecision.js';
import type { SmrOperatorFacility } from './SmrOperatorFacility.js';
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

export namespace SmrAdvisoryIntake {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isEscalated'
    | 'operatorFacilityId'
    | 'requestCategory'
    | 'submissionTimestamp'
    | 'updatedAt'
    | 'urgencyLevel'
    | 'validationDigest';

  export interface Links {
    readonly facility: $SingleLinkAccessor<SmrOperatorFacility>;
    readonly governorDecisions: SmrGovernorDecision.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'IsEscalated'
     */
    readonly isEscalated: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorFacilityId'
     */
    readonly operatorFacilityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestCategory'
     */
    readonly requestCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmissionTimestamp'
     */
    readonly submissionTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UrgencyLevel'
     */
    readonly urgencyLevel: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SmrAdvisoryIntake, SmrAdvisoryIntake.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SmrAdvisoryIntake.Props = keyof SmrAdvisoryIntake.Props,
  > = $Osdk.Instance<SmrAdvisoryIntake, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SmrAdvisoryIntake.Props = keyof SmrAdvisoryIntake.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SmrAdvisoryIntake extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SmrAdvisoryIntake';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SmrAdvisoryIntake.ObjectSet;
    props: SmrAdvisoryIntake.Props;
    linksType: SmrAdvisoryIntake.Links;
    strictProps: SmrAdvisoryIntake.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SmrAdvisoryIntake';
    description: 'An incoming advisory request submitted to the SmrOpsAdvisor pipeline for compliance assessment.';
    displayName: 'SMR Advisory Intake';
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
      facility: $ObjectMetadata.Link<SmrOperatorFacility, false>;
      governorDecisions: $ObjectMetadata.Link<SmrGovernorDecision, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsEscalated'
       */
      isEscalated: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorFacilityId'
       */
      operatorFacilityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestCategory'
       */
      requestCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmissionTimestamp'
       */
      submissionTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UrgencyLevel'
       */
      urgencyLevel: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SmrAdvisoryIntake';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SmrAdvisoryIntake = {
  type: 'object',
  apiName: 'SmrAdvisoryIntake',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SmrAdvisoryIntake',
  },
} satisfies SmrAdvisoryIntake & { internalDoNotUseMetadata: { rid: string } } as SmrAdvisoryIntake;
