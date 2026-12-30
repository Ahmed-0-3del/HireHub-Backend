
import jwt from 'jsonwebtoken';

import { AppError } from '../utils/AppError.js';
import { handleError } from './handleError.js';
import { UserModel } from '../../DB/models/users.model.js';


export const authenticate = handleError(
    async (req, res, next) => {

        // 1- Check token
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return next(
                new AppError('Please provide token', 401)
            );
        }

        const [scheme, token] = authHeader.split(' ');

        if (scheme !== 'Bearer' || !token) {
            return next(
                new AppError('Invalid authorization format', 401)
            );
        }


        // 2- Verify token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );


        // 3- Check if user exists
        const user = await UserModel.findByPk(decoded.id);

        if (!user) {
            return next(
                new AppError('User no longer exists', 401)
            );
        }


        // 4- Check password change
        if (user.changePasswordAt && decoded.iat) {

            const changePasswordTime = Math.floor(
                user.changePasswordAt.getTime() / 1000
            );

            if (changePasswordTime > decoded.iat) {
                return next(
                    new AppError('Token is no longer valid', 401)
                );
            }
        }


        // 5- Check account status
        if (!user.isActive) {
            return next(
                new AppError('Account is deactivated', 403)
            );
        }


        // 6- Attach user to request
        req.user = user;

        next();

    }
);



export const allowTo = (...roles) => {

    return (req, res, next) => {

        if (roles.includes(req.user.role)) {
            return next();
        }

        return next(
            new AppError('You are not authorized', 403)
        );

    };

};
