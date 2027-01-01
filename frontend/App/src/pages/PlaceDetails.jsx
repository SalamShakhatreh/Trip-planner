import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import usePlaceLocation from "../hooks/usePlaceLocation";
import { CityWeather } from "../components/CityExtras";
import "./PlaceDetails.css";

const API_URL =
  import.meta.env.VITE_API_URL || "https://trip-planner-vyu6.onrender.com";

const stars = (value) => "★".repeat(value) + "☆".repeat(5 - value);

const showPlaceholder = (event) => {
  event.currentTarget.onerror = null;
  event.currentTarget.src = "/photos/placeholder.svg";
};

const PlaceView = ({ id }) => {
  const { user, token } = useAuth();

  const [place, setPlace] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [myReview, setMyReview] = useState(null);

  const [loading, setLoading] = useState(true);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [error, setError] = useState("");
  const [reviewError, setReviewError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [editing, setEditing] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [nearby, setNearby] = useState([]);
  const [city, setCity] = useState(null);

  const userId = user?.id || user?._id;
  const destinationId = place?.destination?._id;
  const location = usePlaceLocation(city?.name, city?.country?.name);

  useEffect(() => {
    const fetchPlace = async () => {
      try {
        const response = await axios.get(
          `${API_URL}/api/places/${id}`
        );

        setPlace(response.data);
      } catch (error) {
        setError(
          error.response?.data?.message ||
            "Failed to load place"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPlace();
  }, [id]);

  useEffect(() => {
    let cancelled = false;

    axios
      .get(`${API_URL}/api/reviews/place/${id}`)
      .then((response) => {
        if (cancelled) return;
        const fetched = response.data.reviews || [];
        const own = userId
          ? fetched.find((review) => review.user?._id === userId)
          : null;
        setReviews(fetched);
        setMyReview(own || null);
        setRating(own?.rating || 5);
        setComment(own?.comment || "");
      })
      .catch((requestError) => {
        if (!cancelled) {
          setReviewError(
            requestError.response?.data?.message || "Failed to load reviews",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setReviewsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id, userId, reloadKey]);

  useEffect(() => {
    if (!destinationId) return undefined;
    let cancelled = false;

    axios
      .get(`${API_URL}/api/destinations/${destinationId}`)
      .then((response) => {
        if (!cancelled) setCity(response.data);
      })
      .catch(() => {});

    axios
      .get(`${API_URL}/api/places?destination=${destinationId}&limit=20`)
      .then((response) => {
        if (cancelled) return;
        setNearby(
          (response.data.places || [])
            .filter((item) => item._id !== id)
            .slice(0, 4),
        );
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [destinationId, id]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();

    setReviewError("");
    setSuccess("");

    if (!token) {
      setReviewError("Please login to add a review");
      return;
    }

    if (!comment.trim()) {
      setReviewError("Please write a comment");
      return;
    }

    try {
      setSubmitting(true);

      if (editing && myReview) {
        await axios.put(
          `${API_URL}/api/reviews/${myReview._id}`,
          { rating, comment },
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setSuccess("Your review has been updated successfully");
      } else {
        await axios.post(
          `${API_URL}/api/reviews/place/${id}`,
          { rating, comment },
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setSuccess("Your review has been added successfully");
      }

      setEditing(false);
      setReloadKey((key) => key + 1);
    } catch (error) {
      setReviewError(
        error.response?.data?.message ||
          "Failed to save your review"
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteReview = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete your review?"
    );

    if (!confirmed) return;

    try {
      setReviewError("");
      setSuccess("");

      await axios.delete(
        `${API_URL}/api/reviews/${myReview._id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMyReview(null);
      setRating(5);
      setComment("");
      setEditing(false);
      setSuccess("Your review has been deleted successfully");

      setReloadKey((key) => key + 1);
    } catch (error) {
      setReviewError(
        error.response?.data?.message ||
          "Failed to delete your review"
      );
    }
  };

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce(
            (total, review) => total + review.rating,
            0
          ) / reviews.length
        ).toFixed(1)
      : "0.0";

  if (loading) {
    return <div className="pd-status">Loading place...</div>;
  }

  if (error || !place) {
    return (
      <div className="pd-status">
        <p>{error || "Place not found"}</p>
        <Link to="/explore-countries">Explore countries</Link>
      </div>
    );
  }

  const cityName = place.destination?.name;
  const mapQuery = encodeURIComponent(
    [place.name, cityName, city?.country?.name].filter(Boolean).join(", "),
  );
  const distribution = [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    count: reviews.filter((review) => review.rating === stars).length,
  }));

  return (
    <main className="pd-page">
      <div className="pd-container">
        <Link
          to={destinationId ? `/destinations/${destinationId}` : "/explore-countries"}
          className="pd-back"
          aria-label="Go back"
        >
          ←
        </Link>

        <section className="pd-hero">
          <img src={place.image} alt={place.name} onError={showPlaceholder} />
          <div className="pd-hero-content">
            <h1>{place.name}</h1>
            <p>
              {[cityName, city?.country?.name].filter(Boolean).join(", ")}
              {reviews.length > 0 && ` · ★ ${averageRating} (${reviews.length})`}
            </p>
            <div className="pd-actions">
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`}
                target="_blank"
                rel="noreferrer"
              >
                Get directions
              </a>
              {cityName && (
                <Link to={`/plan-trip?destination=${encodeURIComponent(cityName)}`}>
                  Plan a trip ✈
                </Link>
              )}
            </div>
          </div>
        </section>

        <section className="pd-split">
          <div className="pd-card">
            <h2>About this place</h2>
            <p>{place.description}</p>
          </div>
          <div className="pd-card pd-map">
            <iframe
              title={`Map of ${place.name}`}
              loading="lazy"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
            />
          </div>
        </section>

        {location && (
          <section className="pd-block">
            <h2>Weather in {cityName}</h2>
            <CityWeather location={location} />
          </section>
        )}

        <section className="pd-block">
          <h2>Reviews & Ratings</h2>

          <div className="pd-reviews">
            <div className="pd-card pd-summary">
              <strong>{averageRating}</strong>
              <span className="pd-stars">{stars(Math.round(averageRating))}</span>
              <small>
                {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
              </small>
              {distribution.map((row) => (
                <div className="pd-bar" key={row.stars}>
                  <span>{row.stars}★</span>
                  <i>
                    <b
                      style={{
                        width: `${reviews.length ? (row.count / reviews.length) * 100 : 0}%`,
                      }}
                    />
                  </i>
                  <span>{row.count}</span>
                </div>
              ))}
            </div>

            <div className="pd-card pd-form">
              <h3>
                {editing
                  ? "Edit your review"
                  : myReview
                    ? "Your review"
                    : "Write a review"}
              </h3>

              {!user || !token ? (
                <p>
                  Please <Link to="/login">login</Link> to write a review.
                </p>
              ) : myReview && !editing ? (
                <>
                  <span className="pd-stars">{stars(myReview.rating)}</span>
                  <p>{myReview.comment}</p>
                  <div className="pd-actions">
                    <button type="button" onClick={() => setEditing(true)}>
                      Edit
                    </button>
                    <button type="button" className="ghost" onClick={handleDeleteReview}>
                      Delete
                    </button>
                  </div>
                </>
              ) : (
                <form onSubmit={handleSubmitReview}>
                  <div className="pd-rating-input">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        type="button"
                        key={value}
                        aria-label={`${value} stars`}
                        aria-pressed={value === rating}
                        onClick={() => setRating(value)}
                        className={value <= rating ? "selected" : ""}
                      >
                        ★
                      </button>
                    ))}
                  </div>

                  <textarea
                    aria-label="Your comment"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share your experience..."
                    rows="4"
                    maxLength="1000"
                    required
                  />

                  <div className="pd-actions">
                    <button type="submit" disabled={submitting}>
                      {submitting
                        ? "Saving..."
                        : editing
                          ? "Update review"
                          : "Submit review"}
                    </button>
                    {editing && (
                      <button
                        type="button"
                        className="ghost"
                        onClick={() => {
                          setEditing(false);
                          setRating(myReview.rating);
                          setComment(myReview.comment);
                          setReviewError("");
                        }}
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              )}

              {reviewError && <p className="pd-error">{reviewError}</p>}
              {success && <p className="pd-success">{success}</p>}
            </div>
          </div>

          {reviewsLoading ? (
            <p>Loading reviews...</p>
          ) : reviews.length === 0 ? (
            <p className="pd-muted">No reviews yet. Be the first to review this place!</p>
          ) : (
            <div className="pd-list">
              {reviews.map((review) => (
                <article className="pd-card" key={review._id}>
                  <div className="pd-user">
                    {review.user?.profileImage ? (
                      <img src={review.user.profileImage} alt="" />
                    ) : (
                      <span>{(review.user?.name || "U").charAt(0)}</span>
                    )}
                    <div>
                      <h4>{review.user?.name || "User"}</h4>
                      <small>{new Date(review.createdAt).toLocaleDateString()}</small>
                    </div>
                  </div>
                  <span className="pd-stars">{stars(review.rating)}</span>
                  <p>{review.comment}</p>
                </article>
              ))}
            </div>
          )}
        </section>

        {nearby.length > 0 && (
          <section className="pd-block">
            <h2>More places in {cityName}</h2>
            <div className="pd-nearby">
              {nearby.map((item) => (
                <Link key={item._id} to={`/places/${item._id}`}>
                  <img src={item.image} alt="" loading="lazy" onError={showPlaceholder} />
                  <span>{item.name}</span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
};

const PlaceDetails = () => {
  const { id } = useParams();
  return <PlaceView key={id} id={id} />;
};

export default PlaceDetails;
