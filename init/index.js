const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/airbnb_clone";

main()
    .then(() => {
        console.log("connected to DB");
    }).catch(err => {
        console.log(err);
    });

async function main () {
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({...obj, owner: "6a454a987941b62a0f1c0ed8"}));
    await Listing.insertMany(initData.data);
    console.log("data was initialized");  
}

initDB();
