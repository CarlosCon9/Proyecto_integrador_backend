const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "El nombre del usuario es obligatorio."],
  },
  email: {
    type: String,
    required: [true, "El correo electrónico del usuario es obligatorio."],
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: [true, "La contraseña del usuario es obligatoria."],
  },
});

module.exports = mongoose.model("User", userSchema);
