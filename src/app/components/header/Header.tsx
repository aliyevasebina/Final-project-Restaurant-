"use client"


import React,{ useEffect, useState } from 'react'
import "./header.css";
import AppBtn from '../appBtn/AppBtn';
import Nav from '../navbar/Nav';


export default function Header ()  {
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {

        setScroll(window.scrollY);
    }

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (

<header id='header'  className={`fixed-top d-flex align-items-cente ${
    scroll > 100 ? 'header-scrolled' : undefined  
}`}>
    
    <div className='container-fluid container-xl d-flex  align-items-center justify-content-lg-between'>
<h1 className=' logo me-auto me-lg-0'>
     <a href="">Angel</a>
</h1>
<Nav/>
<AppBtn name = 'book a table '/> 
    </div>
    
     </header>
  );
}

