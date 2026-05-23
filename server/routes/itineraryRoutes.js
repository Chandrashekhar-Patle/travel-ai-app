const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  saveItinerary,
  getUserItineraries,
  getSingleItinerary,
  shareItinerary,
  getPublicItinerary,
} = require("../controllers/itineraryController");


// SAVE
router.post("/save", authMiddleware, saveItinerary);


// HISTORY
router.get("/my-itineraries", authMiddleware, getUserItineraries);


// SINGLE
router.get("/:id", authMiddleware, getSingleItinerary);


// SHARE
router.patch("/share/:id", authMiddleware, shareItinerary);


// PUBLIC ROUTE
router.get("/public/:id", getPublicItinerary);


module.exports = router;