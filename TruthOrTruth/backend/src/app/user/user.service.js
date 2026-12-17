import { logger } from '../../pkg/logger/logger.js';
import * as userRepo from './user.repo.js'
import * as fs from 'node:fs'

export async function getAllUsers(pagination) {
    return await userRepo.getAllUsers(pagination);
}

export async function updateProfilePic(id, path) {

    const user = await userRepo.findUserById(id)
    
    if (user?.pfpPath) {
        // Safe to fire-and-forget as long as .catch() is attached
        fs.promises.unlink(user.pfpPath).catch(err => logger.error('file deletion error', err));
    }

    return userRepo.updateUserById(id, { pfpPath: path })
}