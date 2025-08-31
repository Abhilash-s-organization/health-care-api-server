const express = require("express");
const fs = require("fs");
const path = require("path");
const { sequelize } = require("./models");

const app = express();
app.use(express.json());

// Import routes
const diseaseRoutes = require("./routes/diseases"); 

// Mount routes (all /diseases URLs will go through diseases.js)
app.use("/diseases", diseaseRoutes);

async function loadSampleData() {
  const sqlFile = path.join(__dirname, "init.sql");
  const queries = fs.readFileSync(sqlFile).toString();
  await sequelize.query(queries);
}

// Sync DB + insert sample data
sequelize.sync({ force: true }).then(async () => {
  console.log(" Database synced");
  await loadSampleData();
  console.log("Sample data inserted");
});

app.get("/", (req, res) => {
  res.send("Server is up running lets do something");
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
