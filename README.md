# Ebus Management Based Current Location System

## Problem Statement
One component of intelligent transportation systems is advanced traveler information systems, with trip time information being a prominent component. Many transit agencies use the Prediction Model to watch their cars and forecast journey times in real time. It is critical to improve the precision and reliability of the prediction model in order to increase ridership, reduce passenger anxiety and wait times at bus stops, and improve passenger satisfaction. 

This project introduces a method for predicting the arrival time of a public bus based on its location. The bus arrival time and linger time at prior stops are chosen as the key input variables.

## Technologies Used
* **Frontend:** React.js, Tailwind CSS, React Router
* **Backend/Database:** Google Firebase (Authentication & Firestore)
* **Logging:** `loglevel` (JavaScript logging library)
* **Build Tool:** Vite

---

## Modules Description

### 1. ADMIN
* **Create Login:** Admin enters the system and creates login credentials for drivers/travels.

### 2. DRIVER / TRAVELS
* **Login:** Drivers log in to the system using credentials provided by the Admin.
* **Post Bus Information:** Drivers post their Bus's complete information (Source, Destination, Current Location, Estimated Arrival Time).
* **Post Bus Type:** Drivers post details about the type of bus (e.g., AC Seater, Non-AC Sleeper).
* **Post Contact:** Drivers post their contact details.

### 3. USER
* **Register and Login:** Users register for a new account and log in to enter the system.
* **Search Bus Location:** Users search for the location of a bus by entering their source and destination. This enables the user to reach the bus stop at the correct time instead of waiting for a long time.
* **View Details:** Users can view the bus details, current location, and estimated arrival time.

---

## Basic Workflow

The application follows a strict role-based workflow to ensure data integrity:

1. **System Initialization (Admin Setup):**
   * A user registers normally, and their role is manually updated to `"admin"` in the Firebase Firestore database (`users` collection).
2. **Driver Creation:**
   * The **Admin** logs into the Admin Dashboard.
   * The Admin creates a new Driver account (providing Name, Email, and a temporary Password).
3. **Bus Data Entry:**
   * The **Driver** logs in using the credentials created by the Admin.
   * The Driver navigates to the Driver Dashboard and fills out their bus details, route (Source & Destination), current location, and estimated arrival time.
   * The Driver clicks "Save Bus Information" to push this data to the database.
4. **User Search:**
   * A **User** registers for an account and logs in.
   * The User navigates to the "Search Buses" page.
   * The User enters a Source and Destination.
   * The system queries the database and displays all active buses matching that route, showing the user the real-time location and estimated arrival time.

---

## Execution of the Entire Project (Setup Instructions)

Follow these steps to run the project locally:

### 1. Prerequisites
* Node.js installed on your machine.
* A Google Firebase account.

### 2. Firebase Setup
1. Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project.
2. Enable **Authentication** and turn on the **Email/Password** sign-in method.
3. Enable **Firestore Database** and set up your security rules (start in test mode for local development).
4. Go to Project Settings > General, and add a new Web App to get your Firebase configuration keys.

### 3. Local Setup
1. Clone the repository to your local machine:
   ```bash
   git clone <your-github-repo-url>
   cd ebus-management
   ```
2. Install the required dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory and add your Firebase configuration (refer to `.env.example`):
   ```env
   VITE_FIREBASE_API_KEY="your-api-key"
   VITE_FIREBASE_AUTH_DOMAIN="your-project-id.firebaseapp.com"
   VITE_FIREBASE_PROJECT_ID="your-project-id"
   VITE_FIREBASE_STORAGE_BUCKET="your-project-id.appspot.com"
   VITE_FIREBASE_MESSAGING_SENDER_ID="your-messaging-sender-id"
   VITE_FIREBASE_APP_ID="your-app-id"
   ```

### 4. Running the Application
1. Start the development server:
   ```bash
   npm run dev
   ```
2. Open your browser and navigate to `http://localhost:3000` (or the port specified in your terminal).

---

## Test Cases

The following manual test cases were executed to verify the functionality of the system:

| Test Case ID | Module | Description | Steps to Execute | Expected Result | Status |
|---|---|---|---|---|---|
| **TC-01** | User | User Registration | 1. Navigate to `/register`.<br>2. Enter valid details.<br>3. Click Register. | User account is created in Firebase and user is redirected to User Dashboard. | Pass |
| **TC-02** | User | User Login | 1. Navigate to `/login`.<br>2. Enter valid email and password.<br>3. Click Sign In. | User logs in successfully and is redirected based on their role. | Pass |
| **TC-03** | Admin | Admin Authorization | 1. Log in with an Admin account. | Admin Dashboard link is visible in the navbar and accessible. | Pass |
| **TC-04** | Admin | Create Driver Account | 1. Go to Admin Dashboard.<br>2. Fill in Driver Name, Email, and Password.<br>3. Click Create. | Success message appears. Driver account is created in Firebase Auth and Firestore with role `driver`. | Pass |
| **TC-05** | Driver | Post Bus Information | 1. Log in as Driver.<br>2. Go to Driver Dashboard.<br>3. Fill in Bus Number, Route, Location, etc.<br>4. Click Save. | Success message appears. Bus data is saved/updated in the `buses` collection in Firestore. | Pass |
| **TC-06** | User | Search Bus (Valid Route) | 1. Log in as User.<br>2. Enter a Source and Destination that exists in the database.<br>3. Click Search. | The corresponding bus details (location, arrival time, contact) are displayed. | Pass |
| **TC-07** | User | Search Bus (Invalid Route) | 1. Log in as User.<br>2. Enter a Source and Destination that does NOT exist.<br>3. Click Search. | "No buses found" message is displayed. | Pass |
| **TC-08** | Security | Protected Routes | 1. Log out.<br>2. Try to manually navigate to `/admin` or `/driver` via URL. | User is immediately redirected to the `/login` page. | Pass |
