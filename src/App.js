import { Component } from 'react';
import './App.css';
import Header from './Components/Header/';
import ProductCard from './Components/ProductCard/';

const dataProducts = [
  {
    id: 1,
    productImg: "https://olcha.uz/image/original/products/cdn_1/supplier/stores/1/2025-09-18/vbDPSe0dpU871RWHROoCL3tt88bW85B1DCtRQHxAS6anpst1p7e0Z8KXAbGb.jpg",
    groupName: "Smartfon",
    title: "Samsung Galaxy A10 White 8/256 GB",
    price: "1 290 000",
    priceMonth: "220 000 so'm",
  },

  {
    id: 2,
    productImg: "https://olcha.uz/image/original/products/cdn_1/supplier/stores/1/2025-09-18/vbDPSe0dpU871RWHROoCL3tt88bW85B1DCtRQHxAS6anpst1p7e0Z8KXAbGb.jpg",
    groupName: "Smartfon",
    title: "Samsung Galaxy A15 Black 8/256 GB",
    price: "4 290 000",
    priceMonth: "220 000 so'm",
  },

  {
    id: 3,
    productImg: "https://olcha.uz/image/original/products/cdn_1/supplier/stores/1/2025-09-18/vbDPSe0dpU871RWHROoCL3tt88bW85B1DCtRQHxAS6anpst1p7e0Z8KXAbGb.jpg",
    groupName: "Smartfon",
    title: "Samsung Galaxy A17 Gray 8/256 GB",
    price: "5 290 000",
    priceMonth: "220 000 so'm",
  },

  {
    id:4,
    productImg: "https://olcha.uz/image/original/products/cdn_1/supplier/stores/1/2025-09-18/vbDPSe0dpU871RWHROoCL3tt88bW85B1DCtRQHxAS6anpst1p7e0Z8KXAbGb.jpg",
    groupName: "Smartfon",
    title: "Samsung Galaxy A14 Black 8/256 GB",
    price: "4 290 000",
    priceMonth: "220 000 so'm",
  },

  {
    id: 5,
    productImg: "https://olcha.uz/image/original/products/cdn_1/supplier/stores/1/2025-09-18/vbDPSe0dpU871RWHROoCL3tt88bW85B1DCtRQHxAS6anpst1p7e0Z8KXAbGb.jpg",
    groupName: "Smartfon",
    title: "Samsung Galaxy A12 Blue 8/256 GB",
    price: "2 290 000",
    priceMonth: "220 000 so'm",
  }
]


class App extends Component{
  render(){
    return(
      <div className="App">
        
        <Header/>

        <section id='products' className='py-3'>
          <div className="container-fluid">
            <div className="row">

              {
                dataProducts.map((v)=>{
                  return (
                    <div key={v.id} className="col-sm-6 col-md-4 col-lg-3 productCol">
                      <ProductCard data={v} />
                    </div>
                  )
                })
              }
     
            </div>

          </div>
        </section>
    </div>
    );
  }
}


export default App;
