import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { findCountryInfo } from "../data/countryInfo";
import { ItineraryView, MapEmbed } from "../components/TripParts";
import tripStyles from "../components/tripStyles";
import usePlaceLocation from "../hooks/usePlaceLocation";

const API_URL =
  import.meta.env.VITE_API_URL || "https://trip-planner-vyu6.onrender.com";

const categories = [
  ["stay", "Stay"],
  ["transport", "Transport"],
  ["food", "Food"],
  ["activities", "Activities"],
  ["shopping", "Shopping"],
  ["other", "Other"],
];

const basePacking = [
  "Passport and ID",
  "Phone charger",
  "Power adapter",
  "Medications",
  "Comfortable shoes",
  "Travel insurance copy",
];

const tabs = [
  ["plan", "Plan"],
  ["budget", "Budget"],
  ["prepare", "Prepare"],
  ["country", "Country info"],
];

const TripDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();

  const [trip, setTrip] = useState(null);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("plan");
  const [busy, setBusy] = useState(false);

  const [expenseTitle, setExpenseTitle] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [expenseCategory, setExpenseCategory] = useState("food");
  const [packingText, setPackingText] = useState("");

  const [weather, setWeather] = useState(null);
  const [weatherError, setWeatherError] = useState(false);

  const [rate, setRate] = useState(null);
  const [rateError, setRateError] = useState(false);
  const [amountToConvert, setAmountToConvert] = useState("100");

  const [copied, setCopied] = useState(false);

  const authHeaders = useMemo(
    () => ({
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    }),
    [token],
  );

  useEffect(() => {
    fetch(`${API_URL}/api/trips/${id}`, { headers: authHeaders })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || "Trip not found");
        setTrip(data.trip);
      })
      .catch((err) => setError(err.message));
  }, [id, authHeaders]);

  const countryName =
    trip?.country?.name ||
    trip?.destination?.country?.name ||
    trip?.itinerary?.destination;
  const placeName =
    trip?.destination?.name || trip?.country?.name || trip?.itinerary?.destination;
  const info = useMemo(() => {
    const countryDoc = [trip?.country, trip?.destination?.country].find(
      (item) => item && typeof item === "object" && item.info?.currency,
    );

    if (!countryDoc) return findCountryInfo(countryName);

    return {
      name: countryDoc.name,
      currency: countryDoc.info.currency,
      language: countryDoc.info.language,
      bestTime: countryDoc.info.bestTime,
      emergency: (countryDoc.info.emergency || []).map((item) => [
        item.label,
        item.number,
      ]),
    };
  }, [trip, countryName]);
  const place = usePlaceLocation(placeName);

  useEffect(() => {
    if (!place) return;
    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=7`,
    )
      .then((response) => response.json())
      .then((data) => {
        if (!data.daily) throw new Error("no data");
        setWeather(
          data.daily.time.map((date, index) => ({
            date,
            max: Math.round(data.daily.temperature_2m_max[index]),
            min: Math.round(data.daily.temperature_2m_min[index]),
            rain: data.daily.precipitation_probability_max[index],
          })),
        );
      })
      .catch(() => setWeatherError(true));
  }, [place]);

  useEffect(() => {
    if (!trip || !info || info.currency === trip.currency) return;
    fetch(`https://open.er-api.com/v6/latest/${trip.currency}`)
      .then((response) => response.json())
      .then((data) => {
        const value = data.rates?.[info.currency];
        if (!value) throw new Error("no rate");
        setRate(value);
      })
      .catch(() => setRateError(true));
  }, [trip, info]);

  const save = useCallback(
    async (changes) => {
      setBusy(true);
      setError("");
      try {
        const response = await fetch(`${API_URL}/api/trips/${id}`, {
          method: "PUT",
          headers: authHeaders,
          body: JSON.stringify(changes),
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || "Could not save");
        setTrip(data.trip);
      } catch (err) {
        setError(err.message);
      } finally {
        setBusy(false);
      }
    },
    [id, authHeaders],
  );

  const addExpense = (event) => {
    event.preventDefault();
    const amount = Number(expenseAmount);
    if (!expenseTitle.trim() || !Number.isFinite(amount) || amount <= 0) return;
    save({
      expenses: [
        ...(trip.expenses || []),
        { title: expenseTitle.trim(), amount, category: expenseCategory },
      ],
    });
    setExpenseTitle("");
    setExpenseAmount("");
  };

  const removeExpense = (expenseId) =>
    save({ expenses: trip.expenses.filter((item) => item._id !== expenseId) });

  const addPacking = (text) => {
    const value = text.trim();
    if (!value) return;
    if ((trip.packing || []).some((item) => item.text.toLowerCase() === value.toLowerCase())) return;
    save({ packing: [...(trip.packing || []), { text: value, done: false }] });
  };

  const submitPacking = (event) => {
    event.preventDefault();
    addPacking(packingText);
    setPackingText("");
  };

  const togglePacking = (itemId) =>
    save({
      packing: trip.packing.map((item) =>
        item._id === itemId ? { ...item, done: !item.done } : item,
      ),
    });

  const removePacking = (itemId) =>
    save({ packing: trip.packing.filter((item) => item._id !== itemId) });

  const toggleShare = async () => {
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`${API_URL}/api/trips/${id}/share`, {
        method: trip.shareId ? "DELETE" : "POST",
        headers: authHeaders,
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Could not update sharing");
      setTrip({ ...trip, shareId: trip.shareId ? undefined : data.shareId });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const shareUrl = trip?.shareId
    ? `${window.location.origin}/shared/${trip.shareId}`
    : "";

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const deleteTrip = async () => {
    if (!window.confirm("Delete this trip permanently?")) return;
    const response = await fetch(`${API_URL}/api/trips/${id}`, {
      method: "DELETE",
      headers: authHeaders,
    });
    if (response.ok) navigate("/my-trips", { replace: true });
    else setError("Could not delete the trip.");
  };

  if (!trip) {
    return (
      <main className="trip-page">
        <style>{tripStyles}</style>
        <div className="trip-wrap">
          <div className="trip-top">
            <Link to="/my-trips" aria-label="Back to My Trips">←</Link>
          </div>
          {error ? (
            <div className="trip-error">{error}</div>
          ) : (
            <p className="trip-muted">Loading trip...</p>
          )}
        </div>
      </main>
    );
  }

  const people = trip.numberOfPeople || 1;
  const totalBudget =
    trip.budgetType === "perPerson" ? trip.budget * people : trip.budget;
  const expenses = trip.expenses || [];
  const spent = expenses.reduce((sum, item) => sum + item.amount, 0);
  const left = totalBudget - spent;
  const percent = totalBudget > 0 ? Math.min(100, (spent / totalBudget) * 100) : 0;
  const byCategory = categories
    .map(([key, label]) => ({
      label,
      total: expenses
        .filter((item) => item.category === key)
        .reduce((sum, item) => sum + item.amount, 0),
    }))
    .filter((item) => item.total > 0);

  const packing = trip.packing || [];
  const packedCount = packing.filter((item) => item.done).length;

  const suggestions = [...basePacking];
  if (weather) {
    const maxRain = Math.max(...weather.map((item) => item.rain || 0));
    const avgMax = weather.reduce((sum, item) => sum + item.max, 0) / weather.length;
    const minTemp = Math.min(...weather.map((item) => item.min));
    if (maxRain >= 40) suggestions.push("Umbrella or rain jacket");
    if (avgMax >= 28) suggestions.push("Sunscreen", "Sunglasses", "Hat");
    if (minTemp <= 12) suggestions.push("Warm jacket", "Scarf");
  }
  const missingSuggestions = suggestions.filter(
    (text) => !packing.some((item) => item.text.toLowerCase() === text.toLowerCase()),
  );

  const converted =
    rate && Number(amountToConvert) > 0
      ? (Number(amountToConvert) * rate).toLocaleString(undefined, {
          maximumFractionDigits: 2,
        })
      : null;

  return (
    <main className="trip-page">
      <style>{tripStyles}</style>

      <div className="trip-wrap">
        <div className="trip-top">
          <Link to="/my-trips" aria-label="Back to My Trips">←</Link>
          <div className="trip-actions">
            <button type="button" className="trip-btn" onClick={() => window.print()}>
              Save as PDF
            </button>
            <button type="button" className="trip-btn" onClick={deleteTrip}>
              Delete
            </button>
          </div>
        </div>

        {error && <div className="trip-error">{error}</div>}

        <section className="trip-hero">
          <h1>{trip.title}</h1>
          <p>{placeName}</p>
          <div className="trip-facts">
            <div>
              <small>START</small>
              {new Date(trip.startDate).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </div>
            <div>
              <small>DURATION</small>
              {trip.duration} days
            </div>
            <div>
              <small>TRAVELERS</small>
              {people}
            </div>
            <div>
              <small>BUDGET</small>
              {totalBudget.toLocaleString()} {trip.currency}
            </div>
          </div>
        </section>

        <div className="trip-tabs" role="tablist">
          {tabs.map(([key, label]) => (
            <button
              type="button"
              role="tab"
              aria-selected={tab === key}
              key={key}
              className={tab === key ? "active" : ""}
              onClick={() => setTab(key)}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === "plan" && (
          <>
            <MapEmbed place={place} title={`Map of ${placeName}`} />

            <section className="trip-panel">
              <h2>Itinerary</h2>
              <ItineraryView itinerary={trip.itinerary} currency={trip.currency} />
            </section>

            <section className="trip-panel">
              <h2>Share this trip</h2>
              <p className="trip-muted">
                Create a public link so friends and family can view your itinerary.
                Your budget and expenses are never shared.
              </p>
              <button
                type="button"
                className={`trip-btn ${trip.shareId ? "" : "primary"}`}
                onClick={toggleShare}
                disabled={busy}
              >
                {trip.shareId ? "Stop sharing" : "Create share link"}
              </button>
              {trip.shareId && (
                <div className="trip-share">
                  {shareUrl}
                  <div style={{ marginTop: 10 }}>
                    <button type="button" className="trip-btn" onClick={copyLink}>
                      {copied ? "Copied ✓" : "Copy link"}
                    </button>
                  </div>
                </div>
              )}
            </section>
          </>
        )}

        {tab === "budget" && (
          <section className="trip-panel">
            <h2>Budget tracker</h2>
            <p>
              <strong>
                {spent.toLocaleString()} {trip.currency}
              </strong>{" "}
              spent of {totalBudget.toLocaleString()} {trip.currency}
            </p>
            <div className={`trip-bar ${left < 0 ? "over" : ""}`}>
              <span style={{ width: `${percent}%` }} />
            </div>
            <p className="trip-muted">
              {left >= 0
                ? `${left.toLocaleString()} ${trip.currency} left`
                : `Over budget by ${Math.abs(left).toLocaleString()} ${trip.currency}`}
            </p>

            {byCategory.length > 0 && (
              <div className="trip-cats">
                {byCategory.map((item) => (
                  <div key={item.label}>
                    <span>{item.label}</span>
                    <strong>
                      {item.total.toLocaleString()} {trip.currency}
                    </strong>
                  </div>
                ))}
              </div>
            )}

            <form className="trip-form" onSubmit={addExpense}>
              <input
                id="expense-title"
                placeholder="What did you pay for?"
                value={expenseTitle}
                maxLength={100}
                onChange={(e) => setExpenseTitle(e.target.value)}
              />
              <input
                id="expense-amount"
                type="number"
                min="0"
                step="0.01"
                placeholder={`Amount (${trip.currency})`}
                value={expenseAmount}
                onChange={(e) => setExpenseAmount(e.target.value)}
              />
              <select
                id="expense-category"
                value={expenseCategory}
                onChange={(e) => setExpenseCategory(e.target.value)}
              >
                {categories.map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
              <button type="submit" className="trip-btn primary" disabled={busy}>
                Add
              </button>
            </form>

            {expenses.length === 0 ? (
              <p className="trip-muted">No expenses yet. Add the first one above.</p>
            ) : (
              <ul className="trip-list">
                {expenses.map((item) => (
                  <li key={item._id}>
                    <span>
                      {item.title}
                      <br />
                      <small className="trip-muted">
                        {categories.find(([key]) => key === item.category)?.[1]}
                      </small>
                    </span>
                    <strong>
                      {item.amount.toLocaleString()} {trip.currency}
                    </strong>
                    <button
                      type="button"
                      className="x"
                      aria-label={`Remove ${item.title}`}
                      onClick={() => removeExpense(item._id)}
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {tab === "prepare" && (
          <div className="trip-grid2">
            <section className="trip-panel">
              <h2>Weather, next 7 days</h2>
              {weatherError && (
                <p className="trip-muted">Weather is unavailable right now.</p>
              )}
              {!weather && !weatherError && <p className="trip-muted">Loading forecast...</p>}
              {weather && (
                <div className="trip-weather">
                  {weather.map((day) => (
                    <div key={day.date}>
                      {new Date(day.date).toLocaleDateString("en-GB", {
                        weekday: "short",
                        day: "numeric",
                      })}
                      <strong>
                        {day.max}° / {day.min}°
                      </strong>
                      Rain {day.rain ?? 0}%
                    </div>
                  ))}
                </div>
              )}
              <p className="trip-muted">
                Forecast starts from today and covers one week. Check again closer to
                your trip dates.
              </p>
            </section>

            <section className="trip-panel">
              <h2>
                Packing list{" "}
                <small className="trip-muted">
                  {packedCount}/{packing.length}
                </small>
              </h2>

              <form className="trip-form" onSubmit={submitPacking}>
                <input
                  id="packing-text"
                  placeholder="Add an item"
                  value={packingText}
                  maxLength={80}
                  onChange={(e) => setPackingText(e.target.value)}
                />
                <button type="submit" className="trip-btn primary" disabled={busy}>
                  Add
                </button>
              </form>

              {packing.length > 0 && (
                <ul className="trip-list">
                  {packing.map((item) => (
                    <li key={item._id} className={item.done ? "done" : ""}>
                      <input
                        type="checkbox"
                        id={`pack-${item._id}`}
                        checked={item.done}
                        onChange={() => togglePacking(item._id)}
                      />
                      <span>{item.text}</span>
                      <button
                        type="button"
                        className="x"
                        aria-label={`Remove ${item.text}`}
                        onClick={() => removePacking(item._id)}
                      >
                        ×
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {missingSuggestions.length > 0 && (
                <>
                  <p className="trip-muted" style={{ marginTop: 16 }}>
                    Suggestions{weather ? " based on the forecast" : ""}:
                  </p>
                  <div className="trip-actions">
                    {missingSuggestions.map((text) => (
                      <button
                        type="button"
                        className="trip-btn"
                        key={text}
                        disabled={busy}
                        onClick={() => addPacking(text)}
                      >
                        + {text}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </section>
          </div>
        )}

        {tab === "country" && (
          <div className="trip-grid2">
            <section className="trip-panel">
              <h2>{info ? info.name : countryName || "Country"}</h2>
              {info ? (
                <dl className="trip-info-list">
                  <div>
                    <dt>Best time to visit</dt>
                    <dd>{info.bestTime}</dd>
                  </div>
                  <div>
                    <dt>Language</dt>
                    <dd>{info.language}</dd>
                  </div>
                  <div>
                    <dt>Currency</dt>
                    <dd>{info.currency}</dd>
                  </div>
                  {info.emergency.length > 0 && (
                    <div>
                      <dt>Emergency numbers</dt>
                      {info.emergency.map(([label, number]) => (
                        <dd key={label}>
                          {label}: <strong>{number}</strong>
                        </dd>
                      ))}
                    </div>
                  )}
                </dl>
              ) : (
                <p className="trip-muted">No country information available yet.</p>
              )}
              <p className="trip-muted">
                Confirm emergency numbers with official sources before you travel.
              </p>
            </section>

            <section className="trip-panel">
              <h2>Currency converter</h2>
              {!info && <p className="trip-muted">Currency unavailable for this destination.</p>}
              {info && info.currency === trip.currency && (
                <p className="trip-muted">
                  Your trip budget is already in the local currency ({info.currency}).
                </p>
              )}
              {info && info.currency !== trip.currency && (
                <>
                  <div className="trip-form">
                    <input
                      id="convert-amount"
                      type="number"
                      min="0"
                      value={amountToConvert}
                      onChange={(e) => setAmountToConvert(e.target.value)}
                      aria-label={`Amount in ${trip.currency}`}
                    />
                  </div>
                  {rateError && (
                    <p className="trip-muted">Exchange rates are unavailable right now.</p>
                  )}
                  {!rate && !rateError && <p className="trip-muted">Loading rate...</p>}
                  {converted && (
                    <p>
                      {Number(amountToConvert).toLocaleString()} {trip.currency} ≈{" "}
                      <strong>
                        {converted} {info.currency}
                      </strong>
                    </p>
                  )}
                  {rate && (
                    <p className="trip-muted">
                      1 {trip.currency} = {rate.toFixed(4)} {info.currency}. Rates are
                      indicative and change daily.
                    </p>
                  )}
                </>
              )}
            </section>
          </div>
        )}
      </div>
    </main>
  );
};

export default TripDetails;
