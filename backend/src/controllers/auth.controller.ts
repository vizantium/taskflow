import { Request, Response } from 'express';
import * as authService from '../services/auth.service';


export const signUp = async (req: Request, res: Response) => {
    try {
        const {email, password, name} = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'email and password is required' });
        }

        const result = await authService.signUp(email, password);

        res.status(201).json(result);
    } catch (error: any) {
        res.status(400).json({ error: error.message });
    }
}

export const login = async (req: Request, res: Response) => {
    try {
        const {email, password} = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: 'email and password is required' });
        }

        const result = await authService.login(email, password);

        res.status(200).json(result);
    } catch (error: any) {
        res.status(400).json({ error: error.message });
    }
}