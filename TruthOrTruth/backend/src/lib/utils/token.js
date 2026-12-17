import crypto from 'node:crypto'
import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'

export function generateToken(payload) {
    return jwt.sign(payload, env.jwt.secret, { expiresIn: '15m' })
}

export function generateRefreshToken() {
    return crypto.randomBytes(40).toString('hex')
}

export function hashToken(token) {
    return crypto.createHash('sha256').update(token).digest('hex')
}
