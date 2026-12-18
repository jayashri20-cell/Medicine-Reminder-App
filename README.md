# MedBuddy – Medicine Reminder Application

## Project Description

MedBuddy is a Medicine Reminder Application developed using the MERN Stack. It helps users manage their medicines by adding medicine names, dosage, dates, and timings. Users can view their medicines, receive in-app reminder labels, and mark medicines as taken.

## Features

- User Registration and Login
- Secure JWT Authentication
- Password Hashing using bcrypt
- Add, View, Edit, and Delete Medicines
- Mark Medicines as Taken
- Dashboard with Medicine Summary
- Today's Medicines
- Due Now, Upcoming, and Missed Reminder Categories
- Medicine History
- Health Profile
- Settings
- User-specific Medicine Management
- Protected Dashboard

## Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML
- CSS
- React Router
- Fetch API

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt

**Tools**
- Visual Studio Code
- Postman
- MongoDB Atlas
- Git and GitHub

## Project Structure

```text
Medicine-Reminder-App/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── README.md
│
├── server/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── index.js
│   └── package.json
│
├── AI_Usage_Documentation.md
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone Repository

```bash
git clone https://github.com/jayashri20-cell/Medicine-Reminder-App.git
cd Medicine-Reminder-App
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the `server` folder.

Add the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Do not upload your actual `.env` file or database credentials to GitHub.

### 4. Run Backend

Open a terminal inside the `server` folder:

```bash
node index.js
```

Backend runs on:

```text
https://medbuddy-backend-ja17.onrender.com
```

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

### 6. Run Frontend

```bash
npm run dev
```

Open the local URL shown in the terminal, usually:

```text
http://localhost:5173
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register User |
| POST | `/api/auth/login` | Login User |
| POST | `/api/medicines` | Add Medicine |
| GET | `/api/medicines` | Get All Medicines |
| GET | `/api/medicines/:id` | Get Single Medicine |
| PUT | `/api/medicines/:id` | Update Medicine |
| DELETE | `/api/medicines/:id` | Delete Medicine |
| PATCH | `/api/medicines/:id/taken` | Mark Medicine as Taken |

## Authentication and Security

- JWT authentication is used to protect medicine APIs.
- Passwords are hashed using bcrypt.
- Only authenticated users can access protected medicine APIs.
- Each user can access only their own medicines.
- Environment variables are used to store sensitive configuration.

## Testing

All major backend API endpoints were tested using Postman, including:

- User Registration
- User Login
- Get All Medicines
- Get Single Medicine
- Add Medicine
- Update Medicine
- Delete Medicine
- Mark Medicine as Taken

Frontend features were also tested locally.

## AI-Assisted Development

AI tools were used for:
- React frontend development assistance.
- Express and MongoDB API development.
- Authentication implementation and debugging.
- Error identification and documentation.

Three actual AI prompts and the corrections made are documented in `AI_Usage_Documentation.md`.

## Deployment

- GitHub Repository: https://github.com/jayashri20-cell/Medicine-Reminder-App
- Live Application: Deployment Pending

## Project Note

This application is developed for educational purposes only. It is not a medical product and should not be used for real treatment decisions.