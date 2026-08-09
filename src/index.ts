import express from "express"
import client from "prom-client"
import {router} from "../Routes/todoRoute.js"
import { metricsMiddleware } from "../metrics/metrics.js";
const app = express();
const PORT = 4000;

app.use(express.json());
app.use(metricsMiddleware)

app.use("/todo",router)

app.get("/metrics", async (req, res) => {
    res.set("Content-Type", client.register.contentType);
    res.send(await client.register.metrics());
})

app.listen(PORT,()=>{
    console.log(`server started on port ${PORT}`)
})