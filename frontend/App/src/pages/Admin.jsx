import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import "./Admin.css";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const API_URL = `${import.meta.env.VITE_API_URL}/api`;

const themeOptions = [
  { value: "default", label: "Default" },
  { value: "amman", label: "Amman" },
  { value: "petra", label: "Petra" },
  { value: "aqaba", label: "Aqaba" },
  { value: "salt", label: "Salt" },
  { value: "jerash", label: "Jerash" },
  { value: "dubai", label: "Dubai" },
  { value: "abu-dhabi", label: "Abu Dhabi" },
  { value: "sharjah", label: "Sharjah" },
  { value: "al-ain", label: "Al Ain" },
  { value: "cairo", label: "Cairo" },
  { value: "alexandria", label: "Alexandria" },
  { value: "sharm-el-sheikh", label: "Sharm El Sheikh" },
  { value: "luxor", label: "Luxor" },
  { value: "antalya", label: "Antalya" },
  { value: "bursa", label: "Bursa" },
  { value: "trabzon", label: "Trabzon" },
  { value: "istanbul", label: "Istanbul" },
  { value: "cappadocia", label: "Cappadocia" },
  { value: "marrakech", label: "Marrakech" },
  { value: "casablanca", label: "Casablanca" },
  { value: "chefchaouen", label: "Chefchaouen" },
  { value: "rome", label: "Rome" },
  { value: "venice", label: "Venice" },
  { value: "florence", label: "Florence" },
  { value: "milan", label: "Milan" },
  { value: "naples", label: "Naples" },
  { value: "paris", label: "Paris" },
  { value: "nice", label: "Nice" },
  { value: "lyon", label: "Lyon" },
  { value: "marseille", label: "Marseille" },
  { value: "bordeaux", label: "Bordeaux" },
  { value: "zurich", label: "Zurich" },
  { value: "geneva", label: "Geneva" },
  { value: "lucerne", label: "Lucerne" },
  { value: "interlaken", label: "Interlaken" },
  { value: "bern", label: "Bern" },
  { value: "madrid", label: "Madrid" },
  { value: "seville", label: "Seville" },
  { value: "granada", label: "Granada" },
  { value: "athens", label: "Athens" },
  { value: "santorini", label: "Santorini" },
  { value: "thessaloniki", label: "Thessaloniki" },
  { value: "crete", label: "Crete" },
];

