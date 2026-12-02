import React from 'react';

function Hero() {
    return (  
        <div className='container p-5 mb-5'>
            <div className='row text-center'>
                <img src='Assets/homeHero.png' alt="Home Hero" className='mb-5'/>
                <h1 className='mt-5'>Invest in everything</h1>
                <p>Online platform to invest instocks, derivatves, mutual fund, and more</p>
                <button className='p-3 mb-5 btn btn-primary fs-5' style={{width:"30%", margin: "0 auto"}}>Signup Now</button>
            </div>
        </div>
    );
}

export default Hero;