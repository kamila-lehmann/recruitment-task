# Events App (Recruitment Task)

This project is a recruitment assignment that simulates an **Events Management application** built with **React**, using **Material UI** as the UI framework.  
It demonstrates how to **list, view, and add events** with mocked REST endpoints and includes **form validation**, **routing**, and **state management** with Redux.

---

## Features

### 1. Events List Page

- Fetches events via a mocked `GET /events` endpoint.
- Displays events in a list using **Material UI DataGrid**.
- Includes a **“Add Event”** button that navigates to the event creation form.

### 2. Single Event Page

- Fetches event details from events data stored in a Redux store.
- Displays all event information (title, description, date/time, location, type, contact info, image).
- Provides a **Back** button to return to the events list.

### 3. Add Event Page

- Displays a form for creating a new event with the following fields:
  - **Title**
  - **Date & Time**
  - **Description**
  - **Image upload**
  - **Event type** (Sport, Culture, Health)
  - **Contact phone**
  - **Contact email**
  - **Event location**
- Form validation is implemented on all fields.
- **Save Event** button simulates sending data to a mocked `POST /add` endpoint.
- **Clear** button resets all form fields.

### 4. Additional Requirements Fulfilled

- Built entirely in **TypeScript**.
- Uses **Redux Toolkit** for state management and communication with mocked services.
- UI built with **Material UI**.
- Includes **unit tests** (written with Vitest + React Testing Library).

---

## Tech Stack

- **React 19** + **TypeScript**
- **Redux Toolkit** for state management
- **React Router v6** for navigation
- **Material UI (MUI)** for UI components
- **Formik + Yup** for form handling and validation
- **Vitest + React Testing Library** for unit testing
- **Day.js** for date formatting

---
