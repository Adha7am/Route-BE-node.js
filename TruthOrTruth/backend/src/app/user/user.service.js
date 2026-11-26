import * as userRepo from './user.repo.js'
import * as fs from 'node:fs'

export async function getAllUsers() {
    return await userRepo.getAllUsers();
}

export async function updateProfilePic(id, path) {

    const user = await userRepo.findUserById(id)
    //use promisified unlink()
    await fs.promises.unlink(path).catch(err => logger.error('file deletion error',err));

    return userRepo.updateUserById(id, { pfp: path })
}