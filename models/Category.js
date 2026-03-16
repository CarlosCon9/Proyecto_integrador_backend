// Importamos mongoose para definir el esquema de categoría
const mongoose = require("mongoose");

// Creamos el esquema de categoría con un campo de nombre y una referencia al usuario que la creó
const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "El nombre de la categoría es obligatorio."],
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});

// Exportamos el modelo de categoría para usarlo en otras partes de la aplicación
module.exports = mongoose.model("Category", categorySchema);
