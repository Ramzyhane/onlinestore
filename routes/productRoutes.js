const express = require("express");
const router = express.Router();
const Product = require("../models/Product"); // ודא שהנתיב נכון

// POST - עדכון מלאי
router.post("/updateStock", async (req, res) => {
  try {
    const { cartItems } = req.body; // [{ productId, quantity }]

    if (!cartItems || !Array.isArray(cartItems)) {
      return res.status(400).json({ success: false, message: "cartItems חסר או לא תקין" });
    }

    for (let item of cartItems) {
      const product = await Product.findById(item.productId);

      if (!product) {
        return res.status(404).json({ success: false, message: `מוצר עם ID ${item.productId} לא נמצא` });
      }

      if (product.storage < item.quantity) {
        return res.status(400).json({ success: false, message: `המלאי עבור ${product.name} לא מספיק (זמין ${product.storage}, ביקשת ${item.quantity})` });
      }

      // עדכון מלאי
      product.storage -= item.quantity;
      await product.save();
    }

    res.json({ success: true, message: "המלאי עודכן בהצלחה ✅" });
  } catch (error) {
    console.error("❌ שגיאה בעדכון מלאי:", error);
    res.status(500).json({ success: false, message: "שגיאה בעדכון מלאי ❌" });
  }
});

// POST - הוספת מוצר חדש
router.post("/", async (req, res) => {
  try {
    const product = new Product(req.body);
    const savedProduct = await product.save();
    res.status(201).json(savedProduct);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET - קבלת כל המוצרים
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
