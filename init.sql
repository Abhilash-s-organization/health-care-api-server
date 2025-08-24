-- Sample Hospitals
INSERT INTO "Hospitals" (name, address, phone, email, capacity, "establishedYear", "createdAt", "updatedAt")
VALUES 
('City Hospital', '123 Main St', '123-456-7890', 'info@cityhospital.com', 200, 1990, NOW(), NOW()),
('Green Valley Clinic', '45 Health Ave', '987-654-3210', 'contact@greenvalley.com', 50, 2005, NOW(), NOW());

-- Sample Doctors
INSERT INTO "Doctors" ("firstName", "lastName", specialization, phone, email, "experienceYears", salary, "HospitalId", "createdAt", "updatedAt")
VALUES
('John', 'Doe', 'Cardiology', '111-222-3333', 'johndoe@hospital.com', 10, 120000, 1, NOW(), NOW()),
('Jane', 'Smith', 'Dermatology', '444-555-6666', 'janesmith@hospital.com', 7, 95000, 1, NOW(), NOW());

-- Sample Patients
INSERT INTO "Patients" ("firstName", "lastName", dob, gender, phone, email, address, "bloodType", "emergencyContact", "HospitalId", "createdAt", "updatedAt")
VALUES
('Alice', 'Johnson', '1985-03-12', 'Female', '777-888-9999', 'alice@gmail.com', '12 Elm St', 'O+', 'Bob Johnson: 222-333-4444', 1, NOW(), NOW()),
('Bob', 'Williams', '1992-07-25', 'Male', '555-123-4567', 'bob@gmail.com', '98 Oak Rd', 'A-', 'Alice Williams: 111-222-3333', 2, NOW(), NOW());

-- Sample Diseases
INSERT INTO "Diseases" (name, description, severity, "createdAt", "updatedAt")
VALUES
('Hypertension', 'High blood pressure condition', 'Moderate', NOW(), NOW()),
('Diabetes', 'Chronic condition affecting sugar levels', 'Severe', NOW(), NOW());

-- Sample Symptoms
INSERT INTO "Symptoms" (name, description, duration, severity, "createdAt", "updatedAt")
VALUES
('Headache', 'Persistent pain in head region', '2 days', 'Mild', NOW(), NOW()),
('Fatigue', 'Extreme tiredness', '1 week', 'Moderate', NOW(), NOW());

-- Sample Appointments
INSERT INTO "Appointments" (date, status, notes, reason, "DoctorId", "PatientId", "createdAt", "updatedAt")
VALUES
('2025-08-25 10:00:00', 'confirmed', 'Follow-up check', 'Routine checkup', 1, 1, NOW(), NOW()),
('2025-08-26 14:00:00', 'pending', 'First visit', 'Skin rash', 2, 2, NOW(), NOW());

-- Sample Medical History
INSERT INTO "MedicalHistories" ("recordDate", notes, treatment, "PatientId", "createdAt", "updatedAt")
VALUES
('2025-01-10', 'Diagnosed with hypertension', 'Prescribed medication', 1, NOW(), NOW());

-- -- Link Medical History with Disease
-- INSERT INTO "MedicalHistoryDiseases" ("MedicalHistoryId", "DiseaseId", "createdAt", "updatedAt")
-- VALUES
-- (1, 1, NOW(), NOW());

-- -- Link Medical History with Symptom
-- INSERT INTO "MedicalHistorySymptoms" ("MedicalHistoryId", "SymptomId", "createdAt", "updatedAt")
-- VALUES
-- (1, 1, NOW(), NOW());

-- Sample Payments
INSERT INTO "Payments" (amount, method, status, "paymentDate", "AppointmentId", "createdAt", "updatedAt")
VALUES
(200.00, 'card', 'paid', '2025-08-25', 1, NOW(), NOW());
