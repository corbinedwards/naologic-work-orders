# Naologic Work Orders

## Overview

Naologic Work Orders is an Angular application designed to manage and track work orders. This app was developed as part of a Front-End position screening project for Naologic Inc. 

As per the instructions, roughly 8 hours of development time was spent on this application. See `FE-technical-test.md` for the full project requirements.

![Preview of the Work Orders App](./public/screenshots/preview.png)

Features:
- **Work Order Timeline** - View work orders as their start and end date inside a timeline grid, grouped by their work center.
- **Time Scale Views** - Adjust the "zoom" level of the timeline grid by Year, Month, or Day.
- **Colored Work Orders by Status** - Work orders are color-coordinated based on their status for quick and easy reading.
- ❌ **Create New Work Order (In Development)** - Create a new work order by selecting a blank area in the timeline grid.
- ❌ **Edit Work Orders (In Development)** - Select a work order from the grid and edit existing its existing details.

## Dependencies
- `ng-select` - for the time scale view dropdown (as per the requirements).
- `date-fns` - to easily handle date calculations.

## Running the Application
1. From your favorite terminal, clone this repository into your desired directory:
```
git clone https://github.com/corbinedwards/naologic-work-orders.git
```
2. Run `npm i` from the working directory to install all dependencies.
3. Run `npm run start` to build and serve the application.
4. Visit `localhost:4200` in your browser to view the application.

## Development Diary

### Initial Planning
After reading the requirements, I created a rough diagram in `draw.io` of what I thought the component tree structure would look like. I also wrote out my raw thoughts on how to I could tackle everything.

![Diagram and notes from initial planning.](./public/screenshots/rough-diagram.PNG)

### Prompting Gemini for a Base App
Since I've never made a timeline grid before and I was under time constraints, I decided to prompt Gemini on how I could go about this problem. See the first section in `gemini-prompts.md`.

I liked what it gave me for the most part, so I copied all of the code from the response and implemented the grid.

One downside to having AI create the initial app like this is that I don't 100% understand all of the styling decisions it made, since I didn't figure them out myself. I'm sort of trusting that all of the CSS properties are there for a reason.

### Time Scale View Logic

I proceeded to move a lot of the code around into separate components and services, following what I had planned in the diagram. 

I then expanded the timescale logic to include Days and Weeks on my own. The base calculations Gemini gave me that determine the position and width of the Work Order on the grid are still there. I would also later change the styling a bit, but a lot of CSS classes that Gemini gave me are still in tact.

### The ng-select Problem

I started styling things after I implemented the timescale logic. I was having a lot of trouble getting the `ng-select` dropdown to match the Sketch mocks. 

`ng-select` has some default themes to choose from, but there were quite a few things I had to override using `::ng-deep` in the SCSS file. I still thought this might be easier than styling from scratch but maybe it wasn't. Definitely feel like I spent too much time on this.

### Other Styling Problems

I also spent a lot of time trying to get the grid to match the mocks. 

One problem I had was getting the left-hand panel of Work Centers to be wider, but when I did that, it covered over some of the right panel. The more I made tweaks, the more I thought that the structure of the grid that Gemini gave me might not be flexible enough. I would probably re-write the grid template in the future.

### Wrapping Up + Final Thoughts

The last few things I did was have the work order items' colors change based on their work status and generate some more data to feed the grid. 

I didn't get to implement the create and edit features. Even though I didn't meet all of the requirements in the allotted time, I still had fun!

Things I learned:
- Re-discovering CSS position properties. It's been a long time since I've had to use `absolute` positioning since most production-grade UI primarily uses flex-box (in my experience).
- The `date-fns` library is a nice little utility for performing date calculations, and it has no dependencies.
- Coming from the RxJs world, Signals are very easy to implement for simple data changes like this. No need for `ngOnChanges` or `ngOnInit`!

Things I can work on:
- **CSS** - this project has taught me that I'm so rusty with raw CSS now. I've been so used to using a design system or CSS libraries to handle layout for me. Making a timeline grid i.e. a non-typical UI element was an interesting experience in styling.
- **Dev Speed** - for a project/test like this under time constraints, I find myself cleaning and organizing code as if I'm working on an enterprise app. This can be a double-edged sword since I feel like my code is very readable, but I didn't meet as much of the criteria as I wanted. There's maybe some improvement I can make here.