// Create a new router
const express = require("express");
const router = express.Router();

// Define the Data
var shopData = {
        shopName: "Ana's drinks shop",
        productCategories: ["Beer", "Wine", "Soft Drinks", "Hot Drinks"],
        shops: [
          { name: "New Cross", manager: "Sarah Jones", address: "12 High St, London SE14" },
          { name: "Deptford", manager: "Mark Johnson", address: "77 River Road, London SE8" },
          { name: "Greenwich", manager: "Amina Khan", address: "24 Market Square, London SE10" }
        ]
      };
      


// Handle the main routes
router.get("/", (req, res) => {
    res.render("index.ejs", shopData)
}); 

router.get("/about", (req, res) => {
    res.render("about.ejs", shopData)
});

router.get("/search", (req, res) => {
    res.render("search.ejs", shopData)
});

router.get('/search_result', function (req, res) {
    // TODO: search in the database
    res.send("You searched for " + req.query.search_text + " in " + req.query.category);
});
 
router.get("/register", (req,res) => {
    res.render("register.ejs",  shopData); 
}); 
 
router.post("/registered", (req, res) => { 
    const first = req.body.first;
    const last = req.body.last;
    const email = req.body.email;
  
    res.send('Hello ' + first + ' ' + last + ', your email is ' + email + '. You are now registered!');
  });

  router.get("/survey", (req, res) => {
    res.render("survey.ejs", shopData);
  });
  
  router.post("/survey_submitted", (req, res) => {
    const data = req.body;
    res.render("survey_result.ejs", { ...shopData, data });
  });
  
  
// Export the router object so index.js can access it
module.exports = router;