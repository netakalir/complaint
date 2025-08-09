import complaintRouter from "./complaints.js"


// configures all application routes
export default function (app) {
    app.use("/complaints", complaintRouter) 
}



