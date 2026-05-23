import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

const PublicShare = () => {
  const { id } = useParams();

  const [itinerary, setItinerary] = useState(null);

  useEffect(() => {
    fetchItinerary();
  }, []);

  const fetchItinerary = async () => {
    try {
      const response = await API.get(`/itinerary/public/${id}`);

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
          Shared Trip — {itinerary.destination}
        </h1>

        <div className="bg-gray-100 p-5 rounded-xl whitespace-pre-wrap">
          {JSON.stringify(itinerary.itineraryData, null, 2)}
        </div>
      </div>
    </div>
  );
};

export default PublicShare;