import { Injectable } from '@angular/core';
import { TimeScale } from '../../shared/time-scale.enum';
import {
  addDays,
  addMonths,
  addWeeks,
  differenceInDays,
  endOfWeek,
  format,
  startOfMonth,
  startOfWeek,
} from 'date-fns';
import { WorkOrderDocument } from '../../shared/work-order-document.interface';
import { WorkOrderPositionStyle } from '../../shared/work-order-position-style.interface';

@Injectable()
export class WorkOrdersGridService {
  getHeaders(timeScale: TimeScale, currentHeaders?: string[]): string[] {
    const headers: string[] = currentHeaders && currentHeaders.length > 0 ? currentHeaders : [];
    const DAY_RANGE: number = 30;
    const WEEK_RANGE: number = 8;
    const MONTH_RANGE: number = 8;
    let startingDate: Date = this.getStartDate(timeScale);

    switch (timeScale) {
      case TimeScale.Day:
        for (let i = 0; i < DAY_RANGE; i++) {
          const currentDay: Date = addDays(startingDate, i);
          headers.push(format(currentDay, 'MMM dd'));
        }
        break;
      case TimeScale.Week:
        for (let i = 0; i < WEEK_RANGE; i++) {
          const currentWeekStart: Date = addWeeks(startingDate, i);
          const currentWeekEnd: Date = endOfWeek(currentWeekStart);
          headers.push(
            `${format(currentWeekStart, 'MMM dd')} - ${format(currentWeekEnd, 'MMM dd')}`
          );
        }
        break;
      case TimeScale.Month:
        for (let i = 0; i < MONTH_RANGE; i++) {
          const currentMonth: Date = addMonths(startingDate, i);
          headers.push(format(currentMonth, 'MMMM yyyy'));
        }
        break;
    }

    return headers;
  }

  getHeadersRight(): string[] {
    return [];
  }

  getHeadersLeft(): string[] {
    return [];
  }

  calculatePosition(order: WorkOrderDocument, timeScale: TimeScale): WorkOrderPositionStyle {
    const columnWidthInPixels: number = 113; // matching .month-column CSS class width
    const startingDate: Date = this.getStartDate(timeScale);
    const daysWithinColumn: number = this.getDaysInColumn(timeScale);
    const pixelsPerDay: number = Math.ceil(columnWidthInPixels / daysWithinColumn); // @upgrade: TimeScale could potentially use daysWithinColumn vals instead of strings
    const startOffset: number = differenceInDays(order.data.startDate, startingDate) * pixelsPerDay;
    const duration: number = differenceInDays(order.data.endDate, order.data.startDate) * pixelsPerDay;

    return {
      left: `${startOffset}px`,
      width: `${duration}px`,
    };
  }

  private getStartDate(timeScale: TimeScale): Date {
    switch (timeScale) {
      case TimeScale.Day:
        return addDays(new Date(), -14);
      case TimeScale.Week:
        return addWeeks(startOfWeek(new Date()), -2);
      case TimeScale.Month:
        return addMonths(startOfMonth(new Date()), -1);
      default:
        return new Date();
    }
  }

  private getDaysInColumn(timeScale: TimeScale): number {
    switch (timeScale) {
      case TimeScale.Week:
        return 7;
      case TimeScale.Month:
        return 30; // Assuming 30 days in a month for simplicity
      default:
        return 1; // Day view
    }
  }
}
