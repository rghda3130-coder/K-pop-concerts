import mongoose from "mongoose";

const concertSchema = new mongoose.Schema(
  {
    artist: { type: String, required: true, trim: true },
    tour: { type: String, required: true },
    type: { type: String, required: true },
    city: { type: String, required: true },
    country: { type: String, required: true },
    venue: { type: String, required: true },
    date: { type: Date, required: true },
    price: { type: Number, required: true, min: 0 },
    description: { type: String },
    image: { type: String },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("Concert", concertSchema);