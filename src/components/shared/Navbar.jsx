import React from 'react'
import Container from './Container'
import { Button } from '../ui/button'
import { NavLink } from 'react-router'

const Navbar = () => {
    return (
        <header className='py-3 bg-accent'>
            <Container>

                <div className='flex justify-between items-center'>
                    <h3>E MART</h3>
                    <NavLink to="/dashboard">
                        <Button>Dashboard</Button>
                    </NavLink>
                </div>
            </Container>


        </header>
    )
}

export default Navbar