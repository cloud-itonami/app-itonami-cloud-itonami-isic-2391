import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace quarantineRawMaterialLot {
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
    isQuarantined: {
      displayName: 'IsQuarantined';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lotCode: {
      displayName: 'LotCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    materialType: {
      displayName: 'MaterialType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    purityPercent: {
      displayName: 'PurityPercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    quantityKg: {
      displayName: 'QuantityKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    receivedAt: {
      displayName: 'ReceivedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Place a raw material lot under quality quarantine pending further testing or supplier verification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isQuarantined?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lotCode: ActionParam.PrimitiveType<'string'>;

    readonly materialType: ActionParam.PrimitiveType<'string'>;

    readonly purityPercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly quantityKg: ActionParam.PrimitiveType<'double'>;

    readonly receivedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Place a raw material lot under quality quarantine pending further testing or supplier verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: quarantineRawMaterialLot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<quarantineRawMaterialLot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Place a raw material lot under quality quarantine pending further testing or supplier verification.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isQuarantined]
 * @param {ActionParam.PrimitiveType<"string">} lotCode
 * @param {ActionParam.PrimitiveType<"string">} materialType
 * @param {ActionParam.PrimitiveType<"double">} [purityPercent]
 * @param {ActionParam.PrimitiveType<"double">} quantityKg
 * @param {ActionParam.PrimitiveType<"timestamp">} [receivedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface quarantineRawMaterialLot extends ActionDefinition<quarantineRawMaterialLot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'quarantineRawMaterialLot';
    description: 'Place a raw material lot under quality quarantine pending further testing or supplier verification.';
    displayName: 'Quarantine Raw Material Lot';
    modifiedEntities: {
      RawMaterialLot: {
        created: true;
        modified: false;
      };
    };
    parameters: quarantineRawMaterialLot.ParamsDefinition;
    rid: 'ri.action.quarantine-raw-material-lot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'quarantine-raw-material-lot';

    signatures: quarantineRawMaterialLot.Signatures;
  };
  apiName: 'quarantineRawMaterialLot';
  type: 'action';
  unsanitizedApiName: 'quarantine-raw-material-lot';
  osdkMetadata: typeof $osdkMetadata;
}

export const quarantineRawMaterialLot: quarantineRawMaterialLot = {
  apiName: 'quarantineRawMaterialLot',
  type: 'action',
  unsanitizedApiName: 'quarantine-raw-material-lot',
  osdkMetadata: $osdkMetadata,
};
