const crypto = require("crypto");
const { getSecretFromDB } = require("./mockDb");

const generateToken = async (email) => {
  try {
    const secret = await getSecretFromDB();

    if (!secret) {
      throw new Error("Secret not found");
    }

    const token = crypto
      .createHmac("sha256", secret)
      .update(email)
      .digest("base64");

    return token;
  } catch (error) {
    console.error("Token generation failed:", error.message);

    // IMPORTANT: rethrow so route knows something went wrong
    throw new Error("Failed to generate token");
  }
};

module.exports = { generateToken };
