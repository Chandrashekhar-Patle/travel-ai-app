# AI Travel Itinerary Generator

An AI-powered MERN stack web application that allows users to upload travel booking documents (PDFs/images) and automatically generates a structured travel itinerary using AI.

# Features

## Authentication
- JWT-based Login/Register
- Protected routes
- Secure user sessions

## Travel Document Upload
- Upload PDFs and images
- Supports:
  - Flight tickets
  - Hotel bookings
  - Travel documents

## AI-Powered Extraction
- Extracts travel information from uploaded documents
- OCR/Text extraction support

## AI Itinerary Generation
- Generates:
  - Destination details
  - Travel schedule
  - Daily plans
  - Hotels
  - Activities
  - Transportation suggestions
  - Budget recommendations

## Itinerary Management
- Save itineraries to MongoDB
- View itinerary history
- View detailed itinerary pages

## Sharing Functionality
- Public shareable itinerary links
- Product-oriented sharing experience

## Responsive UI
- Mobile-friendly React.js frontend
- Clean and modern UI using Tailwind CSS

---

# Tech Stack

## Frontend
- React.js
- React Router DOM
- Axios
- Tailwind CSS

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Multer

## AI & OCR
- OpenRouter / Gemini API
- PDF Text Extraction
- OCR Processing

---

# Folder Structure

```txt
travel-ai-app/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── server.js
```

---

# Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/travel-ai-app.git
```

---

# Backend Setup

## Navigate to server

```bash
cd server
```

## Install dependencies

```bash
npm install
```

## Create `.env`

```env
PORT=5000

MONGO_URI=your_mongodb_connection

JWT_SECRET=your_secret_key

OPENROUTER_API_KEY=your_openrouter_key
or 
GEMINI_API_KEY=your_gemini_key
```

## Start Backend

```bash
npm run dev
```

---

# Frontend Setup

## Navigate to frontend

```bash
cd frontend
```

## Install dependencies

```bash
npm install
```

## Create `.env`

```env
VITE_API_URL=http://localhost:5000/api
```

## Start Frontend

```bash
npm run dev
```

---

# API Endpoints

## Authentication

### Register

```http
POST /api/auth/register
```

### Login

```http
POST /api/auth/login
```

---

## Upload & AI Generation

### Upload Booking Document

```http
POST /api/upload
```

---

## Itinerary Management

### Save Itinerary

```http
POST /api/itinerary/save
```

### Get User Itineraries

```http
GET /api/itinerary/my-itineraries
```

### Get Single Itinerary

```http
GET /api/itinerary/:id
```

### Public Shared Itinerary

```http
GET /api/itinerary/public/:id
```

---

# Deployment


## Database
- MongoDB Compass

---

# Screenshots

Add screenshots here after deployment.

Example:
- Login Page
- Upload Dashboard
- AI Generated Itinerary
- My Trips Page
- Share Page

