import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-3511 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSmrAdvisoryIntake = defineObject({
  apiName: "SmrAdvisoryIntake",
  displayName: "SMR Advisory Intake",
  pluralDisplayName: "SMR Advisory Intakes",
  description: "An incoming advisory request submitted to the SmrOpsAdvisor pipeline for compliance assessment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    submissionTimestamp: ts(),
    requestCategory: str(),
    operatorFacilityId: str(),
    urgencyLevel: int(),
    isEscalated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSmrGovernorDecision = defineObject({
  apiName: "SmrGovernorDecision",
  displayName: "SMR Governor Decision",
  pluralDisplayName: "SMR Governor Decisions",
  description: "A decision record produced by the SmrOperationsGovernor after evaluating an advisory intake.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionTimestamp: ts(),
    decisionOutcome: str(),
    governorRationale: str(),
    confidenceScore: dbl(),
    requiresHumanApproval: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSmrAuditLedgerEntry = defineObject({
  apiName: "SmrAuditLedgerEntry",
  displayName: "SMR Audit Ledger Entry",
  pluralDisplayName: "SMR Audit Ledger Entrys",
  description: "An append-only audit record capturing state transitions and actions in the SMR operations pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryTimestamp: ts(),
    phaseName: str(),
    actorIdentity: str(),
    payloadHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSmrRegulatoryFiling = defineObject({
  apiName: "SmrRegulatoryFiling",
  displayName: "SMR Regulatory Filing",
  pluralDisplayName: "SMR Regulatory Filings",
  description: "A regulatory filing or compliance document generated from governor-approved decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filingTimestamp: ts(),
    filingType: str(),
    regulatoryBody: str(),
    submissionStatus: str(),
    deadlineDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSmrOperatorFacility = defineObject({
  apiName: "SmrOperatorFacility",
  displayName: "SMR Operator Facility",
  pluralDisplayName: "SMR Operator Facilitys",
  description: "A registered Small Modular Reactor generation facility under the operator's compliance scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityName: str(),
    licenseExpiryDate: ts(),
    reactorCount: int(),
    isDecommissioning: bool(),
    gridConnectionCapacityMw: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSmrCompliancePhase = defineObject({
  apiName: "SmrCompliancePhase",
  displayName: "SMR Compliance Phase",
  pluralDisplayName: "SMR Compliance Phases",
  description: "A named phase in the SmrOpsAdvisor StateGraph pipeline (intake, advise, govern, decide, commit, hold).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    isTerminal: bool(),
    entryCondition: str(),
    exitCondition: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAdvisoryIntakeToGovernorDecision = defineLink({
  apiName: "advisoryIntakeToGovernorDecision",
  one: {
    object: objSmrAdvisoryIntake,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSmrGovernorDecision,
    metadata: {
      apiName: "sourceIntake",
      displayName: "sourceIntake",
      pluralDisplayName: "sourceIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionToAuditLedgerEntry = defineLink({
  apiName: "governorDecisionToAuditLedgerEntry",
  one: {
    object: objSmrGovernorDecision,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSmrAuditLedgerEntry,
    metadata: {
      apiName: "triggeringDecision",
      displayName: "triggeringDecision",
      pluralDisplayName: "triggeringDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionToRegulatoryFiling = defineLink({
  apiName: "governorDecisionToRegulatoryFiling",
  one: {
    object: objSmrGovernorDecision,
    metadata: {
      apiName: "regulatoryFilings",
      displayName: "regulatoryFilings",
      pluralDisplayName: "regulatoryFilings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSmrRegulatoryFiling,
    metadata: {
      apiName: "sourceDecision",
      displayName: "sourceDecision",
      pluralDisplayName: "sourceDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorFacilityToAdvisoryIntake = defineLink({
  apiName: "operatorFacilityToAdvisoryIntake",
  one: {
    object: objSmrOperatorFacility,
    metadata: {
      apiName: "advisoryIntakes",
      displayName: "advisoryIntakes",
      pluralDisplayName: "advisoryIntakes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSmrAdvisoryIntake,
    metadata: {
      apiName: "facility",
      displayName: "facility",
      pluralDisplayName: "facility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCompliancePhaseToAuditLedgerEntry = defineLink({
  apiName: "compliancePhaseToAuditLedgerEntry",
  one: {
    object: objSmrCompliancePhase,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSmrAuditLedgerEntry,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitAdvisoryIntake = defineCreateObjectAction({
  objectType: objSmrAdvisoryIntake,
  apiName: "submit-advisory-intake",
  displayName: "Submit Advisory Intake",
  description: "Creates a new advisory intake record and routes it to the SmrOpsAdvisor pipeline for compliance assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    submissionTimestamp: reqTs(),
    requestCategory: reqStr(),
    operatorFacilityId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGovernorDecision = defineCreateObjectAction({
  objectType: objSmrGovernorDecision,
  apiName: "render-governor-decision",
  displayName: "Render Governor Decision",
  description: "Produces a governor decision record after evaluating an advisory intake, applying SmrOperationsGovernor rules and confidence thresholds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionTimestamp: reqTs(),
    decisionOutcome: reqStr(),
    governorRationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objSmrAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable, hash-verified entry to the append-only audit ledger capturing a pipeline state transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryTimestamp: reqTs(),
    phaseName: reqStr(),
    actorIdentity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateRegulatoryFiling = defineCreateObjectAction({
  objectType: objSmrRegulatoryFiling,
  apiName: "generate-regulatory-filing",
  displayName: "Generate Regulatory Filing",
  description: "Generates a regulatory filing document from a governor-approved decision, populating the filing type, regulatory body, and deadline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filingTimestamp: reqTs(),
    filingType: reqStr(),
    regulatoryBody: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterOperatorFacility = defineCreateObjectAction({
  objectType: objSmrOperatorFacility,
  apiName: "register-operator-facility",
  displayName: "Register Operator Facility",
  description: "Registers a new SMR generation facility in the operator's compliance scope with license and capacity details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    facilityName: reqStr(),
    licenseExpiryDate: reqTs(),
    reactorCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDefineCompliancePhase = defineCreateObjectAction({
  objectType: objSmrCompliancePhase,
  apiName: "define-compliance-phase",
  displayName: "Define Compliance Phase",
  description: "Defines or updates a named phase in the SmrOpsAdvisor StateGraph pipeline with entry and exit conditions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    isTerminal: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
