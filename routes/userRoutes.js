const express = require("express");
const { route } = require("./contactRoutes");
const { registerUsers } = require("../controllers/userController");
const { loginUsers } = require("../controllers/userController");
const { getCurrentUser } = require("../controllers/userController");


const router = express.Router();

router.post("/register", registerUsers);

router.post("/login", loginUsers);

router.get("/current", getCurrentUser);

module.exports = router;