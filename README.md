# Web Development Project 6 - Weatherbit Dashboard

Submitted by: **James Levi**

This web app: **is a Weatherbit Dashboard that displays real-time weather data for major U.S. cities using the Weatherbit API. The dashboard includes summary statistics, interactive charts, and a searchable, filterable list of cities. Clicking on a city shows more detailed weather metrics including temperature, humidity, wind speed, and cloud coverage.**

Time spent: **33** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **Clicking on an item in the list view displays more details about it**
  - Clicking on an item in the dashboard list navigates to a detail view for that item
  - Detail view includes extra information about the item not included in the dashboard view
  - The same sidebar is displayed in detail view as in dashboard view
  - *To ensure an accurate grade, your sidebar **must** be viewable when showing the details view in your recording.*
- [x] **Each detail view of an item has a direct, unique URL link to that item’s detail view page**
  -  *To ensure an accurate grade, the URL/address bar of your web browser **must** be viewable in your recording.*
- [x] **The app includes at least two unique charts developed using the fetched data that tell an interesting story**
  - At least two charts should be incorporated into the dashboard view of the site
  - Each chart should describe a different aspect of the dataset

The following **optional** features are implemented:

- [x] The site’s customized dashboard contains more content that explains what is interesting about the data 
  - e.g., an additional description, graph annotation, suggestion for which filters to use, or an additional page that explains more about the data
- [x] The site allows users to toggle between different data visualizations
  - User should be able to use some mechanism to toggle between displaying and hiding visualizations 

The following **additional** features are implemented:

- [x] Search bar to search cities by name
- [x] Filter dropdown to filter cities by first letter
- [x] Lazy loading of weather icons for performance optimization
- [x] Responsive, stable card layout that avoids glitches or re-renders
- [x] Error handling and fallback UI for failed API responses

## Video Walkthrough

Here's a walkthrough of implemented user stories:

<img src='public/preview.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />

GIF created with Kap

## Notes

One challenge during development was ensuring all API requests resolved consistently while loading data for 20 cities concurrently. To address this, I implemented `Promise.all` with error handling. Another issue was layout flickering, which was resolved by restructuring the CSS grid and removing animation transforms.

## License

    Copyright 2025 James Levi

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
