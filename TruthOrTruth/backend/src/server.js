import http from 'http'
import { createApp } from './app.js'
import { env } from './lib/config/env.js';
import { logger } from './pkg/logger/logger.js';
import mongoose from 'mongoose';
import { cacheProvider } from './lib/cache/init.js';
import connectDb from './lib/db/mongoose.js'

const app = createApp();
/*
app.listen() already does this wrapping and returns the server object, and it would work here identically
but generally you would want to create the server explicitly due to :
1- websockets
2- server-level settings
3- https swap without touching the app
4- seperation and testing
*/
const server = http.createServer(app);

let shuttingDown = false;
async function shutdown(signal) {
    if (shuttingDown) return;
    shuttingDown = true;

    logger.info(`Received ${signal}. Starting graceful shutdown.`);

    server.close(async () => {

        //forcing the process to exit with code 1, if shutdown hangs
        setTimeout(() => {
            logger.error('forced to shutdown after timeout')
            process.exit(1)
        }, 60 * 1000).unref()

        //disconnecting mongodb
        try {
            await mongoose.disconnect();
            logger.info('MongoDB disconnected successfully');
        } catch (error) {
            /* no need to explicitly exit the process since node will do it naturally once the http server is closed and the db is disconnected */
            // process.exit(0) 
            logger.error('Failed to disconnect from MongoDB', error);
            process.exitCode = 1;
        }

        //disconnecting redis
        try {
            // you could setTimeOut on .quit so that if it hangs you can kill it manually,
            // but i think thats too much for this case...
            // catching on .quit() ensures Redis's retry timer won't keep the event loop alive
            await cacheProvider.client.quit().catch(() => cacheProvider.client.disconnect())
            logger.info('Redis disconnected successfully');

        } catch (error) {
            logger.error('Failed to disconnect from Redis', error);
            process.exitCode = 1;
        }

        logger.info('closed HTTP server');
    });
}

process.on('SIGINT', () => shutdown('SIGINT')) //CTRL+C
process.on('SIGTERM', () => shutdown('SIGTERM')) //process-managers' shutdowns 

try {
    //1.first connect to the primary database
    await connectDb()

    //2.only establish redis connection if database connection is successfull
    await cacheProvider.connect()

    //finaly start accepting http traffic 
    server.listen(env.port, () => logger.info(`Server is running on port ${env.port}`));
} catch (error) {
    // handle the rejection mannually instead of silently crashing the server
    logger.error('server startup failed', error);

    //set exitCode to 1, instead of terminating the process and interrupting pending cleanup operations 
    process.exitCode = 1;
}
