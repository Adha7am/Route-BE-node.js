import { env } from '../../lib/config/env.js';
import { AppError } from '../../lib/error/AppError.js';
import jwt from 'jsonwebtoken'

async function authGuard(req, res, next) {

    const token = req.headers.authorization
    ? req.headers.authorization.split(' ')[1]
    : req.cookies?.['access-token'];

    //to validate token existence from cookie or "Bearer" header
    if (!token) {
        throw new AppError('missing or malformed auth token', 401);
    }

    let payload;
    try {
        payload = jwt.verify(token, env.jwt.secret)
    } catch (error) {
        throw new AppError('Invalid token', 401)
    }

    //unnecessary load ? [db query on every request after jwt verification]
    // await getUserOrThrow({ id: payload.id })

    req.user = payload;

    next();
}
export default authGuard