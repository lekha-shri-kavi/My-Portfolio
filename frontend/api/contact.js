
const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true }
}, { timestamps: true });

const Contact =
    mongoose.models.Contact ||
    mongoose.model("Contact", contactSchema);

let cached = global.mongoose;

if (!cached) {
    cached = global.mongoose = {
        conn: null,
        promise: null
    };
}

async function connectDB() {
    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is missing");
    }

    if (cached.conn) {
        return cached.conn;
    }

    if (!cached.promise) {
        cached.promise = mongoose.connect(process.env.MONGO_URI)
            .then((mongoose) => mongoose)
            .catch((error) => {
                cached.promise = null;
                throw error;
            });
    }

    cached.conn = await cached.promise;
    return cached.conn;
}

module.exports = async (req, res) => {
    if (req.method !== "POST") {
        return res.status(405).json({
            success: false,
            message: "Method not allowed"
        });
    }

    try {
        const { name, email, message } = req.body || {};

        if (!name || !email || !message) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        await connectDB();

        await Contact.create({ name, email, message });

        return res.status(201).json({
            success: true,
            message: "Contact message saved successfully!"
        });

    } catch (error) {
        console.error("Contact API Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to save contact message"
        });
    }
};
