import multer, { diskStorage } from 'multer'
import { AppError } from '../../lib/error/AppError.js'
import crypto from 'node:crypto'
import path from 'node:path'
import { allowedTypes } from "./fileValidation.js";
import * as fs from 'node:fs'


export function requireMultipart(req, res, next) {
    if (!req.is('multipart/form-data')) return next(new AppError('body must be multipart/form-data', 400))
    return next()
}


export function uploadFiles(allowed = allowedTypes) {

    return multer({
        fileFilter: function (req, file, cb) {
            const ext = path.extname(file.originalname.toLowerCase())

            // validate mimetype & extension
            if (!allowed[ext] && allowed[ext] !== file.mimetype) {
                
                return cb(new AppError('mismatched header or invalid file extension', 400), false)
            }

            return cb(null, true)

        },
        //to reject files more than 5MB 
        limits: {fileSize : 5 * (1024 ** 2)},

        storage: diskStorage({
            filename: function (req, file, cb) {
                return cb(null, `${crypto.randomUUID()}_${file.originalname}`)
            },
            destination: 'uploads/'
        })
    })
}

//.single(fieldName)
//.array(fieldName, maxCount)
//.fields(fields)
// : fields = [{name : "", maxCount : 3 }, {...}] 

