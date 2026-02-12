const getSecretFromDB = async () => {
  // simulate DB delay
  await new Promise((resolve) => setTimeout(resolve, 120));

  // Use env secret if available
  if (process.env.APPLICATION_SECRET) {
    return process.env.APPLICATION_SECRET;
  }

  // Fallback secret so app doesn't crash
  console.warn(
    "APPLICATION_SECRET not found. Using fallback secret for development.",
  );

  return "dev-secret-key";
};

module.exports = { getSecretFromDB };
