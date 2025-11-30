 
 
 import React from 'react';
import aboutImage from "../../../../public/assets/images/location-3-908x605.jpg";
import  "./about.css" ;
import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className='about' >
      <div className='container'  data-aos="fade-up">
        <div className='row'>
            <div className='col-lg-6 order-1 order-lg-2'

data-aos="zoom-in"
            data-aos-delay="100"> 
      <div className='about-img'>
        <Image src={aboutImage} alt=''/>
      </div>
            </div>
        <div className='col-lg-6  pt-4 pt-lg-0 order-2 order-lg-1 content'>
            <h3>
                Join us as we celebrate the grand opening of our new location. Discover what’s in store and how you can be a part of the festivities.
            </h3>
             <p>
                Lorem ipsum dolor sit amet consectetur adipisicoloremque obcaecati quos, numquam a eos, itaqu reiciendis. Ipsam, fugiat nulla.
             </p>
              <ul>
                <li>
                    <i className='bi bi-ckeck-circle'> 
                        
                    </i>
                    Lorem ipsum dolor sit amet consec Sunt ducimus  quae, rerum delectus placeat nostrum asperiores ass
                </li>
                 <li>
                    <i className='bi bi-ckeck-circle'> </i>
                    Lorem ipsum dolor sit amet consectetu rerum delectus placeat nostrum asperiores assumenda ab, 
                </li>
              </ul>
               <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui aut in maiores repudiandae ipsa. Facilis!
               </p>
        </div>
        </div>
     </div>
    </section>
  )
}
