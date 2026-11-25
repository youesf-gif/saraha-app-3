import crypto from "node:crypto";

function generateOTP() {
    return crypto.randomInt(100000, 999999);
}

export { generateOTP };
