# Frontend Technical Interview

Welcome to the frontend technical interview! This project is designed to simulate a real-world development scenario. Your task is to fix a series of failing tests in a React application.

## About the Application

This application is a simple user activity dashboard. It's designed to be a small, self-contained project for a frontend coding challenge.

**What it does:**
The application fetches and displays a list of user activities from a mock data source.

**Features:**

- **Activity Feed:** Shows a real-time feed of user actions, such as logins, profile updates, and comments.
- **User Profile:** Displays information about the current user.
- **Summary View:** Provides a high-level summary of the activity.
- **Filtering:** Allows users to filter the activity feed based on different criteria.

**Intended Purpose:**
The primary purpose of this application is to serve as the basis for a technical interview. It contains several intentional bugs that the candidate is expected to find and fix by making the provided test suite pass.

## Instructions

### 1. Install Dependencies

First, install the necessary Node.js dependencies.

```bash
npm install
```

### 2. Start the Application

Next, start the development server to see the application in your browser.

```bash
npm start
```

The application will be available at [http://localhost:3000](http://localhost:3000).

### 3. Run the Test Suite

Your goal is to make all the failing tests pass. To run the tests, use the following command:

```bash
npm test
```

This will start the test runner in an interactive watch mode. By default, it only runs tests related to files changed since the last commit.

**To run all tests, you can either:**

- Press `a` in the watch mode terminal.
- Run `npm test -- --watchAll` to run all tests directly.

## The Tasks

The test suite contains 12 failing tests, each corresponding to a specific task. The tasks are designed to cover a range of frontend development skills, from basic event handling to more complex architectural refactoring.

You are encouraged to use any tools you would normally use, including Google, Stack Overflow, and AI assistants. The focus is on your problem-solving process, not memorization.

Good luck!
