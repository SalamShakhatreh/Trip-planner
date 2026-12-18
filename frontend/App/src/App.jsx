import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { useLayoutEffect } from "react";
import { useAuth } from "./context/AuthContext";

import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import CallToAction from "./components/CallToAction";
import Footer from "./components/Footer";

import Login from "./pages/Login";
import Register from "./pages/Register";
import PlanTrip from "./pages/PlanTrip";
import Admin from "./pages/Admin";
import ExploreCountries from "./pages/ExploreCountries";
import CountryActivities from "./pages/CountryActivities";
import CountryDestinations from "./pages/CountryDestinations";
import DestinationDetails from "./pages/DestinationDetails";
import Chatbot from "./pages/Chatbot";
import Profile from "./pages/Profile";
import MyTrips from "./pages/MyTrips";
import PlaceDetails from "./pages/PlaceDetails";
import TripDetails from "./pages/TripDetails";
import SharedTrip from "./pages/SharedTrip";

import "./App.css";
import "./Home.css";

const Home = () => {
  return (
    <>
      <Nav />
      <Hero />
      <HowItWorks />
      <Features />
      <CallToAction />
      <Footer />
    </>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const ProtectedRoute = ({ children }) => {
  const { user, token } = useAuth();
  const location = useLocation();

  if (!user || !token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

const AppRoutes = () => {
  const { user, token } = useAuth();

  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/login"
          element={user && token ? <Navigate to="/" replace /> : <Login />}
        />

        <Route
          path="/register"
          element={user && token ? <Navigate to="/" replace /> : <Register />}
        />

        <Route path="/explore-countries" element={<ExploreCountries />} />
        <Route path="/countries/:countryName" element={<CountryDestinations />} />
        <Route path="/countries/:countryName/activities" element={<CountryActivities />} />
        <Route path="/destinations/:name" element={<DestinationDetails />} />
        <Route path="/places/:id" element={<PlaceDetails />} />

        <Route
          path="/plan-trip"
          element={
            <ProtectedRoute>
              <PlanTrip />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          }
        />

        <Route
          path="/chatbot"
          element={
            <ProtectedRoute>
              <Chatbot />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route path="/shared/:shareId" element={<SharedTrip />} />

        <Route
          path="/trips/:id"
          element={
            <ProtectedRoute>
              <TripDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-trips"
          element={
            <ProtectedRoute>
              <MyTrips />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
};

export default App;
