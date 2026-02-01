# Quiz Platform with Backend (MERN Stack)

A full-stack quiz application built with MongoDB, Express, React (Next.js), and Node.js. It features user authentication, quiz taking, automated scoring, certificate generation, and performance tracking.

## 🚀 Quick Start

### Prerequisites
-   **Node.js**: Installed on your machine.
-   **MongoDB**: Access to MongoDB Atlas (Cloud) OR a local MongoDB installation.

### 1. Backend Setup (Server)
The backend handles the API, database connection, and authentication.

1.  Navigate to the server directory:
    ```bash
    cd server
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  **Configuration**: Ensure your `.env` file exists and has the correct MongoDB URI.
    ```env
    MONGODB_URI=your_mongodb_connection_string
    JWT_SECRET=your_secret_key
    PORT=5000
    ```
4.  Start the server:
    ```bash
    npm start
    ```
    *You should see "MongoDB Connected" in the terminal.*

### 2. Frontend Setup (Client)
The frontend is the user interface built with Next.js.

1.  Open a **new terminal** window (keep the backend running!).
2.  Navigate to the root directory:
    ```bash
    cd "d:\chrome download\quiz-platform-with-backend"
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```
4.  Start the development server:
    ```bash
    npm run dev
    ```
5.  Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠️ Tech Stack

-   **Frontend**: Next.js (React), Tailwind CSS, Lucide Icons, Shadcn UI.
-   **Backend**: Node.js, Express.js.
-   **Database**: MongoDB (Mongoose ODM).
-   **Authentication**: JWT (JSON Web Tokens).

## ✨ Features

-   **User Accounts**: Secure Login and Signup functionality.
-   **Quiz Engine**: Take multiple-choice quizzes on various topics.
-   **Real-time Scoring**: Instant feedback and score calculation.
-   **Certificate Generation**: Automatically earn a certificate upon passing a quiz.
-   **Dashboard**: View your quiz history and download past certificates.
-   **Local & Cloud DB Support**: Configurable to run with Atlas or Local MongoDB.

---

## 📂 Project Structure

-   `/app`: Next.js App Router pages (Frontend).
-   `/components`: Reusable UI components (Buttons, Cards, Inputs).
-   `/lib`: Utility functions and API helpers.
-   `/server`: Express backend code.
    -   `/models`: MongoDB Schemas (User, Quiz, Result).
    -   `/routes`: API Endpoints.
    -   `/scripts`: Database seeding scripts.

---

## ❓ Troubleshooting

### MongoDB Connection Fails (`ENOTFOUND` or `Connection Refused`)
-   **Atlas Users**: Ensure your IP is whitelisted in MongoDB Atlas Network Access. Use the **Standard Connection String** (format `mongodb://...` not `mongodb+srv://...`) if the short one fails.
-   **Local Users**: Ensure your local MongoDB service is running and use `mongodb://127.0.0.1:27017/quiz_platform`.

### Fetch Errors (Frontend)
-   Ensure the backend is running on port 5000.
-   Check `.env.local` in the root directory:
    ```env
    NEXT_PUBLIC_API_URL=http://localhost:5000/api
    ```
