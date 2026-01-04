import { Component, computed, signal } from "@angular/core";
import { WorkCenterDocument } from "../shared/work-center-document.interface";
import { WorkOrderDocument } from "../shared/work-order-document.interface";
import { addMonths, startOfMonth, endOfMonth, differenceInDays, format } from 'date-fns';
import { NgStyle } from "@angular/common";

@Component({
    selector: "app-work-orders-grid",
    templateUrl: "./work-orders-grid.component.html",
    styleUrls: ["./work-orders-grid.component.scss"],
    standalone: true,
    imports: [
        NgStyle
    ]
})
export class WorkOrdersGridComponent {
  readonly workCenters: WorkCenterDocument[] = [
    { 
      docId: 'wc1',
      docType: 'workCenter',
      data: {
          name: 'Assembly Line A'
      }
    },
    { 
      docId: 'wc2', 
      docType: 'workCenter', 
      data: { 
          name: 'CNC Machining' 
      } 
    }
  ];

  readonly workOrders: WorkOrderDocument[] = [
    { 
      docId: '1',
      docType: 'workOrder',
      data: {
          name: 'WO-101',
          workCenterId: 'wc1',
          status: 'in-progress',
          startDate: new Date(2026, 0, 5).toISOString(), 
          endDate: new Date(2026, 0, 15).toISOString()
      }
    },
    { 
      docId: '2', 
      docType: 'workOrder',
      data: { 
          name: 'WO-102', 
          workCenterId: 'wc2',
          status: 'open',
          startDate: new Date(2026, 0, 20).toISOString(), 
          endDate: new Date(2026, 1, 10).toISOString()
      }
    }
  ];

  readonly pixelsPerDay = 30; // Adjust for zoom level

  // Generate the month headers
  monthHeaders = computed(() => {
    return Array.from({ length: 8 }).map((_, i) => {
      const currentMonth: Date = addMonths(this.startingDate, i);
      return {
        name: format(currentMonth, 'MMMM yyyy'),
        days: differenceInDays(endOfMonth(currentMonth), startOfMonth(currentMonth)) + 1
      };
    });
  });

  calculatePosition(order: WorkOrderDocument) {
    const startOffset = differenceInDays(order.data.startDate, this.startingDate);
    const duration = differenceInDays(order.data.endDate, order.data.startDate);

    return {
      'left': `${startOffset * this.pixelsPerDay}px`,
      'width': `${duration * this.pixelsPerDay}px`
    };
  }

  private readonly startingDate: Date = addMonths(startOfMonth(new Date()), -1);
  
}