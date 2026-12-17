# Supabase User Registration

A simple and responsive User Registration Web Application built using React, Vite, and Supabase.

The application allows users to submit their registration details through a web form and securely store the information in a Supabase PostgreSQL database.

## 1. Project Overview

The Supabase User Registration project demonstrates how to integrate a React frontend with a Supabase database to collect and store user registration information.

## 2. Project Objectives

- Build a user-friendly registration form.
- Collect user details including name, email, and phone number.
- Connect the frontend application to Supabase.
- Store registration records in a PostgreSQL database.
- Display registration success and error messages.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Development server and build tool |
| JavaScript | Application functionality |
| CSS | Website styling |
| Supabase | Database and backend services |
| PostgreSQL | Data storage |
| Vercel | Website deployment |

## 4. Project Features

- User registration form.
- Full Name input field.
- Email Address input field.
- Phone Number input field.
- Required field validation.
- Form submission with loading status.
- Supabase database integration.
- Registration success and error messages.
- Automatic form reset after successful submission.

## 5. Project Folder Structure

```text
Supabase-User-Registration/
│
├── public/
│
├── src/
│   ├── lib/
│   │   └── supabase.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## 6. How to Run Locally

### Prerequisites

- Node.js (LTS version)
- npm
- Git
- Supabase account

### Step 1: Clone the Repository

```bash
git clone https://github.com/Rajkumar03101980/Supabase-User-Registration.git
```

### Step 2: Open the Project

```bash
cd Supabase-User-Registration
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Supabase

Create a `.env.local` file in the project root.

Add the following environment variables:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Replace the example values with your actual Supabase project credentials.

Ensure that your Supabase project has a `users` table with the required `name`, `email`, and `phone` columns and appropriate insert permissions.

### Step 5: Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### Step 6: Build the Project

```bash
npm run build
```

## 7. Future Improvements

- Implement Supabase Authentication.
- Add user login and logout functionality.
- Add email verification.
- Add user profile management.
- Implement duplicate email validation.
- Add an admin dashboard to manage registrations.
- Improve form validation and error handling.

## 8. Screenshots

Screenshots of the registration application will be added here to demonstrate the user interface and functionality.
<img width="1228" height="653" alt="image" src="https://github.com/user-attachments/assets/de7994d9-8524-4915-a798-6b35c0b0b7c1" />

## 9. Live Demo

Visit the deployed application:

[Supabase User Registration – Live Website](https://supabase-user-registration.vercel.app/)

## 10. GitHub Repository

[View Supabase-User-Registration on GitHub](https://github.com/Rajkumar03101980/Supabase-User-Registration)

## 11. Security Notes

- Keep environment files and private credentials out of GitHub.
- Use only the Supabase publishable key in the frontend.
- Never expose the Supabase service role key in frontend code.
- Configure appropriate Row Level Security (RLS) policies for database access.

## 12. Author

Developed as a React and Supabase learning project.

