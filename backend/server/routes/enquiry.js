const express = require("express");

const router = express.Router();

router.post("/", (req, res) => {

    const { name, email, phone } = req.body;

    if (!name || !email || !phone) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        return res.status(400).json({
            success: false,
            message: "Invalid Email"
        });
    }

    if (phone.length < 10) {
        return res.status(400).json({
            success: false,
            message: "Invalid Phone Number"
        });
    }

    return res.status(200).json({
        success: true,
        message: "Registration Successful!"
    });

});

module.exports = router;