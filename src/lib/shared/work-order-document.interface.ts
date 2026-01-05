export interface WorkOrderDocument {
  docId: string;
  docType: 'workOrder';
  data: {
    name: string;
    workCenterId: string;           // References WorkCenterDocument.docId
    status: WorkOrderStatus;
    startDate: string;              // ISO format (e.g., "2025-01-15")
    endDate: string;                // ISO format
  };
}

// @upgrade: Probably would make this an enum in the future instead of relying on string literals
export type WorkOrderStatus = 'open' | 'in-progress' | 'complete' | 'blocked';