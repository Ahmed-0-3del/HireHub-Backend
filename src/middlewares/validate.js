
import { AppError } from '../utils/AppError.js';

export const validate = (schemas) => {
    return (req, res, next) => {

        for (const key of Object.keys(schemas)) {

            const result = schemas[key].safeParse(req[key]);

            if (!result.success) {

                const errors = result.error.issues.map((issue) => ({
                    field: issue.path.join('.'),
                    message: issue.message
                }));

                const error = new AppError('Validation failed', 400);
                error.errors = errors;

                return next(error);
            }

            // Save validated data
            if (key === 'query') {
                Object.defineProperty(req, 'query', {
                    value: result.data,
                    writable: true,
                    configurable: true
                });
            } else {
                req[key] = result.data;
            }
        }

        next();
    };
};


















// import { AppError } from '../utils/AppError.js';

// export const validate = (schemas) => {
//     return (req, res, next) => {

//         for (const key of Object.keys(schemas)) {

//             const result = schemas[key].safeParse(req[key]);

//             if (!result.success) {

//                 const errors = result.error.issues.map((issue) => ({
//                     field: issue.path.join('.'),
//                     message: issue.message
//                 }));

//                 const error = new AppError('Validation failed', 400);
//                 error.errors = errors;

//                 return next(error);
//             }

//             req[key] = result.data;
//         }

//         next();
//     };
// };