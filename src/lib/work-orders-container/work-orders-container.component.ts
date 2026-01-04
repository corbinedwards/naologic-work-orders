import { Component } from "@angular/core";
import { WorkOrdersGridComponent } from "../work-orders-grid/work-orders-grid.component";
import { NgSelectComponent } from '@ng-select/ng-select';
import { FormsModule } from "@angular/forms";
import { TimeScale } from "../shared/time-scale.enum";

interface TimeScaleOption {
    label: string;
    value: TimeScale;
}

@Component({
    selector: 'app-work-orders-container',
    templateUrl: './work-orders-container.component.html',
    styleUrl: './work-orders-container.component.scss',
    imports: [
        WorkOrdersGridComponent,
        NgSelectComponent,
        FormsModule
    ],
    standalone: true
})
export class WorkOrdersContainerComponent {
    selectedTimeScale: TimeScale = TimeScale.Month;
    timeScaleItems: TimeScaleOption[] = [
        { label: 'Day', value: TimeScale.Day },
        { label: 'Week', value: TimeScale.Week },
        { label: 'Month', value: TimeScale.Month }
    ];
}