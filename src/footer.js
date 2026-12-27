import './footer.css'


function Footer(){
    return(
        <section className='footerSec'>
            <div className='footerSec1'>

            <div className='footcol1'>
                <div className='divcircle'>
               <div className='circle'></div> <h2>portfolio</h2>
               </div>
                <p>Front-End Developer crafting clean, responsive web interfaces with modern UI tools.</p>

                 <ul>
                <li><a href="#"><i class="fa-brands fa-linkedin"></i></a></li>
                <li><a href="#"><i class="fa-brands fa-facebook"></i></a></li>
                <li><a href="#"><i class="fa-brands fa-instagram"></i></a></li>
                <li><a href="#"><i class="fa-brands fa-github"></i></a></li>
                
            </ul>
            </div>


            <div className='footcol2'>
                <h2>navigation</h2>
                <ul>
                <li><a href='#home'>home</a></li>
                <li><a href='#skills'>skills</a></li>
                <li><a href='#projects'>projects</a></li>
                <li><a href='#contact'>contact</a></li>
                </ul>

            </div>



            <div className='footcol2'>
                <h2>what i do</h2>
                <ul>
                <li>front-end development</li>
                <li>responsive web design</li>
                <li>react & tailwind projects</li>
                <li>UI / UX implementation</li>
                <li>component architecture</li>
                </ul>

            </div>


            </div>
            <hr/>

            <p className='copyrights'>&copy; 2026 hamsa ahmed - all rights reserved</p>
            

        </section>
    )
}



export default Footer;