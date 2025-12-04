require("dotenv").config();
const express = require("express");
// const cron = require("node-cron");
const attendanceRoutes = require("./routes/attendanceRoutes");
const {
    // syncLogs,
    setupRealTimeEvents
} = require("./services/zkService");

const app = express();
app.use(express.json());

app.use("/attendance", attendanceRoutes);

// Run automatic sync every 2 minutes
// cron.schedule("*/10 * * * *", () => {
//     console.log("Auto-sync running...");
//     syncLogs().catch((err) => {
//         console.error("Auto-sync error:", err);
//     });
// });

// Start real time listener
setupRealTimeEvents().catch((err) => {
    console.error("Realtime listener error:", err);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});