import React, { useContext } from 'react'
import { ShopContext } from '../../Context/ShopContext'
import { useParams } from 'react-router-dom';
import Breadcrums from '../Breadcrums/Breadcrums.jsx';
import ProductDisplay from '../ProductDisplay/ProductDisplay.jsx';
import DescriptionBox from '../DescriptionBox/DescriptionBox.jsx';
import RelatedProducts from '../RelatedProduct/RelatedProducts.jsx';
// import all_product from "../Components/Assets/all_product"

const Product = () => {
  const {all_product}= useContext(ShopContext);
  const{productId} = useParams();
  const product = all_product.find((e)=> e.id === Number(productId));
  return (
    <div className=''>
      <Breadcrums product={product} />
      <ProductDisplay product={product}/>
      <DescriptionBox/>
      <RelatedProducts/>
    </div>
  )
}

export default Product
