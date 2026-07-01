import React, { useState, useEffect, useContext } from "react";
import axios from "axios";

import GeneralContext from "./GeneralContext";
import { API_URL } from "../config";

import {
  BarChartOutlined,
  KeyboardArrowDown,
  KeyboardArrowUp,
  MoreHoriz,
} from "@mui/icons-material";

import DeleteIcon from "@mui/icons-material/Delete";
import { DoughnutChart } from "./DoughnoutChart";

/* ================= WATCHLIST ================= */

const WatchList = () => {
  const generalContext = useContext(GeneralContext);
const [aiData, setAiData] = useState({});
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");
  const [watchlist, setWatchlist] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
// const [aiResult, setAiResult] = useState("");
// const [loadingAI, setLoadingAI] = useState(false);
  const [form, setForm] = useState({
    name: "",
    price: "",
    percent: "",
    isDown: false,
  });

  /* ===== DELETE POPUP STATE ===== */
  const [deleteId, setDeleteId] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
const [editStockData, setEditStockData] = useState(null);

const [editForm, setEditForm] = useState({
  name: "",
  price: "",
  percent: "",
  isDown: false,
});
const [analyticsStock, setAnalyticsStock] = useState(null);
  /* ================= FETCH ================= */
  useEffect(() => {
    fetchWatchlist();
  }, []);

  const fetchWatchlist = async () => {
  try {
    const res = await axios.get(`${API_URL}/watchlist`);

    console.log("WATCHLIST DATA:", res.data);

    setWatchlist([...res.data]);
  } catch (err) {
    console.log(err);
  }
};

  /* ================= ADD STOCK ================= */
  const addStock = async () => {
    if (!form.name || !form.price || !form.percent) return;

    try {
      await axios.post(`${API_URL}/watchlist`, {
        name: form.name,
        price: Number(form.price),
        percent: form.percent,
        isDown: form.isDown,
      });

      setForm({ name: "", price: "", percent: "", isDown: false });
      fetchWatchlist();
    } catch (err) {
      console.log("Add error:", err);
    }
  };


  /* ================= DELETE FLOW ================= */
  const askDelete = (id) => {
    setDeleteId(id);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    try {
      await axios.delete(`${API_URL}/watchlist/${deleteId}`);
      fetchWatchlist();
    } catch (err) {
      console.log("Delete error:", err);
    }

    setShowConfirm(false);
    setDeleteId(null);
  };

  const cancelDelete = () => {
    setShowConfirm(false);
    setDeleteId(null);
  };
  const openEditPopup = (stock) => {
  setEditStockData(stock);

  setEditForm({
    name: stock.name,
    price: stock.price,
    percent: stock.percent,
    isDown: stock.isDown,
  });
};

const saveEdit = async () => {
  try {
    await axios.put(`${API_URL}/watchlist/${editStockData._id}`, editForm);

    setEditStockData(null);
    fetchWatchlist();
  } catch (err) {
    console.log(err);
  }
};
const getAIRecommendation = async (stock) => {
  try {
    setAiLoading(true);
    setAiError("");

    const res = await axios.post(`${API_URL}/ai`, {
      name: stock.name,
      price: stock.price,
      percent: stock.percent,
      trend: stock.isDown ? "Down" : "Up",
    });

    setAiData((prev) => ({
      ...prev,
      [stock._id]: {
        loading: false,
        text: res.data.recommendation,
      },
    }));
  } catch (err) {
    console.log("AI ERROR:", err);
    setAiError(err?.response?.data?.error || err.message || "AI request failed");
  } finally {
    setAiLoading(false);
  }
};
  /* ================= FILTER ================= */
  const filteredStocks = watchlist.filter((stock) =>
    stock?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  /* ================= CHART ================= */
  const data = {
    labels: filteredStocks.map((s) => s.name),
    datasets: [
      {
        label: "Price",
        data: filteredStocks.map((s) => s.price),
        backgroundColor: [
          "rgba(255,99,132,0.5)",
          "rgba(54,162,235,0.5)",
          "rgba(255,206,86,0.5)",
          "rgba(75,192,192,0.5)",
        ],
        borderColor: [
          "rgba(255,99,132,1)",
          "rgba(54,162,235,1)",
          "rgba(255,206,86,1)",
          "rgba(75,192,192,1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="watchlist-container">

      {/* ================= ADD STOCK ================= */}
      <div className="add-watchlist">

        <input
          placeholder="Stock Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <input
          placeholder="Percent"
          value={form.percent}
          onChange={(e) => setForm({ ...form, percent: e.target.value })}
        />

        <button onClick={addStock}>+ Add</button>
      </div>

      {/* ================= SEARCH ================= */}
      <div className="search-container">
        <input
          placeholder="Search stocks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <span className="counts">
          {filteredStocks.length} / {watchlist.length}
        </span>
      </div>

      {/* ================= LIST ================= */}
      <ul className="list">
        {filteredStocks.map((stock) => (
          <WatchListItem
  key={stock._id}
  stock={stock}
  generalContext={generalContext}
  onDelete={askDelete}
  onEdit={openEditPopup}
   onAnalytics={(stock) => {
    setAnalyticsStock(stock);
    getAIRecommendation(stock);
  }}
/>
        ))}
      </ul>

      {/* ================= CHART ================= */}
      <DoughnutChart data={data} />

      {/* ================= DELETE CONFIRM POPUP ================= */}
      {showConfirm && (
        <div className="modal-overlay">
          <div className="modal-box">

            <h3>Are you sure you want to delete?</h3>

            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={confirmDelete} style={{ color: "red" }}>
                Yes
              </button>

              <button onClick={cancelDelete}>
                No
              </button>
            </div>

          </div>
        </div>
      )}
{editStockData && (
  <div className="modal-overlay">
    <div className="modal-box">

      <h3>Edit Stock</h3>

      <input
        value={editForm.name}
        onChange={(e) =>
          setEditForm({
            ...editForm,
            name: e.target.value,
          })
        }
        placeholder="Name"
      />

      <input
        value={editForm.price}
        onChange={(e) =>
          setEditForm({
            ...editForm,
            price: e.target.value,
          })
        }
        placeholder="Price"
      />

      <input
        value={editForm.percent}
        onChange={(e) =>
          setEditForm({
            ...editForm,
            percent: e.target.value,
          })
        }
        placeholder="Percent"
      />

      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        <button onClick={saveEdit}>
          Save
        </button>

        <button onClick={() => setEditStockData(null)}>
          Cancel
        </button>
      </div>

    </div>
  </div>
)}
{analyticsStock && (
  <div className="modal-overlay">
    <div className="modal-box">

      <h3>Stock Analytics</h3>

      <p><b>Name:</b> {analyticsStock.name}</p>
      <p><b>Price:</b> ₹ {analyticsStock.price}</p>
      <p><b>Percent:</b> {analyticsStock.percent}</p>
      <p>
        <b>Trend:</b>{" "}
        {analyticsStock.isDown ? "📉 Down" : "📈 Up"}
      </p>

      {aiLoading && analyticsStock && (
        <p>Loading AI recommendation...</p>
      )}

      {aiError && analyticsStock && (
        <p style={{ color: "red", wordBreak: "break-word" }}>
          AI error: {aiError}
        </p>
      )}

      {analyticsStock && aiData[analyticsStock._id]?.text && (
        <div>
          <h4>🤖 AI Recommendation</h4>
          <p>{aiData[analyticsStock._id].text}</p>
        </div>
      )}

      <button
  onClick={() => {
    setAnalyticsStock(null);
   
  }}
>
  Close
</button>

    </div>
  </div>
)}

    </div>
  );
};

export default WatchList;

/* ================= ITEM ================= */

const WatchListItem = ({ stock, generalContext, onDelete,  onEdit,  onAnalytics }) => {
   console.log("RENDERING:", stock);
  const [showActions, setShowActions] = useState(false);

  return (
    <li
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="item">
        <p className={stock.isDown ? "down" : "up"}>
          {stock.name}
        </p>

        <div className="itemInfo">
          <span>{stock.percent}</span>

          {stock.isDown ? (
            <KeyboardArrowDown />
          ) : (
            <KeyboardArrowUp />
          )}

          <span>₹ {stock.price}</span>
        </div>
      </div>

      {showActions && (
        <WatchListActions
          uid={stock.name}
          id={stock._id}
          stock={stock}
          onDelete={onDelete}
           onEdit={onEdit}
            onAnalytics={onAnalytics}
          generalContext={generalContext}
        />
      )}
    </li>
  );
};

/* ================= ACTIONS ================= */

const WatchListActions = ({ uid, id, stock, onDelete, onEdit,onAnalytics, generalContext }) => {
  const [showMenu, setShowMenu] = useState(false);
  return (
    <span
  className="actions"
  style={{ position: "relative" }}
>
      <button onClick={() => generalContext.openBuyWindow(uid)}>
        Buy
      </button>

      <button onClick={() => generalContext.openSellWindow(uid)}>
        Sell
      </button>
<button onClick={() => onEdit(stock)}>
  Edit
</button>
      <button onClick={() => onDelete(id)}>
        <DeleteIcon style={{ color: "red" }} />
      </button>

      <button onClick={() => onAnalytics(stock)} style={{ minWidth: "72px" }}>
        AI Analysis
      </button>
      <button onClick={() => setShowMenu(!showMenu)}>
        <MoreHoriz />
      </button>

{showMenu && (
  <div
    style={{
      position: "absolute",
      background: "#fff",
      border: "1px solid #ddd",
      padding: "10px",
      borderRadius: "8px",
      zIndex: 1000,
    }}
  >
    <p
      style={{ cursor: "pointer" }}
      onClick={() => {
        onEdit(stock);
        setShowMenu(false);
      }}
    >
      Edit
    </p>

    <p
      style={{ cursor: "pointer" }}
      onClick={() => {
        onAnalytics(stock);
        setShowMenu(false);
      }}
    >
      Analytics
    </p>

    <p
      style={{ cursor: "pointer", color: "red" }}
      onClick={() => {
        onDelete(id);
        setShowMenu(false);
      }}
    >
      Delete
    </p>
  </div>
)}
    </span>
  );
};