const express = require("express");
const app = express();
const mongoose = require("mongoose");
const ejs = require("ejs");
const Listing = require("./models/Listing");
const path = require("path");
const methodOverride = require("method-override");
app.use(methodOverride("_method"));
const ejsMate= require("ejs-mate");
const ExpressError=require("./utils/ExpressError.js");
const wrapAsync = require("./utils/wrapAsync.js");

const MONGO_URL = "mongodb://localhost:27017/wanderlust";

main().then(() => {
    console.log("MongoDB Connected Successfully");
})
    .catch((err) => {
        console.log(err);
    })
async function main() {
    await mongoose.connect(MONGO_URL);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.engine("ejs",ejsMate);

app.get("/",wrapAsync( async (req, res) => {
    
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings });

}));




// app.get("/testlisting", async (req,res)=>{
//     let sampleListing= new Listing({
//         title :"Wonder Home",
//         description: "By the Beach",
//         image: "https://images.unsplash.com/photo-1724190500588-f0576dba9937?q=80&w=685&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//         price: 1200,
//         location : "123, Street Folk , Goa",
//         country: "India",
//     });
//     await sampleListing.save();
//     console.log("Sample was saved");
//     res.send("Successful testing");
// });

// Home route
app.get("/listings",wrapAsync( async (req, res) => {
    
        const allListings = await Listing.find({});
        res.render("listings/index.ejs", { allListings });
    
}));

// New Route
app.get("/listings/new", (req, res) => {
    try {
        res.render("listings/new.ejs");
    } catch (err) {
        res.status(404).send("Page Not Found");
    }

});

// ADD Route 

app.post("/listings", wrapAsync(async (req, res) => {
    
        const { title, description, image, price, location, country } = req.body;
        const { filename, url } = req.body.image;
        // if(!req.body.listing){
        //     throw new ExpressError(400,"Send Valid Data For listing");
        // }
        const listing = new Listing({
            title,
            description,
            image: {
                filename,
                url,
            },
            price,
            location,
            country

        });
        await listing.save();
        console.log(listing);
        res.redirect("/listings");
}));


// Show Route
app.get("/listings/:id", wrapAsync(async (req, res) => {
    
        const { id } = req.params;
        const listing = await Listing.findById(id);
        if (!listing) return res.status(404).send("Listing not found");
        res.render("listings/show.ejs", { listing });
    

}));



// Edit Route 
app.get("/listings/:id/edit", wrapAsync(async (req, res) => {
   
        let { id } = req.params;

        let listing = await Listing.findById(id);
        if (!listing) {
            return res.status(404).send("Listing not found");
        }
        res.render("listings/edit.ejs", { listing });

   


}));

// Update route 

app.put("/listings/:id", wrapAsync(async (req, res) => {
 
        const { id } = req.params;
        const { title, description, image, price, location, country } = req.body;
        const { filename, url } = req.body.image;

        const updatedListing = await Listing.findByIdAndUpdate(id, {
            title,
            description,
            image: {
                filename,
                url,
            },
            price,
            location,
            country

        }, { new: true, runValidators: true });

        // console.log(updatedListing);
        res.redirect(`/listings/${id}`);
    
}));

// Destroy route

app.delete("/listings/:id", wrapAsync(async (req, res) => {
   
        const { id } = req.params;

        const deletedListing = await Listing.findByIdAndDelete(id);
        if (!deletedListing) {
            return res.status(404).send("Listing Not Found");
        }
        console.log(deletedListing);
        res.redirect("/listings");
        
   

}));


app.use((req, res, next) => {
    next(new ExpressError(404, "Page Not Found"));
});

app.use((err,req,res,next)=>{
    let {statusCode=500, message="Something Went Wrong"}=err;
    // res.status(statusCode).send(message);
    res.render("Error.ejs",{statusCode,message});
});


app.listen(8080, () => {
    console.log("App is running at port 8080");
});

