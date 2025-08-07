import {connect} from "../db/connect.js"
import { ObjectId } from "mongodb";



export async function getAllComplaintsDal() {
    const DB = await connect()
    return await DB.collection("complaints").find().toArray()
}

export async function createComplaintDal(complaint) {
    const DB = await connect()
    return await DB.collection("complaints").insertOne(complaint)
}

export async function deleteComplaintDal(id) {
    const DB = await connect()
    const result = await DB.collection("complaints").deleteOne({_id: new ObjectId(id)})
}

export async function getComplaineByIdDAL(id) {
    const DB = await connect()
    const result = await DB.collection("complaints").findOne({_id: new ObjectId(id)})
    return result
}