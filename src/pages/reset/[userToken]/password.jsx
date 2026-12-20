import ResetPassword from '@/components/Auth/resetPassword/ResetPassword';
import Head from 'next/head';
import { useRouter } from 'next/router'
import React from 'react'


const Password = () => {
    const router = useRouter();
    const { userToken } = router.query
    return (
        <div>
            <Head>
                <title>Reset | Unibazar</title>
                <meta name="description" content="Unibazar is a tech platform that enables seamless product listing, inventory management, and order tracking across multiple platforms, all from a single, intuitive dashboard. With Unibazar, sellers can streamline their workflows, save time, and focus on growing their businesses effortlessly." key="desc" />
            </Head>
            <ResetPassword userToken={userToken} />
        </div>
    )
}

export default Password
