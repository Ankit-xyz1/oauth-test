import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";
import axios from "axios";

const app = express();
app.use(cors());
app.use(express.json());

const APP_SECRET = "supersecret"; // replace with env var

app.post("/auth/google", async (req, res) => {
  const { credential } = req.body;

  try {
    // Verify with Google
    const googleRes = await axios.get(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${credential}`
    );

    const { email, name, picture } = googleRes.data;
    console.log(email, name, picture)
    // Issue our own JWT
    const token = jwt.sign({ email, name }, APP_SECRET, { expiresIn: "1h" });

    res.json({ token, user: { email, name, picture } });
  } catch (err) {
    res.status(401).json({ error: "Invalid Google token" });
  }
});

app.listen(4000, () => console.log("Backend running on http://localhost:4000"));
