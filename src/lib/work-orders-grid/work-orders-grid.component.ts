import { Component, computed, input, InputSignal, Signal } from '@angular/core';
import { WorkCenterDocument } from '../shared/work-center-document.interface';
import { WorkOrderDocument } from '../shared/work-order-document.interface';
import { TimeScale } from '../shared/time-scale.enum';
import { WorkOrdersGridService } from './services/work-orders-grid.service';
import { WorkOrderComponent } from '../work-order/work-order.component';
import { WorkOrderPositionPipe } from './pipes/work-order-position.pipe';

@Component({
  selector: 'app-work-orders-grid',
  templateUrl: './work-orders-grid.component.html',
  styleUrls: ['./work-orders-grid.component.scss'],
  standalone: true,
  imports: [WorkOrderComponent, WorkOrderPositionPipe],
  providers: [WorkOrdersGridService]
})
export class WorkOrdersGridComponent {
  public timeScale: InputSignal<TimeScale> = input.required<TimeScale>();

  public gridHeaders: Signal<string[]> = computed<string[]>(() =>
    this.workOrdersGridService.getHeaders(this.timeScale())
  );

  public readonly workCenters: WorkCenterDocument[] = [
    {
      docId: 'wc1',
      docType: 'workCenter',
      data: {
        name: 'Assembly Line A',
      },
    },
    {
      docId: 'wc2',
      docType: 'workCenter',
      data: {
        name: 'CNC Machining',
      },
    },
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
        endDate: new Date(2026, 0, 15).toISOString(),
      },
    },
    {
      docId: '2',
      docType: 'workOrder',
      data: {
        name: 'WO-102',
        workCenterId: 'wc2',
        status: 'open',
        startDate: new Date(2026, 0, 20).toISOString(),
        endDate: new Date(2026, 1, 10).toISOString(),
      },
    },
  ];

  constructor(public readonly workOrdersGridService: WorkOrdersGridService) {}
}
