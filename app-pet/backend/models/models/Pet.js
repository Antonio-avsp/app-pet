const mongoose = require('mongoose');

const PetSchema = new mongoose.Schema(
  {
    nome: { type: String, required: true, trim: true },
    raça: { type: String, required: true, trim: true },
    idade: { type: age, required: true }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Pet', PetSchema);