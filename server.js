const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Allows the form to send information to Node.js
app.use(express.urlencoded({ extended: true }));

// Serve static files (HTML, CSS, images)
app.use(express.static(__dirname));

app.get("/submit-form", (req, res) => {
    res.send("Form page reached!");
});

// Handles contact form submission
app.post("/submit-form", (req, res) => {
    console.log(req.body);

    res.send(`
        <h1>Thank you for contacting us!</h1>
        <p>Your message was submitted successfully.</p>
        <a href="/index.html">Return Home</a>
    `);
});

// Catch-all route for missing pages
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, "error.html"));
});

// Export app for Vercel deployment
module.exports = app;

// Listen locally when running on your computer
if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}