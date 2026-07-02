import axios from "axios";

export const getStockRecommendation = async (req, res) => {
  try {
    const { stockName, price, percent, trend } = req.body;
    const prompt = `You are a professional stock analyst.Stock: ${stockName}Price: ₹${price}Change: ${percent}%Trend: ${trend}Recommend Buy, Hold or Sell with a short explanation.`;
    const response = await axios.post(
      "http://localhost:11434/api/generate",
      {
        model: "llama3",
        prompt,
        stream: false,
      }
    );
    res.json({
      recommendation: response.data.response,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "AI Error" });
  }
};