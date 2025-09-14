const product = require("../model/productModel");

// Create a new product
const createProduct = async (req, res) => {
  const image = req.file ? req.file.filename : null;  // Ensure image is being passed in correctly
  const { name, description, price, category, ingredients } = req.body;  // Including 'category' and 'ingredients' as needed

  try {
    if (!image || !name || !description || !price || !category || !ingredients) {
      return res.status(400).json({ msg: "Please provide all required fields" });
    }

    const newProduct = new product({
      name,
      description,
      price,
      image,
      category,
      ingredients: ingredients.split(",")  // Assuming ingredients are sent as a comma-separated string
    });

    const response = await newProduct.save();
    res.status(201).json({ msg: "Product created successfully", response });
  } catch (error) {
    res.status(500).json({ msg: "Server Error", error });
  }
};


const getProduct = async (req, res) => {
  try {
    const { id } = req.params;  // Extract product ID from URL parameters
    const response = await product.findById(id);

    if (!response) {
      return res.status(404).json({ msg: "Product not found" });
    }

    res.status(200).json({ msg: "Product fetched successfully", response });
  } catch (error) {
    res.status(500).json({ msg: "Server Error", error });
  }
};
// Get all products
const getProducts = async (req, res) => {
  try {
    const response = await product.find({});
    res.status(200).json({ msg: "Products fetched successfully", response });
  } catch (error) {
    res.status(500).json({ msg: "Server Error", error });
  }
};

// Delete a product by ID
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;  // Extract id from URL parameters
    const response = await product.findByIdAndDelete(id);

    if (!response) {
      return res.status(404).json({ msg: "Product not found" });
    }

    res.status(200).json({ msg: "Product deleted successfully", response });
  } catch (error) {
    res.status(500).json({ msg: "Server Error", error });
  }
};

// Update a product by ID
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;  // Access the product ID from URL parameter
    const { name, description, price, category, ingredients } = req.body;

    let response = await product.findById(id);

    if (!response) {
      return res.status(404).json({ msg: "Product not found" });
    }

    response.name = name || response.name;
    response.description = description || response.description;
    response.price = price || response.price;
    response.category = category || response.category;
    response.ingredients = ingredients ? ingredients.split(",") : response.ingredients;  // Handle ingredients update

    // Only update image if a new one is provided
    if (req.file) {
      response.image = req.file.filename;
    }

    response = await response.save();
    res.status(200).json({ msg: "Product updated successfully", response });
  } catch (error) {
    res.status(500).json({ msg: "Server Error", error });
  }
};

module.exports = { createProduct,getProduct, getProducts, deleteProduct, updateProduct };
