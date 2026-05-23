const {
  GoogleGenerativeAI,
} = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

const generateItinerary = async (travelText) => {

  try {

    console.log("Sending text to Gemini...");

    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
    });

    const prompt = `
You are an AI Travel Planner.

Generate a professional travel itinerary from the booking details below.

Include:
1. Trip Summary
2. Departure and Destination
3. Flight Details
4. Hotel Details
5. Day-wise Plan
6. Travel Tips
7. Important Notes

Booking Details:
${travelText}
`;

    const result =
      await model.generateContent(prompt);

    const response =
      result.response.text();

    console.log("Gemini response received");

    return response;

  } catch (error) {

    console.log("Gemini Error:", error);

    return "AI itinerary generation failed";

  }

};

module.exports = generateItinerary;