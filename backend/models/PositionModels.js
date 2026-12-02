const { model } = require("mongoose");

const { PositionSchema } = require("../schemas/PositionSchema");

const PositionModels = new model("position", PositionSchema);

module.exports = { PositionModels };