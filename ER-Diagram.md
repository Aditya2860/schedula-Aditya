# Schedula – ER Diagram

> **Healthcare Appointment Booking System**
> Based on the Schedula Patient & Doctor wireframes.

---

## Core Entities

| Entity | Key Attributes |
|---|---|
| **Patient** | PatientID (PK), Name, Mobile, DOB, Age, Gender, Weight, Email |
| **Doctor** | DoctorID (PK), Name, Specialization, Experience, Qualification, ClinicID (FK) |
| **Clinic** | ClinicID (PK), Name, Address, Contact |
| **Appointment** | AppointmentID (PK), PatientID (FK), DoctorID (FK), SlotID (FK), ClinicID (FK), Status, TokenNo, BookingDate, VisitType |
| **TimeSlot** | SlotID (PK), DoctorID (FK), Date, StartTime, EndTime, Availability |
| **Payment** | PaymentID (PK), AppointmentID (FK), Amount, Status, PaymentMethod, TransactionID |
| **MedicalRecord** | RecordID (PK), PatientID (FK), DoctorID (FK), Diagnosis, Prescription, ReportDate |
| **Feedback** | FeedbackID (PK), AppointmentID (FK), DoctorRating, ClinicRating, WaitingTimeRating, Comments |
| **Reminder** | ReminderID (PK), AppointmentID (FK), ReminderTime, Status |
| **SupportTicket** | TicketID (PK), PatientID (FK), Subject, Description, Status |
| **FamilyMember** | FamilyID (PK), PatientID (FK), Name, Relation, Age, Gender |
| **Notification** | NotificationID (PK), PatientID (FK), Message, Type, CreatedAt, ReadStatus |

---

## Relationships

```
Patient
   │
   ├── books ───────────────► Appointment
   │                              │
   │                              ├── scheduled with ───► Doctor
   │                              │                           │
   │                              │                           └── has ───► TimeSlot
   │                              │
   │                              ├── generates ──► Payment
   │                              │
   │                              ├── receives ───► Reminder
   │                              │
   │                              └── receives ───► Feedback
   │
   ├── owns ───────────────► MedicalRecord
   │
   ├── raises ─────────────► SupportTicket
   │
   ├── receives ───────────► Notification
   │
   └── manages ────────────► FamilyMember

Doctor
   │
   ├── works at ───────────► Clinic
   │
   ├── has many ───────────► TimeSlot
   │
   └── writes ─────────────► MedicalRecord
```

---

## Cardinality

| Relationship | Cardinality |
|---|---|
| Patient → Appointment | 1 : N |
| Doctor → Appointment | 1 : N |
| TimeSlot → Appointment | 1 : 1 |
| Doctor → TimeSlot | 1 : N |
| Appointment → Payment | 1 : 0..1 |
| Appointment → Feedback | 1 : 0..1 |
| Appointment → Reminder | 1 : N |
| Patient → MedicalRecord | 1 : N |
| Doctor → MedicalRecord | 1 : N |
| Clinic → Doctor | 1 : N |
| Patient → FamilyMember | 1 : N |
| Patient → SupportTicket | 1 : N |
| Patient → Notification | 1 : N |

---

## SQL Schema (PostgreSQL)

