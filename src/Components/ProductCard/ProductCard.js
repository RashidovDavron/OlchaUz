import { Component } from 'react';
import "./ProductCard.css";

class ProductCard extends Component{
  render(){

    const {productImg, groupName, price, priceMonth, title} = this.props.data;

    return (
        <div className="productCard p-3">
          <img className='d-block productImg' src={productImg} alt="" />
          <a href="#" className='groupName d-block mb-2 mt-3'>
            {groupName}
          </a>
          <p className='price mb-2'>{price} so'm</p>
          <p className='priceMonth'>{priceMonth} so'm / oy</p>
          <p className='title'>{title.toUpperCase()}</p>
          <a href="#" className="btn">Sotib olish</a>
        </div>
    )
  }
}

export default ProductCard;