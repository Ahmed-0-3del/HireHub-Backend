
import rateLimit from 'express-rate-limit'

export const verifyEmailLimiter = rateLimit({

    windowMs: 15 * 60 * 1000 ,
    limit: 10 ,
    message: {
        status: 'Error',
        message: 'Too many verification attempts. Try again later.'
    }

})

export const resendCodeLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 3,
    message: {
        status: 'Error',
        message: 'Too many requests. Try again later.'
    }
});


export const forgotPasswordLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 3,
    message: {
        status: 'Error',
        message: 'Too many requests. Try again later.'
    }
});

export const resetPasswordLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    message: {
        status: 'Error',
        message: 'Too many attempts. Try again later.'
    }
});
