# 🚕 Cool Cab Services Management System

A full-stack web application designed for enterprise cab services and fleet management. It provides role-based workspaces for **Admin, HR, Fleet Maintenance, Movement & Operations, Finance, and Quality Assurance (QA)** departments.

---

## 🚀 Tech Stack

### **Frontend**
- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components & Icons**: Lucide React Icons, Motion (Framer Motion)

### **Backend**
- **Runtime & Server**: Node.js, Express.js (TypeScript)
- **Database**: MongoDB (Mongoose ODM)
- **Authentication**: JWT (JSON Web Tokens) & bcryptjs
- **FileUploads**: Multer

### **Utilities & Integrations**
- **Reporting & Exports**: `exceljs` (Excel Export) and `pdfkit` (PDF Export)

---

## 🛠️ Prerequisites

Make sure you have the following installed on your machine:
- **Node.js**: `v18.0.0` or higher ([Download Node.js](https://nodejs.org/))
- **MongoDB**: Local MongoDB Community Server & MongoDB Compass **OR** MongoDB Atlas Connection String
- **npm** (comes with Node.js)

---

## 📦 Installation & Setup

### **1. Clone the Repository**
```bash
git clone https://github.com/your-username/cool-cab-services.git
cd cool-cab-services
```

### **2. Install Dependencies**
```bash
npm install
```

### **3. Configure Environment Variables**
Create a `.env` file in the root directory (based on `.env.example`):

```env
# Server Port
PORT=3000

# Secret Key for JWT Signing
JWT_SECRET="cool_cab_services_super_secret_jwt_key_2026"

# Local MongoDB Connection String
MONGO_URI="mongodb://127.0.0.1:27017/cool_cab_services"

# Optional: MongoDB Atlas Cloud String
# MONGO_URI="mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/cool_cab_services?retryWrites=true&w=majority"

# Optional: Gemini AI API Key
GEMINI_API_KEY=""
```

---

## ⚡ Running the Application

### **Start Development Server**
```bash
npm run dev
```

The application will start on **`http://localhost:3000`**.

---

## 🗄️ Database Management Commands

The system starts **completely empty** by default. You can seed demo data or reset the database anytime:

### **1. Seed Demo Data (Optional)**
To populate the database with initial Admin, Managers, Drivers, Vehicles, and Operations data:
```bash
npm run seed
```

### **2. Clear / Reset All Database Data**
To wipe all collections and restore a 100% empty system:
```bash
npm run clear
```

---

## 🔐 Default Login Credentials (After Running `npm run seed`)

| Department / Role | Username | Password |
| :--- | :--- | :--- |
| **👑 Admin** | `admin` | `admin123` |

---

## 📁 Project Structure

```text
cool-cab-services/
├── server/
│   ├── config/         # MongoDB Connection Configuration
│   ├── middleware/     # Auth & Role-based Access Middleware
│   ├── models/         # Mongoose Schemas & Models
│   ├── routes/         # Express API Route Handlers
│   ├── utils/          # PDF/Excel Export Utilities
│   ├── clearData.ts    # Database Reset Script
│   └── seed.ts         # Initial Data Seeding Script
├── src/
│   ├── api/            # Frontend API Services
│   ├── components/     # Reusable UI Components
│   ├── pages/          # Department Dashboards & Login Page
│   ├── types/          # TypeScript Interfaces
│   ├── App.tsx         # Main Application Component
│   └── main.tsx        # React Entry Point
├── server.ts           # Express Application Entry Point
├── package.json        # Dependencies and Scripts
└── tsconfig.json       # TypeScript Configuration
```

---


