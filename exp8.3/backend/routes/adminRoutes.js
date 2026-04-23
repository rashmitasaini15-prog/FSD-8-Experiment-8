const express = require("express");
const { verifyToken, allowRoles } = require("../middleware/auth");

const router = express.Router();

router.get("/dashboard", verifyToken, allowRoles("admin"), (req, res) => {
  res.json({ msg: "Welcome Admin Dashboard" });
});

module.exports = router;