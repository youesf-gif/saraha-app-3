import { client } from "../../common/cache/redis.js";
import { toSeconds } from "../../common/utils/time.js";

async function createOTP(OTP, userId, TTL) {
    return await client.set(`otp:${userId}`, OTP, "EX", toSeconds(TTL, "m"));
}

async function findOTPByUserId(userId) {
    return await client.get(`otp:${userId}`);
}

async function deleteOTP(userId) {
    return await client.del(`otp:${userId}`);
}

export default {
    createOTP,
    findOTPByUserId,
    deleteOTP,
};
