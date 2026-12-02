import React from 'react';

function Pricing() {
    return (  
        <div className='container'>
            <div className='row'>
                <div className='col-4'>
                    <h1 className='mb-3'>Unbeatable Pricing</h1>
                    <p>We pioneedred the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                    <a href="https://zerodha.com/products/" className='me-5' style={{textDecoration:"none"}}>See pricing</a>

                </div>
                <div className='col-2'>
                    {/* empty */}
                </div>
                <div className='col-6 p-2'>
                    <div className='row text-center mb-5'>
                        <div className='col border p-2'>
                            <h1>Rs. 0</h1>
                            <p className='fs-6'>Free equity delivery and <br></br>direct mutual funds</p>
                        </div>
                        <div className='col border p-2'>
                            <h1>Rs. 20</h1>
                            <p className='fs-6'>Infraday and F&Q</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Pricing;