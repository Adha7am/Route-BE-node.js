import * as fs from 'node:fs'
import { fileTypeFromFile } from 'file-type'
import { AppError } from '../../lib/error/AppError.js';
import { logger } from '../logger/logger.js';

export const allowedTypes = {
    '.png': 'image/png',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.jpg': 'image/jpg',
    '.webp': 'image/webp'
};

export const fileValidation = (allowed = allowedTypes) => {
    return async (req, res, next) => { 
        //no need to make a buffer and send it to fileTypeFromBuffer()
        //just send the path to fileTypeFromFile()
        const type = await fileTypeFromFile(req.file.path)

        if (!type || !Object.values(allowed).includes(type.mime)) {
            //remove rejected file from /uploads
            await fs.promises.unlink(req.file.path).catch(err => logger.error('file deletion error', err));
            return next(new AppError('invalid file type', 400))
        }
        next()
    }
}