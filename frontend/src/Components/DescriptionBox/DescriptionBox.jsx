import React from 'react'
import './DescriptionBox.css'

const DescriptionBox = () => {
  return (
    <div className='descriptionbox'>
      <div className="descriptionbox-navigator">
        <div className="descriptionbox-nav-box">Description</div>
        <div className="descriptionbox-nav-box fade">Reviews (122)</div>
      </div>
      <div className="description-box-description">
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate dolor pariatur suscipit deleniti sequi, delectus expedita aut earum vel totam eaque architecto dignissimos, id et voluptates veritatis dolorem doloribus assumenda.</p>
        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Et nostrum accusantium dolore non quos consectetur dolor architecto molestiae provident, sequi temporibus deleniti quod cumque numquam adipisci. Animi perspiciatis praesentium quis!</p>
      </div>
    </div>
  )
}

export default DescriptionBox
