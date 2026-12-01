import { MulterError } from "multer";
import { logger } from "../../pkg/logger/logger.js";
import isProduction from "../utils/NODE_ENV.js";
import { AppError } from "./AppError.js";


export const globalErrorHandler = (err, req, res, _next) => {


    if(err instanceof MulterError){
        const status = err.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
        err = new AppError(err.message, status)
    }

    //remove at production !!
    logger.error('global error-handler', { err, id : req.correlationId})

    res.status(err.statusCode || 500).json({
        success: false,
        requestId : req.correlationId,
        message: err.isOperational ? err.message : 'something went wrong',
        ...( !isProduction && { stack: err.stack })
    });

}