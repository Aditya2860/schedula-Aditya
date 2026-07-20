# Schedula – Backend Internship Day 1

A healthcare appointment booking system backend built with NestJS, TypeScript & PostgreSQL.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | NestJS |
| Language | TypeScript |
| Database | PostgreSQL |
| API Testing | Hoppscotch / Postman |
| Version Control | Git & GitHub |

---

## Getting Started

### Prerequisites

- Node.js >= 18
- npm >= 9
- PostgreSQL (locally or via Docker)

### Installation

```bash
# Install dependencies
npm install

# Start in development mode
npm run start:dev
```

The app will be running at: **http://localhost:3000**

---

## Project Structure

```
schedula-aditya/
├── src/
│   ├── app.controller.ts     # Root controller
│   ├── app.module.ts         # Root module
│   ├── app.service.ts        # Root service
│   └── main.ts               # Entry point
├── test/
│   └── app.e2e-spec.ts       # End-to-end tests
├── ER-Diagram.md             # Database design
├── nest-cli.json
├── tsconfig.json
└── package.json
```

---

## ER Diagram

See [ER-Diagram.md](./ER-Diagram.md) for the full Entity Relationship design including:

- All 12 core entities
- Relationship descriptions
- Cardinality table
- Full PostgreSQL SQL schema

### Core Entities Overview

```
Patient ──── Appointment ──── Doctor
                 │                └── TimeSlot
                 ├── Payment
                 ├── Feedback
                 └── Reminder

Patient ──── MedicalRecord ──── Doctor
Patient ──── FamilyMember
Patient ──── Notification
Patient ──── SupportTicket
Clinic  ──── Doctor
```

---

## Run Tests

```bash
# Unit tests
npm run test

# End-to-end tests
npm run test:e2e

# Test coverage
npm run test:cov
```

---

## Day 1 Deliverables

- [x] NestJS project setup
- [x] Project pushed to GitHub
- [x] ER Diagram created
- [x] Pull Request raised

---

## Branch Strategy

| Branch | Purpose |
|---|---|
| `main` | Stable production-ready code |
| `intern/aditya-main` | Intern main branch |
| `feature/project-setup` | Day 1 – Project scaffold |
| `feature/er-diagram` | Day 1 – ER Diagram |

---

## Resources

- [NestJS Docs](https://docs.nestjs.com)
- [TypeORM Docs](https://typeorm.io)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)
