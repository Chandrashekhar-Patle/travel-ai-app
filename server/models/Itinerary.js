const mongoose = require("mongoose");

const itinerarySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    destination: {
      type: String,
      required: true,
    },

    duration: {
      type: Number,
      required: true,
    },

    budget: {
      type: String,
    },

    interests: {
      type: [String],
      default: [],
    },

    extractedData: {
      type: Object,
      default: {},
    },

    itineraryData: {
      type: Object,
      required: true,
    },

    isPublic: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Itinerary", itinerarySchema);