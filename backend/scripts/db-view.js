const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '../.env') });

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: 'mysql',
        logging: false
    }
);

async function viewDatabase() {
    try {
        await sequelize.authenticate();
        console.log('✅ Connected to Database');

        const [results] = await sequelize.query(`
            SELECT table_name 
            FROM information_schema.tables 
            WHERE table_schema = '${process.env.DB_NAME}'
            ORDER BY table_name;
        `);

        console.log('\n📊 Database Tables:');
        if (results.length === 0) {
            console.log('No tables found.');
        } else {
            console.table(results);
        }

        for (const table of results) {
            const [count] = await sequelize.query(`SELECT COUNT(*) as count FROM ${table.table_name};`);
            console.log(`${table.table_name}: ${count[0].count} rows`);
        }

        process.exit(0);
    } catch (error) {
        console.error('❌ Connection Failed:', error.message);
        process.exit(1);
    }
}

viewDatabase();
