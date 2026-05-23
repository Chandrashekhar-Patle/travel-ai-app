import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import MyItineraries from "./pages/MyItineraries";
import SingleItinerary from "./pages/SingleItinerary";
import PublicShare from "./pages/PublicShare";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-itineraries"
          element={
            <ProtectedRoute>
              <MyItineraries />
            </ProtectedRoute>
          }
        />

        <Route
          path="/itinerary/:id"
          element={
            <ProtectedRoute>
              <SingleItinerary />
            </ProtectedRoute>
          }
        />

        <Route
          path="/share/:id"
          element={<PublicShare />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;