const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize('busbookingdb', 'root', '12345678', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false,
});

// Export sequelize and Sequelize immediately to avoid circular dependency issues
module.exports = { sequelize, Sequelize };

// Import models after sequelize is defined
const User = require('../models/User');
const Bus = require('../models/Bus');
const Booking = require('../models/Booking');
const Payment = require('../models/Payment');

const models = {
    User,
    Bus,
    Booking,
    Payment,
};

const initializeDatabase = async () => {
    try {
        await sequelize.sync({ force: false });
        console.log('Database synced successfully');
        await insertSampleData();
    } catch (error) {
        console.error('Error syncing database:', error);
    }
};

const insertSampleData = async () => {
    try {
        const userCount = await models.User.count();
        if (userCount === 0) {
            await models.User.bulkCreate([
                { name: 'John Doe', email: 'john@example.com' },
                { name: 'Jane Smith', email: 'jane@example.com' },
                { name: 'Alice Johnson', email: 'alice@example.com' },
            ]);
            console.log('Sample users inserted successfully');
        } else {
            console.log('Users table already has data, skipping sample insertion.');
        }
        const busCount = await models.Bus.count();
        if (busCount === 0) {
            await models.Bus.bulkCreate([
                { busNumber: 'BUS-101', totalSeats: 50, availableSeats: 50 },
                { busNumber: 'BUS-102', totalSeats: 40, availableSeats: 20 },
                { busNumber: 'BUS-103', totalSeats: 60, availableSeats: 15 },
                { busNumber: 'BUS-104', totalSeats: 30, availableSeats: 5 },
            ]);
            console.log('Sample buses inserted successfully');
        } else {
            console.log('Buses table already has data, skipping sample insertion.');
        }
        const bookingCount = await models.Booking.count();
        if (bookingCount === 0) {
            await models.Booking.bulkCreate([
                { seatNumber: 1 },
                { seatNumber: 2 },
                { seatNumber: 3 },
            ]);
            console.log('Sample bookings inserted successfully');
        } else {
            console.log('Bookings table already has data, skipping sample insertion.');
        }
        const paymentCount = await models.Payment.count();
        if (paymentCount === 0) {
            await models.Payment.bulkCreate([
                { amountPaid: 50.00, paymentStatus: 'Completed' },
                { amountPaid: 40.00, paymentStatus: 'Pending' },
                { amountPaid: 60.00, paymentStatus: 'Completed' },
            ]);
            console.log('Sample payments inserted successfully');
        } else {
            console.log('Payments table already has data, skipping sample insertion.');
        }
    } catch (error) {
        console.error('Error inserting sample data:', error);
    }
};

initializeDatabase();

module.exports.models = models;