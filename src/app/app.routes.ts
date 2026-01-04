import { Routes } from '@angular/router';
import { WorkOrdersContainerComponent } from '../lib/work-orders-container/work-orders-container.component';

export const routes: Routes = [{
    title: 'Work Orders',
    path: '',
    component: WorkOrdersContainerComponent
}];