const Admin = () => {
  const [users, setUsers] = useState([]);
  const [trips, setTrips] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [countries, setCountries] = useState([]);
  const [places, setPlaces] = useState([]);
  const [themes, setThemes] = useState([]);

  const [activeSection, setActiveSection] = useState("Dashboard");

  const { token } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [placesLoading, setPlacesLoading] = useState(false);
  const [themesLoading, setThemesLoading] = useState(false);

  const [totalUsers, setTotalUsers] = useState(0);
  const [totalTrips, setTotalTrips] = useState(0);
  const [totalDestinations, setTotalDestinations] = useState(0);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [placeError, setPlaceError] = useState("");
  const [placeSuccess, setPlaceSuccess] = useState("");
  const [editingPlaceId, setEditingPlaceId] = useState(null);

  const [themeError, setThemeError] = useState("");
  const [themeSuccess, setThemeSuccess] = useState("");
  const [editingThemeId, setEditingThemeId] = useState(null);

  const initialThemeForm = {
    name: "",
    slug: "",
    description: "",
    colors: {
      primary: "#6C4AB6",
      secondary: "#A084DC",
      background: "#F8F6FC",
      surface: "#FFFFFF",
      text: "#252238",
      mutedText: "#777386",
      accent: "#E8DDF8",
    },
    typography: {
      fontFamily: "Arial, sans-serif",
      headingFontFamily: "Arial, sans-serif",
    },
    backgroundImage: "",
    buttonRadius: "12px",
    cardRadius: "16px",
    cardShadow: "0 4px 16px rgba(0, 0, 0, 0.08)",
  };

  const [themeFormData, setThemeFormData] = useState(initialThemeForm);

  const [formData, setFormData] = useState({
    name: "",
    country: "",
    description: "",
    image: "",
    theme: "default",
  });

  const [placeFormData, setPlaceFormData] = useState({
    name: "",
    description: "",
    image: "",
    destination: "",
  });

  const menuItems = [
    { name: "Dashboard", icon: "▦" },
    { name: "Manage Users", icon: "♙" },
    { name: "Manage Trips", icon: "✈" },
    { name: "Manage Destinations", icon: "⌖" },
    { name: "Manage Places", icon: "📍" },
    { name: "Manage Themes", icon: "🎨" },
    { name: "Analytics", icon: "▥" },
  ];

  const availableThemeOptions = [
    ...themeOptions,
    ...themes
      .filter(
        (theme) =>
          !themeOptions.some((option) => option.value === theme.slug)
      )
      .map((theme) => ({
        value: theme.slug,
        label: theme.name,
      })),
  ];

  const authHeaders = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const fetchDestinations = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `${API_URL}/destinations?limit=100`
      );

      setDestinations(response.data.destinations || []);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to load destinations"
      );
    } finally {
      setLoading(false);
    }
  };

  const fetchCountries = async () => {
    try {
      const response = await axios.get(`${API_URL}/countries`);
      setCountries(response.data.countries || []);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to load countries"
      );
    }
  };

  const fetchThemes = async () => {
    try {
      setThemesLoading(true);
      setThemeError("");

      const response = await axios.get(`${API_URL}/themes`);
      setThemes(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      setThemeError(
        error.response?.data?.message || "Failed to load themes"
      );
    } finally {
      setThemesLoading(false);
    }
  };

  const fetchPlaces = async () => {
    try {
      setPlacesLoading(true);
      setPlaceError("");

      const response = await axios.get(
        `${API_URL}/places?limit=100`
      );

      setPlaces(response.data.places || []);
    } catch (error) {
      setPlaceError(
        error.response?.data?.message ||
          "Failed to load places"
      );
    } finally {
      setPlacesLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await axios.get(
        `${API_URL}/auth/admin/all`,
        authHeaders
      );

      setUsers(response.data.users || []);
    } catch (error) {
      console.error("Failed to load users:", error);
    }
  };

  const fetchTrips = async () => {
    try {
      const response = await axios.get(
        `${API_URL}/trips/admin/all`,
        authHeaders
      );

      setTrips(response.data.trips || []);
    } catch (error) {
      console.error("Failed to load trips:", error);
    }
  };

  const fetchDashboardStats = async () => {
    try {
      const [
        usersResponse,
        tripsResponse,
        destinationsResponse,
      ] = await Promise.all([
        axios.get(`${API_URL}/auth/admin/all`, authHeaders),
        axios.get(`${API_URL}/trips/admin/all`, authHeaders),
        axios.get(`${API_URL}/destinations?limit=100`),
      ]);

      setTotalUsers(usersResponse.data.totalUsers);
      setTotalTrips(tripsResponse.data.trips.length);
      setTotalDestinations(
        destinationsResponse.data.destinations.length
      );
    } catch (error) {
      console.error(
        "Failed to load dashboard statistics:",
        error
      );
    }
  };

  useEffect(() => {
    if (activeSection === "Dashboard") {
      fetchDashboardStats();
    }

    if (activeSection === "Manage Users") {
      fetchUsers();
    }

    if (activeSection === "Manage Trips") {
      fetchTrips();
    }

    if (activeSection === "Manage Destinations") {
      fetchDestinations();
      fetchCountries();
    }

    if (activeSection === "Manage Places") {
      fetchPlaces();
      fetchDestinations();
    }

    if (activeSection === "Manage Themes") {
      fetchThemes();
    }

    if (activeSection === "Analytics") {
      fetchDashboardStats();
      fetchTrips();
    }
  }, [activeSection]);

  const tripStatusData = [
    {
      name: "Planned",
      value: trips.filter(
        (trip) => trip.status === "planned"
      ).length,
    },
    {
      name: "Ongoing",
      value: trips.filter(
        (trip) => trip.status === "ongoing"
      ).length,
    },
    {
      name: "Completed",
      value: trips.filter(
        (trip) => trip.status === "completed"
      ).length,
    },
  ];

  const platformStatsData = [
    { name: "Users", total: totalUsers },
    { name: "Trips", total: totalTrips },
    { name: "Destinations", total: totalDestinations },
  ];

  const chartColors = ["#8884d8", "#82ca9d", "#ffc658"];

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handlePlaceInputChange = (event) => {
    const { name, value } = event.target;

    setPlaceFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData({
      name: "",
      country: "",
      description: "",
      image: "",
      theme: "default",
    });

    setEditingId(null);
  };

  const resetThemeForm = () => {
    setThemeFormData(initialThemeForm);
    setEditingThemeId(null);
  };

  const handleThemeInputChange = (event) => {
    const { name, value } = event.target;

    setThemeFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleThemeColorChange = (event) => {
    const { name, value } = event.target;

    setThemeFormData((previousData) => ({
      ...previousData,
      colors: {
        ...previousData.colors,
        [name]: value,
      },
    }));
  };

  const handleThemeTypographyChange = (event) => {
    const { name, value } = event.target;

    setThemeFormData((previousData) => ({
      ...previousData,
      typography: {
        ...previousData.typography,
        [name]: value,
      },
    }));
  };

  const handleEditTheme = (theme) => {
    setThemeFormData({
      name: theme.name || "",
      slug: theme.slug || "",
      description: theme.description || "",
      colors: {
        ...initialThemeForm.colors,
        ...(theme.colors || {}),
      },
      typography: {
        ...initialThemeForm.typography,
        ...(theme.typography || {}),
      },
      backgroundImage: theme.backgroundImage || "",
      buttonRadius: theme.buttonRadius || "12px",
      cardRadius: theme.cardRadius || "16px",
      cardShadow:
        theme.cardShadow || "0 4px 16px rgba(0, 0, 0, 0.08)",
    });

    setEditingThemeId(theme._id);
    setThemeError("");
    setThemeSuccess("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleThemeSubmit = async (event) => {
    event.preventDefault();
    setThemeError("");
    setThemeSuccess("");

    const payload = {
      ...themeFormData,
      slug: themeFormData.slug
        .trim()
        .toLowerCase()
        .replace(/\s+/g, "-"),
    };

    try {
      if (editingThemeId) {
        await axios.put(
          `${API_URL}/themes/${editingThemeId}`,
          payload,
          authHeaders
        );
        setThemeSuccess("Theme updated successfully.");
      } else {
        await axios.post(`${API_URL}/themes`, payload, authHeaders);
        setThemeSuccess("Theme created successfully.");
      }

      resetThemeForm();
      await fetchThemes();
    } catch (error) {
      setThemeError(
        error.response?.data?.message || "Failed to save theme"
      );
    }
  };

  const handleDeleteTheme = async (themeId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this theme?"
    );

    if (!confirmed) return;

    setThemeError("");
    setThemeSuccess("");

    try {
      await axios.delete(`${API_URL}/themes/${themeId}`, authHeaders);
      setThemeSuccess("Theme deleted successfully.");
      if (editingThemeId === themeId) {
        resetThemeForm();
      }
      await fetchThemes();
    } catch (error) {
      setThemeError(
        error.response?.data?.message || "Failed to delete theme"
      );
    }
  };

  const resetPlaceForm = () => {
    setPlaceFormData({
      name: "",
      description: "",
      image: "",
      destination: "",
    });

    setEditingPlaceId(null);
  };

  const handleEdit = (destination) => {    setFormData({
      name: destination.name,
      country: destination.country?._id || "",
      description: destination.description,
      image: destination.image,
      theme:
        destination.theme ||
        destination.name?.toLowerCase().replaceAll(" ", "-") ||
        "default",
    });

    setEditingId(destination._id);
    setError("");
    setSuccess("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    try {
      if (editingId) {
        await axios.put(
          `${API_URL}/destinations/${editingId}`,
          formData,
          authHeaders
        );

        setSuccess("Destination updated successfully.");
      } else {
        await axios.post(
          `${API_URL}/destinations`,
          formData,
          authHeaders
        );

        setSuccess("Destination added successfully.");
      }

      resetForm();
      await fetchDestinations();
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Something went wrong"
      );
    }
  };
    const handleEditPlace = (place) => {
    setPlaceFormData({
      name: place.name || "",
      description: place.description || "",
      image: place.image || "",
      destination: place.destination?._id || "",
    });

    setEditingPlaceId(place._id);
    setPlaceError("");
    setPlaceSuccess("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePlaceSubmit = async (event) => {
    event.preventDefault();

    setPlaceError("");
    setPlaceSuccess("");

    try {
      if (editingPlaceId) {
        await axios.put(
          `${API_URL}/places/${editingPlaceId}`,
          placeFormData,
          authHeaders
        );

        setPlaceSuccess("Place updated successfully.");
      } else {
        await axios.post(
          `${API_URL}/places`,
          placeFormData,
          authHeaders
        );

        setPlaceSuccess("Place added successfully.");
      }

      resetPlaceForm();
      await fetchPlaces();
    } catch (error) {
      setPlaceError(
        error.response?.data?.message ||
          "Failed to save place"
      );
    }
  };

  const handleDeletePlace = async (placeId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this place?"
    );

    if (!confirmed) return;

    try {
      setPlaceError("");
      setPlaceSuccess("");

      await axios.delete(
        `${API_URL}/places/${placeId}`,
        authHeaders
      );

      setPlaceSuccess("Place deleted successfully.");

      if (editingPlaceId === placeId) {
        resetPlaceForm();
      }

      await fetchPlaces();
    } catch (error) {
      setPlaceError(
        error.response?.data?.message ||
          "Failed to delete place"
      );
    }
  };

  const renderContent = () => {
    switch (activeSection) {
      case "Dashboard":
        return (
          <>
            <h2>Dashboard Overview</h2>
            <p>Welcome to your Trip Planner admin panel.</p>

            <div className="admin-stats">
              <div className="admin-stat-card">
                <span>Total Users</span>
                <strong>{totalUsers}</strong>
              </div>

              <div className="admin-stat-card">
                <span>Total Trips</span>
                <strong>{totalTrips}</strong>
              </div>

              <div className="admin-stat-card">
                <span>Destinations</span>
                <strong>{totalDestinations}</strong>
              </div>
            </div>

            <div className="admin-placeholder">
              <h3>Welcome to Trip Planner</h3>
              <p>
                Your platform statistics and recent activity
                will appear here once the dashboard is connected
                to the backend.
              </p>
            </div>
          </>
        );

      case "Manage Users":
        return (
          <>
            <h2>Manage Users</h2>
            <p>View and manage registered users.</p>

            <div className="admin-table-wrapper">
              <table className="admin-destinations-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                  </tr>
                </thead>

                <tbody>
                  {users.map((user) => (
                    <tr key={user._id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        );

      case "Manage Trips":
        return (
          <>
            <h2>Manage Trips</h2>
            <p>Monitor trips created by users.</p>

            <div className="admin-table-wrapper">
              <table className="admin-destinations-table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Trip Title</th>
                    <th>Destination</th>
                    <th>Start Date</th>
                    <th>Duration</th>
                    <th>Budget</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {trips.map((trip) => (
                    <tr key={trip._id}>
                      <td>{trip.user?.name || "Unknown"}</td>
                      <td>{trip.title}</td>
                      <td>
                        {trip.destination?.name || "Unknown"}
                      </td>
                      <td>
                        {new Date(
                          trip.startDate
                        ).toLocaleDateString()}
                      </td>
                      <td>{trip.duration} days</td>
                      <td>
                        {trip.budget} {trip.currency}
                      </td>
                      <td>{trip.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        );

      case "Manage Destinations":
        return (
          <>
            <h2>Manage Destinations</h2>
            <p>Add new destinations or update existing ones.</p>

            <div className="admin-destination-form">
              <h3>
                {editingId
                  ? "Edit Destination"
                  : "Add New Destination"}
              </h3>

              <form onSubmit={handleSubmit}>
                <div className="admin-form-grid">
                  <div>
                    <label htmlFor="destination-name">
                      Destination Name
                    </label>

                    <input
                      id="destination-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter destination name"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="destination-country">
                      Country
                    </label>

                    <select
                      id="destination-country"
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select a country</option>

                      {countries.map((country) => (
                        <option
                          key={country._id}
                          value={country._id}
                        >
                          {country.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="admin-form-full">
                    <label htmlFor="destination-description">
                      Description
                    </label>

                    <textarea
                      id="destination-description"
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      placeholder="Enter destination description"
                      rows="4"
                      required
                    />
                  </div>

                  <div className="admin-form-full">
                    <label htmlFor="destination-image">
                      Image URL
                    </label>

                    <input
                      id="destination-image"
                      type="url"
                      name="image"
                      value={formData.image}
                      onChange={handleInputChange}
                      placeholder="Enter image URL"
                      required
                    />
                  </div>

                  <div className="admin-form-full">
                    <label htmlFor="destination-theme">
                      Destination Design
                    </label>

                    <select
                      id="destination-theme"
                      name="theme"
                      value={formData.theme}
                      onChange={handleInputChange}
                    >
                      {availableThemeOptions.map((theme) => (
                        <option key={theme.value} value={theme.value}>
                          {theme.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="admin-form-actions">
                  <button
                    type="submit"
                    className="admin-submit-button"
                  >
                    {editingId
                      ? "Save Changes"
                      : "Add Destination"}
                  </button>

                  {editingId && (
                    <button
                      type="button"
                      className="admin-cancel-button"
                      onClick={resetForm}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            {error && (
              <p className="admin-message error">{error}</p>
            )}

            {success && (
              <p className="admin-message success">{success}</p>
            )}

            <div className="admin-destinations-list">
              <h3>Existing Destinations</h3>

              {loading ? (
                <p>Loading destinations...</p>
              ) : destinations.length === 0 ? (
                <p>No destinations found.</p>
              ) : (
                <div className="admin-table-wrapper">
                  <table className="admin-destinations-table">
                    <thead>
                      <tr>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Country</th>
                        <th>Action</th>
                      </tr>
                    </thead>

                    <tbody>
                      {destinations.map((destination) => (
                        <tr key={destination._id}>
                          <td>
                            <img
                              src={destination.image}
                              alt={destination.name}
                            />
                          </td>

                          <td>{destination.name}</td>

                          <td>
                            {destination.country?.name || "Unknown"}
                          </td>

                          <td>
                            <button
                              type="button"
                              className="admin-edit-button"
                              onClick={() =>
                                handleEdit(destination)
                              }
                            >
                              Edit
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        );

      case "Manage Places":
        return (
          <>
            <h2>Manage Places</h2>
            <p>
              Add tourist places and connect each place to its
              destination.
            </p>

            <div className="admin-destination-form">
              <h3>
                {editingPlaceId
                  ? "Edit Place"
                  : "Add New Place"}
              </h3>

              <form onSubmit={handlePlaceSubmit}>
                <div className="admin-form-grid">
                  <div>
                    <label htmlFor="place-name">Place Name</label>

                    <input
                      id="place-name"
                      type="text"
                      name="name"
                      value={placeFormData.name}
                      onChange={handlePlaceInputChange}
                      placeholder="Enter place name"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="place-destination">
                      Destination
                    </label>

                    <select
                      id="place-destination"
                      name="destination"
                      value={placeFormData.destination}
                      onChange={handlePlaceInputChange}
                      required
                    >
                      <option value="">
                        Select a destination
                      </option>

                      {destinations.map((destination) => (
                        <option
                          key={destination._id}
                          value={destination._id}
                        >
                          {destination.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="admin-form-full">
                    <label htmlFor="place-description">
                      Description
                    </label>

                    <textarea
                      id="place-description"
                      name="description"
                      value={placeFormData.description}
                      onChange={handlePlaceInputChange}
                      placeholder="Enter place description"
                      rows="4"
                      required
                    />
                  </div>

                  <div className="admin-form-full">
                    <label htmlFor="place-image">
                      Image URL
                    </label>

                    <input
                      id="place-image"
                      type="url"
                      name="image"
                      value={placeFormData.image}
                                            onChange={handlePlaceInputChange}
                      placeholder="Enter image URL"
                      required
                    />
                  </div>
                </div>

                <div className="admin-form-actions">
                  <button
                    type="submit"
                    className="admin-submit-button"
                  >
                    {editingPlaceId
                      ? "Save Changes"
                      : "Add Place"}
                  </button>

                  {editingPlaceId && (
                    <button
                      type="button"
                      className="admin-cancel-button"
                      onClick={resetPlaceForm}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            {placeError && (
              <p className="admin-message error">
                {placeError}
              </p>
            )}

            {placeSuccess && (
              <p className="admin-message success">
                {placeSuccess}
              </p>
            )}

            <div className="admin-destinations-list">
              <h3>Existing Places</h3>

              {placesLoading ? (
                <p>Loading places...</p>
              ) : places.length === 0 ? (
                <p>No places found. Add your first place above.</p>
              ) : (
                <div className="admin-table-wrapper">
                  <table className="admin-destinations-table">
                    <thead>
                      <tr>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Destination</th>
                        <th>Action</th>
                      </tr>
                    </thead>

                    <tbody>
                      {places.map((place) => (
                        <tr key={place._id}>
                          <td>
                            <img
                              src={place.image}
                              alt={place.name}
                            />
                          </td>

                          <td>{place.name}</td>

                          <td>
                            {place.destination?.name || "Unknown"}
                          </td>

                          <td>
                            <button
                              type="button"
                              className="admin-edit-button"
                              onClick={() =>
                                handleEditPlace(place)
                              }
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              className="admin-cancel-button"
                              onClick={() =>
                                handleDeletePlace(place._id)
                              }
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        );

      case "Manage Themes":
        return (
          <>
            <h2>Manage Themes</h2>
            <p>Create and customize destination designs for your website.</p>

            <div className="admin-destination-form">
              <h3>{editingThemeId ? "Edit Theme" : "Create New Theme"}</h3>

              <form onSubmit={handleThemeSubmit}>
                <div className="admin-form-grid">
                  <div>
                    <label htmlFor="theme-name">Theme Name</label>
                    <input
                      id="theme-name"
                      type="text"
                      name="name"
                      value={themeFormData.name}
                      onChange={handleThemeInputChange}
                      placeholder="e.g. Tropical Beach"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="theme-slug">Theme Slug</label>
                    <input
                      id="theme-slug"
                      type="text"
                      name="slug"
                      value={themeFormData.slug}
                      onChange={handleThemeInputChange}
                      placeholder="e.g. tropical-beach"
                      pattern="[a-zA-Z0-9-]+"
                      title="Use letters, numbers, and hyphens only"
                      required
                    />
                  </div>

                  <div className="admin-form-full">
                    <label htmlFor="theme-description">Description</label>
                    <textarea
                      id="theme-description"
                      name="description"
                      value={themeFormData.description}
                      onChange={handleThemeInputChange}
                      placeholder="Describe this theme"
                      rows="3"
                    />
                  </div>

                  <div className="admin-form-full">
                    <h3>Theme Colors</h3>
                  </div>

                  {[
                    ["primary", "Primary Color"],
                    ["secondary", "Secondary Color"],
                    ["background", "Page Background"],
                    ["surface", "Card / Surface Color"],
                    ["text", "Text Color"],
                    ["mutedText", "Muted Text Color"],
                    ["accent", "Accent Color"],
                  ].map(([key, label]) => (
                    <div key={key}>
                      <label htmlFor={`theme-color-${key}`}>{label}</label>
                      <div className="admin-theme-color-field">
                        <input
                          id={`theme-color-${key}`}
                          type="color"
                          name={key}
                          value={themeFormData.colors[key]}
                          onChange={handleThemeColorChange}
                        />
                        <span>{themeFormData.colors[key]}</span>
                      </div>
                    </div>
                  ))}

                  <div className="admin-form-full">
                    <h3>Typography</h3>
                  </div>

                  <div>
                    <label htmlFor="theme-font">Main Font Family</label>
                    <input
                      id="theme-font"
                      type="text"
                      name="fontFamily"
                      value={themeFormData.typography.fontFamily}
                      onChange={handleThemeTypographyChange}
                      placeholder="Arial, sans-serif"
                    />
                  </div>

                  <div>
                    <label htmlFor="theme-heading-font">Heading Font Family</label>
                    <input
                      id="theme-heading-font"
                      type="text"
                      name="headingFontFamily"
                      value={themeFormData.typography.headingFontFamily}
                      onChange={handleThemeTypographyChange}
                      placeholder="Georgia, serif"
                    />
                  </div>

                  <div className="admin-form-full">
                    <h3>Background and Shape</h3>
                  </div>

                  <div className="admin-form-full">
                    <label htmlFor="theme-background-image">Background Image URL</label>
                    <input
                      id="theme-background-image"
                      type="url"
                      name="backgroundImage"
                      value={themeFormData.backgroundImage}
                      onChange={handleThemeInputChange}
                      placeholder="Optional background image URL"
                    />
                  </div>

                  <div>
                    <label htmlFor="theme-button-radius">Button Radius</label>
                    <input
                      id="theme-button-radius"
                      type="text"
                      name="buttonRadius"
                      value={themeFormData.buttonRadius}
                      onChange={handleThemeInputChange}
                      placeholder="12px"
                    />
                  </div>

                  <div>
                    <label htmlFor="theme-card-radius">Card Radius</label>
                    <input
                      id="theme-card-radius"
                      type="text"
                      name="cardRadius"
                      value={themeFormData.cardRadius}
                      onChange={handleThemeInputChange}
                      placeholder="16px"
                    />
                  </div>

                  <div className="admin-form-full">
                    <label htmlFor="theme-card-shadow">Card Shadow</label>
                    <input
                      id="theme-card-shadow"
                      type="text"
                      name="cardShadow"
                      value={themeFormData.cardShadow}
                      onChange={handleThemeInputChange}
                      placeholder="0 4px 16px rgba(0, 0, 0, 0.08)"
                    />
                  </div>
                </div>

                <div className="admin-form-actions">
                  <button type="submit" className="admin-submit-button">
                    {editingThemeId ? "Save Changes" : "Create Theme"}
                  </button>

                  {editingThemeId && (
                    <button
                      type="button"
                      className="admin-cancel-button"
                      onClick={resetThemeForm}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            {themeError && (
              <p className="admin-message error">{themeError}</p>
            )}

            {themeSuccess && (
              <p className="admin-message success">{themeSuccess}</p>
            )}

            <div className="admin-destinations-list">
              <h3>Saved Custom Themes</h3>

              {themesLoading ? (
                <p>Loading themes...</p>
              ) : themes.length === 0 ? (
                <p>No custom themes yet. Create your first theme above.</p>
              ) : (
                <div className="admin-table-wrapper">
                  <table className="admin-destinations-table">
                    <thead>
                      <tr>
                        <th>Preview</th>
                        <th>Name</th>
                        <th>Slug</th>
                        <th>Description</th>
                        <th>Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {themes.map((theme) => (
                        <tr key={theme._id}>
                          <td>
                            <div
                              className="admin-theme-preview"
                              style={{
                                background: theme.colors?.background || "#fff",
                                borderColor: theme.colors?.primary || "#6C4AB6",
                              }}
                            >
                              <span
                                style={{
                                  background: theme.colors?.primary || "#6C4AB6",
                                }}
                              />
                              <span
                                style={{
                                  background: theme.colors?.secondary || "#A084DC",
                                }}
                              />
                              <span
                                style={{
                                  background: theme.colors?.accent || "#E8DDF8",
                                }}
                              />
                            </div>
                          </td>
                          <td>{theme.name}</td>
                          <td>{theme.slug}</td>
                          <td>{theme.description || "—"}</td>
                          <td>
                            <button
                              type="button"
                              className="admin-edit-button"
                              onClick={() => handleEditTheme(theme)}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="admin-cancel-button"
                              onClick={() => handleDeleteTheme(theme._id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        );

      case "Analytics":
        return (
          <>
            <h2>Analytics</h2>
            <p>
              Explore statistics and platform performance.
            </p>

            <div className="admin-stats">
              <div className="admin-stat-card">
                <span>Total Users</span>
                <strong>{totalUsers}</strong>
              </div>

              <div className="admin-stat-card">
                <span>Total Trips</span>
                <strong>{totalTrips}</strong>
              </div>

              <div className="admin-stat-card">
                <span>Destinations</span>
                <strong>{totalDestinations}</strong>
              </div>
            </div>

            <div className="admin-analytics-grid">
              <div className="admin-chart-card">
                <h3>Platform Statistics</h3>

                <ResponsiveContainer
                  width="100%"
                  height={300}
                >
                  <BarChart data={platformStatsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Bar dataKey="total" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="admin-chart-card">
                <h3>Trips by Status</h3>

                <ResponsiveContainer
                  width="100%"
                  height={300}
                >
                  <PieChart>
                    <Pie
                      data={tripStatusData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      label
                    >
                      {tripStatusData.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={chartColors[index]}
                        />
                      ))}
                    </Pie>

                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="admin-page">
      <aside className="admin-sidebar">
        <div className="admin-logo">
          <span>✈</span>
          Trip Planner
          <small>ADMIN PANEL</small>
        </div>

        <nav className="admin-nav">
          {menuItems.map((item) => (
            <button
              key={item.name}
              type="button"
              className={
                activeSection === item.name ? "active" : ""
              }
              onClick={() => setActiveSection(item.name)}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <button
          type="button"
          className="admin-logout"
          onClick={() => navigate("/")}
        >
          ← Back to Website
        </button>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <div>
            <span>TRIP PLANNER</span>
            <h1>{activeSection}</h1>
          </div>

          <div className="admin-profile">
            <span>Admin</span>
            <div>A</div>
          </div>
        </header>

        <section className="admin-content">
          {renderContent()}
        </section>
      </main>
    </div>
  );
};

export default Admin;