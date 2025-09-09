const { Router } = require("express");
const { juz_30 } = require("./juz/30.js");
const surahs = require("./surahs");

const router = Router();

router.get("/juz/:juz", (req, res) => {
  if (req.params.juz == "30") {
    res.json(juz_30);
  } else {
    res.status(404).json({ message: "Juz not found" });
  }
});

router.get("/surah/:surah", (req, res) => {
  const surah = surahs[Number(req.params.surah)][`surah_${req.params.surah}`]
  if (surah) return res.json(surah);
  return res.status(404).json({ message: "Surah not found" });
});

router.get("/surah/:surah/:ayah", (req, res) => {
  const surah = surahs[Number(req.params.surah)][`surah_${req.params.surah}`]
  if (surah) {
    if (surah.ayats[Number(req.params.ayah) - 1]) {
      return res.json(surah.ayats[Number(req.params.ayah) - 1]);
    }
    return res.status(404).json({ message: "Ayah not found" });
  }
  return res.status(404).json({ message: "Surah not found" });
});

module.exports = router;
