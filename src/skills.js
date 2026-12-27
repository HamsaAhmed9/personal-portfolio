import './skills.css'
import { useEffect,useState } from 'react';

function Skills(){

    const skillsSlider=[
        {name:"HTML5",rate:95,color:"red"},
        {name:"CSS3",rate:90,color:"blue"},
        {name:"JavaScript",rate:85,color:"yellow"},
        {name:"React.js",rate:85,color:"#3cebf4"},
        {name:"Tailwind CSS",rate:88,color:"purple"}
        
    ]
    const [progress,setProgress]=useState(0);
    
    useEffect(
        ()=>{
            
            const timer=setTimeout(()=>{setProgress(progress+1)}
            ,10)
            return ()=>clearTimeout(timer);

        },[progress]
    )
    
        const [showMore,setShowMore]=useState(false);
        const showSkills=showMore?skillsSlider.slice(4):skillsSlider.slice(0,4);


        const goNext = (next) => {
    if (showMore === next) return;
    setShowMore(next);
    setProgress(0);
};
        

    return(
        <div className="skills_sec" id='skills'>
            <section>
            <div className="skills_title">
            <p>technical expertise</p>
            <h2>front-end skills</h2>
            <p className="skills_line"></p>
            <p>Tools and frameworks I rely on to turn clean layouts
                into interactive interfaces.
            </p>
            </div>


           
            <div className='skills_slider'>
                <i className="fa-solid fa-arrow-left" onClick={()=>{
                    if (!showMore)return;
                    setShowMore(false); setProgress(0);}} style={{cursor:!showMore?"not-allowed":"pointer" ,opacity:!showMore?0.3:1}}></i>
                {



                 showSkills.map((item)=>{
                    const rateValue= progress<item.rate ? progress:item.rate;


                    

                    return(
                        <div className='skill_circle' key={`${showMore}-${item.name}`}>
                            <div className='rate' style={{background: `conic-gradient(from -90deg, ${item.color} ${rateValue}%, rgba(255,255,255,0.2) ${rateValue}% 100%)`}}>
                                <div className='inner_rate'>
                                <p>{rateValue}%</p>
                                </div>
                            </div>
                            <p>{item.name}</p>

                                

                        </div>



                    )
                 }
                 )
                }
                
                <i className="fa-solid fa-arrow-right" onClick={()=>{
                    if(showMore)return;
                    setShowMore(true);setProgress(0);}} style={{cursor:showMore?"not-allowed":"pointer",opacity:showMore?0.3:1 }}></i>

            </div>


           
           <div className='skills_scroll'>
            <button className={`skill_dot ${!showMore?"active" : "" }`} onClick={()=>goNext(false)}></button>
            <button className={`skill_dot ${showMore?"active" : "" }`} onClick={()=>goNext(true)}></button>

           </div>

            </section>

        </div>

    )
}


export default Skills;