const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const authMiddleware = require("../middlewares/authMiddleware");
const rbacMiddleware = require("../middlewares/rbacMiddleware");

router.post("/register", authController.registerPatient);
router.post("/login", authController.login);
router.post("/admin/create-doctor", authMiddleware, rbacMiddleware("Admin"), authController.createDoctor);
router.get("/me", authMiddleware, authController.getMe);

module.exports = router;
