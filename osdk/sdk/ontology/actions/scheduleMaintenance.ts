import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleMaintenance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedDate: {
      displayName: 'CompletedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isUrgent: {
      displayName: 'IsUrgent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maintenanceType: {
      displayName: 'MaintenanceType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scheduleCode: {
      displayName: 'ScheduleCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledDate: {
      displayName: 'ScheduledDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    technicianNotes: {
      displayName: 'TechnicianNotes';
      multiplicity: false;
      nullable: true;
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
   * Create a new maintenance schedule entry for a piece of plant equipment, specifying type, planned date, and urgency.
   */
  export interface Params {
    readonly completedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isUrgent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maintenanceType?: ActionParam.PrimitiveType<'string'> | null;

    readonly scheduleCode: ActionParam.PrimitiveType<'string'>;

    readonly scheduledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly technicianNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new maintenance schedule entry for a piece of plant equipment, specifying type, planned date, and urgency.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleMaintenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleMaintenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new maintenance schedule entry for a piece of plant equipment, specifying type, planned date, and urgency.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} completedDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isUrgent]
 * @param {ActionParam.PrimitiveType<"string">} [maintenanceType]
 * @param {ActionParam.PrimitiveType<"string">} scheduleCode
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDate
 * @param {ActionParam.PrimitiveType<"string">} [technicianNotes]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleMaintenance extends ActionDefinition<scheduleMaintenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleMaintenance';
    description: 'Create a new maintenance schedule entry for a piece of plant equipment, specifying type, planned date, and urgency.';
    displayName: 'Schedule Maintenance';
    modifiedEntities: {
      MaintenanceSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleMaintenance.ParamsDefinition;
    rid: 'ri.action.schedule-maintenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-maintenance';

    signatures: scheduleMaintenance.Signatures;
  };
  apiName: 'scheduleMaintenance';
  type: 'action';
  unsanitizedApiName: 'schedule-maintenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleMaintenance: scheduleMaintenance = {
  apiName: 'scheduleMaintenance',
  type: 'action',
  unsanitizedApiName: 'schedule-maintenance',
  osdkMetadata: $osdkMetadata,
};
