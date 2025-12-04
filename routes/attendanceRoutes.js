const express = require("express");
const router = express.Router();
const { syncLogs } = require("../services/zkService");

router.get("/sync", async (req, res) => {
    await syncLogs();
    res.json({ status: "Sync started" });
});

module.exports = router;