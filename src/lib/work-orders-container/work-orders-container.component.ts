import { Component } from "@angular/core";
import { WorkOrdersGridComponent } from "../work-orders-grid/work-orders-grid.component";

@Component({
    selector: 'app-work-orders-container',
    templateUrl: './work-orders-container.component.html',
    styleUrl: './work-orders-container.component.scss',
    imports: [WorkOrdersGridComponent],
    standalone: true
})
export class WorkOrdersContainerComponent {

}