
export const globalError = (err, req, res, next) => {

    const statusCode = err.statusCode || 500;

    return res.status(statusCode).json({
        status: 'Error',
        message: err.message,
        errors: err.errors || undefined
    });

};
