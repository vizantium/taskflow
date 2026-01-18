'use client'
import {Input} from "@/components/ui/input";
import {useForm} from "react-hook-form";
import {authSchemaLogin, authSchemaLoginType} from "@/lib/validations/auth";
import {zodResolver} from "@hookform/resolvers/zod";
import {Button} from "@/components/ui/button";
import axios from "axios";

export default function SignUp() {
    const {register, handleSubmit, formState: {errors}, watch} = useForm<authSchemaLoginType>({
        resolver: zodResolver(authSchemaLogin),
        mode: 'onBlur'
    })
    const formData = watch()
    const onSubmit = async () => {
        try {
            const data = await axios.post('http://localhost:4000/api/auth/login', formData, {
            })
            console.log(data)
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <div className='flex min-h-screen flex-col'>
            <div className={'flex flex-1 items-center justify-center'}>
                <div className={'w-[300px] text-center'}>
                    <p className={'text-[18px] mb-3'}>Enter your email and password to login in your account</p>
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
                        <Button className={'w-full mt-2 cursor-pointer'}>Login</Button>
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