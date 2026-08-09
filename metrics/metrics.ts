import { Counter } from "prom-client";
import client from "prom-client"
import type { Request, Response, NextFunction } from "express";

const requestCounter = new Counter({
    name:"http_request_total",
    help:"total number of http requests",
    labelNames:["method","path","statusCode"]
})




export const activeRequestGauge = new client.Gauge({
    name:"active_requests",
    help:"number of active requests"

})




export const httpRequestDurationMicroseconds = new client.Histogram({
    name: 'http_request_duration_ms',
    help: 'Duration of HTTP requests in ms',
    labelNames: ['method', 'route', 'code'],
    buckets: [0.1, 5, 15, 50, 100, 300, 500, 1000, 3000, 5000] // Define your own buckets here
});


export const metricsMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const startTime = Date.now();
    activeRequestGauge.inc();

    res.on('finish', function() {
        const endTime = Date.now();
        const duration = endTime - startTime;
    
        // Increment request counter
        requestCounter.inc({
            method: req.method,
            path: req.route ? req.route.path : req.path,
            statusCode: res.statusCode
        });

        httpRequestDurationMicroseconds.observe({
            method: req.method,
            route: req.route ? req.route.path : req.path,
            code: res.statusCode
        }, duration);

        activeRequestGauge.dec();
    });
    next();
}