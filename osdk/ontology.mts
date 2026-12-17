import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objRepairWorkOrder = defineObject({
  apiName: "RepairWorkOrder",
  displayName: "Repair Work Order",
  pluralDisplayName: "Repair Work Orders",
  description: "A tracked repair job for electronic or optical equipment, encompassing diagnosis, rework, and post-repair calibration phases.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentDesignation: str(),
    faultDescription: str(),
    priorityLevel: int(),
    openedAt: ts(),
    isCalibrationRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDiagnosticInstrument = defineObject({
  apiName: "DiagnosticInstrument",
  displayName: "Diagnostic Instrument",
  pluralDisplayName: "Diagnostic Instruments",
  description: "A test or measurement instrument used during the diagnostic phase of repair operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    instrumentModel: str(),
    calibrationExpiry: ts(),
    accuracyClass: str(),
    lastVerificationDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCalibrationCertificate = defineObject({
  apiName: "CalibrationCertificate",
  displayName: "Calibration Certificate",
  pluralDisplayName: "Calibration Certificates",
  description: "A certification record attesting that repaired equipment meets specified calibration tolerances.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificateNumber: str(),
    issuedAt: ts(),
    toleranceDeviation: dbl(),
    isCertified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComponentReworkRecord = defineObject({
  apiName: "ComponentReworkRecord",
  displayName: "Component Rework Record",
  pluralDisplayName: "Component Rework Records",
  description: "A record of component-level replacement, rework, or refurbishment performed during repair.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentIdentifier: str(),
    reworkType: str(),
    performedAt: ts(),
    costUnitPrice: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepairAuditLedgerEntry = defineObject({
  apiName: "RepairAuditLedgerEntry",
  displayName: "Repair Audit Ledger Entry",
  pluralDisplayName: "Repair Audit Ledger Entrys",
  description: "An append-only immutable entry in the repair audit ledger recording state transitions and governance decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ledgerSequence: int(),
    eventDescription: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepairOperatorProfile = defineObject({
  apiName: "RepairOperatorProfile",
  displayName: "Repair Operator Profile",
  pluralDisplayName: "Repair Operator Profiles",
  description: "A qualified operator profile governing which repair and calibration actions they are authorized to perform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    certificationLevel: int(),
    authorizedEquipmentClasses: str(),
    profileActivatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRepairWorkOrderHasDiagnosticInstrument = defineLink({
  apiName: "repairWorkOrderHasDiagnosticInstrument",
  one: {
    object: objRepairWorkOrder,
    metadata: {
      apiName: "diagnosticInstruments",
      displayName: "diagnosticInstruments",
      pluralDisplayName: "diagnosticInstruments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDiagnosticInstrument,
    metadata: {
      apiName: "repairWorkOrders",
      displayName: "repairWorkOrders",
      pluralDisplayName: "repairWorkOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRepairWorkOrderHasComponentRework = defineLink({
  apiName: "repairWorkOrderHasComponentRework",
  one: {
    object: objRepairWorkOrder,
    metadata: {
      apiName: "componentReworkRecords",
      displayName: "componentReworkRecords",
      pluralDisplayName: "componentReworkRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComponentReworkRecord,
    metadata: {
      apiName: "repairWorkOrders",
      displayName: "repairWorkOrders",
      pluralDisplayName: "repairWorkOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRepairWorkOrderHasCalibrationCertificate = defineLink({
  apiName: "repairWorkOrderHasCalibrationCertificate",
  one: {
    object: objRepairWorkOrder,
    metadata: {
      apiName: "calibrationCertificates",
      displayName: "calibrationCertificates",
      pluralDisplayName: "calibrationCertificates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCalibrationCertificate,
    metadata: {
      apiName: "repairWorkOrders",
      displayName: "repairWorkOrders",
      pluralDisplayName: "repairWorkOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRepairWorkOrderHasAuditLedgerEntries = defineLink({
  apiName: "repairWorkOrderHasAuditLedgerEntries",
  one: {
    object: objRepairWorkOrder,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairAuditLedgerEntry,
    metadata: {
      apiName: "repairWorkOrders",
      displayName: "repairWorkOrders",
      pluralDisplayName: "repairWorkOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRepairOperatorProfileOperatesRepairWorkOrder = defineLink({
  apiName: "repairOperatorProfileOperatesRepairWorkOrder",
  one: {
    object: objRepairOperatorProfile,
    metadata: {
      apiName: "operatedWorkOrders",
      displayName: "operatedWorkOrders",
      pluralDisplayName: "operatedWorkOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairWorkOrder,
    metadata: {
      apiName: "operatorProfiles",
      displayName: "operatorProfiles",
      pluralDisplayName: "operatorProfiles",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionOpenRepairWorkOrder = defineCreateObjectAction({
  objectType: objRepairWorkOrder,
  apiName: "open-repair-work-order",
  displayName: "Open Repair Work Order",
  description: "Creates a new repair work order for electronic or optical equipment, initializing the diagnostic phase and assigning priority.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    equipmentDesignation: reqStr(),
    faultDescription: reqStr(),
    priorityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueCalibrationCertificate = defineCreateObjectAction({
  objectType: objCalibrationCertificate,
  apiName: "issue-calibration-certificate",
  displayName: "Issue Calibration Certificate",
  description: "Issues a calibration certificate after post-repair metrological verification passes tolerance thresholds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificateNumber: reqStr(),
    issuedAt: reqTs(),
    toleranceDeviation: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordComponentRework = defineCreateObjectAction({
  objectType: objComponentReworkRecord,
  apiName: "record-component-rework",
  displayName: "Record Component Rework",
  description: "Logs a component-level replacement, rework, or refurbishment event against an active repair work order.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentIdentifier: reqStr(),
    reworkType: reqStr(),
    performedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objRepairAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable entry to the append-only audit ledger recording a governance or state-transition event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ledgerSequence: reqInt(),
    eventDescription: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateOperatorProfile = defineCreateObjectAction({
  objectType: objRepairOperatorProfile,
  apiName: "activate-operator-profile",
  displayName: "Activate Operator Profile",
  description: "Activates a qualified operator profile, granting authorization to perform repair and calibration actions on eligible equipment classes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    certificationLevel: reqInt(),
    authorizedEquipmentClasses: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
