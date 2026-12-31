const axios = require('axios');
const Listing = require("../models/listing.js");

module.exports.index = async (req, res) => {
    let { category } = req.query;
    let filter = {};

    if(category) {
        filter.category = category;
    }

    const allListings = await Listing.find(filter);
    res.render("listings/index.ejs", {allListings});
};

module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
};

module.exports.showListing = async (req, res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id)
        .populate({
            path: "reviews", 
            populate: {
                path: "author"
            },
        })
        .populate("owner");
    if(!listing) {
        req.flash("error", "Listing you requested for does not exist!");
        return res.redirect("/listings");
    }
    res.render("listings/show.ejs", { listing });
};

module.exports.createListing = async (req, res, next) => {
    try {
        const location = req.body.listing.location;
        const country = req.body.listing.country;
        const combinedQuery = `${location}, ${country}`;
        
        let coordinates = [0, 0];
        try {
            const response = await axios.get(
                `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(combinedQuery)}&format=json&limit=1`,
                {
                    headers: { 'User-Agent': 'UniqueStudentAppSigmaEightCourseProject' },
                    timeout: 3000
                }
            );
            if (response.data && response.data.length > 0) {
                coordinates = [parseFloat(response.data[0].lon), parseFloat(response.data[0].lat)];
            }
        } catch (err) {
            console.error("Geocoding failed:", err.message);
        }

        const newListing = new Listing(req.body.listing);
        newListing.geometry = { type: "Point", coordinates };

        if (req.file) {
            newListing.image = { url: req.file.path, filename: req.file.filename };
        }
        newListing.owner = req.user._id;

        await newListing.save();
        req.flash("success", "New Listing Created!");
        res.redirect("/listings");
    } catch (err) {
        next(err);
    }
};

module.exports.renderEditForm = async (req, res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id);
    if(!listing) {
        req.flash("error", "Listing you requested for does not exist!");
        return res.redirect("/listings");
    }

    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250");
    res.render("listings/edit.ejs", { listing, originalImageUrl });
};

module.exports.updateListing = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findByIdAndUpdate(id, {...req.body.listing});

    if(typeof req.file !== "undefined") {
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = {url, filename};
        await listing.save();
    }
    
    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req, res) => {
    let {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success", "Listing Deleted!");
    res.redirect("/listings");
};
