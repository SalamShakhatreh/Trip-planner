require("dotenv").config();

const mongoose = require("mongoose");
const Country = require("./models/Country");
const Destination = require("./models/Destination");
const { existing, added } = require("./data/world");

const PLACEHOLDER = "/photos/placeholder.svg";
const USER_AGENT = "WanderlyTrips/1.0 (student travel project)";
const BAD_FILE = /\.svg|coat_of|(^|[_\-\s])(map|flag|locator|seal|logo|location)([_\-\s.]|$)/i;

const FORCE = process.argv.includes("--force");

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const fetchImage = async (titles) => {
  for (const title of titles) {
    try {
      const response = await fetch(
        `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, "_"))}`,
        { headers: { "User-Agent": USER_AGENT, Accept: "application/json" } }
      );

      await sleep(150);

      if (!response.ok) continue;

      const data = await response.json();
      const source = data.thumbnail?.source;

      if (!source) continue;

      const file = decodeURIComponent(source.split("/").pop());

      if (BAD_FILE.test(file)) continue;

      const width = data.originalimage?.width || 0;
      const steps = [1280, 960, 500, 330, 250];
      const size = steps.find((step) => width >= step) || 0;

      if (!size) return data.originalimage?.source || source;

      return source.replace(/\/\d+px-/, `/${size}px-`);
    } catch (error) {
      console.warn(`  image lookup failed for ${title}: ${error.message}`);
    }
  }

  return null;
};

const toInfo = (info) => ({
  currency: info.currency,
  language: info.language,
  bestTime: info.bestTime,
  emergency: (info.emergency || []).map(([label, number]) => ({ label, number }))
});

const seedWorld = async () => {
  try {
    if (!process.env.MONGO_URL) {
      throw new Error("MONGO_URL is missing from .env");
    }

    if (typeof fetch !== "function") {
      throw new Error("Node 18 or newer is required");
    }

    await mongoose.connect(process.env.MONGO_URL);

    for (const entry of existing) {
      const result = await Country.updateOne(
        { name: entry.name },
        { $set: { code: entry.code, region: entry.region, info: toInfo(entry.info) } }
      );

      console.log(
        result.matchedCount
          ? `Updated details: ${entry.name}`
          : `Skipped (not in database): ${entry.name}`
      );
    }

    let countriesAdded = 0;
    let citiesAdded = 0;
    let placeholders = 0;

    for (const entry of added) {
      let country = await Country.findOne({ name: entry.name });

      const needsImage = FORCE || !country || country.image === PLACEHOLDER;
      let image = country?.image;

      if (needsImage) {
        image = (await fetchImage([].concat(entry.wiki || [], entry.name))) || PLACEHOLDER;
      }

      if (image === PLACEHOLDER) placeholders += 1;

      if (!country) {
        country = await Country.create({
          name: entry.name,
          description: entry.description,
          image,
          code: entry.code,
          region: entry.region,
          info: toInfo(entry.info)
        });
        countriesAdded += 1;
        console.log(`Added country: ${entry.name}`);
      } else {
        country.set({ image, code: entry.code, region: entry.region, info: toInfo(entry.info) });
        await country.save();
        console.log(`Updated country: ${entry.name}`);
      }

      for (const city of entry.cities) {
        let destination = await Destination.findOne({ name: city.name, country: country._id });

        if (destination && !FORCE && destination.image !== PLACEHOLDER) continue;

        const cityImage =
          (await fetchImage([].concat(city.wiki || [], `${city.name}, ${entry.name}`, city.name))) ||
          PLACEHOLDER;

        if (cityImage === PLACEHOLDER) placeholders += 1;

        if (destination) {
          destination.image = cityImage;
          await destination.save();
        } else {
          await Destination.create({
            name: city.name,
            country: country._id,
            description: city.description,
            image: cityImage
          });
          citiesAdded += 1;
        }
      }
    }

    console.log("\nWorld seed completed.");
    console.log(`Countries added: ${countriesAdded}`);
    console.log(`Destinations added: ${citiesAdded}`);
    console.log(`Items using the placeholder image: ${placeholders}`);

    if (placeholders > 0) {
      console.log("Run this script again later to retry the missing images.");
    }
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  }
};

seedWorld();
