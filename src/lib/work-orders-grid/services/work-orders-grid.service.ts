import { Injectable } from "@angular/core";
import { TimeScale } from "../../shared/time-scale.enum";
import { addMonths, format, startOfMonth } from "date-fns";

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
}