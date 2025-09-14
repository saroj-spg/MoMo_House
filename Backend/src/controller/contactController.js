const model = require("../model/contactModel");

const contact = async (req, res) => {
    try {        
        const response = await model.create(req.body);        
        res.status(201).json({ msg: "Contact created successfully", response });
    } catch (error) {
        res.status(500).json({ msg: "Internal Server Error", error: error.message });
    }
};

const getContact = async (req, res) => {
    try {        
        const response = await model.find();        
        res.status(200).json({ msg: "Contacts fetched successfully", response });
    } catch (error) {
        res.status(500).json({ msg: "Internal Server Error", error: error.message });
    }
};


module.exports = { contact, getContact };
