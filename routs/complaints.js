import express from "express";
import{
    getAllComplaints,
    createComplaint,
    deleteComplaint,
    getComplaineByIdDAL
} from "../controllers/complaintsController.js"

 const router = express.Router() // creates router for local routes

 router.get("/getAllComplaints",getAllComplaints) 
 router.post("/createComplaint",createComplaint) 
 router.delete("/deleteComplaint/:id",deleteComplaint)
 
 export default router
 