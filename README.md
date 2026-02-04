# Unicraft Tech - Idea Validator (Prototype)

A full-stack web application designed to help entrepreneurs validate their business ideas using AI-driven analysis. This project was built as part of the Unicraft Tech challenge.

## 🚀 Features

- **Idea Submission Form**: Intuitive UI for submitting business concepts.
- **AI Analysis (Mock)**: Server-side logic to evaluate viability based on industry and complexity.
- **Instant Feedback**: Real-time scoring, estimated timeline, and tech stack recommendations.
- **Full-Stack Architecture**: Monorepo setup with separate Client and Server environments.
- **Containerized**: Fully Dockerized for consistent deployment.

## 🛠️ Tech Stack

### Frontend (`/client`)
- **Framework**: React 19 + Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **State Management**: React Hooks

### Backend (`/server`)
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **API**: RESTful architecture

### Infrastructure
- **Docker & Docker Compose**: For orchestration.
- **Concurrently**: For running local dev scripts.

---

## 🏁 Getting Started

### Option 1: Run with Docker (Recommended)
The easiest way to run the entire stack.

1. **Build and Start:**
   ```bash
   docker-compose up --build
   ```
2. **Access the App:**
   - Frontend: [http://localhost:5173](http://localhost:5173)
   - Backend API: [http://localhost:3000](http://localhost:3000)

### Option 2: Run Locally (Node.js)
If you prefer running directly on your machine.

1. **Install Dependencies:**
   ```bash
   npm install
   ```
   *(This installs dependencies for root, client, and server workspaces)*

2. **Start Development Servers:**
   ```bash
   npm run dev
   ```
   This will run both client and server concurrently.

---

## 📂 Project Structure

```
fullstack/
├── client/                 # frontend (React + Vite)
│   ├── src/
│   ├── Dockerfile
│   └── tailwind.config.js
├── server/                 # Backend (Express + Node)
│   ├── src/
│   └── Dockerfile
├── docker-compose.yml      # Container orchestration
└── package.json            # Root configuration
```

## 🔌 API Endpoints

### `POST /api/validate`
Analyzes a submitted business idea.

**Request Body:**
```json
{
  "title": "My Startup",
  "description": "An AI platform for...",
  "industry": "Technology"
}
```

**Response:**
```json
{
  "score": 85,
  "feedback": "High potential...",
  "estimatedTime": "3-6 Months",
  "recommendedTech": ["React", "Node.js"]
}
```
