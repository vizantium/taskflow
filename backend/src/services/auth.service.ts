import prisma from "../lib/database";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const signUp = async (
    email: string,
    password: string,
    name?: string,
) => {
    const existingEmail = await prisma.admin.findUnique({
        where: {email}
    })

    if (existingEmail) {
        throw new Error('Admin with this email already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = await prisma.admin.create({
        data: {
            email,
            password: hashedPassword,
            name: name || null,
        }
    })

    const token = jwt.sign(
        {
            userId: admin.id,
            email: admin.email,
        },
        process.env.JWT_SECRET!,
        { expiresIn: '7d' }
    )

    return {
        user: {
            id: admin.id,
            email: admin.email,
            name: admin.name,
        },
        token
    }
}

export const login = async (
    email: string,
    password: string,
) => {
    const admin = await prisma.admin.findUnique({
        where: {email}
    })

    if (!admin) {
        throw new Error('Invalid email or password');
    }

    const isValidPassword = await bcrypt.compare(password, admin.password);

    if (!isValidPassword) {
        throw new Error('Invalid email or password');
    }

    const token = jwt.sign({
        userId: admin.id,
        email: admin.email,
    },
        process.env.JWT_SECRET!,
        { expiresIn: '7d' }
    )

    return {
        user: {
            id: admin.id,
            email: admin.email,
            name: admin.name,
        },
        token
    }
}