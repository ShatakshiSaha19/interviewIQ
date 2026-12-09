# InterviewIQ.AI

**An AI-powered mock interview platform.** Upload your resume, pick a role and interview mode, and practise with an AI interviewer that asks personalised questions by voice, times your answers, scores them and gives you a detailed performance report.

Built with the **MERN stack** (MongoDB, Express, React, Node.js), **Firebase Google Auth**, **OpenRouter (GPT-4o-mini)** and **Razorpay**.

🔗 **Live demo:** https://interviewiq-client-49r3.onrender.com
(The backend is hosted on Render's free tier, so the first request after a period of inactivity can take up to a minute while the server wakes up.)

---

## Features

- **Google sign-in**: one-click login with Firebase; sessions are kept with a JWT stored in a cookie.
- **Resume analysis**: upload a PDF resume. The server extracts its text and the AI pulls out your role, experience, projects and skills to pre-fill the interview setup.
- **Personalised questions**: the AI generates 5 questions for your role, experience and resume, getting harder as you go (easy, easy, medium, medium, hard).
- **Two interview modes**: **Technical** and **HR**.
- **Voice interview**: an animated AI interviewer reads each question aloud (text-to-speech with subtitles). You answer by speaking (speech-to-text) or typing.
- **Timed answers**: each question has a countdown (60 to 120 seconds) and the answer is submitted automatically when time runs out.
- **AI evaluation**: every answer is scored from 0 to 10 on **confidence**, **communication** and **correctness**, with short feedback written like a real interviewer's.
- **Analytics dashboard**: overall score, skill bars, a score-per-question trend chart and feedback for each question.
- **PDF report**: download your interview report as a PDF.
- **Interview history**: see all your past interviews and reopen any report.
- **Credits and payments**: new users get 100 free credits and each interview costs 50. You can buy more credit packs through Razorpay, and every payment is checked on the server before credits are added.

---

## Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, Vite, Tailwind CSS v4, Redux Toolkit, React Router, Axios, Motion (animations), Recharts, react-circular-progressbar, jsPDF + jspdf-autotable, react-icons |
| **Backend** | Node.js (ES modules), Express 5, Mongoose, JSON Web Tokens, cookie-parser, CORS, Multer, pdfjs-dist, dotenv |
| **Database** | MongoDB |
| **Authentication** | Firebase Authentication (Google provider) + JWT in a cookie |
| **AI** | OpenRouter API (`openai/gpt-4o-mini`) |
| **Payments** | Razorpay (orders, Checkout, HMAC-SHA256 signature check) |
| **Browser APIs** | Web Speech API (`SpeechSynthesis`, `webkitSpeechRecognition`) |

---

## Architecture

```
 ┌──────────────────────┐   REST / JSON + JWT cookie   ┌──────────────────────┐
 │  React SPA (client)  │ ───────────────────────────► │  Express API (server)│
 │  Vite · Tailwind     │ ◄─────────────────────────── │  routes → middleware │
 │  Redux · Router      │                              │  → controllers       │
 └─────────┬────────────┘                              └───┬──────────┬───────┘
           │ Google sign-in                                │          │
           ▼                                               ▼          ▼
    Firebase Auth                                       MongoDB    OpenRouter (LLM)
           Razorpay Checkout  ◄──── order / verify ────►  Razorpay API
```

The server uses a layered, MVC-style structure:
- **routes** map URLs to controllers.
- **middlewares** handle login checks and file uploads.
- **controllers** contain the business logic.
- **models** define the Mongoose schemas.
- **services** wrap the external APIs (OpenRouter and Razorpay).

---

## Project Structure

```
interviewIQ/
├── client/                      # React frontend (Vite)
│   ├── index.html               # loads the Razorpay Checkout script
│   └── src/
│       ├── App.jsx              # routes + restores the logged-in user on load
│       ├── main.jsx             # Router + Redux Provider
│       ├── redux/               # store + userSlice
│       ├── utils/firebase.js    # Firebase app, auth and Google provider
│       ├── pages/               # Home, Auth, InterviewPage, InterviewHistory, InterviewReport, Pricing
│       ├── components/          # Navbar, Footer, AuthModel, Timer, Step1SetUp, Step2Interview, Step3Report
│       └── assets/              # illustrations + AI avatar videos
│
└── server/                      # Express backend
    ├── index.js                 # app setup, middleware, routers, server start
    ├── config/                  # MongoDB connection, JWT generation
    ├── middlewares/             # isAuth (JWT check), multer (PDF upload)
    ├── models/                  # User, Interview (with embedded questions), Payment
    ├── routes/                  # auth, user, interview, payment
    ├── controllers/             # business logic for each route group
    ├── services/                # OpenRouter (AI) and Razorpay clients
    └── public/                  # temporary folder for uploaded resumes
```

---

## API Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/google` | – | Log in or sign up with Google; sets the JWT cookie |
| GET | `/api/auth/logout` | – | Clears the auth cookie |
| GET | `/api/user/current-user` | ✅ | Returns the logged-in user |
| POST | `/api/interview/resume` | ✅ | Uploads a PDF resume and returns the AI-extracted role, experience, projects and skills |
| POST | `/api/interview/generate-questions` | ✅ | Generates 5 questions and deducts 50 credits |
| POST | `/api/interview/submit-answer` | ✅ | Scores one answer with AI and returns feedback |
| POST | `/api/interview/finish` | ✅ | Calculates the final scores and marks the interview completed |
| GET | `/api/interview/get-interview` | ✅ | Lists the user's interviews (newest first) |
| GET | `/api/interview/report/:id` | ✅ | Returns the full report for one interview |
| POST | `/api/payment/order` | ✅ | Creates a Razorpay order |
| POST | `/api/payment/verify` | ✅ | Checks the payment signature and adds credits |

---

## Getting Started

### Prerequisites
- Node.js 18 or later
- A MongoDB database (local or MongoDB Atlas)
- A Firebase project with Google sign-in enabled
- An OpenRouter API key
- Razorpay API keys (test mode works for development)

### 1. Clone the repository
```bash
git clone https://github.com/ShatakshiSaha19/interviewIQ.git
cd interviewIQ
```

### 2. Backend setup
```bash
cd server
npm install
```
Create `server/.env`:
```env
PORT=8000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
OPENROUTER_API_KEY=your_openrouter_api_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```
Start the server:
```bash
npm run dev
```

### 3. Frontend setup
```bash
cd client
npm install
```
Create `client/.env`:
```env
VITE_FIREBASE_APIKEY=your_firebase_api_key
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```
Start the app:
```bash
npm run dev
```

The frontend runs at `http://localhost:5173` and the API at `http://localhost:8000`.

> **Running locally:** the code currently points to the deployed URLs. For local development, set `ServerURL` in `client/src/App.jsx` to `http://localhost:8000` and the CORS `origin` in `server/index.js` to `http://localhost:5173`.

> **Note:** voice answers use `webkitSpeechRecognition`, so use **Chrome** or **Edge** for the full voice experience. In other browsers you can type your answers.

---

## How It Works

1. **Sign in** with Google. The server creates your account (with 100 free credits) and sets a JWT cookie.
2. **Set up** the interview: enter a role and your experience, choose Technical or HR, and optionally upload your resume for AI analysis.
3. **Start**: the AI generates 5 personalised questions (50 credits).
4. **Interview**: the AI interviewer greets you and asks each question aloud. You answer before the timer runs out and get instant feedback after each answer.
5. **Report**: see your overall score, skill breakdown, trend chart and feedback for each question, then download the report as a PDF.
6. **History and Pricing**: review past interviews at any time, or buy more credits through Razorpay.

---

## Credit Plans

| Plan | Price | Credits |
|---|---|---|
| Free (default) | ₹0 | 100 |
| Starter Pack | ₹100 | 150 |
| Pro Pack | ₹500 | 650 |

---

## Roadmap

- [ ] Follow-up questions based on the candidate's previous answer
- [ ] Server-side speech-to-text so voice answers work in every browser
- [ ] Progress analytics across multiple interviews
- [ ] Coding-round mode with an in-browser editor
- [ ] Automated tests and a CI/CD pipeline
- [x] Production deployment (Render)

---

## Author

**Shatakshi Saha** · [GitHub](https://github.com/ShatakshiSaha19)
