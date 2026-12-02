import React from 'react';

function Education() {
    return (  
        <div className='container'>
            <div className='row'>
                <div className='col-6'>
                    <img src="Assets/education.svg" alt=''></img>
                </div>
                <div className='col-6 mt-5'>
                    <h1 className='mb-5'>Free and open market education</h1>

                    <p className='fs-5'>Varsity, the largest onling stock market education book in the world covering everything from the basics to advanced the trading</p>

                    <a href="https://zerodha.com/products/" className='mb-3' style={{textDecoration:"none"}}>Versity <i class="fa-solid fa-arrow-right-long"></i></a>

                    <p className='fs-5 mt-4'>TradingQ&A, the most active trading and investment community in India for all your market related queries</p>

                    <a href="https://zerodha.com/products/" className='me-5' style={{textDecoration:"none"}}>TradingQ&A <i class="fa-solid fa-arrow-right-long"></i></a>


                </div>
                
            </div>

        </div>
    );
}

export default Education;