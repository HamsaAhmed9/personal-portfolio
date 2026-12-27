import React,{useEffect,useState} from "react";
import './hero.css'
import heroImg from './images/hero.jpg'
// import { clear } from "@testing-library/user-event/dist/clear";


const jobs=["Front-End Developer","Full-Stack Developer","React Engineer"]
function Hero(){


    const [jobIndex, setJobIndex]=useState(0)
    const [text, setText]=useState("")
    const [isDeleted,setIsDeleted]=useState(false)


    useEffect(()=>{
        const job=jobs[jobIndex];
        const isFull=!isDeleted && text===job;
        const timer=setTimeout(() => {
            if(isFull){
                setIsDeleted(true);
            }
            else if(isDeleted && text===""){
                setIsDeleted(false)
                setJobIndex((prev)=>(prev+1)%jobs.length)
            }
            else{
                setText(job.slice(0,text.length+(isDeleted? -1:1)));
            }
            
        }, isFull?1500:100);

        return()=>clearTimeout(timer)

    },[text,isDeleted,jobIndex])









    return(
        <div className="heroSec" id="home">

            <section>

            <div className="hero_left">
                <div className='divcircle divcircle2'>
               <div className='circle'></div> <p className="circle_p">Available for opportunities</p>
               </div>
                
                <h2>hi! i'm <span>hamsa ahmed</span></h2>
                <p className="jobSentense">{text}<span>|</span></p>
                <p style={{color:"#c1b3b3"}}>Building <span style={{fontWeight:"bold",color:"#fff"}}>Responsive web apps with HTML,CSS,Tailwind, and React.</span>
                Focused on writing clean"" code and creating simple, reliable interfaces that work smoothly on every screen.</p>

                <div className="hero_Btns">
                <button> view my projects</button>
                <button> get in touch</button>
                </div>

            </div>       

            <div className="hero_right">
            <div className="hero_img" > 
            <img src={heroImg}/>
            </div>

            <div className="image_Top"><i class="fa-brands fa-react"></i>react dev</div>
            <div className="image_Top image_Top2">UI/UX</div>
            
            </div>      

            </section>

        </div>         
    )
}

export default Hero;