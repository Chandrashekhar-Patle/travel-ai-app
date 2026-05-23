import { useState } from "react";
import API from "../services/api";

const Dashboard = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState(null);

  // GENERATE ITINERARY
  const submitHandler = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please upload a file");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("document", file);

      const response = await API.post("/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log(response.data);

      setItinerary(response.data.itinerary);
    } catch (error) {
      console.log(error);

      alert("Failed to generate itinerary");
    } finally {
      setLoading(false);
    }
  };

  // SAVE ITINERARY
  const saveHandler = async () => {
    try {
      await API.post("/itinerary/save", {
        destination: itinerary.destination || "Trip",
        duration: itinerary.duration || 1,
        budget: itinerary.budget || "Medium",
        interests: itinerary.interests || [],
        extractedData: itinerary.extractedData || {},
        itineraryData: itinerary,
      });

      alert("Itinerary saved successfully");
    } catch (error) {
      console.log(error);

      alert("Save failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-md p-8">
        <h1 className="text-4xl font-bold mb-8 text-center">
          AI Travel Itinerary Generator
        </h1>

        <form onSubmit={submitHandler}>
          <input
            type="file"
            accept=".pdf,image/*"
            onChange={(e) => setFile(e.target.files[0])}
            className="w-full border p-4 rounded-lg mb-6"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg"
          >
            {loading ? "Generating..." : "Generate Itinerary"}
          </button>
        </form>

        {itinerary && (
          <div className="mt-10">
            <h2 className="text-3xl font-bold mb-4">
              Generated Itinerary
            </h2>

            <div className="bg-gray-100 p-5 rounded-xl whitespace-pre-wrap overflow-auto">
              <pre>
                {JSON.stringify(itinerary, null, 2)}
              </pre>
            </div>

            <button
              onClick={saveHandler}
              className="mt-6 bg-green-600 text-white px-6 py-3 rounded-lg"
            >
              Save Itinerary
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;