```sql
-- Clinic
CREATE TABLE Clinic (
  clinic_id   SERIAL PRIMARY KEY,
  name        VARCHAR(255) NOT NULL,
  address     TEXT,
  contact     VARCHAR(20)
);

-- Doctor
CREATE TABLE Doctor (
  doctor_id       SERIAL PRIMARY KEY,
  name            VARCHAR(255) NOT NULL,
  specialization  VARCHAR(100),
  experience      INT,
  qualification   VARCHAR(255),
  clinic_id       INT REFERENCES Clinic(clinic_id)
);

-- Patient
CREATE TABLE Patient (
  patient_id  SERIAL PRIMARY KEY,
  name        VARCHAR(255) NOT NULL,
  mobile      VARCHAR(15) UNIQUE NOT NULL,
  dob         DATE,
  age         INT,
  gender      VARCHAR(10),
  weight      DECIMAL(5,2),
  email       VARCHAR(255) UNIQUE
);

-- TimeSlot
CREATE TABLE TimeSlot (
  slot_id     SERIAL PRIMARY KEY,
  doctor_id   INT NOT NULL REFERENCES Doctor(doctor_id),
  date        DATE NOT NULL,
  start_time  TIME NOT NULL,
  end_time    TIME NOT NULL,
  availability BOOLEAN DEFAULT TRUE
);

-- Appointment
CREATE TABLE Appointment (
  appointment_id  SERIAL PRIMARY KEY,
  patient_id      INT NOT NULL REFERENCES Patient(patient_id),
  doctor_id       INT NOT NULL REFERENCES Doctor(doctor_id),
  slot_id         INT REFERENCES TimeSlot(slot_id),
  clinic_id       INT REFERENCES Clinic(clinic_id),
  status          VARCHAR(20) DEFAULT 'BOOKED',  -- BOOKED, CANCELLED, COMPLETED, RESCHEDULED
  token_no        INT,
  booking_date    TIMESTAMP DEFAULT NOW(),
  visit_type      VARCHAR(20)  -- IN_PERSON, ONLINE
);

-- Payment
CREATE TABLE Payment (
  payment_id      SERIAL PRIMARY KEY,
  appointment_id  INT UNIQUE NOT NULL REFERENCES Appointment(appointment_id),
  amount          DECIMAL(10,2),
  status          VARCHAR(20) DEFAULT 'PENDING',  -- PENDING, PAID, REFUNDED
  payment_method  VARCHAR(50),
  transaction_id  VARCHAR(100) UNIQUE
);

-- MedicalRecord
CREATE TABLE MedicalRecord (
  record_id    SERIAL PRIMARY KEY,
  patient_id   INT NOT NULL REFERENCES Patient(patient_id),
  doctor_id    INT NOT NULL REFERENCES Doctor(doctor_id),
  diagnosis    TEXT,
  prescription TEXT,
  report_date  DATE DEFAULT CURRENT_DATE
);

-- Feedback
CREATE TABLE Feedback (
  feedback_id         SERIAL PRIMARY KEY,
  appointment_id      INT UNIQUE NOT NULL REFERENCES Appointment(appointment_id),
  doctor_rating       SMALLINT CHECK (doctor_rating BETWEEN 1 AND 5),
  clinic_rating       SMALLINT CHECK (clinic_rating BETWEEN 1 AND 5),
  waiting_time_rating SMALLINT CHECK (waiting_time_rating BETWEEN 1 AND 5),
  comments            TEXT
);

-- Reminder
CREATE TABLE Reminder (
  reminder_id     SERIAL PRIMARY KEY,
  appointment_id  INT NOT NULL REFERENCES Appointment(appointment_id),
  reminder_time   TIMESTAMP,
  status          VARCHAR(20) DEFAULT 'PENDING'  -- PENDING, SENT
);

-- SupportTicket
CREATE TABLE SupportTicket (
  ticket_id   SERIAL PRIMARY KEY,
  patient_id  INT NOT NULL REFERENCES Patient(patient_id),
  subject     VARCHAR(255),
  description TEXT,
  status      VARCHAR(20) DEFAULT 'OPEN'  -- OPEN, IN_PROGRESS, RESOLVED
);

-- FamilyMember
CREATE TABLE FamilyMember (
  family_id   SERIAL PRIMARY KEY,
  patient_id  INT NOT NULL REFERENCES Patient(patient_id),
  name        VARCHAR(255),
  relation    VARCHAR(50),
  age         INT,
  gender      VARCHAR(10)
);

-- Notification
CREATE TABLE Notification (
  notification_id SERIAL PRIMARY KEY,
  patient_id      INT NOT NULL REFERENCES Patient(patient_id),
  message         TEXT,
  type            VARCHAR(50),  -- APPOINTMENT, REMINDER, PAYMENT, GENERAL
  created_at      TIMESTAMP DEFAULT NOW(),
  read_status     BOOLEAN DEFAULT FALSE
);
```

---

## Design Decisions

- **TimeSlot ↔ Appointment**: A slot can only be booked once (`UNIQUE` not enforced at DB level here — controlled at application layer via `availability` flag).
- **Payment is optional** (`0..1`) — some consultations may be free or billed externally.
- **Feedback is optional** — patients may or may not submit feedback post-visit.
- **FamilyMember** allows a patient to book on behalf of family, linked back to the primary patient account.
- **Notification** is patient-centric; doctor notifications can be added as a separate table (`DoctorNotification`) if needed.
