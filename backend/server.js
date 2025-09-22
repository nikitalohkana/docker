const express = require("express");
const app = express();

app.get("/api/message", (req, res) => {
  res.json({ message: "Hello from Backend 👋" });
});
const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));