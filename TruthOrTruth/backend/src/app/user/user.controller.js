import { validateBody } from '../../pkg/validation/validation.js'
import { getAllUsersQueryDTO } from './user.dto.js'
import * as userService from './user.service.js'

export async function getAllUsers(req, res, next) {

    const pagination = validateBody(getAllUsersQueryDTO, req.query)
    const users = await userService.getAllUsers(pagination)
    return res.json({
        success: true,
        data: users
    })
}

export async function updateProfilePic(req, res, next) {

    const path = `${req.file.destination}${req.file.filename}`

    const user = await userService.updateProfilePic(req.user.id, path)

    return res.json({
        message : 'pfp updated successfully',
        success : true,
        data : user
    })

}