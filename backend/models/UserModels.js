
const mongoose = require("mongoose");

const { UserSchema } = require("../schemas/UserSchema");

const UserModels = mongoose.model("User", UserSchema);

module.exports = { UserModels };
