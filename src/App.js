import logo from './logo.svg';
import accessory from './accessory.png';
import './App.css';
import './product-card'
import { useEffect, useState } from 'react';
import ProductCard from './product-card';
import axios from 'axios';

function App() {
  const [products, updateProducts] = useState([]);
  let api = axios.create({
    baseURL : "https://fakestoreapi.com"
  });

  useEffect(()=>{
      getProducts();
}, [])

async function getProducts(){
  let res = await api.get("/products");
  let productList = res.data;
  updateProducts(productList);

}
  
  return(
  <>
  <h1 className="store-title">
    <img src={accessory} className="accessory-logo" alt="heading"/>
    Welcome to Bhavya's Store</h1>
  <div className="product-list">
    {products.map((p)=>{
      return(
        <ProductCard {...p} key={p.id}></ProductCard>
      )}
  )}
  </div>
  </>
  )
}



export default App;
