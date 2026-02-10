import { Pipe, PipeTransform } from '@angular/core';
import { WorkOrdersGridService } from '../services/work-orders-grid.service';
import { WorkOrderDocument } from '../../shared/work-order-document.interface';
import { TimeScale } from '../../shared/time-scale.enum';
import { WorkOrderPositionStyle } from '../../shared/work-order-position-style.interface';

@Pipe({
  name: 'workOrderPositionPipe',
})
export class WorkOrderPositionPipe implements PipeTransform {
  constructor(private readonly workOrdersGridService: WorkOrdersGridService) { }

  transform(value: WorkOrderDocument, timeScale: TimeScale, leftPages: number): WorkOrderPositionStyle {
    return this.workOrdersGridService.calculatePosition(value, timeScale, leftPages);
  }
}
