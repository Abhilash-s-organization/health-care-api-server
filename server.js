require('dotenv').config();
const express = require("express");
const fs = require("fs");
const path = require("path");
const morgan = require("morgan");
const cors = require("cors");
const { sequelize, Patient } = require("./models");

const app = express();
app.use(express.json());

app.use(cors());
app.use(morgan("dev"));
async function loadSampleData() {
  const sqlFile = path.join(__dirname, "init.sql");
  const queries = fs.readFileSync(sqlFile).toString();
  await sequelize.query(queries);
}

// Sync DB + insert sample data
sequelize.sync({ force: false }).then(async () => {
  console.log(" Database synced");
  await loadSampleData();
  console.log("Sample data inserted");
});

app.get("/", (req, res) => {
  res.send("Server is up running lets do something");
});

app.post("/patient", async (req, res) => {
  try {
    const patientData = req.body;
    const newPatient = await Patient.create(patientData);
    res.status(201).json(newPatient);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create patient" });
  }
});

app.get("/patient", async (req, res) => {
  try {
    const patients = await Patient.findAll();
    res.json(patients);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch patients" });
  }
});

app.get("/patient/:id", async (req, res) => {
  try {
    const patient = await Patient.findByPk(req.params.id);
    if (!patient) return res.status(404).json({ error: "Patient not found" });
    res.json(patient);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch patient" });
  }
});

const appointmentRouter = require('./routes/appointments')
app.use("/api/appointments", appointmentRouter)

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
