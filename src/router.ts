import { Router } from "express";

const router = Router()

router.get('/', (req, res) => {
    res.send('holaaaaa')
})
router.get('/us', (req, res) => {
    res.send('holaaa desde Nosotros')
})
//auth and register
router.post('/auth/register', (req, res) => {
    res.send('holaaa desde register')
    console.log(req.body)
})

export default router

