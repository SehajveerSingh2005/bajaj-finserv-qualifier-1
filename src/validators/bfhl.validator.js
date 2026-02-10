export function validateBFHL(body) {
  const keys = Object.keys(body);

  if (keys.length !== 1) {
    throw new Error("Exactly one key is required");
  }

  const key = keys[0];

  if (!["fibonacci", "prime", "lcm", "hcf", "AI"].includes(key)) {
    throw new Error("Invalid key");
  }
}
