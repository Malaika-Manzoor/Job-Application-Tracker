import React from 'react'
import { getUser } from '../pages/localStorage'
import "../styles/welcome.css"

function WelcomeBanner() {

    const user = getUser()
  return (
        <>
            <section className='welcomeBanner'>
                <div className='welcomeImage'>
                    <img src="\images\you-did-it.png" alt="" />
                </div>

                <div className="welcomeText">
                    <h1>Welcome back, {user?.fullName}!</h1>

                    <p>
                        Track and manage your job applications
                        in one place.
                    </p>
                </div>

            <div className="welcomeQuote">
                <h3>"Dream it. Apply it. Achieve it."</h3>
            </div>

                

            </section>
        </>
  )
}

export default WelcomeBanner