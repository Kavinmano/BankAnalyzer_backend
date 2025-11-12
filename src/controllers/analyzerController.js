const analyzerService = require('../services/analyzerService');

exports.analyzeFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const result = await analyzerService.processCSV(req.file.path);

    res.json({
      message: "Analysis Successful ✅",
      summary: result
    });

  } catch (err) {
    console.error("❌ Error analyzing file:", err);
    res.status(500).json({ error: "Server error" });
  }
};
