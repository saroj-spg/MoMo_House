import Order from "../model/orderModel.js";

export const createOrder = async (req, res) => {
  try {
    const {
      cartItems,
      totalAmount,
      transactionId,
      paymentMethod,
      addressInfo,
      totalQuantity,
    } = req.body;
    const userId = req.user._id;
    const customerName = req.user.name;

    if (!cartItems || cartItems.length === 0)
      return res.status(400).json({ message: "Cart is empty" });

    const orderItems = cartItems.map((item) => ({
      product: item.productId,
      name: item.title,
      image: item.image,
      price: item.price,
      quantity: item.quantity,
    }));

    const newOrder = new Order({
      user: userId,
      customerName,
      orderItems,
      shippingAddress: addressInfo,
      paymentMethod,
      totalPrice: totalAmount,
      totalQuantity,
      transactionId,
      status: paymentMethod === "cod" ? "Processing" : "Pending Payment",
    });

    const savedOrder = await newOrder.save();

    // eSewa payment URL generation
    if (paymentMethod === "esewa") {
      const paymentUrl = `${process.env.ESEWA_PAYMENT_URL}?amt=${totalAmount.toFixed(
        2
      )}&pid=${savedOrder._id}&scd=${process.env.ESEWA_MERCHANT_CODE}&su=${process.env.ESEWA_SUCCESS_URL}?orderId=${savedOrder._id}&fu=${process.env.ESEWA_FAILURE_URL}`;

      return res.status(201).json({ success: true, paymentUrl });
    }

    // Khalti payment URL placeholder (adjust as needed)
    if (paymentMethod === "khalti") {
      const paymentUrl = `https://khalti.com/payment?orderId=${savedOrder._id}`;
      return res.status(201).json({ success: true, paymentUrl });
    }

    // For COD orders
    return res.status(201).json({ success: true, orderId: savedOrder._id });
  } catch (error) {
    console.error("Create order error:", error);
    res.status(500).json({ message: "Failed to place order", error });
  }
};

export const getAllOrderByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!userId) return res.status(400).json({ message: "User ID is required" });

    const orders = await Order.find({ user: userId }).sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ message: "Error fetching orders", error });
  }
};

export const getOrderDetails = async (req, res) => {
  try {
    const { orderId } = req.params;
    if (!orderId) return res.status(400).json({ message: "Order ID is required" });

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: "Error fetching order details", error });
  }
};

export const deleteOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    if (!orderId) return res.status(400).json({ message: "Order ID is required" });

    const deleted = await Order.findByIdAndDelete(orderId);
    if (!deleted) return res.status(404).json({ message: "Order not found" });

    res.json({ message: "Order deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting order", error });
  }
};

export const clearOrdersByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!userId) return res.status(400).json({ message: "User ID is required" });

    await Order.deleteMany({ user: userId });
    res.json({ message: "All orders cleared for user" });
  } catch (error) {
    res.status(500).json({ message: "Error clearing orders", error });
  }
};

export const esewaSuccess = async (req, res) => {
  try {
    const { orderId } = req.query; // orderId passed in URL query
    const { rid } = req.query; // eSewa transaction ID

    if (!orderId || !rid) return res.status(400).send("Missing parameters");

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).send("Order not found");

    order.status = "Paid";
    order.transactionId = rid;
    await order.save();

    res.send("eSewa Payment Successful, order updated.");
  } catch (error) {
    res.status(500).send("Error processing eSewa payment success");
  }
};

export const esewaFailure = async (req, res) => {
  try {
    res.send("eSewa Payment Failed");
  } catch (error) {
    res.status(500).send("Error processing eSewa payment failure");
  }
};

export const khaltiSuccess = async (req, res) => {
  try {
    const { orderId, transactionId } = req.query;
    if (!orderId || !transactionId) return res.status(400).send("Missing parameters");

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).send("Order not found");

    order.status = "Paid";
    order.transactionId = transactionId;
    await order.save();

    res.send("Khalti Payment Successful, order updated.");
  } catch (error) {
    res.status(500).send("Error processing Khalti payment success");
  }
};

export const khaltiFailure = async (req, res) => {
  try {
    res.send("Khalti Payment Failed");
  } catch (error) {
    res.status(500).send("Error processing Khalti payment failure");
  }
};
