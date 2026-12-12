import { AppError } from '../../lib/error/AppError.js'
import { validateBody } from '../../pkg/validation/validation.js'
import { createRequestDTO, updateRequestStatusDTO } from './request.dto.js'
import * as requestService from './request.service.js'

export async function createRequest(req, res, next) {
    
    const {messageId} = validateBody(createRequestDTO, req.body)

    const request = await requestService.createRequest({from : req.user.id, messageId})

    if(!request) throw new AppError('request was not created', 400)

    res.status(201).json({
        success : true,
        message : 'created request successfully',
        data: request
    })
}

export async function updateRequestStatus(req, res, next) {

    const {requestId, status} = validateBody(updateRequestStatusDTO, req.body)

    const request = await requestService.updateRequestStatus({requestId, to : req.user.id, status})

    res.status(200).json({
        success : true,
        message : 'updated request successfully',
        data : request
    })
}