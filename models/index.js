const Sequelize = require("sequelize");
const sequelize = require("../config/database");

const Hospital = require("./hospital")(sequelize, Sequelize.DataTypes);
const Doctor = require("./doctor")(sequelize, Sequelize.DataTypes);
const Patient = require("./patient")(sequelize, Sequelize.DataTypes);
const Appointment = require("./appointment")(sequelize, Sequelize.DataTypes);
const Disease = require("./disease")(sequelize, Sequelize.DataTypes);
const MedicalHistory = require("./medicalHistory")(sequelize, Sequelize.DataTypes);
const Payment = require("./payment")(sequelize, Sequelize.DataTypes);
const Symptom = require("./symptom")(sequelize, Sequelize.DataTypes);

// Associations
Hospital.hasMany(Doctor);
Doctor.belongsTo(Hospital);

Hospital.hasMany(Patient);
Patient.belongsTo(Hospital);

Doctor.hasMany(Appointment);
Appointment.belongsTo(Doctor);

Patient.hasMany(Appointment);
Appointment.belongsTo(Patient);

Patient.hasMany(MedicalHistory);
MedicalHistory.belongsTo(Patient);

MedicalHistory.belongsToMany(Disease, { through: "MedicalHistoryDiseases" });
Disease.belongsToMany(MedicalHistory, { through: "MedicalHistoryDiseases" });

MedicalHistory.belongsToMany(Symptom, { through: "MedicalHistorySymptoms" });
Symptom.belongsToMany(MedicalHistory, { through: "MedicalHistorySymptoms" });

Appointment.hasOne(Payment);
Payment.belongsTo(Appointment);

module.exports = {
  sequelize,
  Hospital,
  Doctor,
  Patient,
  Appointment,
  Disease,
  MedicalHistory,
  Payment,
  Symptom,
};
