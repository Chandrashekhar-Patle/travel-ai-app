import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const SingleItinerary = () => {
  const { id } = useParams();

  const [itinerary, setItinerary] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchItinerary();
  }, []);

  const fetchItinerary = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/itinerary/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setItinerary(response.data.itinerary);
    } catch (error) {
      console.log(error);
    }
  };

  if (!itinerary) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-md p-8">
        <h1 className="text-4xl font-bold mb-6">
          {itinerary.destination}
        </h1>

        <div className="mb-6">
          <p className="text-lg mb-2">
            Duration: {itinerary.duration} Days
          </p>

          <p className="text-lg mb-2">
            Budget: {itinerary.budget}
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">
            AI Generated Itinerary
          </h2>

          <div className="bg-gray-100 p-5 rounded-xl overflow-auto">
            <pre className="whitespace-pre-wrap">
              {JSON.stringify(itinerary.itineraryData, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleItinerary;