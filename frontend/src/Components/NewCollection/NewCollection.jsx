import React, { useEffect, useState } from 'react'
import './NewCollection.css'
import new_colletion from '../Assets/new_collections'
import Item from '../Item/Item'

const NewCollection = () => {

  const [new_collection,setNew_Collection] = useState([])
  useEffect(()=>{
    fetch('http://localhost:4000/newcollection')
    .then((responce)=>responce.json())
    .then((data)=>setNew_Collection(data))
  },[])
  return (
    <div className='new-collection'>
      <h1>New Collection</h1>
      <hr/>
      <div className="collection">
        {new_colletion.map((item,i)=>{
            return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
        })}
      </div>
    </div>
  )
}

export default NewCollection
 