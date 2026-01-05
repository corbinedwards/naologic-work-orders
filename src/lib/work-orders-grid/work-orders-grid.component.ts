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
  public workCenters: InputSignal<WorkCenterDocument[]> = input.required<WorkCenterDocument[]>();
  public workOrders: InputSignal<WorkOrderDocument[]> = input.required<WorkOrderDocument[]>();
  public timeScale: InputSignal<TimeScale> = input.required<TimeScale>();

  public gridHeaders: Signal<string[]> = computed<string[]>(() =>
    this.workOrdersGridService.getHeaders(this.timeScale())
  );

  constructor(public readonly workOrdersGridService: WorkOrdersGridService) {}
}
