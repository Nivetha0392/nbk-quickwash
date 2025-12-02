import React from 'react'
import Navbar from '../Components/Navbar';
import Maincontent from '../Components/Maincontent';
import Process from '../Components/Process';
import Premium from '../Components/Premium';
import What from "../Components/What";
import Online from "../Components/Online";
import Service from "../Components/Service";
import Benefits from '../Components/Benefits';
import Testimonials from '../Components/Testimonials';
import Question from '../Components/Question';
import Footer from '../Components/Footer';

const Home = () => {
  return (
    <div>
        <Navbar/>
        <Maincontent/>
        <Process/>
        <Premium/>
        <What/>
        <Online/>
        <Service/>
        <Benefits/>
        <Testimonials/>
        <Question/>
        <Footer/>
    </div>
  )
}

export default Home