const mongoose = required("mongoose");

const userSchema = new mongoose.Schema(
    {
        fullName: { type: String, required: true, trim: true},
        email: {type: String, required: true, unique: true, lowercase: true},
        phoneNumber: { type: String, required: true},
        passwordHash: { type: String, required: true},
        role: {
            type: String,
            enum: ["Admin", "Doctor", "Patient"],
            default: "Patient",
        },
        isActive: { type: Boolean, default: true},
    },
    { timestamps: true}
);

module.exports = mongoose.model("User", userSchema);