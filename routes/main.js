// Create a new router
const express = require("express");
const router = express.Router();

// Define the Data
var shopData = {
    shopName: "Ana's Drinks",
    productCategories: ["Beer", "Wine", "Soft Drinks", "Hot Drinks"]
};

// Handle the main routes
router.get("/", (req, res) => {
    res.render("index.ejs", shopData)
}); 

router.get("/about", (req, res) => {
    res.render("about.ejs", shopData)
});

outer.get("/search", (req, res) => {
    res.render("search.ejs", shopData)
});
// Export the router object so index.js can access it
module.exports = router;