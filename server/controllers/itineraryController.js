const Itinerary = require("../models/Itinerary");


// SAVE ITINERARY
const saveItinerary = async (req, res) => {
  try {
    const {
      destination,
      duration,
      budget,
      interests,
      extractedData,
      itineraryData,
    } = req.body;

    const itinerary = await Itinerary.create({
      user: req.user.id,
      destination,
      duration,
      budget,
      interests,
      extractedData,
      itineraryData,
    });

    res.status(201).json({
      success: true,
      message: "Itinerary saved successfully",
      itinerary,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Failed to save itinerary",
    });
  }
};


// GET USER ITINERARIES
const getUserItineraries = async (req, res) => {
  try {
    const itineraries = await Itinerary.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      itineraries,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch itineraries",
    });
  }
};


// GET SINGLE ITINERARY
const getSingleItinerary = async (req, res) => {
  try {
    const itinerary = await Itinerary.findById(req.params.id);

    if (!itinerary) {
      return res.status(404).json({
        success: false,
        message: "Itinerary not found",
      });
    }

    if (
      itinerary.user.toString() !== req.user.id &&
      !itinerary.isPublic
    ) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    res.status(200).json({
      success: true,
      itinerary,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch itinerary",
    });
  }
};


// MAKE IT PUBLIC
const shareItinerary = async (req, res) => {
  try {
    const itinerary = await Itinerary.findById(req.params.id);

    if (!itinerary) {
      return res.status(404).json({
        success: false,
        message: "Itinerary not found",
      });
    }

    if (itinerary.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    itinerary.isPublic = true;

    await itinerary.save();

    res.status(200).json({
      success: true,
      shareUrl: `${process.env.CLIENT_URL}/share/${itinerary._id}`,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to share itinerary",
    });
  }
};


// PUBLIC SHARE PAGE API
const getPublicItinerary = async (req, res) => {
  try {
    const itinerary = await Itinerary.findById(req.params.id);

    if (!itinerary || !itinerary.isPublic) {
      return res.status(404).json({
        success: false,
        message: "Public itinerary not found",
      });
    }

    res.status(200).json({
      success: true,
      itinerary,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch public itinerary",
    });
  }
};


module.exports = {
  saveItinerary,
  getUserItineraries,
  getSingleItinerary,
  shareItinerary,
  getPublicItinerary,
};