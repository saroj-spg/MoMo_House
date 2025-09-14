const express = require("express");
const connectDb = require("./src/db/config");
const cors = require("cors");
const bodyParser = require('body-parser');
const userRoutes = require("./src/routes/userRoutes");
const productRoutes = require("./src/routes/productRoutes");



// const contactRoutes = require("./src/routes/contactRoutes");
connectDb();
require("dotenv").config();
const PORT = process.env.PORT || 7000;
const app = express();                          

// middleware
app.use(express.json());
app.use(cors());
app.use(bodyParser.json());
//
app.use('/image', express.static('public/productImage'))

// Base routes for all  user routes
app.use("/api/user", userRoutes);
app.use('/api/product',productRoutes);

// app.use("/api/contact", contactRoutes);


app.listen(PORT, () => {
  console.log(`server is listening on port  number ${PORT}`);
});

module.exports = app;