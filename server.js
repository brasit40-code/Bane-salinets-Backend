

const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

// connexion base de données
require("./db");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "SentinelBase Server fonctionne correctement."
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`
==================================================
🚀 SENTINELBASE SERVER STARTED SUCCESSFULLY
🌍 URL  : http://localhost:${PORT}
⚡ PORT : ${PORT}
📅 STATUS : ONLINE
==================================================
    `);

});

