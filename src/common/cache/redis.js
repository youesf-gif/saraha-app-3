import Redis from "ioredis";
import { REDIS_URL } from "../config/config.js";

const client = new Redis(REDIS_URL);

client.on("connect", () => {
    console.log("Connected to Redis");
});

client.on("error", (err) => {
    console.log(`Redis connection error: ${err.message}`);
});

export { client };
