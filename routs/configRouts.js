import complaintRouter from "./complaints.js"


// configures all application routes
export default function (app) {
    app.use("/complaints", complaintRouter) 

    app.use((req, res) => { // error if no matching route found
        res.status(404).json({ msg: "route not found || or methoed is'nt right" })
    })
}



