import dotenv from 'dotenv'
dotenv.config({ quiet: true })

import express from 'express'
import cors from 'cors'
import apiRouter from './router.js'

import client from './redis.js'

const app = express()
const PORT = process.env.PORT;

if (!process.env.CLIENT_URL) throw new Error('Keine Client Url!')
const clientUrl: string = process.env.CLIENT_URL;

app.use(cors({ origin: clientUrl }))
app.use(express.json())

app.use('/api', apiRouter)

app.listen(PORT, () => {
    console.log(`Server läuft auf http://localhost:${PORT}`)
})

// async function 