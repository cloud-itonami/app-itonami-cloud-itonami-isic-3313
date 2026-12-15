import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordComponentRework {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    componentIdentifier: {
      displayName: 'ComponentIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    costUnitPrice: {
      displayName: 'CostUnitPrice';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    performedAt: {
      displayName: 'PerformedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reworkType: {
      displayName: 'ReworkType';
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
   * Logs a component-level replacement, rework, or refurbishment event against an active repair work order.
   */
  export interface Params {
    readonly componentIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly costUnitPrice?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly performedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly reworkType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a component-level replacement, rework, or refurbishment event against an active repair work order.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordComponentRework.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordComponentRework.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a component-level replacement, rework, or refurbishment event against an active repair work order.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} componentIdentifier
 * @param {ActionParam.PrimitiveType<"double">} [costUnitPrice]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} performedAt
 * @param {ActionParam.PrimitiveType<"string">} reworkType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordComponentRework extends ActionDefinition<recordComponentRework.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordComponentRework';
    description: 'Logs a component-level replacement, rework, or refurbishment event against an active repair work order.';
    displayName: 'Record Component Rework';
    modifiedEntities: {
      ComponentReworkRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordComponentRework.ParamsDefinition;
    rid: 'ri.action.record-component-rework';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-component-rework';

    signatures: recordComponentRework.Signatures;
  };
  apiName: 'recordComponentRework';
  type: 'action';
  unsanitizedApiName: 'record-component-rework';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordComponentRework: recordComponentRework = {
  apiName: 'recordComponentRework',
  type: 'action',
  unsanitizedApiName: 'record-component-rework',
  osdkMetadata: $osdkMetadata,
};
