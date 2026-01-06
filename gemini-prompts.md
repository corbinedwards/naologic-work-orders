# Prompt #1 - Base Timeline Grid

## Overview
Since the grid for this project seemed pretty complicated to create from scratch in a 6 hour time window, I asked Gemini to give create one as a base. I was hoping this would give me a general idea of how to implement this kind of grid.

## Prompt
How might I make a timeline grid in Angular 17+? The left-hand panel contains a list of Work Centers. The right-hand panel contains a date timeline split but months. The data inside this right-hand panel contains blocks of Work Orders with a start date and end date.


## Response
Building a timeline grid in Angular 17+ is best approached by combining **CSS Grid** for the layout and **Signals** for reactive data handling. Since you have a fixed left panel and a scrollable right panel, we will treat the right panel as a coordinate system where time equals horizontal pixels.

Here is a blueprint for a custom, lightweight timeline.

---

### 1. The Data Structure

First, define your models. Using a library like `date-fns` is highly recommended for handling month offsets and durations.

```typescript
export interface WorkCenter {
  id: string;
  name: string;
}

export interface WorkOrder {
  id: string;
  workCenterId: string;
  start: Date;
  end: Date;
  label: string;
  color?: string;
}

```

### 2. The Logic (Component)

We need to calculate the "pixel per day" ratio to position the Work Orders absolutely within their respective rows.

```typescript
import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { addMonths, startOfMonth, endOfMonth, differenceInDays, format } from 'date-fns';

@Component({
  selector: 'app-timeline',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './timeline.component.html',
  styleUrls: ['./timeline.component.scss']
})
export class TimelineComponent {
  // Signals for state
  workCenters = signal<WorkCenter[]>([
    { id: 'wc1', name: 'Assembly Line A' },
    { id: 'wc2', name: 'CNC Machining' }
  ]);

  workOrders = signal<WorkOrder[]>([
    { id: '1', workCenterId: 'wc1', label: 'WO-101', start: new Date(2024, 0, 5), end: new Date(2024, 0, 15) },
    { id: '2', workCenterId: 'wc2', label: 'WO-102', start: new Date(2024, 0, 20), end: new Date(2024, 1, 10) }
  ]);

  startDate = signal(startOfMonth(new Date(2024, 0, 1)));
  pixelsPerDay = 30; // Adjust for zoom level

  // Generate the month headers
  months = computed(() => {
    return Array.from({ length: 6 }).map((_, i) => {
      const date = addMonths(this.startDate(), i);
      return {
        name: format(date, 'MMMM yyyy'),
        days: differenceInDays(endOfMonth(date), startOfMonth(date)) + 1
      };
    });
  });

  calculatePosition(order: WorkOrder) {
    const startOffset = differenceInDays(order.start, this.startDate());
    const duration = differenceInDays(order.end, order.start);
    
    return {
      left: `${startOffset * this.pixelsPerDay}px`,
      width: `${duration * this.pixelsPerDay}px`
    };
  }
}

```

---

### 3. The Template (Angular 17+ Control Flow)

We use `@for` for efficient rendering. The layout is split into a fixed `left-panel` and a `right-panel` with `overflow-x: auto`.

```html
<div class="timeline-container">
  <div class="left-panel">
    <div class="header-cell">Work Center</div>
    @for (center of workCenters(); track center.id) {
      <div class="work-center-row">{{ center.name }}</div>
    }
  </div>

  <div class="right-panel">
    <div class="timeline-header">
      @for (month of months(); track month.name) {
        <div class="month-column" [style.width.px]="month.days * pixelsPerDay">
          {{ month.name }}
        </div>
      }
    </div>

    <div class="timeline-body">
      @for (center of workCenters(); track center.id) {
        <div class="work-area-row">
          <div class="grid-lines"></div>
          
          @for (order of workOrders(); track order.id) {
            @if (order.workCenterId === center.id) {
              <div class="work-order-block" [ngStyle]="calculatePosition(order)">
                {{ order.label }}
              </div>
            }
          }
        </div>
      }
    </div>
  </div>
</div>

```

---

### 4. The Styling (SCSS)

The trick is to ensure the rows in both panels have the exact same height and that the `work-area-row` is `position: relative`.

```scss
.timeline-container {
  display: grid;
  grid-template-columns: 200px 1fr;
  height: 500px;
  border: 1px solid #ccc;

  .left-panel {
    background: #f4f4f4;
    border-right: 2px solid #ddd;
    z-index: 2;
    
    .header-cell, .work-center-row {
      height: 50px;
      padding: 10px;
      border-bottom: 1px solid #eee;
    }
  }

  .right-panel {
    overflow-x: auto;
    position: relative;

    .timeline-header {
      display: flex;
      height: 50px;
      background: #eee;
      
      .month-column {
        flex-shrink: 0;
        border-right: 1px solid #ccc;
        text-align: center;
        line-height: 50px;
      }
    }

    .work-area-row {
      position: relative;
      height: 50px;
      border-bottom: 1px solid #eee;
      width: max-content; // Ensures row extends to full width of timeline

      .work-order-block {
        position: absolute;
        top: 5px;
        height: 40px;
        background: #3b82f6;
        color: white;
        border-radius: 4px;
        padding: 5px;
        font-size: 12px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        z-index: 1;
      }
    }
  }
}

```

---

#### Key Optimization Tips:

* **Virtual Scrolling:** If you have hundreds of Work Centers, use `CdkVirtualScrollViewport` for the vertical list to keep the DOM lean.
* **Performance:** The `calculatePosition` function is called during every change detection cycle. Since we are using Signals, you can wrap the Work Orders in a `computed` signal that pre-calculates the positions once when the data or `pixelsPerDay` changes.
* **Drag and Drop:** If you need to move orders, look into `@angular/cdk/drag-drop`. You can constrain movement to the X-axis and calculate the new date based on the `pixelsPerDay` offset when dropped.

**Would you like me to show you how to implement a "Today" indicator line that scrolls into view automatically?**

# Prompt #2 - Work Center Data Generation

## Overview
I asked Gemini to create 100 Work Centers in a JSON file. I later decided to cap the amount of work centers to 8.

## Prompt
Using the following Typescript interface, generate a JSON array of 100 WorkCenterDocument items with random values:

```
interface WorkCenterDocument {
  docId: string;
  docType: 'workCenter';
  data: {
    name: string;
  };
}
```

## Response
See `\src\lib\shared\data\work-centers.json`

# Prompt #3 - Work Order Data Generation

## Overview
Like the work centers, I asked Gemini to generate 100 work orders based on IDs from the work centers array. I later capped them at 9.

## Response
See `src\lib\shared\data\work-orders.json`