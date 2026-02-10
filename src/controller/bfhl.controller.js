const axios = require("axios");

require("dotenv").config();   // 👈 dotenv at top

const OFFICIAL_EMAIL = "nishant2166.be23@chitkara.edu.in";
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

/**
 * GET /health
 */
exports.healthCheck = (req, res) => {
  return res.status(200).json({
    is_success: true,
    official_email: OFFICIAL_EMAIL
  });
};

/**
 * POST /bfhl
 */
exports.handleBFHL = async (req, res) => {
  try {
    const body = req.body;

    // Basic validation
    if (!body || typeof body !== "object") {
      return res.status(400).json({ is_success: false });
    }

    const keys = Object.keys(body);

    // Exactly one key must be present
    if (keys.length !== 1) {
      return res.status(400).json({ is_success: false });
    }

    const key = keys[0];
    const value = body[key];
    let data;

    // 🔹 Fibonacci
    if (key === "fibonacci") {
      if (!Number.isInteger(value) || value < 0) {
        return res.status(400).json({ is_success: false });
      }

      let a = 0, b = 1;
      data = [];

      for (let i = 0; i < value; i++) {
        data.push(a);
        [a, b] = [b, a + b];
      }
    }

    // 🔹 Prime
    else if (key === "prime") {
      if (!Array.isArray(value)) {
        return res.status(400).json({ is_success: false });
      }

      const isPrime = (n) => {
        if (!Number.isInteger(n) || n < 2) return false;
        for (let i = 2; i <= Math.sqrt(n); i++) {
          if (n % i === 0) return false;
        }
        return true;
      };

      data = value.filter(isPrime);
    }

    // 🔹 LCM
    else if (key === "lcm") {
      if (!Array.isArray(value) || value.length === 0) {
        return res.status(400).json({ is_success: false });
      }

      const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
      const lcm = (a, b) => Math.abs(a * b) / gcd(a, b);

      data = value.reduce((acc, num) => lcm(acc, num));
    }

    // 🔹 HCF
    else if (key === "hcf") {
      if (!Array.isArray(value) || value.length === 0) {
        return res.status(400).json({ is_success: false });
      }

      const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
      data = value.reduce((acc, num) => gcd(acc, num));
    }

    // 🔹 AI (Gemini 1.5 Flash)
    else if (key === "AI") {
      if (typeof value !== "string" || !value.trim()) {
        return res.status(400).json({ is_success: false });
      }

      if (!GEMINI_API_KEY) {
        return res.status(500).json({ is_success: false });
      }

      const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
        {
          contents: [
            {
              parts: [{ text: value }]
            }
          ]
        }
      );

      const aiText =
        response.data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

      // Strict single-word response
      data = aiText.trim().split(/\s+/)[0] || "Unknown";
    }

    // 🔹 Invalid key
    else {
      return res.status(400).json({ is_success: false });
    }

    // ✅ Success response
    return res.status(200).json({
      is_success: true,
      official_email: OFFICIAL_EMAIL,
      data
    });

  } catch (error) {
    console.error("BFHL Error:", error.message);
    return res.status(500).json({
      is_success: false
    });
  }
};
