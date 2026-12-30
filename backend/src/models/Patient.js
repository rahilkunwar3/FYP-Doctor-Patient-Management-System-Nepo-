const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref:"User", required:true, unique: true},
        dateofBirth: {type: Date},
        gender: { type: String, enum: ["Male", "Female","Other"]},
        bloodGroup: { type: String},
        address: { type: String},
        allergies: { type: String, default: "None"},
    },
    {timestamps: true}
);

module.exports = mongoose.model("Patient", patientSchema);