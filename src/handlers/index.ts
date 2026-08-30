import type { Request, Response } from "express"
import slug from 'slug'
import User from "../models/User"
import { hashPassword } from "../utils/auth"

export const createAccount = async (req: Request, res: Response) => {
    const { email, password, handler } = req.body

    const userExists = await User.findOne({ email })
    if (userExists) {
        const error = new Error('el usuario ya esta registrado')
        return res.status(409).json({ error: error.message })
    }

    const user = new User(req.body)
    user.password = await hashPassword(password)

    console.log(slug(handler))
    await user.save()
    res.status(201).send('holaaa desde register')
}