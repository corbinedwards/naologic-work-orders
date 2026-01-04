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

  // Signals for state
  workCenters = signal<WorkCenterDocument[]>([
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
  ]);

  workOrders = signal<WorkOrderDocument[]>([
    { 
        docId: '1',
        docType: 'workOrder',
        data: {
            name: 'WO-101',
            workCenterId: 'wc1',
            status: 'in-progress',
            startDate: new Date(2024, 0, 5).toISOString(), 
            endDate: new Date(2024, 0, 15).toISOString()
        }
    },
    { 
        docId: '2', 
        docType: 'workOrder',
        data: { 
            name: 'WO-102', 
            workCenterId: 'wc2',
            status: 'open',
            startDate: new Date(2024, 0, 20).toISOString(), 
            endDate: new Date(2024, 1, 10).toISOString()
        }
    }
  ]);

  startDate = signal(startOfMonth(new Date(2024, 0, 1)));
  pixelsPerDay = 30; // Adjust for zoom level

  // Generate the month headers
  months = computed(() => {
    return Array.from({ length: 6 }).map((_, i) => {
      const date = addMonths(this.startDate(), i);
      return {
        name: format(date, 'MMMM yyyy'),
        days: differenceInDays(endOfMonth(date), startOfMonth(date)) + 1
      };
    });
  });

  calculatePosition(order: WorkOrderDocument) {
    const startOffset = differenceInDays(order.data.startDate, this.startDate());
    const duration = differenceInDays(order.data.endDate, order.data.startDate);

    return {
      'left': `${startOffset * this.pixelsPerDay}px`,
      'width': `${duration * this.pixelsPerDay}px`
    };
  }
}