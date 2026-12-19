import { useEffect, useMemo, useRef, useState } from "react";
import axios from "axios";
import { Link, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { faceUrl, largeUrl, prepareImage, thumbUrl } from "../utils/images";
import "./Profile.css";

const API_URL =
  import.meta.env.VITE_API_URL || "https://trip-planner-vyu6.onrender.com";

const PROFILE_API = `${API_URL}/api/profile`;
const TRIPS_API = `${API_URL}/api/trips`;
const PHOTOS_API = `${API_URL}/api/travel-photos`;
const REVIEWS_API = `${API_URL}/api/reviews`;
const SAVED_PLACES_API = `${PROFILE_API}/me/saved-places`;

const emptyUpload = {
  files: [],
  trip: "",
  title: "",
  description: "",
  country: "",
  city: "",
};

const tripCountry = (trip) =>
  trip?.country?.name || trip?.destination?.country?.name || "";

const tripCity = (trip) => trip?.destination?.name || "";

const formatDate = (date) => {
  if (!date) return "";

  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const Profile = () => {
  const { token, updateUser } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const avatarInputRef = useRef(null);
  const photoInputRef = useRef(null);

  const [profile, setProfile] = useState({
    name: "",
    bio: "",
    location: "",
    profileImage: "",
  });
  const [trips, setTrips] = useState([]);
  const [photos, setPhotos] = useState([]);
  const [savedPlaces, setSavedPlaces] = useState([]);
  const [reviews, setReviews] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState("");
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const requested = searchParams.get("section");
  const activeTab =
    requested === "saved" || requested === "reviews" ? requested : "memories";

  const [album, setAlbum] = useState(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [upload, setUpload] = useState(emptyUpload);
  const [viewerIndex, setViewerIndex] = useState(null);
  const [editingPhoto, setEditingPhoto] = useState(null);

  const [editingReviewId, setEditingReviewId] = useState(null);
  const [editingReview, setEditingReview] = useState({ rating: 5, comment: "" });

  const headers = useMemo(
    () => ({ Authorization: `Bearer ${token}` }),
    [token],
  );

  useEffect(() => {
    if (!token) return;

    const load = async () => {
      try {
        const [me, tripsRes, photosRes, savedRes, reviewsRes] = await Promise.all([
          axios.get(`${PROFILE_API}/me`, { headers }),
          axios.get(TRIPS_API, { headers, params: { limit: 100 } }),
          axios.get(PHOTOS_API, { headers }),
          axios.get(SAVED_PLACES_API, { headers }),
          axios.get(`${REVIEWS_API}/my`, { headers }),
        ]);

        const user = me.data.user;
        setProfile({
          name: user.name || "",
          bio: user.bio || "",
          location: user.location || "",
          profileImage: user.profileImage || "",
        });
        updateUser({ name: user.name, profileImage: user.profileImage || "" });
        setTrips(tripsRes.data.trips || []);
        setPhotos(photosRes.data.travelPhotos || []);
        setSavedPlaces(savedRes.data.savedPlaces || []);
        setReviews(reviewsRes.data.reviews || []);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [token, headers, updateUser]);

  const tripIds = useMemo(() => new Set(trips.map((trip) => trip._id)), [trips]);

  const albums = useMemo(
    () =>
      trips.map((trip) => {
        const own = photos.filter((photo) => photo.trip === trip._id);
        return {
          id: trip._id,
          trip,
          title: trip.title,
          count: own.length,
          cover: own[0]?.image || "",
        };
      }),
    [trips, photos],
  );

  const looseCount = useMemo(
    () => photos.filter((photo) => !photo.trip || !tripIds.has(photo.trip)).length,
    [photos, tripIds],
  );

  const visiblePhotos = useMemo(() => {
    if (!album) return photos;
    if (album === "none") {
      return photos.filter((photo) => !photo.trip || !tripIds.has(photo.trip));
    }
    return photos.filter((photo) => photo.trip === album);
  }, [photos, album, tripIds]);

  const currentAlbum = albums.find((item) => item.id === album);
  const viewerPhoto = viewerIndex === null ? null : visiblePhotos[viewerIndex];
  const photoTrip = (photo) => trips.find((trip) => trip._id === photo.trip);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") {
        setUploadOpen(false);
        setEditingPhoto(null);
        setViewerIndex(null);
      }
      if (viewerIndex !== null && !editingPhoto) {
        if (event.key === "ArrowRight") {
          setViewerIndex((index) => Math.min(visiblePhotos.length - 1, index + 1));
        }
        if (event.key === "ArrowLeft") {
          setViewerIndex((index) => Math.max(0, index - 1));
        }
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [viewerIndex, editingPhoto, visiblePhotos.length]);

  const setTab = (tab) => {
    setSearchParams(tab === "memories" ? {} : { section: tab }, { replace: true });
  };

  const notify = (text, isError = false) => {
    setMessage(isError ? "" : text);
    setError(isError ? text : "");
  };

  const handleProfileChange = (event) => {
    const { name, value } = event.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleAvatarUpload = async (file) => {
    if (!file) return;

    setUploading(true);
    try {
      const prepared = await prepareImage(file);
      const formData = new FormData();
      formData.append("profileImage", prepared);
      const response = await axios.post(`${PROFILE_API}/me/image`, formData, { headers });
      setProfile((prev) => ({
        ...prev,
        profileImage: response.data.user.profileImage || "",
      }));
      updateUser({ profileImage: response.data.user.profileImage || "" });
      notify("Profile photo updated");
    } catch (err) {
      notify(err.response?.data?.message || err.message || "Failed to upload image", true);
    } finally {
      setUploading(false);
      if (avatarInputRef.current) avatarInputRef.current.value = "";
    }
  };

  const handleSaveProfile = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const response = await axios.put(
        `${PROFILE_API}/me`,
        { name: profile.name, bio: profile.bio, location: profile.location },
        { headers },
      );
      setProfile((prev) => ({ ...prev, ...response.data.user }));
      updateUser({ name: response.data.user.name });
      setEditing(false);
      notify("Profile updated");
    } catch (err) {
      notify(err.response?.data?.message || "Failed to update profile", true);
    } finally {
      setSaving(false);
    }
  };

  const openUpload = (tripId = "") => {
    const trip = trips.find((item) => item._id === tripId);
    setUpload({
      ...emptyUpload,
      trip: tripId,
      country: tripCountry(trip),
      city: tripCity(trip),
    });
    setUploadOpen(true);
  };

  const handleUploadTripChange = (event) => {
    const tripId = event.target.value;
    const trip = trips.find((item) => item._id === tripId);
    setUpload((prev) => ({
      ...prev,
      trip: tripId,
      country: trip ? tripCountry(trip) : prev.country,
      city: trip ? tripCity(trip) : prev.city,
    }));
  };

  const handleUploadChange = (event) => {
    const { name, value } = event.target;
    setUpload((prev) => ({ ...prev, [name]: value }));
  };

  const handleUploadSubmit = async (event) => {
    event.preventDefault();

    if (upload.files.length === 0) {
      notify("Please choose at least one photo", true);
      return;
    }

    if (!upload.country.trim()) {
      notify("Please add the country of this memory", true);
      return;
    }

    const trip = trips.find((item) => item._id === upload.trip);
    const title = upload.title.trim() || trip?.title || "Travel memory";
    const added = [];

    setUploading(true);
    setError("");

    try {
      for (let index = 0; index < upload.files.length; index += 1) {
        setUploadProgress(`Uploading ${index + 1} of ${upload.files.length}`);
        const prepared = await prepareImage(upload.files[index]);
        const formData = new FormData();
        formData.append("image", prepared);
        formData.append("title", title);
        formData.append("description", upload.description);
        formData.append("country", upload.country);
        formData.append("city", upload.city);
        if (upload.trip) formData.append("trip", upload.trip);

        const response = await axios.post(PHOTOS_API, formData, { headers });
        added.unshift(response.data.travelPhoto);
        setPhotos((prev) => [response.data.travelPhoto, ...prev]);
      }

      setUploadOpen(false);
      setUpload(emptyUpload);
      setAlbum(upload.trip || null);
      notify(`${added.length} ${added.length === 1 ? "memory" : "memories"} added`);
    } catch (err) {
      notify(
        `${err.response?.data?.message || err.message || "Upload failed"}${
          added.length ? ` (${added.length} uploaded before the error)` : ""
        }`,
        true,
      );
    } finally {
      setUploading(false);
      setUploadProgress("");
      if (photoInputRef.current) photoInputRef.current.value = "";
    }
  };

  const startEditingPhoto = (photo) => {
    setEditingPhoto({
      id: photo._id,
      title: photo.title || "",
      description: photo.description || "",
      country: photo.country || "",
      city: photo.city || "",
      trip: photo.trip || "",
    });
  };

  const handleEditingPhotoChange = (event) => {
    const { name, value } = event.target;
    setEditingPhoto((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdatePhoto = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const { id, ...body } = editingPhoto;
      const response = await axios.put(`${PHOTOS_API}/${id}`, body, { headers });
      setPhotos((prev) =>
        prev.map((photo) => (photo._id === id ? response.data.travelPhoto : photo)),
      );
      setEditingPhoto(null);
      notify("Memory updated");
    } catch (err) {
      notify(err.response?.data?.message || "Failed to update memory", true);
    } finally {
      setSaving(false);
    }
  };

  const handleDeletePhoto = async (photoId) => {
    if (!window.confirm("Delete this memory?")) return;

    try {
      await axios.delete(`${PHOTOS_API}/${photoId}`, { headers });
      setPhotos((prev) => prev.filter((photo) => photo._id !== photoId));
      setViewerIndex(null);
      notify("Memory deleted");
    } catch (err) {
      notify(err.response?.data?.message || "Failed to delete memory", true);
    }
  };

  const handleRemoveSavedPlace = async (placeId) => {
    if (!window.confirm("Remove this place from your saved places?")) return;

    try {
      await axios.delete(`${SAVED_PLACES_API}/${placeId}`, { headers });
      setSavedPlaces((prev) => prev.filter((place) => place._id !== placeId));
      notify("Place removed");
    } catch (err) {
      notify(err.response?.data?.message || "Failed to remove saved place", true);
    }
  };

  const startEditingReview = (review) => {
    setEditingReviewId(review._id);
    setEditingReview({ rating: review.rating, comment: review.comment || "" });
  };

  const handleEditingReviewChange = (event) => {
    const { name, value } = event.target;
    setEditingReview((prev) => ({
      ...prev,
      [name]: name === "rating" ? Number(value) : value,
    }));
  };

  const handleUpdateReview = async (event, reviewId) => {
    event.preventDefault();
    setSaving(true);
    try {
      const response = await axios.put(`${REVIEWS_API}/${reviewId}`, editingReview, {
        headers,
      });
      setReviews((prev) =>
        prev.map((review) =>
          review._id === reviewId ? { ...review, ...response.data.review } : review,
        ),
      );
      setEditingReviewId(null);
      notify("Review updated");
    } catch (err) {
      notify(err.response?.data?.message || "Failed to update review", true);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (!window.confirm("Delete this review?")) return;

    try {
      await axios.delete(`${REVIEWS_API}/${reviewId}`, { headers });
      setReviews((prev) => prev.filter((review) => review._id !== reviewId));
      notify("Review deleted");
    } catch (err) {
      notify(err.response?.data?.message || "Failed to delete review", true);
    }
  };

  if (loading) {
    return <p className="pf-loading">Loading profile...</p>;
  }

  const stats = [
    { label: "Memories", value: photos.length, onClick: () => setTab("memories") },
    { label: "Trips", value: trips.length, to: "/my-trips" },
    { label: "Saved", value: savedPlaces.length, onClick: () => setTab("saved") },
    { label: "Reviews", value: reviews.length, onClick: () => setTab("reviews") },
  ];

  return (
    <main className="pf-page">
      <div className="pf-container">
        <nav className="pf-topbar">
          <Link to="/" className="pf-icon-button" aria-label="Back to home">
            ←
          </Link>
          <button type="button" className="pf-primary" onClick={() => openUpload(album && album !== "none" ? album : "")}>
            + Add memory
          </button>
        </nav>

        {message && <div className="pf-alert success" role="status">{message}</div>}
        {error && <div className="pf-alert danger" role="alert">{error}</div>}

        <header className="pf-header">
          <div className="pf-avatar-wrap">
            <div className="pf-avatar-ring">
              {profile.profileImage ? (
                <img
                  className="pf-avatar"
                  src={faceUrl(profile.profileImage, 300)}
                  alt={profile.name || "Profile"}
                />
              ) : (
                <div className="pf-avatar pf-avatar-initial" aria-hidden="true">
                  {(profile.name || "U").charAt(0).toUpperCase()}
                </div>
              )}
            </div>
            <button
              type="button"
              className="pf-avatar-edit"
              onClick={() => avatarInputRef.current?.click()}
              disabled={uploading}
              aria-label="Change profile photo"
            >
              +
            </button>
            <input
              ref={avatarInputRef}
              type="file"
              accept="image/*"
              hidden
              onChange={(event) => handleAvatarUpload(event.target.files?.[0])}
            />
          </div>

          <div className="pf-info">
            <div className="pf-name-row">
              <h1>{profile.name || "Your name"}</h1>
              <button
                type="button"
                className="pf-secondary"
                onClick={() => setEditing((prev) => !prev)}
              >
                {editing ? "Cancel" : "Edit profile"}
              </button>
            </div>

            <ul className="pf-stats">
              {stats.map((stat) => (
                <li key={stat.label}>
                  {stat.to ? (
                    <Link to={stat.to}>
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </Link>
                  ) : (
                    <button type="button" onClick={stat.onClick}>
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </button>
                  )}
                </li>
              ))}
            </ul>

            <div className="pf-bio">
              {profile.location && <p className="pf-location">📍 {profile.location}</p>}
              <p>{profile.bio || "Add a short bio to tell people about your travels."}</p>
            </div>
          </div>
        </header>

        {editing && (
          <form className="pf-edit-form" onSubmit={handleSaveProfile}>
            <label htmlFor="profile-name">Name</label>
            <input
              id="profile-name"
              name="name"
              value={profile.name}
              onChange={handleProfileChange}
              required
            />

            <label htmlFor="profile-bio">
              Bio <small>{profile.bio.length}/160</small>
            </label>
            <textarea
              id="profile-bio"
              name="bio"
              rows="3"
              maxLength="160"
              value={profile.bio}
              onChange={handleProfileChange}
            />

            <label htmlFor="profile-location">Location</label>
            <input
              id="profile-location"
              name="location"
              value={profile.location}
              onChange={handleProfileChange}
              placeholder="Your city or country"
            />

            <button type="submit" className="pf-primary" disabled={saving}>
              {saving ? "Saving..." : "Save changes"}
            </button>
          </form>
        )}

        <div className="pf-albums" aria-label="Trip albums">
          <button
            type="button"
            className="pf-album"
            onClick={() => openUpload(album && album !== "none" ? album : "")}
          >
            <span className="pf-album-circle add">+</span>
            <small>New</small>
          </button>

          {albums.map((item) => (
            <button
              type="button"
              key={item.id}
              className={`pf-album ${album === item.id ? "active" : ""}`}
              onClick={() => {
                setTab("memories");
                setAlbum(album === item.id ? null : item.id);
              }}
              aria-pressed={album === item.id}
            >
              <span className={`pf-album-circle ${item.cover ? "" : "empty"}`}>
                {item.cover ? <img src={thumbUrl(item.cover, 160)} alt="" /> : "◎"}
              </span>
              <small>{item.title}</small>
            </button>
          ))}

          {looseCount > 0 && (
            <button
              type="button"
              className={`pf-album ${album === "none" ? "active" : ""}`}
              onClick={() => {
                setTab("memories");
                setAlbum(album === "none" ? null : "none");
              }}
              aria-pressed={album === "none"}
            >
              <span className="pf-album-circle">
                <img
                  src={thumbUrl(photos.find((p) => !p.trip || !tripIds.has(p.trip))?.image, 160)}
                  alt=""
                />
              </span>
              <small>Other</small>
            </button>
          )}
        </div>

        <div className="pf-tabs" role="tablist">
          {[
            ["memories", "▦", "Memories"],
            ["saved", "♡", "Saved"],
            ["reviews", "★", "Reviews"],
          ].map(([key, icon, label]) => (
            <button
              type="button"
              role="tab"
              key={key}
              aria-selected={activeTab === key}
              className={activeTab === key ? "active" : ""}
              onClick={() => setTab(key)}
            >
              <span aria-hidden="true">{icon}</span> {label}
            </button>
          ))}
        </div>

        {activeTab === "memories" && (
          <section>
            {album && (
              <div className="pf-album-bar">
                <strong>{album === "none" ? "Other memories" : currentAlbum?.title}</strong>
                <span>
                  {visiblePhotos.length} {visiblePhotos.length === 1 ? "photo" : "photos"}
                </span>
                {currentAlbum && (
                  <Link to={`/trips/${currentAlbum.id}`}>Open trip →</Link>
                )}
                <button type="button" onClick={() => setAlbum(null)}>
                  Show all
                </button>
              </div>
            )}

            {visiblePhotos.length === 0 ? (
              <div className="pf-empty">
                <span aria-hidden="true">📸</span>
                <h2>{photos.length === 0 ? "Share your first memory" : "No photos here yet"}</h2>
                <p>Keep your favorite moments from every trip in one place.</p>
                <button
                  type="button"
                  className="pf-primary"
                  onClick={() => openUpload(album && album !== "none" ? album : "")}
                >
                  + Add memory
                </button>
              </div>
            ) : (
              <div className="pf-grid">
                {visiblePhotos.map((photo, index) => (
                  <button
                    type="button"
                    className="pf-tile"
                    key={photo._id}
                    onClick={() => setViewerIndex(index)}
                    aria-label={`Open ${photo.title}`}
                  >
                    <img src={thumbUrl(photo.image, 400)} alt={photo.title} loading="lazy" />
                    <span className="pf-tile-hover">
                      <strong>{photo.title}</strong>
                      <small>{[photo.city, photo.country].filter(Boolean).join(", ")}</small>
                    </span>
                  </button>
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === "saved" && (
          <section>
            {savedPlaces.length === 0 ? (
              <div className="pf-empty">
                <span aria-hidden="true">♡</span>
                <h2>No saved places yet</h2>
                <p>Save places you love while exploring destinations.</p>
                <Link to="/explore-countries" className="pf-primary">
                  Explore countries
                </Link>
              </div>
            ) : (
              <div className="pf-cards">
                {savedPlaces.map((place) => (
                  <article className="pf-card" key={place._id}>
                    <img
                      src={place.image || "https://placehold.co/600x400?text=Place"}
                      alt={place.name || "Saved place"}
                      loading="lazy"
                    />
                    <div className="pf-card-body">
                      <h3>{place.name || "Untitled place"}</h3>
                      {place.destination?.name && (
                        <p className="pf-muted">📍 {place.destination.name}</p>
                      )}
                      <div className="pf-card-actions">
                        {place.destination?._id && (
                          <Link to={`/destinations/${place.destination._id}`}>View</Link>
                        )}
                        <button type="button" onClick={() => handleRemoveSavedPlace(place._id)}>
                          Remove
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === "reviews" && (
          <section>
            {reviews.length === 0 ? (
              <div className="pf-empty">
                <span aria-hidden="true">★</span>
                <h2>No reviews yet</h2>
                <p>Your reviews will appear here after you rate a place.</p>
                <Link to="/explore-countries" className="pf-primary">
                  Explore places
                </Link>
              </div>
            ) : (
              <div className="pf-reviews">
                {reviews.map((review) => (
                  <article className="pf-review" key={review._id}>
                    <header>
                      {review.place?.image && <img src={review.place.image} alt="" />}
                      <div>
                        <h3>{review.place?.name || "Place"}</h3>
                        <small className="pf-muted">{formatDate(review.createdAt)}</small>
                      </div>
                    </header>

                    {editingReviewId === review._id ? (
                      <form onSubmit={(event) => handleUpdateReview(event, review._id)}>
                        <label htmlFor={`rating-${review._id}`}>Rating</label>
                        <select
                          id={`rating-${review._id}`}
                          name="rating"
                          value={editingReview.rating}
                          onChange={handleEditingReviewChange}
                        >
                          {[5, 4, 3, 2, 1].map((rating) => (
                            <option key={rating} value={rating}>
                              {rating} / 5
                            </option>
                          ))}
                        </select>
                        <label htmlFor={`comment-${review._id}`}>Comment</label>
                        <textarea
                          id={`comment-${review._id}`}
                          name="comment"
                          rows="3"
                          maxLength="1000"
                          value={editingReview.comment}
                          onChange={handleEditingReviewChange}
                          required
                        />
                        <div className="pf-card-actions">
                          <button type="submit" disabled={saving}>
                            {saving ? "Saving..." : "Save"}
                          </button>
                          <button type="button" onClick={() => setEditingReviewId(null)}>
                            Cancel
                          </button>
                        </div>
                      </form>
                    ) : (
                      <>
                        <p className="pf-stars" aria-label={`${review.rating} out of 5`}>
                          {"★".repeat(review.rating)}
                          {"☆".repeat(5 - review.rating)}
                        </p>
                        <p>{review.comment}</p>
                        <div className="pf-card-actions">
                          <button type="button" onClick={() => startEditingReview(review)}>
                            Edit
                          </button>
                          <button type="button" onClick={() => handleDeleteReview(review._id)}>
                            Delete
                          </button>
                        </div>
                      </>
                    )}
                  </article>
                ))}
              </div>
            )}
          </section>
        )}
      </div>

      {uploadOpen && (
        <div className="pf-modal" onClick={() => !uploading && setUploadOpen(false)}>
          <form
            className="pf-sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="upload-title"
            onClick={(event) => event.stopPropagation()}
            onSubmit={handleUploadSubmit}
          >
            <div className="pf-sheet-head">
              <h2 id="upload-title">New memory</h2>
              <button
                type="button"
                className="pf-icon-button"
                onClick={() => setUploadOpen(false)}
                disabled={uploading}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <label htmlFor="upload-files">Photos</label>
            <input
              ref={photoInputRef}
              id="upload-files"
              type="file"
              accept="image/*"
              multiple
              onChange={(event) =>
                setUpload((prev) => ({ ...prev, files: Array.from(event.target.files || []) }))
              }
            />
            <small className="pf-muted">
              {upload.files.length > 0
                ? `${upload.files.length} selected`
                : "Up to 5MB each. You can choose several."}
            </small>

            <label htmlFor="upload-trip">Trip</label>
            <select id="upload-trip" value={upload.trip} onChange={handleUploadTripChange}>
              <option value="">No trip</option>
              {trips.map((trip) => (
                <option key={trip._id} value={trip._id}>
                  {trip.title}
                </option>
              ))}
            </select>

            <label htmlFor="upload-caption">Caption</label>
            <input
              id="upload-caption"
              name="title"
              maxLength="100"
              value={upload.title}
              onChange={handleUploadChange}
              placeholder="Sunset at the old city"
            />

            <div className="pf-two">
              <div>
                <label htmlFor="upload-country">Country</label>
                <input
                  id="upload-country"
                  name="country"
                  value={upload.country}
                  onChange={handleUploadChange}
                />
              </div>
              <div>
                <label htmlFor="upload-city">City</label>
                <input
                  id="upload-city"
                  name="city"
                  value={upload.city}
                  onChange={handleUploadChange}
                />
              </div>
            </div>

            <label htmlFor="upload-description">Story</label>
            <textarea
              id="upload-description"
              name="description"
              rows="3"
              maxLength="500"
              value={upload.description}
              onChange={handleUploadChange}
              placeholder="What made this moment special?"
            />

            <button type="submit" className="pf-primary" disabled={uploading}>
              {uploading ? uploadProgress || "Uploading..." : "Share memory"}
            </button>
          </form>
        </div>
      )}

      {viewerPhoto && (
        <div className="pf-modal" onClick={() => { setEditingPhoto(null); setViewerIndex(null); }}>
          <div
            className="pf-viewer"
            role="dialog"
            aria-modal="true"
            aria-label={viewerPhoto.title}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="pf-viewer-image">
              <img src={largeUrl(viewerPhoto.image)} alt={viewerPhoto.title} />
              {viewerIndex > 0 && !editingPhoto && (
                <button
                  type="button"
                  className="pf-nav prev"
                  onClick={() => setViewerIndex(viewerIndex - 1)}
                  aria-label="Previous photo"
                >
                  ‹
                </button>
              )}
              {viewerIndex < visiblePhotos.length - 1 && !editingPhoto && (
                <button
                  type="button"
                  className="pf-nav next"
                  onClick={() => setViewerIndex(viewerIndex + 1)}
                  aria-label="Next photo"
                >
                  ›
                </button>
              )}
            </div>

            <div className="pf-viewer-side">
              <button
                type="button"
                className="pf-icon-button pf-viewer-close"
                onClick={() => { setEditingPhoto(null); setViewerIndex(null); }}
                aria-label="Close"
              >
                ×
              </button>

              {editingPhoto && editingPhoto.id === viewerPhoto._id ? (
                <form onSubmit={handleUpdatePhoto}>
                  <label htmlFor="edit-title">Caption</label>
                  <input
                    id="edit-title"
                    name="title"
                    value={editingPhoto.title}
                    onChange={handleEditingPhotoChange}
                    maxLength="100"
                    required
                  />
                  <label htmlFor="edit-trip">Trip</label>
                  <select
                    id="edit-trip"
                    name="trip"
                    value={editingPhoto.trip}
                    onChange={handleEditingPhotoChange}
                  >
                    <option value="">No trip</option>
                    {trips.map((trip) => (
                      <option key={trip._id} value={trip._id}>
                        {trip.title}
                      </option>
                    ))}
                  </select>
                  <div className="pf-two">
                    <div>
                      <label htmlFor="edit-country">Country</label>
                      <input
                        id="edit-country"
                        name="country"
                        value={editingPhoto.country}
                        onChange={handleEditingPhotoChange}
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="edit-city">City</label>
                      <input
                        id="edit-city"
                        name="city"
                        value={editingPhoto.city}
                        onChange={handleEditingPhotoChange}
                      />
                    </div>
                  </div>
                  <label htmlFor="edit-description">Story</label>
                  <textarea
                    id="edit-description"
                    name="description"
                    rows="3"
                    maxLength="500"
                    value={editingPhoto.description}
                    onChange={handleEditingPhotoChange}
                  />
                  <div className="pf-card-actions">
                    <button type="submit" disabled={saving}>
                      {saving ? "Saving..." : "Save"}
                    </button>
                    <button type="button" onClick={() => setEditingPhoto(null)}>
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  <h2>{viewerPhoto.title}</h2>
                  {(viewerPhoto.city || viewerPhoto.country) && (
                    <p className="pf-muted">
                      📍 {[viewerPhoto.city, viewerPhoto.country].filter(Boolean).join(", ")}
                    </p>
                  )}
                  {photoTrip(viewerPhoto) && (
                    <Link className="pf-trip-chip" to={`/trips/${viewerPhoto.trip}`}>
                      ✈ {photoTrip(viewerPhoto).title}
                    </Link>
                  )}
                  {viewerPhoto.description && (
                    <p className="pf-story">{viewerPhoto.description}</p>
                  )}
                  <small className="pf-muted">{formatDate(viewerPhoto.createdAt)}</small>
                  <div className="pf-card-actions">
                    <button type="button" onClick={() => startEditingPhoto(viewerPhoto)}>
                      Edit
                    </button>
                    <button type="button" onClick={() => handleDeletePhoto(viewerPhoto._id)}>
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Profile;
