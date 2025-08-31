const express = require("express");
const router = express.Router();

const { Disease } = require("../models"); // Sequelize auto-imports via ./models/index.js
const { Op } = require("sequelize");



/**
 * GET /diseases
 * Optional query param: ?q=searchterm
 */
router.get("/", async (req, res) => {
  try {
    const { q } = req.query;
    let where = {};

    if (q) {
      where = {
        [Op.or]: [
          { name: { [Op.iLike]: `%${q}%` } },
          { description: { [Op.iLike]: `%${q}%` } },
          { severity: { [Op.iLike]: `%${q}%` } }
        ]
      };
    }

    const diseases = await Disease.findAll({
      where,
      order: [["name", "ASC"]],
    });
    res.json(diseases);
  } catch (err) {
    console.error("Error fetching diseases:", err);
    res.status(500).json({ error: "Server error" });
  }
});

/**
 * GET /diseases/:id
 */
router.get("/:id", async (req, res) => {
  try {
    const disease = await Disease.findByPk(req.params.id);
    if (!disease) return res.status(404).json({ error: "Disease not found" });
    res.json(disease);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

/**
 * POST /diseases
 */
router.post("/", async (req, res) => {
  try {
    const disease = await Disease.create(req.body);
    res.status(201).json(disease);
  } catch (err) {
    console.error("Error creating disease:", err);
    res.status(500).json({ error: "Server error" });
  }
});


module.exports = router;
