import { logger } from '../../pkg/logger/logger.js';
import * as userRepo from './user.repo.js'
import * as fs from 'node:fs'

export async function getAllUsers() {
    return await userRepo.getAllUsers();
}

export async function updateProfilePic(id, path) {

    const user = await userRepo.findUserById(id)
    
    if (user?.pfp) {
        // Safe to fire-and-forget as long as .catch() is attached
        fs.promises.unlink(user.pfp).catch(err => logger.error('file deletion error', err));
    }

    return userRepo.updateUserById(id, { pfp: path })
}