const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require("method-override");
const mongoose = require("mongoose");
const Listing = require("./models/schema.js");
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
const ejsMate=require('ejs-mate');
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname,"/public")));


const mongo_url = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
    await mongoose.connect(mongo_url);
}
main().then(() => {
    console.log("connected to db");
}
).catch((err) => {
    console.log(err);
}
)


app.listen(8080, () => {
    console.log("app is listening to port 8080");

})

app.get("/", (req, res) => {
    res.send("hi, i am root");
})

// app.get("/testlistening",async(req,res)=>
// {
//         let samplelisting=new listing({
//             title:"my villa",
//             desc:"beach side villa",
//             price:2300,
//             location:"coimbottore",
//             country:"india"
//         });
//         await  samplelisting.save();
//         console.log("listing saved");
//         res.send("success");
// })

//new route

app.get("/listings/new", (req, res) => {
    res.render("listings/new.ejs")
})

//create route

app.post("/listings", async (req, res) => {
    let newlisting = new Listing(req.body.listing);
    await newlisting.save();
    res.redirect("/listing")
})


app.get("/listings:id", async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/show.ejs", { listing });

})
//edit route

app.get("/listings/:id/edit", async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit.ejs", { listing });
})


//update route
app.put("/listings/:id", async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndUpdate(id, { ...req.body.Listing });
    redirect("/listing")

})

//delete route

app.delete("/listings/:id",async(req,res)=>
{
    let {id}=req.params;
    let deletedData= await Listing.findByIdAndDelete(id);
    console.log(deletedData);
     res.redirect("/listing")
})

app.get("/listing", async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings });
});

