const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const fileUpload = require("express-fileupload");
const uploadRoutes = require("./routes/uploadRoutes");
const paymentRoutes=require("./routes/paymentRoutes")




dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use(
  fileUpload({
    useTempFiles: true,
  })
);

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/payment",paymentRoutes);

app.get("/", (req, res) => {
  res.send("ShopSphere API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);