import React from 'react'
import Hero from '../components/Hero'
import CategorySection from '../components/CategorySection'
import FeaturedProducts from '../components/FeaturedProducts'
import OfferSection from '../components/OfferSection'

const Home = () => {
  return (
    <div className=''>
        <Hero />
        <OfferSection />
        <CategorySection />
        
        <FeaturedProducts />
        
    </div>
  )
}

export default Home