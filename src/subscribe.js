import './subscribe.css'


function Subscribe(){
    return(
        <div className='subSec'>
            <div className='subLeft'>
                <h2>stay updated</h2>
                <p>Subscribe to see my latest projects & articles.</p>

            </div>

            <div className='subRight'>
                <input type='email' placeholder='Enter your email'/>
                <button>subscribe</button>

            </div>

        </div>
    )
}



export default Subscribe;