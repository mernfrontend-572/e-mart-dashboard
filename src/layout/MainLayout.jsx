import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import React from 'react'
import { Outlet } from 'react-router'

const MainLayout = () => {
    return (
        <main>
            <Navbar />
            <div>
                <Outlet />
            </div>
            <Footer />
        </main>
    )
}

export default MainLayout