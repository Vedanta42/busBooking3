const { models } = require('../config/db');
const { Op } = require('sequelize');

const addBus = async (req, res) => {
    const { busNumber, totalSeats, availableSeats } = req.body;

    try {
        const bus = await models.Bus.create({ busNumber, totalSeats, availableSeats });
        console.log('Bus has been inserted');
        res.status(200).send(`Bus with number ${busNumber} successfully added`);
    } catch (error) {
        console.error('Error inserting bus:', error.message);
        res.status(500).send(error.message);
    }
};

const getAvailableBuses = async (req, res) => {
    const { seats } = req.params;

    try {
        const buses = await models.Bus.findAll({
            where: {
                availableSeats: {
                    [Op.gt]: seats,
                },
            },
        });
        res.status(200).json(buses);
    } catch (error) {
        console.error('Error retrieving available buses:', error.message);
        res.status(500).send(error.message);
    }
};

module.exports = {
    addBus,
    getAvailableBuses,
};