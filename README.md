# Nepo – Doctor Appointment Management System

**Final Year Project (CS6P05NP)**  
**Student:** Rahil Kunwar (London Met ID: 24044059)  
**Supervisor:** Mrs. Eliza Gautam  
**Academic Year:** 2026

---

## 📌 About the Project

**Nepo** is a web-based Doctor-Patient Appointment Management System designed for clinics and hospitals in Nepal. It digitizes appointment scheduling, manages doctor availability, maintains patient medical records, and includes an AI-powered chatbot for 24/7 patient support.

The project follows the **Incremental Software Development Model** divided into 4 increments:
1. **Increment 1:** Core Authentication, RBAC & Profiles
2. **Increment 2:** Appointment Scheduling & Payments (eSewa/Khalti)
3. **Increment 3:** AI Chatbot Integration (Gemini API)
4. **Increment 4:** Medical Records, Admin Analytics & Deployment

---

## ✨ Key Features

- **Role-Based Dashboards:** Separate portals for Admin, Doctor, and Patient.
- **Secure Authentication:** JWT-based login, bcrypt password hashing, and Role-Based Access Control (RBAC).
- **Conflict-Free Booking:** Real-time slot availability to prevent double-booking.
- **AI Chatbot:** 24/7 patient support for FAQs, symptom guidance, and chat-based booking (with medical disclaimer).
- **Online Payments:** eSewa and Khalti gateway integration.
- **Medical Records:** Digital prescriptions, lab reports, and consultation history.
- **Admin Analytics:** Appointment trends, doctor utilization, and payment ledger.

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | Next.js (App Router, JSX), Tailwind CSS |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB Atlas (Mongoose) |
| **AI Chatbot** | Gemini API SDK (Node.js) |
| **Authentication** | JWT, bcryptjs, RBAC |
| **Payments** | eSewa, Khalti |
| **Tools** | Git, GitHub, Postman, Figma, VS Code |

---

## 📁 Project Structure

```text
nepo-project/
├── frontend/                 # Next.js UI (JSX + Tailwind v4)
│   ├── src/
│   │   ├── app/              # App Router pages
│   │   ├── components/       # Reusable UI components
│   │   ├── context/          # AuthContext
│   │   └── lib/              # Axios API instance
│   └── .env.local
├── backend/                  # Express REST API + MongoDB
│   ├── src/
│   │   ├── config/           # DB & env config
│   │   ├── controllers/      # Route logic
│   │   ├── middlewares/      # JWT auth & RBAC
│   │   ├── models/           # Mongoose schemas
│   │   ├── routes/           # API routes
│   │   └── utils/            # JWT & password helpers
│   └── .env
└── README.md
