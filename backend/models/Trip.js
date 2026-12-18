const mongoose = require("mongoose");

const tripSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    destination: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Destination",
        default: null
    },
    country: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Country",
        default: null
    },
    title: {
        type: String,
        required: true
    },
    startDate: {
        type: Date,
        required: true
    },
    duration: {
        type: Number,
        required: true,
        min: 1,
        validate: {
            validator: Number.isInteger,
            message: "Duration must be a whole number"
        }
    },
    budget: {
        type: Number,
        required: true,
        min: 0
    },
    currency: {
        type: String,
        enum: ["JOD", "USD", "EUR"],
        default: "JOD",
        required: true
    },
    budgetType: {
        type: String,
        enum: ["perPerson", "group"],
        required: true
    },
    numberOfPeople: {
        type: Number,
        required: true,
        min: 1,
        validate: {
            validator: Number.isInteger,
            message: "Number of people must be a whole number"
        }
    },
    status: {
        type: String,
        enum: ["planned", "ongoing", "completed"],
        default: "planned"
    },
    itinerary: {
        type: mongoose.Schema.Types.Mixed,
        default: null
    },
    expenses: [{
        title: { type: String, required: true, trim: true, maxlength: 100 },
        amount: { type: Number, required: true, min: 0 },
        category: {
            type: String,
            enum: ["stay", "transport", "food", "activities", "shopping", "other"],
            default: "other"
        }
    }],
    packing: [{
        text: { type: String, required: true, trim: true, maxlength: 80 },
        done: { type: Boolean, default: false }
    }],
    shareId: {
        type: String,
        unique: true,
        sparse: true
    }
});

const Trip = mongoose.model("Trip", tripSchema);

module.exports = Trip;