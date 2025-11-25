const mongoose=require("mongoose");
const Schema=mongoose.Schema;
const listingSchema = new Schema({
    title :{
        type: String,
        required :true,

    },
    description:{
        type: String,
        // required: true,
    },
     image: {
    filename: {
      type: String,
      default: "listingimage"
    },
    url: {
      type: String,
      default:
        "https://images.unsplash.com/photo-1724190500588-f0576dba9937?q=80&w=685&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      set: (v) =>
        v === ""
          ? "https://images.unsplash.com/photo-1724190500588-f0576dba9937?q=80&w=685&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          : v,
    },
  },
    price:{
        type: Number,
        // required: true,
    },
    location:{
        type: String,
        // required: true,
    },
    country:{
        type:String,
        // required: true,
    }
});

const Listing= mongoose.model("Listing",listingSchema);
module.exports=Listing;