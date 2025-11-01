import React from 'react'
import Hero from '../components/Hero'
import Company from '../components/Company'
import Local from '../components/Local'
import Build from '../components/Build'
import Process from '../components/Process'
import Customers from '../components/Customers'
import News from '../components/News'

const Home = () => {
  return (
    <div>
        <Hero/>
        <Company/>
        <Local/>
        <Build/>
        <Process/>
        <Customers/>
        <News/>
    </div>
  )
}

export default Home