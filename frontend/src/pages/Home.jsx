import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
import RentalBenefits from '../components/RentalBenefits'

function Home() {
  return (
    <div>
        <Header />
        <Hero />
        <RentalBenefits/>
        <Footer />
    </div>
  )
}

export default Home