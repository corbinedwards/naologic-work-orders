import { Component, input, InputSignal } from "@angular/core";
import { WorkOrderDocument } from "../shared/work-order-document.interface";
import { WorkOrderPositionStyle } from "../shared/work-order-position-style.interface";
import { NgStyle } from "@angular/common";
import { WorkOrderStatusPipe } from "./pipes/work-order-status.pipe";

@Component({
  selector: "app-work-order",
  templateUrl: "./work-order.component.html",
  styleUrls: ["./work-order.component.scss"],
  imports: [NgStyle, WorkOrderStatusPipe],
  standalone: true
})
export class WorkOrderComponent {
  workOrder: InputSignal<WorkOrderDocument> = input.required<WorkOrderDocument>();
  positionStyle: InputSignal<WorkOrderPositionStyle> = input.required<WorkOrderPositionStyle>();
}