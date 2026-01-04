import { Component, computed, input, InputSignal, OnInit, Signal } from "@angular/core";
import { WorkCenterDocument } from "../shared/work-center-document.interface";
import { WorkOrderDocument } from "../shared/work-order-document.interface";
import { addMonths, startOfMonth, differenceInDays } from 'date-fns';
import { NgStyle } from "@angular/common";
import { TimeScale } from "../shared/time-scale.enum";
import { WorkOrdersGridService } from "./services/work-orders-grid.service";

@Component({
    selector: "app-work-orders-grid",
    templateUrl: "./work-orders-grid.component.html",
    styleUrls: ["./work-orders-grid.component.scss"],
    standalone: true,
    imports: [NgStyle],
    providers: [WorkOrdersGridService]
})
export class WorkOrdersGridComponent {
  public timeScale: InputSignal<TimeScale> = input.required<TimeScale>();

  public gridHeaders: Signal<string[]> = computed<string[]>(() => this.workOrdersGridService.getHeaders(this.timeScale()));

  public readonly workCenters: WorkCenterDocument[] = [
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

  public readonly workOrders: WorkOrderDocument[] = [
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

  calculatePosition(order: WorkOrderDocument) {
    const pixelsPerDay = Math.ceil(this.columnWidth / 30); // Assuming 30 days in a month for simplicity
    const startOffset = differenceInDays(order.data.startDate, this.startingDate) * pixelsPerDay;
    const duration = differenceInDays(order.data.endDate, order.data.startDate) * pixelsPerDay;

    return {
      'left': `${startOffset}px`,
      'width': `${duration}px`
    };
  }

  private readonly columnWidth = 113; // Adjust for zoom level
  private readonly startingDate: Date = addMonths(startOfMonth(new Date()), -1);
  
  constructor(private readonly workOrdersGridService: WorkOrdersGridService) {}
}