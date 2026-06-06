# \# Neshimat Halev (נשימת הלב) - Production Full-Stack CMS \& Dashboard

# 

# A professional, full-stack Content Management System (CMS) and interactive client portal built to manage workshop scheduling, user suitability tracking, and dynamic content lifecycles for "Neshimat Halev" (נשימת הלב) — an emotional healing and breathwork workshop practice.

# 

# \## 🌟 Architectural Engineering Highlights

# 

# \* \*\*Decoupled Architecture with Graceful Degradation:\*\* Built on top of a resilient dual-layer architecture. The frontend runtime automatically monitors network availability; if the remote Express API node is unreachable, the client state machine seamlessly falls back to local storage models (`localStorage`) to guarantee uninterrupted operational availability.

# \* \*\*Token-Based JWT Authentication Middleware:\*\* Secures sensitive admin and client registration data matrices by implementing robust JSON Web Token (JWT) validation workflows. Admin dashboard pipelines restrict entry via encrypted verification interceptors, safeguarding against unauthorized API boundary traversal.

# \* \*\*Relational Local File-Database Hybrid:\*\* Employs a low-overhead, transaction-safe local file-system database layer. The Node subsystem serializes structural JSON states (`content.json`, `registrations.json`) atomically, bypassing the operational overhead of traditional external relational database servers while preserving cold data persistence across runtime container recycling.

# \* \*\*Dynamic Content Injection Loops:\*\* Implements advanced JavaScript DOM change-tracking mechanics. Custom event handlers recursively bind tracking parameters to dynamically populated forms, layout structures, and real-time early-bird countdown timers without fracturing underlying layout tree properties.

# 

# \---

# 

# \## 🛠️ Technology Core

# 

# \* \*\*Backend Engine:\*\* Node.js, Express.js REST Framework

# \* \*\*Security \& Auth:\*\* JSON Web Tokens (JWT), Client Session Handlers

# \* \*\*Frontend Architecture:\*\* HTML5 (Bi-directional RTL System), Fluid CSS Grid/Flexbox Layouts, Vanilla ECMAScript

# \* \*\*Data Typology:\*\* Flat JSON File-System Engines (Cold-Storage State Serialization)

# 

# \---

# 

# \## 📐 Endpoints \& Pipeline Processing Map

# 

# POST   /api/login              - Authenticates administration credentials, granting secure JWT access.

# GET    /api/content            - Streams localized text collections and UI configuration objects.

# PUT    /api/content            - Mutates live layout configurations securely (Requires Active JWT authorization).

# POST   /api/register           - Validates and ingests client workshop enrollment datasets.

# GET    /api/registrations      - Aggregates forest-wide user registration profiles for admin review.

# PUT    /api/registrations/:id  - Mutates individual registration states (Pending, Confirmed, Cancelled).

# GET    /api/health             - Diagnostic node endpoint verifying microservice runtime stability.

