import mongoose from 'mongoose'

export default async () => {
    try {
        const DB_OPTIONS = {
            dbName: process.env.DBNAME,
            user: process.env.DBUSERNAME,
            pass: process.env.DBPASSWORD,
            authSource: process.env.DBAUTHSOURCE
        }

        // Notes make sure that inorder to reflect the database name in Compass please restart the next.js server

        await mongoose.connect(process.env.DATABASEURL, DB_OPTIONS)
        console.log("Database Connected Successfully...")
    }
    catch (error) {
        console.log("error from connectDB...", error)
    }
}