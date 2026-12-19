require("dotenv").config();

const mongoose = require("mongoose");
const Country = require("./models/Country");
const Destination = require("./models/Destination");

const PLACEHOLDER = "/photos/placeholder.svg";
const KEY = process.env.UNSPLASH_ACCESS_KEY;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const search = async (query) => {
  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&orientation=landscape&per_page=1&content_filter=high`;
  const response = await fetch(url, { headers: { Authorization: `Client-ID ${KEY}` } });

  if (!response.ok) throw new Error(`Unsplash responded ${response.status}`);

  const data = await response.json();
  const photo = data.results?.[0];

  if (!photo) return null;

  return `${photo.urls.raw}&auto=format&fit=crop&w=1200&q=85`;
};

const run = async () => {
  try {
    if (!KEY) throw new Error("UNSPLASH_ACCESS_KEY is missing from .env");
    if (!process.env.MONGO_URL) throw new Error("MONGO_URL is missing from .env");

    await mongoose.connect(process.env.MONGO_URL);

    const countries = await Country.find({ image: PLACEHOLDER });
    for (const country of countries) {
      const image = await search(`${country.name} landmark travel`);
      await sleep(1200);
      if (!image) {
        console.log(`No photo: ${country.name}`);
        continue;
      }
      country.image = image;
      await country.save();
      console.log(`Country photo set: ${country.name}`);
    }

    const destinations = await Destination.find({ image: PLACEHOLDER }).populate("country", "name");
    for (const destination of destinations) {
      const image = await search(`${destination.name} ${destination.country?.name || ""} city travel`);
      await sleep(1200);
      if (!image) {
        console.log(`No photo: ${destination.name}`);
        continue;
      }
      destination.image = image;
      await destination.save();
      console.log(`Destination photo set: ${destination.name}`);
    }

    console.log("Done.");
  } catch (error) {
    console.error("Failed:", error.message);
    process.exitCode = 1;
  } finally {
    if (mongoose.connection.readyState !== 0) await mongoose.disconnect();
  }
};

run();
