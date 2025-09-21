import express from "express"

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/',(req,res)=>{
    res.json({
        message:"Hello from a container!",
        service:"hello-node",
        pod:process.env.POD_NAME || 'unknown',
        time:new Date().toISOString(),
    })
})

// 存活探针
app.get('/healthz',(req,res)=>res.status(200).send('ok'))
// 就绪探针
app.get('/readyz',(req,res)=>res.status(200).send('ready'))

app.listen(PORT,()=>{
    console.log(`Example app listen on port ${PORT}!`)
})