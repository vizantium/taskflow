'use client'
import {Input} from "@/components/ui/input";
import {useForm} from "react-hook-form";
import {authSchemaSignUp, authSchemaSignUpType} from "@/lib/validations/auth";
import {zodResolver} from "@hookform/resolvers/zod";
import {Button} from "@/components/ui/button";
import axios from "axios";
import Link from "next/link";

export default function SignUp() {
    const {register, handleSubmit, formState: {errors}, watch} = useForm<authSchemaSignUpType>({
        resolver: zodResolver(authSchemaSignUp),
        mode: 'onBlur'
    })
    const formData = watch()
    const onSubmit = async () => {
        try {
            const data = await axios.post('http://localhost:4000/api/auth/signup', formData, {
            })
            console.log(data)
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <div className='flex min-h-screen flex-col'>
            <div className={'absolute top-4 right-4 p-4 cursor-pointer hover:underline'}><Link href={'/login'}>Login</Link></div>
            <div className={'flex flex-1 items-center justify-center'}>
                <div className={'w-[300px] text-center'}>
                    <h1 className={'text-3xl mb-2 font-semibold'}>Create an account</h1>
                    <p className={'text-[14px] mb-3'}>Enter your email and password to create your account</p>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Input {...register('email')} placeholder="email@example.com" name="email" />
                        {errors.email && (
                            <p className="text-sm text-red-500 mt-1">
                                {errors.email.message}
                            </p>
                        )}
                        <Input {...register('password')} className={'mt-4'} type={'password'} placeholder={'Password'} name="password" />
                        {errors.password && (
                            <p className="text-sm text-red-500 mt-1">
                                {errors.password.message}
                            </p>
                        )}
                        <Input {...register('confirmPassword')} className={'mt-4'} type={'password'} placeholder={'Confirm password'} name="confirmPassword" />
                        {errors.confirmPassword && (
                            <p className="text-sm text-red-500 mt-1">
                                {errors.confirmPassword.message}
                            </p>
                        )}
                        <Button className={'w-full mt-2 cursor-pointer'}>Register</Button>
                    </form>
                    <div className={'mt-3'}>
                        <p className={'text-gray-800 opacity-80 mb-2'}>Or continue with</p>
                        <Button variant={'outline'} className="w-full">Google</Button>
                    </div>
                </div>
            </div>
        </div>
    )
}