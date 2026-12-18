const countryInfo = {
  Jordan: {
    currency: "JOD",
    language: "Arabic",
    bestTime: "March to May, September to November",
    emergency: [["Emergency", "911"]],
  },
  "United Arab Emirates": {
    currency: "AED",
    language: "Arabic",
    bestTime: "November to March",
    emergency: [["Police", "999"], ["Ambulance", "998"], ["Fire", "997"]],
  },
  Egypt: {
    currency: "EGP",
    language: "Arabic",
    bestTime: "October to April",
    emergency: [["Police", "122"], ["Ambulance", "123"], ["Tourist police", "126"]],
  },
  Turkey: {
    currency: "TRY",
    language: "Turkish",
    bestTime: "April to June, September to November",
    emergency: [["Emergency", "112"]],
  },
  Morocco: {
    currency: "MAD",
    language: "Arabic, Amazigh, French",
    bestTime: "March to May, September to November",
    emergency: [["Police", "19"], ["Ambulance and fire", "15"]],
  },
  Italy: {
    currency: "EUR",
    language: "Italian",
    bestTime: "April to June, September to October",
    emergency: [["Emergency", "112"]],
  },
  France: {
    currency: "EUR",
    language: "French",
    bestTime: "April to June, September to October",
    emergency: [["Emergency", "112"]],
  },
  Switzerland: {
    currency: "CHF",
    language: "German, French, Italian",
    bestTime: "June to September, December to March for skiing",
    emergency: [["Police", "117"], ["Ambulance", "144"], ["Fire", "118"]],
  },
  Spain: {
    currency: "EUR",
    language: "Spanish",
    bestTime: "April to June, September to October",
    emergency: [["Emergency", "112"]],
  },
  Greece: {
    currency: "EUR",
    language: "Greek",
    bestTime: "May to June, September to October",
    emergency: [["Emergency", "112"]],
  },
};

export const findCountryInfo = (name) => {
  if (!name) return null;
  const key = Object.keys(countryInfo).find(
    (item) => item.toLowerCase() === String(name).trim().toLowerCase(),
  );
  return key ? { name: key, ...countryInfo[key] } : null;
};

export default countryInfo;
