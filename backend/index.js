import express from "express"
import dotenv from "dotenv"
import errorHandler from "./middleware/errorHandler.js"
import couseRoute from "./routes/courseRoute.js"
import cors from "cors"

dotenv.config()

if (!process.env.KEY_ID || !process.env.KEY_SECRET) {
    throw Error("Please provide KEY_SECRET and KEY_ID in .env file")
}
const app = express()
app.use(cors({
    origin: [
        "http://localhost:5173",
        "http://localhost:4173"
    ]
}))
app.use(express.json())

// router
app.use(couseRoute)

app.use(errorHandler);
app.listen(3000, () => {
    console.log("App listen on port 3000");
})