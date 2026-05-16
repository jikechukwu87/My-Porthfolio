import React from 'react'
import './index.css'

import Profilepic from './assets/mypicture.jpg'
import Mycv from './assets/Mycv.pdf'



function Porthfolio() {
    return (
        <>
            
           
            <header>

                <a href="#">Digital Jude</a>
                <a href="#">INTRO</a>
                <a href="#">ABOUT</a>
                <a href="#">WORKS</a>
                <a href="#">AWARDS</a>
                <a href="#">ARTICLE</a>
                <a href="#">SAY HELLO</a>
               
                
            </header>
          
            <>
            <section className='hero-section'>
              
                    <h1>I AM JUDE ASOGWA.</h1>
                    <h1>A SOFTWARE</h1>
                    <h1>ENGINEER</h1>

            </section>
            </>
            <>
            <section className='about-section'>
                    <img src={Profilepic} alt="JUDE ASOGWA" />
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore eius praesentium assumenda illo facilis dolores voluptatum quod eos asperiores temporibus sunt ullam enim ut perferendis, architecto veniam iusto ducimus iure cum beatae dolorum facere. Enim fugiat sit optio maxime porro, harum aut magnam maiores vero est modi reprehenderit recusandae facilis qui dolorum animi quos? Itaque laborum explicabo omnis aperiam, numquam recusandae mollitia unde aspernatur est quo voluptatum maiores sapiente natus optio. Quidem possimus quis harum sit at hic, expedita minima illo ipsum sed ab dolorum dicta modi fugiat.
                        Nihil accusamus nisi enim doloribus hic quam libero ipsam, amet deserunt nostrum.</p>

                </section>
                <section className='cta'>
                    

                   
                        <a href="#">Book a call</a>
                        <a href={Mycv}>Download CV</a>
                    

                </section>
                <section className='skills'>

                    <p>Expertise:</p>
                    <h3>JAVASCRIPT,HTML,CSS,REACT,GITHUB,FIREBASE,FIRESTORE AND MORE ...</h3>

                </section>

                <footer>
                    &copy; Digital Jude
                </footer>
            </>
        </>
 )
}


export default Porthfolio