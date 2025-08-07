class Complaint {
    constructor(id, category, message) {
        this.id = id;
        this.category = category;
        this.message = message;
        this.createAt = Date.now().toLocaleString()
    }
}

export {
    Complaint
}