import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const logoutHandler = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };
    return (
        <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold text-blue-600">
                AI Travel Planner
            </Link>

            <div className="flex items-center gap-4">
                {token ? (
                    <>
                        <Link to="/" className="hover:text-blue-600">
                            Home
                        </Link>

                        <Link to="/my-itineraries" className="hover:text-blue-600">
                            My Trips
                        </Link>

                        <button
                            onClick={logoutHandler}
                            className="bg-red-500 text-white px-4 py-2 rounded-lg"
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;