const express = require("express");
const fetch = (...args) => import("node-fetch").then(({ default: fetch }) => fetch(...args));
const app = express();

app.get("/", async (req, res) => {
  try {
    const response = await fetch("http://backend:5000/api/message");
    const data = await response.json();
    res.send(`
      <h1>Frontend</h1>
      <p>Message from backend: <b>${data.message}</b></p>
    `);
  } catch (err) {
    res.send(`<p>Error fetching from backend: ${err.message}</p>`);
  }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Frontend running on port ${PORT}`));
