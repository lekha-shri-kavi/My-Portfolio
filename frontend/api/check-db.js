module.exports = async (req, res) => {
    return res.status(200).json({
        mongoUriExists: !!process.env.MONGO_URI,
        mongoUriStartsCorrectly:
            process.env.MONGO_URI?.startsWith("mongodb+srv://") || false,
        environment: process.env.VERCEL_ENV || "unknown"
    });
};