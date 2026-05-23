const express = require("express");

const router = express.Router();

const upload = require("../middleware/uploadMiddleware");

const protect = require("../middleware/authMiddleware");

const extractTextFromFile = require("../services/extractTextService");

const generateItinerary = require("../services/geminiService");


router.post(
  "/",
  protect,
  upload.single("document"),

  async (req, res) => {

    try {

      // STEP 1 — Extract text from uploaded file
      const extractedText =
        await extractTextFromFile(
          req.file.path,
          req.file.mimetype
        );

      // STEP 2 — Generate AI itinerary
      const itinerary =
        await generateItinerary(
          extractedText
        );

      // STEP 3 — Send response
      res.status(200).json({

        success: true,

        message:
          "AI itinerary generated successfully",
        extractedText,
        itinerary,
        file: req.file,

      });

    } catch (error) {

      console.log(error);

      res.status(500).json({

        success: false,

        message: error.message,

      });

    }

  }
);

module.exports = router;