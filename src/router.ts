import { Router } from "express";
import { createAccount } from "./handlers";


const router = Router()

router.get('/', (req, res) => {
    res.send('holaaaaa')
})
router.get('/us', (req, res) => {
    res.send('holaaa desde Nosotros')
})
//auth and register
router.post('/auth/register', createAccount)

export default router

