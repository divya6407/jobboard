Divya-6407
divyashree6407
mongodb+srv://divyashree6407:<Divya-6407>@jobboard.fk29m0b.mongodb.net/jobboard
# 💼 Job Board & Application Tracker
A full-stack MERN app built with ES Modules (import/export).
Employers post jobs. Seekers apply and track applications.

---

## 🗂 Project Structure

```
jobboard/
├── backend/     ← Node.js + Express + MongoDB API
└── frontend/    ← React app
```

---

## ⚙️ Prerequisites

Make sure these are installed on your machine:

| Tool        | Check with          | Install from                   |
|-------------|---------------------|-------------------------------|
| Node.js 18+ | node --version      | https://nodejs.org             |
| npm         | npm --version       | comes with Node                |
| Git         | git --version       | https://git-scm.com            |

---

## 🍃 Step 1 — MongoDB Atlas Setup

You need a free cloud database. Follow these steps:

1. Go to https://mongodb.com/atlas and sign up for free
2. Click "Build a Database" → choose M0 FREE
3. Pick any cloud provider and region → click "Create"
4. Go to "Database Access" → Add New User
   - Username: pick one (e.g. myuser)
   - Password: pick a strong one (save it!)
   - Role: "Read and write to any database"
5. Go to "Network Access" → Add IP Address → Allow Access from Anywhere (0.0.0.0/0)
6. Go to "Database" → click "Connect" → "Connect your application"
7. Copy the connection string — it looks like:
   mongodb+srv://myuser:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
8. Replace <password> with your actual password and add the db name:
   mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/jobboard?retryWrites=true&w=majority

---

## 🚀 Step 2 — Backend Setup

Open a terminal and run:

```bash
# 1. Go into the backend folder
cd jobboard/backend

# 2. Copy the example env file
cp .env.example .env

# 3. Open .env and fill in your values
#    - MONGO_URI  → paste your Atlas connection string here
#    - JWT_SECRET → any long random string (e.g. mySuperSecretKey123456789)
#    (on Mac/Linux you can open with: nano .env)
#    (on Windows: notepad .env)

# 4. Install dependencies
npm install

# 5. Start the development server
npm run dev
```

You should see:
```
✅ Server running on http://localhost:5000
✅ MongoDB Atlas connected
```

### Verify the backend is working:
Open your browser and visit: http://localhost:5000/api/health
You should see: { "success": true, "message": "Job Board API is running!" }

---

## 💻 Step 3 — Frontend Setup

Open a NEW terminal (keep the backend running) and run:

```bash
# 1. Go into the frontend folder
cd jobboard/frontend

# 2. Copy the example env file
cp .env.example .env
#    The default value (http://localhost:5000/api) is correct for local dev
#    No changes needed unless your backend runs on a different port

# 3. Install dependencies
npm install

# 4. Start the React development server
npm start
```

The browser will automatically open http://localhost:3000

---

## 🧪 Step 4 — Test the App

### Using the Browser:
1. Go to http://localhost:3000
2. Click "Sign Up" → register as an Employer
3. Post a job from the dashboard
4. Log out → Sign Up again as a Job Seeker
5. Browse jobs → apply to the one you posted
6. Log back in as the Employer → see the application in the dashboard

### Using Postman or Thunder Client (VS Code extension):
```
POST  http://localhost:5000/api/auth/register
Body (JSON):
{
  "name": "Alice",
  "email": "alice@test.com",
  "password": "pass123",
  "role": "seeker"
}

POST  http://localhost:5000/api/auth/login
Body (JSON):
{
  "email": "alice@test.com",
  "password": "pass123"
}
→ Copy the token from the response

GET   http://localhost:5000/api/jobs
→ No token needed (public)

GET   http://localhost:5000/api/auth/me
Header: Authorization: Bearer <paste_token_here>
→ Returns current user
```

---

## 📡 All API Endpoints

| Method | Endpoint                          | Access         | Description                    |
|--------|-----------------------------------|----------------|-------------------------------|
| POST   | /api/auth/register                | Public         | Create account                 |
| POST   | /api/auth/login                   | Public         | Login, get token               |
| GET    | /api/auth/me                      | Any logged in  | Get current user               |
| GET    | /api/jobs                         | Public         | List jobs (filter + paginate)  |
| GET    | /api/jobs/:id                     | Public         | Single job detail              |
| GET    | /api/jobs/my-jobs                 | Employer       | Employer's own listings        |
| POST   | /api/jobs                         | Employer       | Create a job listing           |
| PUT    | /api/jobs/:id                     | Employer       | Update their job               |
| DELETE | /api/jobs/:id                     | Employer       | Delete job + all applications  |
| POST   | /api/applications/:jobId          | Seeker         | Apply to a job                 |
| GET    | /api/applications/my              | Seeker         | My applications + stats        |
| GET    | /api/applications/job/:jobId      | Employer       | Applicants for a job           |
| PATCH  | /api/applications/:id/status      | Employer       | Update applicant status        |

---

## 🌍 Deployment (when you're ready)

### Backend → Render (free)
1. Push backend/ to GitHub
2. Go to render.com → New Web Service
3. Connect your repo
4. Root Directory: backend
5. Build Command: npm install
6. Start Command: node server.js
7. Add environment variables (same as your .env)
8. Deploy → copy the URL (e.g. https://jobboard-api.onrender.com)

### Frontend → Vercel (free)
1. Push frontend/ to GitHub
2. Go to vercel.com → New Project → Import repo
3. Set REACT_APP_API_URL = https://jobboard-api.onrender.com/api
4. Deploy → done!

### Don't forget:
- Update CLIENT_URL in Render env vars to your Vercel URL
- MongoDB Atlas: Network Access already allows all IPs (0.0.0.0/0)

---

## 🔧 Common Issues & Fixes

| Problem                                    | Fix                                                       |
|--------------------------------------------|-----------------------------------------------------------|
| "Cannot use import statement"              | Check "type": "module" is in backend/package.json        |
| MongoDB connection failed                  | Check MONGO_URI in .env, check Atlas Network Access      |
| CORS error in browser                      | Check CLIENT_URL in backend .env matches frontend URL    |
| 401 on protected routes                    | Check token is in localStorage, check JWT_SECRET in .env |
| "Email already registered"                 | That email exists — try logging in instead               |
| "Already applied to this job"              | You applied before — check your dashboard                |
| Port 5000 already in use                   | Change PORT in .env or kill the process using that port  |
| React app shows blank page                 | Check browser console for errors, check .env file        |

---

## 📁 Backend File Reference

```
backend/
├── server.js                  ← Entry point, middleware, route mounting
├── config/db.js               ← MongoDB Atlas connection
├── utils/asyncHandler.js      ← Wraps controllers, no try/catch needed
├── models/
│   ├── User.js                ← Schema, bcrypt hook, comparePassword method
│   ├── Job.js                 ← Schema, text index, virtual applicationCount
│   └── Application.js        ← Schema, compound unique index, getStats static
├── middleware/
│   └── authMiddleware.js      ← protect (verify JWT) + authorize (check role)
├── controllers/
│   ├── authController.js      ← register, login, getMe
│   ├── jobController.js       ← getJobs, getJob, getMyJobs, createJob, updateJob, deleteJob
│   └── appController.js       ← applyToJob, getMyApplications, getJobApplications, updateStatus
└── routes/
    ├── authRoutes.js          ← /api/auth/*
    ├── jobRoutes.js           ← /api/jobs/*
    └── appRoutes.js           ← /api/applications/*
```

---

Built with: React · Node.js · Express · MongoDB Atlas · Mongoose · JWT · ESM
