const express = require("express");
const router = express.Router();
const { sequelize, Appointment } = require("../models");
const { Op } = require("sequelize");

// GET all users
router.get("/", async (req, res) => {
  try {
    const appointments = await Appointment.findAll({
      where: {
        [Op.or]: [
          { DoctorId: { [Op.ne]: null } },
          { PatientId: { [Op.ne]: null } }
        ]
      }
    });
    res.json(appointments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch appointments" });
  }
});

router.post("/create", async (req, res) => {
    try {
        const body = req.body;
        const created = await Appointment.create(body)
        res.status(201).json(created);
  } catch (error) {
    console.error("Error while creating appointment", error);
  }
});

module.exports = router;
