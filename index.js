import express from "express";
import axios from "axios";
import Redis from "redis";

const app = express();

const redisClient = Redis.createClient();
redisClient.on("error", (err) => console.error("Redis Client Error", err));
await redisClient.connect();
const EXPIRATION_TIME = 20; // 20 seconds

app.get("/photos", async (req, res) => {
    const albumId = req.query.albumId;

    try {
        const cachedPhotos = await redisClient.get(`photos?albumId=${albumId}`);

        if (cachedPhotos) {
            console.log("Cache hit");
            return res.json(JSON.parse(cachedPhotos));
        }

        console.log("Cache miss");
        const { data } = await axios.get(
            "https://jsonplaceholder.typicode.com/photos",
            { params: { albumId } }
        );

        await redisClient.setEx(
            `photos?albumId=${albumId}`,
            EXPIRATION_TIME,
            JSON.stringify(data)
        );

        res.json(data);
    } catch (err) {
        console.error("Error:", err);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
}); 
