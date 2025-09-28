const { models } = require("../config/db");

const addUsers = async (req,res) => {
    const {name,email} = req.body;

    if(!name||!email) {
        return res.status(400).send("Name and email are required");
    }

    try {
        await models.User.create({name,email});
        console.log("Values has been added successfully");
        res.status(201).send(`User ${name} added successfully`);
        
    } catch (error) {
        console.error('Error adding user:', error);
        res.status(500).send(error.message);
    }
};

const getAllUsers = async (req,res) => {
    try {
        const users = await models.User.findAll();
        res.status(200).json(users);
    } catch (error) {
        console.error('Error retrieving users:', error);
        res.status(500).send(error.message);
    }
};

module.exports = {
    addUsers,
    getAllUsers,
};