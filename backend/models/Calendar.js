const mongoose = require("mongoose");

const calendarSchema = new mongoose.Schema({
  date: String,
  event: String,
});

module.exports = mongoose.model(
  "Calendar",
  calendarSchema
);