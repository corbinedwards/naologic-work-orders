import { Component, computed, input, InputSignal, signal, Signal, WritableSignal } from '@angular/core';
import { WorkCenterDocument } from '../shared/work-center-document.interface';
import { WorkOrderDocument } from '../shared/work-order-document.interface';
import { TimeScale } from '../shared/time-scale.enum';
import { WorkOrdersGridService } from './services/work-orders-grid.service';
import { WorkOrderComponent } from '../work-order/work-order.component';
import { WorkOrderPositionPipe } from './pipes/work-order-position.pipe';
import { InfiniteScrollDirective } from 'ngx-infinite-scroll';

@Component({
  selector: 'app-work-orders-grid',
  templateUrl: './work-orders-grid.component.html',
  styleUrls: ['./work-orders-grid.component.scss'],
  standalone: true,
  imports: [
    WorkOrderComponent,
    WorkOrderPositionPipe,
    InfiniteScrollDirective
  ],
  providers: [WorkOrdersGridService]
})
export class WorkOrdersGridComponent {
  public workCenters: InputSignal<WorkCenterDocument[]> = input.required<WorkCenterDocument[]>();
  public workOrders: InputSignal<WorkOrderDocument[]> = input.required<WorkOrderDocument[]>();
  public timeScale: InputSignal<TimeScale> = input.required<TimeScale>();

  public gridHeaders: Signal<string[]> = computed<string[]>(() =>
    this.workOrdersGridService.getHeaders(
      this.timeScale(),
      this.leftPages() + this.rightPages(),
      this.startDate()
    )
  );

  public startDate: Signal<Date> = computed<Date>(() =>
    this.workOrdersGridService.getStartDate(this.timeScale(), this.leftPages())
  );

  private readonly leftPages: WritableSignal<number> = signal<number>(0);
  private readonly rightPages: WritableSignal<number> = signal<number>(0);

  constructor(private readonly workOrdersGridService: WorkOrdersGridService) { }

  public onScrollRight(): void {
    console.log('scroll right');
    this.rightPages.update((currentPages: number) => currentPages + 1);
  }

  public onScrollLeft(): void {
    console.log('scroll left');
    this.leftPages.update((currentPages: number) => currentPages + 1);
  }
}
