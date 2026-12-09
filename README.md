<p align="center">
  <img src="docs/banner.png" alt="Job Portal – full-stack MERN app for finding and posting jobs" width="100%" />
</p>

<h1 align="center">Job Portal</h1>

<p align="center">
  A full-stack <b>MERN</b> job portal where students find and apply for jobs and recruiters post jobs and manage applicants.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/Redux_Toolkit-2-764ABC?logo=redux&logoColor=white" alt="Redux Toolkit" />
  <img src="https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/MongoDB-Mongoose_8-47A248?logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
</p>

---

## ✨ Features

### For students (job seekers)
- 🔐 **Sign up / log in** with a profile photo; sessions use a JWT stored in an HTTP-only cookie (1-day expiry)
- 🏠 **Home page** with a hero search, category carousel and latest job cards
- 🔎 **Browse and search jobs** by keyword (matches title and description)
- 🧭 **Filter jobs** by location, industry and salary
- 📄 **Job details page** with a one-click **Apply** button
- 👤 **Profile page** – edit bio, skills and contact info, upload a **resume** (stored on Cloudinary)
- 📋 **Applied jobs table** showing the status of each application

### For recruiters (backend API)
- 🏢 Register and update **companies**
- 📝 **Post jobs** and list the jobs you've posted
- 👥 View **applicants** for each job and set status to `pending`, `accepted` or `rejected`

## 🏗️ Architecture

```mermaid
flowchart LR
    U[Browser] --> F["React + Vite frontend<br/>Redux Toolkit · shadcn/ui · Tailwind"]
    F -- "Axios (cookies)" --> B["Express API<br/>/api/v1/*"]
    B --> M[(MongoDB<br/>Mongoose)]
    B --> C[(Cloudinary<br/>photos & resumes)]
```

## 🛠️ Tech Stack

| Layer     | Technology |
| --------- | ---------- |
| Frontend  | React 18, Vite, React Router 6, Redux Toolkit + redux-persist, Axios |
| UI        | Tailwind CSS, shadcn/ui (Radix UI), lucide-react icons, Sonner toasts, Embla carousel |
| Backend   | Node.js, Express 4, cookie-parser, CORS |
| Auth      | JSON Web Tokens, bcryptjs password hashing |
| Database  | MongoDB with Mongoose 8 |
| Uploads   | Multer + DataURI → Cloudinary |

## 📡 API Reference

Base URL: `http://localhost:8000/api/v1` (port comes from `PORT` in `.env`)

| Method | Endpoint                               | Auth | Description                       |
| ------ | -------------------------------------- | :--: | --------------------------------- |
| POST   | `/user/register`                       |      | Register (multipart, profile photo) |
| POST   | `/user/login`                          |      | Log in and receive a cookie       |
| GET    | `/user/logout`                         |      | Clear the auth cookie             |
| POST   | `/user/profile/update`                 |  ✅  | Update profile / upload resume    |
| POST   | `/company/register`                    |  ✅  | Create a company                  |
| GET    | `/company/get`                         |  ✅  | List your companies               |
| GET    | `/company/get/:id`                     |  ✅  | Get a company by id               |
| PUT    | `/company/update/:id`                  |  ✅  | Update a company                  |
| POST   | `/job/post`                            |  ✅  | Post a job                        |
| GET    | `/job/get?keyword=`                    |  ✅  | List / search all jobs            |
| GET    | `/job/getadminjobs`                    |  ✅  | Jobs posted by the recruiter      |
| GET    | `/job/get/:id`                         |  ✅  | Get a job by id                   |
| GET    | `/application/apply/:id`               |  ✅  | Apply to a job                    |
| GET    | `/application/get`                     |  ✅  | Your applications                 |
| GET    | `/application/:id/applicants`          |  ✅  | Applicants for a job              |
| POST   | `/application/status/:id/update`       |  ✅  | Update an application's status    |

## 📂 Project Structure

```
Job-Portal-Application/
├── backend/
│   ├── index.js              # Express app, middleware, routes
│   ├── controllers/          # user, company, job, application logic
│   ├── models/               # Mongoose schemas
│   ├── routes/               # REST routes
│   ├── middlewares/          # isAuthenticated (JWT), multer upload
│   └── utils/                # db connection, datauri, cloudinary
└── frontend/
    ├── index.html
    └── src/
        ├── App.jsx           # Routes
        ├── components/       # Home, Jobs, Browse, Profile, JobDescription…
        │   ├── auth/         # Login, Signup
        │   ├── shared/       # Navbar, Footer
        │   └── ui/           # shadcn/ui components
        ├── hooks/            # useGetAllJobs
        ├── redux/            # store, authSlice, jobSlice
        └── utils/constant.js # API endpoint URLs
```

## 🚀 Getting Started

**Prerequisites:** Node.js 18+, npm, a MongoDB database (local or Atlas) and a free Cloudinary account.

### 1. Clone

```bash
git clone https://github.com/pranit9604/Job-Portal-Application.git
cd Job-Portal-Application
```

### 2. Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
MONGO_URI=your_mongodb_connection_string
PORT=8000
SECRET_KEY=any_long_random_string

# Cloudinary
CLOUD_NAME=your_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
```

Start the API:

```bash
npm run dev
```

### 3. Frontend

```bash
cd ../frontend
npm install
npm run dev
```

Open **http://localhost:5173**. The backend only accepts requests from this origin (see the CORS
settings in `backend/index.js`); check that the API URLs in `frontend/src/utils/constant.js` match your backend port.

## 🗺️ Roadmap

- [ ] Recruiter dashboard pages in the frontend (companies, job posting, applicants)
- [ ] Pagination for job listings
- [ ] Deploy frontend and backend

## 👤 Author

**Pranit Kakan** – [@pranit9604](https://github.com/pranit9604)

If you like this project, please give it a ⭐!
