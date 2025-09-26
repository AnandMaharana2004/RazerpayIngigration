// middlewares/errorHandler.js
import { Response } from "../util/Response.js";

const errorHandler = (err, req, res, next) => {
    console.error(err); // Log for debugging

    res.status(err.statusCode || 500).json(
        Response.error(
            err.message || "Internal Server Error",
            err.statusCode || 500,
            err
        )
    );
};

export default errorHandler;
