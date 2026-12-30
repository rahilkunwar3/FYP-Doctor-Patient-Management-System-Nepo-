const User = require("../models/User");
const Doctor = require("../models/Doctor");
const Patient = require("../models/Patient");
const { hashPassword, comparePassword } = require("../utils/hashPassword");
const generateJWT = require("../utils/generateJWT");

exports.registerPatient = async (req, res) =>{
    try {
        const { fullName, email, phoneNumber, password, dateOfBirth, gender} = req.body;

        const existing = await User.findOne({ email });
        if (existing) return res.status(400).json({ message: "Email already registered"});

        const passwordHash = await hashPassword(password);
        const user = await User.create({ fullName, email, phoneNumber, passwordHash, role: "Patient"});

        await Patient.create({ userId: user._id, dateOfBirth, gender});

        const token = generateJWT({ id: user._id, role: user.role, email: user.email});
        res.status(201).json({ message: "Patient registerd successfully", token, user: {id: user._id, fullName, email, role: user.role}});
    } catch(error){
        res.status(500).json({ message: "Server error", error: error.message});
    }
};

exports.createDoctor = async (req, res) => {
    try{
        const { fullName, email, phoneNumber, password, specialization, qualification, consultationFee, nmcNumber } =
          req.body;

        const existing = await User.findOne({ email });
        if (existing)
          return res.status(400).json({ message: "Email already registered" });

        const passwordHash = await hashPassword(password);
        const user = await User.create({
          fullName,
          email,
          phoneNumber,
          passwordHash,
          role: "Doctor",
        });

        await Doctor.create({ userId: user._id, specialization, qualification, consultationFee, nmcNumber, isVerified: true });
        res
          .status(201)
          .json({
            message: "Doctor created successfully",
            user: { id: user._id, fullName, email, role: user.role },
          });
    } catch (error) {
             res
               .status(500)
               .json({ message: "Server error", error: error.message });
    }
}

exports.login = async (req, res) => {
    try {
        const {email, password, role} = req.body;
        const user = await User.findOne({ email });
        
        if (!user) return res.status(400).json({ message: "Invalid credentials"});
        if (role && user.role !== role) return res.status(403).json({ message: `Not registered as ${role}`});

        const isMatch = await comparePassword(password, user.passwordHash);
        if(!isMatch) return res.status(400).json({ message: "INvalid credentials" });

         const token = generateJWT({ id: user._id, role: user.role, email: user.email});

         res.json({ message: "Login successful", token, user: {id:user._id, fullName: user.fullName, email: user.email, role: user.role}});
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message});
    }
};

exports.getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-paaswordHash");
        res.json(user);
    } catch (error) {
        res.status(500).json({message: "Server error"});
    }
};