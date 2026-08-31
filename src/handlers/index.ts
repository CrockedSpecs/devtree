import type { Request, Response } from "express"
import { validationResult } from "express-validator"
import slug from 'slug'
import User from "../models/User"
import { checkPassword, hashPassword } from "../utils/auth"

export const createAccount = async (req: Request, res: Response) => {

    //manejo de errores
    let errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
    }

    const { email, password } = req.body

    // revisar si email esta en uso
    const userExists = await User.findOne({ email })
    if (userExists) {
        const error = new Error('un usuario con ese email ya esta registrado')
        return res.status(409).json({ error: error.message })
    }


    // revisar si handle esta en uso
    const handle = slug(req.body.handle, '')
    const handleExists = await User.findOne({ handle })

    if (handleExists) {
        const error = new Error('nombre de usuario no disponible')
        return res.status(409).json({ error: error.message })
    }

    //hasheo de password
    const user = new User(req.body)
    user.password = await hashPassword(password)

    user.handle = handle

    await user.save()
    res.status(201).send('holaaa desde register')
}

export const login = async (req: Request, res: Response) => {

    //manejo de errores
    let errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
    }

    const { email, password } = req.body

    // revisar si usuario esta registrado
    const user = await User.findOne({ email })
    if (!user) {
        const error = new Error('el usuario no existe')
        return res.status(404).json({ error: error.message })
    }

    // comprobar password
    const isPassswordCorrect = await checkPassword(password, user.password)
    if (!isPassswordCorrect) {
        const error = new Error('password incorrecto')
        return res.status(401).json({ error: error.message })
    }

    res.send('authenticated')

}