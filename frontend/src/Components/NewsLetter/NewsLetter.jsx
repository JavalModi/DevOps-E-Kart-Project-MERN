import React from 'react'
import './NewLetter.css'

const NewsLetter = () => {
  return (
    <div className='newslatter'>
        <h1>Get Exclusive Offer On Your Email</h1>
        <p>Subscribe To Our Newletter And Stay Updated</p>
        <div>
            <input type='email' placeholder='Your Email Id' />
            <button>Subscribe</button>
        </div>
    </div>
  )
}

export default NewsLetter
