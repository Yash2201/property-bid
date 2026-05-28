import { authenticateUser } from './service.js'

export const login = async(req, res, next) => {
    try {
        const auth = await authenticateUser(req);
        res.status(200).send({message: "Login Successfully.", ...auth});
    } catch (err) {
        next(err);
    }
}