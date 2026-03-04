const axios = require("axios");

const createPayment = async (req, res) => {
  try {
    const { orderId, amount } = req.body;

    const response = await axios.post(
      "https://sandbox.cashfree.com/pg/orders",
      {
        order_id: orderId,
        order_amount: amount,
        order_currency: "INR",
        customer_details: {
          customer_id: "user_" + Date.now(),
          customer_email: "test@gmail.com",
          customer_phone: "9999999999",
        },
        order_meta: {
          return_url:
            "http://localhost:5173/payment-success?order_id=" + orderId,
        },
      },
      {
        headers: {
          "Content-Type": "application/json",
          "x-client-id": process.env.CASHFREE_APP_ID,
          "x-client-secret": process.env.CASHFREE_SECRET_KEY,
          "x-api-version": "2022-09-01",
        },
      }
    );

    console.log(response.data);
    res.json(response.data);
  } catch (error) {
    console.log("CASHFREE ERROR:", error.response?.data);
    res.status(500).json({ message: error.response?.data });
  }
};

const verifyPayment = async (req, res) => {
  try {
    const { orderId } = req.body;

    const response = await axios.get(
      `https://sandbox.cashfree.com/pg/orders/${orderId}`,
      {
        headers: {
          "x-client-id": process.env.CASHFREE_APP_ID,
          "x-client-secret": process.env.CASHFREE_SECRET_KEY,
          "x-api-version": "2022-09-01",
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    console.log(error.response?.data);
    res.status(500).json({ message: "Verification failed" });
  }
};

module.exports = { createPayment, verifyPayment };

