import { Injectable } from "@angular/core";
import { TimeScale } from "../../shared/time-scale.enum";
import { addMonths, differenceInDays, format, startOfMonth } from "date-fns";
import { WorkOrderDocument } from "../../shared/work-order-document.interface";

interface PositionStyle {
    left: string;
    width: string;
};

@Injectable()
export class WorkOrdersGridService {
    getHeaders(timeScale: TimeScale): string[] {
        const headers: string[] = [];
        const MONTH_RANGE: number = 8;
        let startingDate: Date;

        switch (timeScale) {
            case TimeScale.Month:
                startingDate = addMonths(startOfMonth(new Date()), -1); // starting from last month
                for (let i = 0; i < MONTH_RANGE; i++) {
                    const currentMonth: Date = addMonths(startingDate, i);
                    headers.push(format(currentMonth, 'MMMM yyyy'));
                }
        }

        return headers;
    }

    calculatePosition(order: WorkOrderDocument): PositionStyle {
        const columnWidthInPixels: number = 113; // matching month-column CSS class
        const startingDate: Date = addMonths(startOfMonth(new Date()), -1);
        const pixelsPerDay: number = Math.ceil(columnWidthInPixels / 30); // Assuming 30 days in a month for simplicity
        const startOffset: number = differenceInDays(order.data.startDate, startingDate) * pixelsPerDay;
        const duration: number = differenceInDays(order.data.endDate, order.data.startDate) * pixelsPerDay;

        return {
            left: `${startOffset}px`,
            width: `${duration}px`
        };
    }
}