import './contact.css'


function Contact(){
    return(
        <div className='contact_sec' id='contact'>
            <section>
            <div className="work_title">
                <p>say hello</p>
                <h2>get in touch</h2>
                <p className="work_line"></p>
                <p>Always excited to connect over new ideas, freelance projects, or internship opportunities. 
                    Drop me a message anytime.
                </p>
            </div>


            <div className='contactBody'>


                <div className='bodyLeft'>
                    <i className="fa-solid fa-person-dress"></i>
                    <h2>hamsa ahmed</h2>
                    <p>Front-End Developer focused on building smooth, modern web experiences. 
                    Always eager to learn and take on new challenges.
                    </p>

                    <div className='location'>
                        <i className="fa-solid fa-map-pin icon1"></i>
                        <div className='next_icon'>
                            <p>location</p>
                            <p>dakahlia, egypt</p>
                        </div>

                    </div>




                    <div className='location'>
                        <i class="fa-solid fa-at icon1"></i>
                        <div className='next_icon'>
                            <p>email</p>
                            <p className='email_p'>hamsaothman9@gmail.com</p>
                        </div>

                    </div>



                    <div className='location'>
                        <i class="fa-solid fa-location-crosshairs icon1"></i>
                        <div className='next_icon'>
                            <p>focus</p>
                            <p>front-end development</p>
                        </div>

                    </div>


                </div>



                <div className='bodyRight'>
                    <h2>Send a Message</h2>
                    <input type='text' placeholder='First Name' required/>
                    <input type='text' placeholder='Last Name' required/>
                    
                    <input type='email' placeholder='Email Address' required/>
                    <input type='tel' placeholder='Phone No. (optional)'/>
                    
                    <textarea placeholder='Your message...' required></textarea>
                    <button>send message</button>

                </div>


            </div>

            </section>

        </div>
    )

}


export default Contact;