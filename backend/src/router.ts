import { Router } from "express";
import { body } from 'express-validator'
import { createAccount, login } from "./handlers";
import { handleInputErrors } from "./middleware/validation";


const router = Router()


router.get('/', (req, res) => {
    res.send('holaaaaa')
})
router.get('/us', (req, res) => {
    res.send('holaaa desde Nosotros')
})
//auth and register
router.post('/auth/register',
    body('handle').notEmpty().withMessage('el handle no puede ser vacio'),
    body('name').notEmpty().withMessage('el nombre no puede ser vacio'),
    body('email').isEmail().withMessage('E-mail no valido'),
    body('password').isLength({ min: 8 }).withMessage('el password es muy corto, minimo de 8 caracteres'),
    handleInputErrors,

    createAccount)

router.post('/auth/login',
    body('email').isEmail().withMessage('E-mail no valido'),
    body('password').notEmpty().withMessage('el password es obligatorio'),
    handleInputErrors,

    login

)
export default router

