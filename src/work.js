import './work.css'
import image1 from './images/pro1.png'
import image2 from './images/pro2.png'
import image3 from './images/pro3.png'
import image4 from './images/pro4.png'
import image5 from './images/pro5.png'
import { useState } from 'react'


function Work(){

    const [cat,setCat]=useState('all');

    const pro_card=[
        {
            id:1,
            img:image1,
            category:"web",
            title:"clothing store - fashion store",
            description:"A responsive clothing storefront featuring curated seasonal collections, category filtering, product galleries, and a streamlined shopping experience.",
            lang:["HTML","CSS"],
            githubLink:"https://github.com/HamsaAhmed9/portofolio"
        
        },

        {
            id:2,
            img:image2,
            category:"web",
            title:"food house - restaurant platform",
            description:"A modern dining platform with curated menus, chef specials, opening hours, and mobile-friendly reservation sections.",
            lang:["HTML5","CSS3"],
            githubLink:"https://github.com/HamsaAhmed9/restaurant-project"
        
        },

          {
            id:3,
            img:image3,
            category:"web",
            title:"code base - coding platform",
            description:"An interactive programming learning platform featuring structured roadmaps, code challenges, topic filters, and progress tracking.",
            lang:["HTML5","CSS3","Tailwind"],
            githubLink:"https://github.com/HamsaAhmed9/code_base-project"
        
        },

        {
            id:4,
            img:image4,
            category:"web",
            title:"pure skin - skincare store",
            description:"A responsive skincare e-commerce platform featuring product filtering by name and category, a favorites list, and a dynamic shopping cart with localstorage support.",
            lang:["HTML5","CSS3","Tailwind","JavaScript"],
            githubLink:"https://github.com/HamsaAhmed9/pure-skin-project"
        
        },

        {
            id:5,
            img:image5,
            category:"portfolio",
            title:"developer portfolio - personal showcase",
            description:"A responsive personal portfolio featuring interactive project showcases, smooth UI transitions, skills overview, and direct contact sections.",
            lang:["React","CSS3","JavaScript"],
            githubLink:"https://github.com/HamsaAhmed9/personal-portfolio"
        
        }

            

    ]



    const drawCards=()=>{

        let filteredCards=[];
        

        switch(cat){
            case 'web':
                filteredCards=pro_card.filter((e)=>e.category==='web');
                break;
            case 'portfolio':
                filteredCards=pro_card.filter((e)=>e.category==='portfolio');
                break;   
            default:
                filteredCards=pro_card;

        }

      
        return(
            filteredCards.map((item)=>{
                return(
                    <div className='card' key={item.id}>
                <div className='card_img'>
                <img src={item.img}/>
                <div className='completed'>completed</div>
                <a href={item.githubLink} className='viewPro'>view project</a>
                </div>


                <div className='cardText'>

                <h3>{item.title}</h3>
                <p> {item.description}</p>


                {
                    item.lang.map(
                        (ele)=>{
                           return <span>{ele}</span>

                        }
                    )
                }

                </div>

            </div>

                )

            })
           
        )
    }





    return(
        <div className='work_sec' id='projects'>
            <section>

            <div className="work_title">
                <p>my work</p>
                <h2>featured projects</h2>
            <p className="work_line"></p>
            <p>Modern web applications engineered for performance 
                and scalability.
            </p>

            </div>


            <div className='work_options'>
                <button className={cat==='all'?'active':""} onClick={()=>setCat('all')}>all projects</button>
                <button className={cat==='web'?'active':""} onClick={()=>setCat('web')}>web apps</button>
                <button className={cat==='portfolio'?'active':""} onClick={()=>setCat('portfolio')}>portfolio</button>

            </div>


           <div className='work_cards'>

           {drawCards()}

           </div>



            </section>

        </div>
    )
}


export default Work;