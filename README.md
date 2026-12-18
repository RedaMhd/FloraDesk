# FloraDesk

### Nursery Inventory Management & Agricultural Weather Dashboard

<p align="center">
  <img src="https://github.com/RedaMhd/ycd_formation/blob/main/FloraDesk/screenshots/home.png?raw=true" alt="FloraDesk Homepage" width="100%">
</p>

<p align="center">
  <strong>Manage Your Plants. Monitor Your Environment.</strong>
</p>

<p align="center">
  A web-based solution designed to simplify nursery inventory management and provide real-time agricultural weather information.
</p>

<p align="center">
  <a href="https://floradesck-six.vercel.app/">Live Website</a> |
  <a href="https://github.com/RedaMhd/FloraDesk">GitHub Repository</a> |
  <a href="https://github.com/RedaMhd/ycd_formation/tree/main/FloraDesk/screenshots">Screenshots</a>
</p>

---

## 1. Project Overview

**FloraDesk** is a front-end web application designed to digitalize the daily inventory management process of a plant nursery specializing in ornamental, aromatic, and fruit plants.

The project addresses common inventory management challenges such as manual stock tracking, counting errors, unexpected stock shortages, and difficulties anticipating watering requirements based on local weather conditions.

Developed as part of a web development assignment at **YouCode**, FloraDesk provides a centralized interface for managing plant inventory, monitoring stock indicators, and consulting real-time weather information.

The application is built entirely with **Vanilla JavaScript**, without using any JavaScript framework.

### Project Information

