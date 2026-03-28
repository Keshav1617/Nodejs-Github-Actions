import express from 'express'

const app = express();
const port = process.env.PORT ?? 8080

app.get('/', (req, res) => {
    return res.json({ msg: "Hello from the Server" })
})

const server = app.listen(port, () => {
    console.log(`Server is Running on Port ${port}`);
})

// ✅ common shutdown function
const shutdown = () => {
    console.log("Shutting down...");
    server.close(() => {
        console.log("Server closed");
        process.exit(0);
    });
};

// ✅ handle BOTH signals
process.on("SIGINT", shutdown);   // Ctrl + C
process.on("SIGTERM", shutdown);  // Docker stop