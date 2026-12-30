
export const handleError = (fn) => {
    return (req, res, next) => {
        Promise.resolve()
            .then(() => fn(req, res, next))
            .catch((err) => next(err));
    };
};