| Property | Details |
| --- | --- |
| Project Name | FloraDesk |
| Category | Nursery & Agricultural Management |
| Project Type | Front-End Web Application |
| Development | Individual Project |
| Organization | YouCode |
| Development Period | November 30 – December 4, 2026 |
| Estimated Duration | Approximately 30 hours |
| Status | Evaluated & Validated |
| Evaluation Date | December 14, 2026 |
| Live Website | [FloraDesk](https://floradesck-six.vercel.app/) |

## 2. Project Vision

The objective of FloraDesk is to provide a practical digital solution for managing nursery inventory and monitoring environmental conditions.

The application is built around four main principles:

- **Inventory Management:** Centralize plant information and simplify daily stock operations.
- **Real-Time Information:** Retrieve current weather conditions using an external public API.
- **Data Visualization:** Display important inventory indicators through dynamic KPIs.
- **User Experience:** Provide an accessible, responsive, and intuitive interface.

## 3. Business & User Requirements

FloraDesk addresses the operational needs of a plant nursery through a collection of inventory management and monitoring features.

| Business Need | Application Solution |
| --- | --- |
| Manage plant inventory | Complete CRUD operations |
| Monitor stock availability | Automatic critical stock alerts |
| Track inventory performance | Dynamic KPI dashboard |
| Monitor local weather | Integration with Open-Meteo API |
| Find specific plants | Dynamic search functionality |
| Organize inventory | Category filtering and sorting |
| Preserve inventory changes | LocalStorage persistence |

### Target Audience

The application is designed for:

- Plant nursery managers.
- Employees responsible for inventory management.
- Professionals working with ornamental and aromatic plants.
- Fruit tree and plant stock managers.
- Users who need to monitor stock and local weather conditions.

## 4. Application Structure & Features

### 4.1 Dashboard & Dynamic KPIs

The dashboard provides an overview of the nursery's inventory through dynamically calculated indicators.

It includes three main KPIs:

| KPI | Description |
| --- | --- |
| Total References | Number of different plant references in the inventory |
| Total Quantity | Overall number of plant units available |
| Total Inventory Value | Financial value of the complete inventory in DH |

The indicators are calculated dynamically using JavaScript array methods such as `reduce()` and `filter()`.

### 4.2 Plant Inventory Management (CRUD)

FloraDesk provides a complete inventory management system that allows users to manage plant records without reloading the page.

**Main Operations**

- **Create:** Add new plants through a validated form.
- **Read:** Display available plants in a responsive card layout.
- **Update:** Modify existing plant information through a pre-filled form.
- **Delete:** Remove plants after a confirmation request.

**Plant Information**

Each plant record contains the following information:

| Field | Description |
| --- | --- |
| id | Unique plant identifier |
| name | Common plant name |
| scientificName | Scientific plant name |
| category | Plant category |
| exposition | Required light exposure |
| watering | Watering requirements |
| quantity | Available stock quantity |
| price | Unit price |
| image | Plant image URL |

### 4.3 Critical Stock Alert

The application automatically identifies plants with low inventory levels.

A visual **Critical Stock** badge is displayed whenever the available quantity is less than or equal to five units.

This functionality helps users identify plants that may require restocking.

### 4.4 Plant Form Validation

The application includes a plant management form with input validation using JavaScript and Regular Expressions (Regex).

The form supports:

- Plant name.
- Scientific name.
- Category.
- Light exposure.
- Watering requirements.
- Available quantity.
- Unit price.
- Optional image URL.

Validation helps ensure that the entered information follows the expected formats before being added to the inventory.

### 4.5 Agricultural Weather Dashboard

FloraDesk integrates the **Open-Meteo API** to retrieve current weather information for a selected city.

Users can search for or select a city to consult its weather conditions.

Supported city examples include:

- Rabat
- Youssoufia
- Nador
- Safi
- Casablanca
- Agadir
- Marrakech
- Meknes

**Weather Information**

The weather section provides:

- Current temperature.
- Wind speed.
- Precipitation information.
- Simple agricultural recommendations based on weather conditions.

Examples of recommendations:

- High temperatures: Monitor plant hydration.
- Rain risk: Reduce outdoor watering.

**API Integration**

Weather information is retrieved asynchronously using JavaScript `fetch()` and `async/await`.

The application also handles different interface states:

- Loading indicator while retrieving information.
- Clear error messages when a request fails.
- Handling unavailable or unrecognized cities.

### 4.6 Search, Filtering & Sorting

FloraDesk provides several tools to help users find and organize plants efficiently.

**Search**

Dynamic text search based on:

- Common plant name.
- Scientific plant name.

**Filtering**

Plants can be filtered by category, including:

- Indoor Plants.
- Aromatic Plants.
- Fruit Trees.
- Succulents.

**Sorting**

The inventory supports different sorting criteria:

- Name: A–Z.
- Name: Z–A.
- Price: Ascending.
- Price: Descending.
- Stock quantity.

**Empty States**

The application provides appropriate empty-state messages when:

- The inventory contains no plants.
- No plants match the search.
- No plants match the selected filters.

### 4.7 Data Persistence

FloraDesk uses browser `localStorage` to preserve inventory information between page reloads.

The application stores:

- Plant inventory modifications.
- The selected weather city.

This allows users to retain their changes without requiring a backend database.

## 5. Design & User Experience

The interface is designed to provide an organized environment for managing nursery operations.

### Design Principles

- Clear dashboard organization.
- Accessible form interactions.
- Visual stock status indicators.
- Structured inventory cards.
- Consistent interface elements.
- Responsive layouts.
- Immediate feedback after inventory operations.

### Responsive Design

The application is designed to adapt to different screen sizes:

- Desktop.
- Tablet.
- Mobile.

The responsive interface ensures that inventory information and management features remain accessible across devices.

## 6. Technology Stack

FloraDesk was developed using standard web technologies without relying on a JavaScript framework.

| Technology | Purpose |
| --- | --- |
| HTML5 | Semantic structure and content |
| JavaScript (Vanilla JS) | Application logic and DOM manipulation |
| Tailwind CSS | Interface styling and responsive design |
| JSON | Initial plant inventory data |
| Fetch API | Loading JSON and retrieving external data |
| Open-Meteo API | Real-time weather information |
| LocalStorage | Client-side data persistence |
| Git | Version control |
| GitHub | Source code management |
| Vercel | Application deployment |

## 7. Project Architecture

The application follows a structured front-end architecture that separates the main responsibilities of the project.

The main responsibilities include:

- Managing plant data.
- Handling CRUD operations.
- Rendering and updating the DOM.
- Retrieving external weather information.
- Managing user interactions.
- Calculating inventory indicators.

### Main Application Functions

| Function | Responsibility |
| --- | --- |
| `getPlants()` | Retrieve plant inventory data |
| `updatePlant()` | Update an existing plant |
| `deletePlant()` | Remove a plant from the inventory |
| `getWeatherBycity()` | Retrieve weather information for a selected city |

The application uses a JSON file as its initial data source and manages subsequent changes in the browser.

## 8. Getting Started

Follow these steps to run FloraDesk locally.

### Prerequisites

- A modern web browser.
- Git installed on your machine.
- A code editor such as Visual Studio Code.
- Internet connection for weather API requests.

### Installation

**Step 1: Clone the repository**

```bash
git clone https://github.com/RedaMhd/FloraDesk.git
```

**Step 2: Navigate to the project directory**

```bash
cd FloraDesk
```

**Step 3: Open the project**

Open the project folder in Visual Studio Code.

**Step 4: Run the application**

Use the Live Server extension or another local development server to launch the application.

The application uses a local JSON file, so running it through a local server is recommended.

## 9. Deployment

FloraDesk is deployed using Vercel.

| Deployment Information | Link |
| --- | --- |
| Production Website | [FloraDesk](https://floradesck-six.vercel.app/) |
| Source Repository | [FloraDesk GitHub](https://github.com/RedaMhd/FloraDesk) |
| Hosting Platform | Vercel |

## 10. Project Planning & Development

The project was completed individually over five working days, from November 30 to December 4, 2026.

The development process was organized into three main sprints.

| Sprint | Focus | Main Activities |
| --- | --- | --- |
| Sprint 1 | Integration & Responsive UI | HTML structure, accessibility and styling |
| Sprint 2 | JavaScript & CRUD | JSON loading, DOM manipulation, CRUD, Regex and KPIs |
| Sprint 3 | API & Asynchronous JavaScript | Weather API, search, filtering, sorting and error handling |

### Development Timeline

| Day | Tasks |
| --- | --- |
| Day 1 | Git/GitHub initialization, project structure, JSON file and UI integration |
| Day 2 | JSON loading, CRUD operations and form validation |
| Day 3 | Critical stock alerts and dynamic KPIs |
| Day 4 | Open-Meteo integration, search, filtering and sorting |
| Day 5 | Testing, responsive improvements, LocalStorage and documentation |

### Project Management

The project was managed individually using Jira for task planning and progress tracking.

The development workflow included:

- Task organization.
- Sprint planning.
- Progress tracking.
- Git/GitHub version control.
- Project documentation.

## 11. Evaluation & Results

<badge color="success">Validated</badge>

FloraDesk was evaluated on December 14, 2026, following its project presentation and technical assessment.

The evaluation covered code quality, web development knowledge, technical problem-solving, and application functionality.

### 11.1 Code Review

The evaluation highlighted the following strengths:

- Good overall presentation.
- Clear explanation of the source code.
- Relevant technical justification for the search implementation, particularly the use of debouncing.
- Implementation of all requested functionalities.
- Complete CRUD operations.
- Regex-based form validation.
- Confirmation messages.
- External API integration.
- Good file organization.

**Improvement Area**

The evaluator recommended improving coding best practices, particularly variable and function naming conventions.

### 11.2 Web Development Knowledge

The technical assessment covered several areas.

| Topic | Assessment |
| --- | --- |
| Git: `fetch` vs `pull` | Needs improvement |
| Git: Staging Area, Working Directory and Local Repository | Correct |
| Tailwind CSS: Custom Values | Partially correct |
| JavaScript: `var`, `let` and `const` | Correct |
| JavaScript: `==` vs `===` | Correct |
| Arrays: `find()` vs `filter()` | Correct |
| Arrays: `map()` vs `forEach()` | Partially correct |
| DOM: NodeList vs HTMLCollection | Correct |
| DOM: `children` vs `childNodes` | Partially correct |
| Async JavaScript: `async/await` vs `then/catch` | Needs further improvement |
| HTTP Status Codes: 2xx, 3xx, 4xx and 5xx | Correct |

### 11.3 Practical Technical Challenge

During the practical assessment, the requested modification was to replace a `switch` conditional structure used for displaying weather information with a more dynamic solution based on JavaScript objects.

The challenge was successfully completed.

The evaluator highlighted good problem-solving logic, despite some difficulties encountered when accessing object properties dynamically.

### 11.4 Overall Evaluation

The presentation was considered good overall, with all requested application functionalities implemented.

The project demonstrated the ability to:

- Develop a complete front-end application.
- Work with external APIs.
- Manipulate the DOM dynamically.
- Implement CRUD operations.
- Manage application data.
- Solve practical JavaScript problems.

## 12. Skills & Competencies Acquired

The project contributed to the development and validation of the following competencies.

### Technical Competencies

| Competency | Description | Result |
| --- | --- | --- |
| DWWM1 | Install and configure a development environment | Validated |
| DWWM3 | Develop user interfaces | Validated |
| DWWM4 | Develop dynamic user interface functionality | Validated |

### Cross-Functional Competencies

| Competency | Description | Result |
| --- | --- | --- |
| CTR1 | Plan individual work | Validated |
| CTR3 | Define the scope of a problem using an inductive approach | Validated |
| CTR4 | Methodically research solutions to identified problems | Validated |
| CTR5 | Share adopted solutions through documentation and knowledge-sharing tools | Validated |
| CTR6 | Present completed work by summarizing results and methodology | Validated |
| CTR8 | Interact respectfully and constructively in a professional context | Validated |

All listed competencies were validated at **Level 2**.

## 13. Future Improvements

Potential improvements for future versions include:

- Better organization and naming conventions across JavaScript modules.
- Further optimization of asynchronous JavaScript operations.
- Improved accessibility.
- Additional inventory analytics.
- Plant watering schedules and date tracking.
- Quick sales management.
- Revenue tracking.
- CSV inventory export.
- Further improvements to the weather recommendation system.

## 14. Project Resources

| Resource | Link |
| --- | --- |
| Live Website | [FloraDesk](https://floradesck-six.vercel.app/) |
| GitHub Repository | [FloraDesk Repository](https://github.com/RedaMhd/FloraDesk) |
| Homepage Screenshot | [View Screenshot](https://github.com/RedaMhd/ycd_formation/blob/main/FloraDesk/screenshots/home.png) |

---

<p align="center">
  <strong>FloraDesk — Growing Smarter, Managing Better.</strong>
</p>

<p align="center">
  Designed and developed individually as part of a YouCode web development project.
</p>
