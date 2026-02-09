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
  private readonly DAYS_PER_PAGE: number = 14;
  private readonly WEEKS_PER_PAGE: number = 2;
  private readonly MONTHS_PER_PAGE: number = 6;

  getHeaders(timeScale: TimeScale, totalPages: number, startingDate: Date): string[] {
    const headers: string[] = [];
    // Days
    const startingDays: number = 30;
    const dayRange: number = startingDays + (totalPages * this.DAYS_PER_PAGE);
    // Weeks
    const startingWeeks: number = 8;
    const weekRange: number = startingWeeks + (totalPages * this.WEEKS_PER_PAGE);
    // Months
    const startingMonths: number = 8;
    const monthRange: number = startingMonths + (totalPages * this.MONTHS_PER_PAGE);

    switch (timeScale) {
      case TimeScale.Day:
        for (let i = 0; i < dayRange; i++) {
          const currentDay: Date = addDays(startingDate, i);
          headers.push(format(currentDay, 'MMM dd'));
        }
        break;
      case TimeScale.Week:
        for (let i = 0; i < weekRange; i++) {
          const currentWeekStart: Date = addWeeks(startingDate, i);
          const currentWeekEnd: Date = endOfWeek(currentWeekStart);
          headers.push(
            `${format(currentWeekStart, 'MMM dd')} - ${format(currentWeekEnd, 'MMM dd')}`
          );
        }
        break;
      case TimeScale.Month:
        for (let i = 0; i < monthRange; i++) {
          const currentMonth: Date = addMonths(startingDate, i);
          headers.push(format(currentMonth, 'MMMM yyyy'));
        }
        break;
    }

    return headers;
  }

  calculatePosition(order: WorkOrderDocument, timeScale: TimeScale, startingDate: Date): WorkOrderPositionStyle {
    const columnWidthInPixels: number = 113; // matching .month-column CSS class width
    const daysWithinColumn: number = this.getDaysInColumn(timeScale);
    const pixelsPerDay: number = Math.ceil(columnWidthInPixels / daysWithinColumn); // @upgrade: TimeScale could potentially use daysWithinColumn vals instead of strings
    const startOffset: number = differenceInDays(order.data.startDate, startingDate) * pixelsPerDay;
    const duration: number = differenceInDays(order.data.endDate, order.data.startDate) * pixelsPerDay;

    return {
      left: `${startOffset}px`,
      width: `${duration}px`,
    };
  }

  getStartDate(timeScale: TimeScale, leftPages: number): Date {
    // TODO: couple "page-per" values between this and getHeaders() better
    switch (timeScale) {
      case TimeScale.Day:
        return addDays(new Date(), -14 - (leftPages * this.DAYS_PER_PAGE));
      case TimeScale.Week:
        return addWeeks(startOfWeek(new Date()), -2 - (leftPages * this.WEEKS_PER_PAGE));
      case TimeScale.Month:
        return addMonths(startOfMonth(new Date()), -1 - (leftPages * this.MONTHS_PER_PAGE));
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
