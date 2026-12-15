export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3313" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-331-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.electronicopticalrepairops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3313" as const;
export const ONTOLOGY_DISPLAY_NAME = "Electronic & Optical Equipment Repair Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 3313 community repair operations covering diagnostic instruments, calibration certification, component-level rework, and append-only repair audit records." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/electronic-optical-repair-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RepairWorkOrder": "entityId",
  "DiagnosticInstrument": "entityId",
  "CalibrationCertificate": "entityId",
  "ComponentReworkRecord": "entityId",
  "RepairAuditLedgerEntry": "entityId",
  "RepairOperatorProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "open-repair-work-order": {
    "objectType": "RepairWorkOrder",
    "primaryKey": "entityId"
  },
  "issue-calibration-certificate": {
    "objectType": "CalibrationCertificate",
    "primaryKey": "entityId"
  },
  "record-component-rework": {
    "objectType": "ComponentReworkRecord",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "RepairAuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "activate-operator-profile": {
    "objectType": "RepairOperatorProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
