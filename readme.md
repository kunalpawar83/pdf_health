Assessment Management System 📄✨

This is a full-stack web application that provides user authentication and features a powerful, configuration-driven system for generating PDF reports from assessment data.

The core of this project is its flexible report generation engine. New report types with completely different layouts and data points can be added without changing a single line of code—only a JSON configuration file is needed.

## Key Features

    User Authentication: Secure user registration and login using JWT (JSON Web Tokens).

    Protected Routes: The main dashboard is only accessible to logged-in users.

    Dynamic PDF Generation: Generates formatted PDF reports from raw JSON data using Puppeteer.

    Configuration-Driven Engine: The structure, sections, and data mappings of each report are defined in simple JSON configuration files, not hard-coded.

    Static File Serving: Generated PDFs are saved on the server and are downloadable directly from the frontend.

## Technology Stack 🛠️

### Backend (Server)

    Runtime: Node.js

    Framework: Express.js

    Security: bcryptjs for password hashing, jsonwebtoken for access tokens.

    PDF Generation: puppeteer to convert HTML to PDF.

    Data Querying: jsonpath-plus to extract data from JSON objects.

### Frontend (Client)

    Library: React (built with Vite)

    Styling: Tailwind CSS

    Routing: react-router-dom

    API Communication: axios

## Project Setup & Installation

Follow these steps to get the project running on your local machine.

### Prerequisites

Make sure you have Node.js and npm installed on your system.

### 1. Clone the Repository

First, clone this repository to your local machine.
Bash

git clone <your-repository-url>
cd <your-project-folder>

### 2. Set Up the Backend

The backend server handles all the logic.
Bash

# Navigate to the server directory
cd server

# Install all the necessary dependencies
npm install

### 3. Set Up the Frontend

The frontend is the user interface built with React.
Bash

# Navigate to the client directory from the root folder
cd client

# Install all the necessary dependencies
npm install

## How to Run the Application 🚀

You need to run both the backend and frontend servers simultaneously in two separate terminals.

### Start the Backend Server

Bash

# In the /server directory
npm start

The server will start on http://localhost:5000.

### Start the Frontend Client

Bash

# In the /client directory
npm run dev

The client will start on http://localhost:5173 (or another port if 5173 is busy). You can now open this URL in your browser to use the application.

## How the Configuration System Works ⚙️

The most important feature of this project is its ability to handle new report types without code changes. This is achieved through JSON configuration files located in server/src/configs/.

Each configuration file is named after an assessment_id (e.g., as_hr_02.config.json). When a report is generated, the system reads the assessment_id from the data and loads the corresponding configuration file to use as a blueprint.

### Structure of a Config File

A configuration file has a simple structure:

    reportTitle: The main title of the PDF.

    sections: An array of objects, where each object is a section in the report.

    fields: Inside each section, an array of fields to display. Each field object defines:

        label: The display name for the data (e.g., "Heart Rate").

        path: A JSONPath string that tells the engine exactly where to find the data in the assessment's JSON object.

        unit (optional): A unit to display next to the value (e.g., "bpm").

        secondaryPath & format (optional): For combining two data points into one, like for Blood Pressure.

Example Field:
This field finds the time from a specific exercise (id: 235) and displays it with a label and unit.
JSON

{
"label": "Cardiovascular Endurance (Jog Test)",
"path": "$.exercises[?(@.id==235)].setList[0].time",
"unit": "seconds"
}

To add a new report type, you simply need to create a new .config.json file in the configs directory. The engine will automatically pick it up if the data's assessment_id matches the filename.