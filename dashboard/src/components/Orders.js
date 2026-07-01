import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../config";
const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
   axios.get(`${API_URL}/allOrders`)
      .then((res) => {
        setOrders(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div className="orders">
      <h3>Order History</h3>

      <table>
        <thead>
          <tr>
            <th>Stock</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Type</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <tr key={order._id}>
              <td>{order.name}</td>
              <td>{order.qty}</td>
              <td>₹{order.price}</td>
              <td
                style={{
                  color:
                    order.mode === "BUY" ? "green" : "red",
                }}
              >
                {order.mode}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Orders;