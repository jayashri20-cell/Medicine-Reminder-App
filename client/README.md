
# MedBuddy – Medicine Reminder Application

## Project Description
MedBuddy is a Medicine Reminder Application developed using the MERN Stack. It helps users manage their medicines by adding medicine names, dosage, dates and timings. Users can view their medicines, receive in-app reminder labels and mark medicines as taken.

## Features
- User Registration and Login
- JWT Authentication
- Add, View, Edit and Delete Medicines
- Mark Medicines as Taken
- Dashboard
- Today's Medicines
- Due Now, Upcoming and Missed Reminders
- Medicine History
- Health Profile
- Settings
- User-specific Medicine Management

## Technologies Used
- MongoDB Atlas
- Express.js
- React.js
- Node.js
- JavaScript
- CSS
- JWT
- bcrypt
- Postman
- Git and GitHub

## Project Structure
- client – React Frontend
- server – Node.js and Express Backend

## Installation and Setup

### 1. Clone Repository
```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Install Backend Dependencies
```bash
cd server
npm install
```

### 3. Install Frontend Dependencies
```bash
cd client
npm install
```

### 4. Environment Variables

Create a `.env` file inside the server folder.

Required variables:
- PORT
- MONGO_URI
- JWT_SECRET

### 5. Run Backend
```bash
cd server
node index.js
```

### 6. Run Frontend
```bash
cd client
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register User |
| POST | /api/auth/login | Login User |
| POST | /api/medicines | Add Medicine |
| GET | /api/medicines | Get Medicines |
| GET | /api/medicines/:id | Get Single Medicine |
| PUT | /api/medicines/:id | Update Medicine |
| DELETE | /api/medicines/:id | Delete Medicine |
| PATCH | /api/medicines/:id/taken | Mark as Taken |

## Authentication
JWT authentication is used to protect medicine APIs. Passwords are hashed using bcrypt.

## Testing
API endpoints are tested using Postman.

## AI-Assisted Development
AI tools were used for code assistance, debugging and documentation.

Actual prompts and corrections will be documented separately.

## Project Note
This application is developed for educational purposes only. It is not a medical product and should not be used for real treatment decisions.
