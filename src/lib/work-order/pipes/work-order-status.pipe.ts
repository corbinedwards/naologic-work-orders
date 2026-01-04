import { Pipe, PipeTransform } from '@angular/core';
import { WorkOrderStatus } from '../../shared/work-order-document.interface';

@Pipe({
  name: 'workOrderStatusPipe',
})
export class WorkOrderStatusPipe implements PipeTransform {
  transform(status: WorkOrderStatus): string {
    switch (status) {
      case 'open':
        return 'Open';
      case 'in-progress':
        return 'In Progress';
      case 'complete':
        return 'Complete';
      case 'blocked':
        return 'Blocked';
      default:
        return 'Unknown Status';
    }
  }
}
