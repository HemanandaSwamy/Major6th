📘 DoodleRoom – Remote Learning Platform
📖 Overview

DoodleRoom is a full-stack classroom management and remote learning platform designed to provide a seamless educational experience for teachers and students. It integrates role-based dashboards, JWT authentication, announcements and assignments, and real-time video meetings, bridging the gap between traditional and online classrooms.

Built using Angular, Spring Boot, MySQL, and a Next.js micro-frontend with Stream Video SDK, the platform mirrors enterprise-level virtual classrooms while remaining modular, secure, and scalable.

🚀 Features
👩‍🏫 Teacher Module

Create and manage classrooms

Post announcements and assignments

Review and grade student submissions

Host live video meetings with screen sharing and recording

👨‍🎓 Student Module

Join classrooms using class keys

View announcements and assignments

Submit assignments (file uploads supported)

Join live video meetings with interactive controls

🔐 Security

JWT-based authentication and authorization

Role-based access control (Teacher/Student)

Input validation on client and server

CORS-enabled secure communication between Angular and Spring Boot

📹 Video Meeting Integration

Implemented as a Next.js micro-frontend

Clerk for authentication

Stream Video SDK for:

Real-time video/audio

Screen sharing and recording

Grid-based UI for participants

🏗️ Architecture

System Components:

Frontend: Angular (TypeScript, HTML, CSS)

Backend: Spring Boot (Java, REST APIs)

Database: MySQL

Video Module: Next.js + Clerk + Stream Video SDK

Architecture Flow:

[Angular Frontend]  ←→  [Next.js + Stream SDK (Video Calls)]
       ↑
       ↓
 [Spring Boot REST API]
       ↓
     [MySQL DB]

🗄️ Database Schema

Tables:

user – user profile and credentials

role & user_role – role-based access

classes – classroom metadata

announcement – announcements per class

assignment – tasks and submissions

⚙️ Technology Stack
Layer	Technology Used
Frontend	Angular (TypeScript, HTML, CSS)
Backend	Spring Boot (Java)
Database	MySQL
Video Meeting	Next.js (React) + Stream Video SDK
Auth (WebApp)	JWT with Spring Security
Auth (Video)	Clerk (for Next.js micro-frontend)
✅ Key Achievements

Role-based dashboards for teachers and students

JWT-secured authentication and authorization

Real-time video conferencing via Stream SDK

File upload for assignments with teacher review

Micro-frontend integration of Next.js with Angular

🔮 Future Scope

Real-time chat system inside classrooms

Automated attendance tracking via video participation

Grading system for assignments

Notifications (push & in-app)

Super-admin panel for system-level management

Cross-platform mobile app (Ionic/Flutter)

AI-assisted features (plagiarism detection, recommendations)
