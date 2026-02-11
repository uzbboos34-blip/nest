import * as winston from 'winston';

export const winstonConfig = {
    level: 'info',
    fromat: winston.format.combine(
        winston.format.timestamp({format: 'YYYY-MM-DD HH:mm:ss'}),
        winston.format.printf(({timestamp, level, message}) => {
            return `[${timestamp}] ${level.toUpperCase()}: ${message}`;
        })
    ),
    transports: [
        new winston.transports.File({filename: 'logs/app.log',options: { flags: 'w' }}),
        new winston.transports.File({filename: 'logs/error.log', level: 'error',options: { flags: 'w' }})
    ]
}