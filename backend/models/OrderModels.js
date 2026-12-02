const { model } = require("mongoose");

const { OrderSchema } = require("../schemas/OrderSchema");

const OrderModels = new model("order", OrderSchema);

module.exports = { OrderModels };