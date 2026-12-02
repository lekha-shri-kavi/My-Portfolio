
const mongoose = require("mongoose");

module.exports = async (req, res) => {
    const uri = process.env.MONGO_URI;

    if (!uri) {
        return res.status(500).json({
            connection: "failed",
            reason: "MONGO_URI is missing"
        });
    }

    try {
        await mongoose.connect(uri, {
            serverSelectionTimeoutMS: 10000
        });

        return res.status(200).json({
            connection: "success",
            message: "MongoDB Atlas connected successfully!"
        });

    } catch (error) {
        console.error("Database test error:", error);

        return res.status(500).json({
            connection: "failed",
            errorName: error.name,
            errorMessage: error.message.replace(
                /mongodb(\+srv)?:\/\/[^@\s]+@/gi,
                "mongodb$1://***@"
            )
        });

    } finally {
        await mongoose.disconnect().catch(() => {});
    }
};
