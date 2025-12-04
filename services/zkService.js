const ZKLib = require("node-zklib");
// const db = require("../config/db");

// async function saveLog(record) {
//     try {
//         await db.query(
//             `INSERT IGNORE INTO attendance_logs (user_id, timestamp, type, device_id) VALUES (?, ?, ?, ?)`,
//             [record.userId, record.timestamp, record.type, record.deviceId]
//         );
//     } catch (err) {
//         console.error("DB Error:", err);
//     }
// }

async function syncLogs() {
    const zk = new ZKLib(
        process.env.DEVICE_IP,
        parseInt(process.env.DEVICE_PORT),
        10000,
        4000
    );

    try {
        await zk.createSocket();
        console.log("Connected to MB460... Downloading logs...");

        const users = await zk.getUsers();
        console.log("Users found:", users.data.length);
        console.log("Users:", users.data.slice(users.data.length - 40, users.data.length));

        const attendances = await zk.getAttendances();
        console.log("Attendances found:", attendances.data.length);
        console.log("Attendances:", attendances.data.slice(attendances.data.length - 40, attendances.data.length));

        // for (let log of logs.data) {
        //     await saveLog({
        //         userId: log.deviceUserId,
        //         timestamp: log.attendanceTime,
        //         type: log.attendanceType,
        //         deviceId: "MB460",
        //     });
        // }

        console.log("Sync complete.");
    } catch (err) {
        console.error("Sync error:", err);
    }
}

async function setupRealTimeEvents() {
    const zk = new ZKLib(
        process.env.DEVICE_IP,
        parseInt(process.env.DEVICE_PORT),
        10000,
        4000
    );

    try {
        await zk.createSocket();

        // IMPORTANT: enable device — this may be required so events are emitted
        await zk.enableDevice();

        await zk.getRealTimeLogs(async (data) => {
            console.log("REALTIME EVENT:", data);

            // await saveLog({
            //     userId: data.deviceUserId,
            //     timestamp: data.attendanceTime,
            //     type: data.attendanceType,
            //     deviceId: "MB460",
            // });
        });

        console.log("Real-time event listener activated.");

    } catch (err) {
        console.error("Realtime listener error:", err);
    }
}

module.exports = { syncLogs, setupRealTimeEvents };