const express = require('express');
const authController = require("../controllers/auth.controller");

const router = express.Router();


router.post("/register", authController.regUser)

router.get("/test", (req, res) => {
    console.log("cookies", req.cookies)
    res.json({
        message: "test_route",
        cookies: req.cookies
    })
})

module.exports = router;