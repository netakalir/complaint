import { 
    getAllComplaintsDal,
    createComplaintDal,
    deleteComplaintDal,
    getComplaineByIdDAL
 } from "../DAL/complaint.service.js";

 // returns all complaints from database
 export async function getAllComplaints(req, res) {
     try {
         const result = await getAllComplaintsDal()
         res.json({ msg: "--- all complaints ---", complaints:result })
     } catch (error) {
         res.status(404).json({ msg: "Err: complaints not found", error: error.message })
     }
 }
 
 // creates a new complaint in database
 export async function createComplaint(req, res) {
     try {
         const { category, message } = req.body
         const complaint = await createComplaintDal({
             category, message
         })
         res.json({ msg: "--- complaints created ---" }, complaint)
     } catch (error) {
         res.status(500).json({ msg: "Err: Failed to create complaints", error: error.message })
     }
 }

 export async function deleteComplaint(req, res) {
     try {
         const complaint = await getComplaineByIdDAL(req.params.id)
         await deleteComplaintDal(complaint._id)
         res.json({ msg: "--- complaints delete ---" })
     } catch (error) {
         res.status(500).json({ msg: "Failed to delelte complaints", error: error.message });
     }
 }

