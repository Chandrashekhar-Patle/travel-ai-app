import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const MyItineraries = () => {
  const [itineraries, setItineraries] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchItineraries();
  }, []);

  const fetchItineraries = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/itinerary/my-itineraries",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setItineraries(response.data.itineraries);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleShare = async (id) => {
    try {
      const response = await axios.patch(
        `http://localhost:5000/api/itinerary/share/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      navigator.clipboard.writeText(response.data.shareUrl);

      alert("Share link copied successfully");
    } catch (error) {
      console.log(error);
      alert("Failed to share itinerary");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-10">
          My Itineraries
        </h1>

        {itineraries.length === 0 ? (
          <div className="text-center text-gray-600 text-xl">
            No itineraries found
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {itineraries.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-2xl shadow-md p-6"
              >
                <h2 className="text-2xl font-bold mb-3">
                  {item.destination}
                </h2>

                <p className="text-gray-700 mb-2">
                  Duration: {item.duration} Days
                </p>

                <p className="text-gray-700 mb-2">
                  Budget: {item.budget}
                </p>

                <p className="text-gray-500 text-sm mb-5">
                  Created At:{" "}
                  {new Date(item.createdAt).toLocaleDateString()}
                </p>

                <div className="flex gap-3">
                  <Link
                    to={`/itinerary/${item._id}`}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                  >
                    View
                  </Link>

                  <button
                    onClick={() => handleShare(item._id)}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
                  >
                    Share
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyItineraries;