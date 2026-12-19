const mongoose = require("mongoose");

const countrySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    image: {
        type: String,
        required: true,
        trim: true
    },
    code: {
        type: String,
        uppercase: true,
        trim: true,
        minlength: 2,
        maxlength: 2
    },
    region: {
        type: String,
        enum: ["Middle East", "Africa", "Europe", "Asia", "Americas", "Oceania"]
    },
    info: {
        currency: { type: String, trim: true },
        language: { type: String, trim: true },
        bestTime: { type: String, trim: true },
        emergency: [{
            label: { type: String, trim: true },
            number: { type: String, trim: true },
            _id: false
        }]
    }
});

const Country = mongoose.model("Country", countrySchema);

module.exports = Country;