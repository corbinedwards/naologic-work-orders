import { Component } from '@angular/core';
import { WorkOrdersGridComponent } from '../work-orders-grid/work-orders-grid.component';
import { NgSelectComponent } from '@ng-select/ng-select';
import { FormsModule } from '@angular/forms';
import { TimeScale } from '../shared/time-scale.enum';
import { WorkOrderDocument } from '../shared/work-order-document.interface';
import { WorkCenterDocument } from '../shared/work-center-document.interface';
import * as WorkOrders from '../shared/data/work-orders.json';
import * as WorkCenters from '../shared/data/work-centers.json';

interface TimeScaleOption {
  label: string;
  value: TimeScale;
}

@Component({
  selector: 'app-work-orders-container',
  templateUrl: './work-orders-container.component.html',
  styleUrl: './work-orders-container.component.scss',
  imports: [WorkOrdersGridComponent, NgSelectComponent, FormsModule],
  standalone: true,
})
export class WorkOrdersContainerComponent {
  selectedTimeScale: TimeScale = TimeScale.Month;
  timeScaleItems: TimeScaleOption[] = [
    { label: 'Day', value: TimeScale.Day },
    { label: 'Week', value: TimeScale.Week },
    { label: 'Month', value: TimeScale.Month },
  ];
  workCenters: WorkCenterDocument[] = JSON.parse(JSON.stringify((WorkCenters as any).default));
  workOrders: WorkOrderDocument[] = JSON.parse(JSON.stringify((WorkOrders as any).default));
}
