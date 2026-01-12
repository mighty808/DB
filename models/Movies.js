import express from "express";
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
const MovieModel = mongoose.model("Movie", movieSchema);

const insertManyDocs = async () => {
    try {
        // Creating a new document
        const m1 = new MovieModel({
          name: "Extraction I",
          ratings: 5,
          money: 500,
          isActive: true
        });
        
        const m2 = new MovieModel({
          name: "Extraction II",
          ratings: 5,
          money: 500,
          isActive: true
        });
        
        const m3 = new MovieModel({
          name: "John Wick Chapter 5",
          ratings: 4,
          money: 500,
          isActive: true
        });
        
        const m4 = new MovieModel({
          name: "Transformers",
          ratings: 5,
          money: 1000,
          isActive: true
        });
        
        const m5 = new MovieModel({
          name: "Tim",
          ratings: 4,
          money: 800,
          isActive: true
        });

        const results = await MovieModel.find(); //Getting docs.
        results.forEach((movie) => {
          console.log(movie.name)
        })
        console.log(results)
        

    } catch (error) {
        console.log(error)
    }
}

export { insertManyDocs };
