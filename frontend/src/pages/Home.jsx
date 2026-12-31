import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
import RentalBenefits from '../components/RentalBenefits'
import RentalProcess from '../components/RentalProcess'

function Home() {
  return (
    <div>
        <Header />
        <Hero />
        <RentalBenefits/>
        <RentalProcess />
        <Footer />
    </div>
  )
}

export default Home