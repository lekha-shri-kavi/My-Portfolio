
const mongoose = require("mongoose");

module.exports = async (req, res) => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 15000
        });

        return res.status(200).json({
            connection: "success",
            message: "MongoDB Atlas connected!"
        });

    } catch (error) {
        const servers = error.reason?.servers;

        return res.status(500).json({
            connection: "failed",
            errorName: error.name,
            details: servers
                ? Array.from(servers.entries()).map(([address, server]) => ({
                    address,
                    errorName: server.error?.name,
                    errorMessage: server.error?.message,
                    errorCode: server.error?.code
                }))
                : error.message
        });

    } finally {
        await mongoose.disconnect().catch(() => {});
    }
};
