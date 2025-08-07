import { 
    getAllComplaintsDal,
    createComplaintDal,
    deleteComplaintDal,
    getComplaineByIdDAL
 } from "../routs/complaints.j";

 // returns all complaints from database
 export async function getAllComplaints(req, res) {
     try {
         const result = await getAllComplaintsDal()
         res.json({ msg: "--- all complaints ---", riddles:result })
     } catch (error) {
         res.status(404).json({ msg: "Err: complaints not found", error: error.message })
     }
 }
 
 // creates a new complaint in database
 export async function createComplaint(req, res) {
     try {
         const { name, taskDescription, correctAnswer } = req.body
         const riddle = await createComplaintDal({
             name, taskDescription, correctAnswer
         })
         res.json({ msg: "--- complaints created ---" }, riddle)
     } catch (error) {
         res.status(500).json({ msg: "Err: Failed to create complaints", error: error.message })
     }
 }

 export async function deleteComplaint(req, res) {
     try {
         const riddle = await getComplaineByIdDAL(req.params.id)
         await deleteComplaintDal(riddle._id)
         res.json({ msg: "--- complaints delete ---" })
     } catch (error) {
         res.status(500).json({ msg: "Failed to delelte complaints", error: error.message });
     }
 }