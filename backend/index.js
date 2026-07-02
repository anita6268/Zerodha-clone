
require("dotenv").config();
const { Ollama } = require("ollama");

// Prefer using Ollama for on-prem / local inference to avoid external quota issues.
const OLLAMA_HOST = process.env.OLLAMA_HOST || "http://127.0.0.1:11434";
const ollama = new Ollama({ host: OLLAMA_HOST });

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const dns = require("dns");
const authRoutes = require("./routes/auth");
dns.setDefaultResultOrder("ipv4first");

const app = express();

// ================= MIDDLEWARE =================
app.use(cors());
app.use(bodyParser.json());
app.use("/auth", authRoutes);
// ================= MODELS =================
const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");
const { WatchlistModel } = require("./model/WatchlistModel");
const { UserFundsModel } = require("./model/UserFundsModel");
const PORT = process.env.PORT || 4000;
const uri = process.env.MONGO_URL;

// ================= HOLDINGS =================
app.get("/allHoldings", async (req, res) => {
  try {
    const allHoldings = await HoldingsModel.find({});
    res.json(allHoldings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= POSITIONS =================
app.get("/allPositions", async (req, res) => {
  try {
    const allPositions = await PositionsModel.find({});
    res.json(allPositions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= ORDERS =================
app.post("/newOrder", async (req, res) => {
  try {
    const newOrder = new OrdersModel({
      name: req.body.name,
      qty: req.body.qty,
      price: req.body.price,
      mode: req.body.mode,
    });

    await newOrder.save();
    res.json({ message: "Order saved successfully", newOrder });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/allOrders", async (req, res) => {
  try {
    const orders = await OrdersModel.find({});
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= WATCHLIST (IMPORTANT FIXED) =================

// GET WATCHLIST
app.get("/watchlist", async (req, res) => {
  try {
    const stocks = await WatchlistModel.find({});
    res.json(stocks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ADD WATCHLIST
app.post("/watchlist", async (req, res) => {
  try {
    const { name, price, percent, isDown } = req.body;

    if (!name || price === undefined || !percent) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const stock = new WatchlistModel({
      name,
      price,
      percent,
      isDown,
    });

    await stock.save();

    res.json({ message: "Stock Added Successfully", stock });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.delete("/watchlist/:id", async (req, res) => {
  try {
    await WatchlistModel.findByIdAndDelete(req.params.id);
    res.json({ message: "Stock deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.put("/watchlist/:id", async (req, res) => {
  try {
    console.log("========== EDIT API HIT ==========");
    console.log("ID:", req.params.id);
    console.log("BODY:", req.body);

    const updatedStock = await WatchlistModel.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        price: req.body.price,
        percent: req.body.percent,
        isDown: req.body.isDown,
      },
      { new: true }
    );

    console.log("UPDATED:", updatedStock);

    res.json(updatedStock);
  } catch (err) {
    console.log("EDIT ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

app.post("/ai", async (req, res) => {
  try {
    console.log("AI ROUTE HIT");

    const { name, price, percent, trend } = req.body;

    if (!name || price === undefined || percent === undefined) {
      return res.status(400).json({ error: "Missing required stock fields" });
    }

    let recommendation;

    // Use Ollama for generating the recommendation. Model can be configured via env.
    const modelName = process.env.OLLAMA_MODEL || "llama3.2";
    const prompt = `You are a stock market analyst. Provide a short investment recommendation in one sentence based on the stock data below.\n\nStock: ${name}\nPrice: ${price}\nChange: ${percent}%\nTrend: ${trend}\n\nReturn ONLY: BUY / HOLD / SELL + short reason, no extra explanation.`;

    const response = await ollama.chat({
      model: modelName,
      messages: [{ role: "user", content: prompt }],
      options: {
        temperature: 0.3,
        num_predict: 25,
      },
    });

    recommendation = response?.message?.content?.trim();

    if (!recommendation) {
      throw new Error("AI returned empty recommendation");
    }

    res.json({
      success: true,
      recommendation,
    });
  } catch (error) {
    console.error("AI ERROR:", error);
    const errorMessage = error?.response?.data || error?.message || "AI failed";
    res.status(500).json({
      error:
        typeof errorMessage === "string"
          ? errorMessage
          : JSON.stringify(errorMessage),
    });
  }
});
app.get("/funds", async (req, res) => {
  try {
    let funds = await UserFundsModel.findOne();

    if (!funds) {
      funds = await UserFundsModel.create({
        balance: 4043.1,
      });
    }

    res.json(funds);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.put("/funds", async (req, res) => {
  try {
    const { type, amount } = req.body;

    let funds = await UserFundsModel.findOne();

    if (!funds) {
      funds = await UserFundsModel.create({
        balance: 4043.1,
      });
    }

    if (type === "withdraw") {
      if (funds.balance < amount) {
        return res.status(400).json({
          error: "Insufficient balance",
        });
      }

      funds.balance -= Number(amount);
    }

    if (type === "add") {
      funds.balance += Number(amount);
    }

    await funds.save();

    res.json({
      success: true,
      balance: funds.balance,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});
// ================= DB CONNECT =================
mongoose
  .connect(uri)
  .then(() => {
    console.log("✅ MongoDB Connected Successfully");

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB Error:", err);
  });