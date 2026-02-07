import React from 'react'
import Header from './Components/Header'
import Hero from './Components/Hero'
import Category from './Components/Category'
import Types from './Components/Types'
import Services from './Components/Services'
import Productsgrid from './Components/Productsgrid'
import Banner from './Components/Banner'
import { Reviews } from './Components/Reviews'
import Insta from './Components/Insta'
import Footer from './Components/Footer'

const App = () => {
  return (
    <>
      <Header/>
      <Hero/>
      <Category/>
      <Types/>
      <Services/>
      <Productsgrid/>
      <Banner/>
      <Reviews/>
      <Insta/>
      <Footer/>
    </>
  )
}

export default App
