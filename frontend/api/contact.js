
const mongoose = require("mongoose");

const MONGO_URI = process.env.MONGO_URI;
console.log("MongoDB URI exists:", !!MONGO_URI);

const contactSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true }
}, { timestamps: true });

const Contact =
    mongoose.models.Contact ||
    mongoose.model("Contact", contactSchema);

module.exports = async (req, res) => {
    if (req.method !== "POST") {
        return res.status(405).json({
            success: false,
            message: "Method not allowed"
        });
    }

    try {
        if (mongoose.connection.readyState !== 1) {
            await mongoose.connect(MONGO_URI);
        }

        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        await Contact.create({ name, email, message });

        return res.status(201).json({
            success: true,
            message: "Contact message saved successfully!"
        });

    } catch (error) {
        console.error("Contact API Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to save contact message"
        });
    }
};
