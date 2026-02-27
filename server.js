// const { PrismaClient } = require('@prisma/client')
const {PrismaClient} = require('./generated/prisma/client')
const express = require('express')
require('dotenv').config()
const app = express()
app.use(express.json())
app.listen(3004, () => {
    console.log('API works')
})
const { withAccelerate } = require('@prisma/extension-accelerate')
const { withOptimize } = require('@prisma/extension-optimize')
const prisma = new PrismaClient().$extends(withOptimize({apiKey: process.env.OPTIMIZE_API_KEY})).$extends(withAccelerate())
app.get('/test1', async (req,res) => {
    const users = await prisma.user.findMany({where: {
        name: {startsWith: 'R'}
    }, cacheStrategy: {
        ttl: 60,
        swr: 60
    }, take: 3})
    res.send(users)
})

app.get('/test2', async (req,res) => {
    const users = await prisma.test.findMany()
    res.send(users)
})

app.post('/create', async (req,res) => {
    await prisma.user.create({data: {
        name: 'Roman-' + Math.floor(Math.random()*['1','2','3','4','5','6','7','8','9'].length)
    }})
    res.sendStatus(200)
})