const express = require("express");
const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.json({
    app: "ᎡНܔRAFI",
    status: "Running",
    version: "1.0"
  });
});

app.get("/api/status", (req, res) => {
  res.json({
    success: true,
    message: "RH RAFI Backend Online",
    telegram: "https://t.me/rhregionhacker",
    facebook: "https://www.facebook.com/profile.php?id=61597096690140",
    tiktok: "https://vm.tiktok.com/ZS9mHs1HXgW3f-sLiOb/",
    instagram: null
  });
});

app.listen(PORT, () => {
  console.log(`RH RAFI running on port ${PORT}`);
});