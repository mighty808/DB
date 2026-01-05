import e from "express";
import mongoose from "mongoose";

// Define Shema
const movieSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  ratings: { type: Number, required: true, min: 1, max: 5 },
  money: {
    type: mongoose.Decimal128,
    required: true,
    validate: (v) => v >= 10,
  },
  isActive: { type: Boolean },
});

// Creating Models
const movieModel = mongoose.model("Movie", movieSchema);

const createDoc = async () => {
    try {
        
    } catch (error) {
        console.log(error)
    }
}

export default movieModel;
