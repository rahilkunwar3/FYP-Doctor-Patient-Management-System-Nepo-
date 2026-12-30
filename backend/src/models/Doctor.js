const { default: mongoose } = require("mongoose");
const mmongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true},
        specialization: { type: String, required: true},
        qualification: { type: String, required: true},
        experienceYears: { type: Number, default: 0},
        consultationFee: {type: Number, required: true},
        bio: {type: String, default:""},
        nmcNumber: {type: String},
        isVerified: {type: Boolean, default: false},
    },
    {timestamps: true}
);

module.exports = mongoose.model("Doctor", doctorSchema);