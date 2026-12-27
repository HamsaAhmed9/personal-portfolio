import React,{useState} from "react";
import './all.css'
import './header.css'
function Header(){

    const [menuOpen,setMenuOpen]=useState(false)
    const closeMenu=()=>setMenuOpen(false)

    return(
        <header>
            <div className='divcircle'>
               <div className='circle'></div> <h2>portfolio</h2>
               </div>
               <div className={`nav-group ${menuOpen ? "open" : ""}`}>
            <ul className="nav-links">
                <li><a href="#home" onClick={closeMenu}>home</a></li>
                <li><a href="#skills" onClick={closeMenu}>skills</a></li>
                <li><a href="#projects" onClick={closeMenu}>projects</a></li>
                <li><a href="#contact" onClick={closeMenu}>contact</a></li>
            </ul>

            <ul>
                <li><a href="#"><i class="fa-brands fa-linkedin"></i></a></li>
                <li><a href="#"><i class="fa-brands fa-facebook"></i></a></li>
                <li><a href="#"><i class="fa-brands fa-instagram"></i></a></li>
                <li><a href="#"><i class="fa-brands fa-github"></i></a></li>
                <button>let's connect</button>
            </ul>
            </div>




           <button className="menu-btn" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<i class="fa-solid fa-x"></i>:<i class="fa-solid fa-bars"></i>}</button>







        </header>
    )
}




export default Header;