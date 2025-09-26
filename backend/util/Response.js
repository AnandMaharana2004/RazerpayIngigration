class Response {
    /**
     * Format a successful API response
     * @param {string} message - Success message
     * @param {number} statusCode - HTTP status code
     * @param {any} data - Response data
     */
    static success(message = "Success", statusCode = 200, data = {}) {
        return {
            success: true,
            statusCode,
            message,
            data
        };
    }

    /**
     * Format an error API response
     * @param {string} message - Error message
     * @param {number} statusCode - HTTP status code
     * @param {any} error - Detailed error (optional)
     */
    static error(message = "Something went wrong", statusCode = 500, error = {}) {
        return {
            success: false,
            statusCode,
            message,
            error
        };
    }
}

export { Response };
