import React from 'react';
import { useState } from 'react';
import ProductsInfo from './ProductsInfo';
// import DeleteBtn from './DeleteBtn';

export default function Products() {
    const [products,setProducts] = useState([
        { id: 1, name: "Classic T-Shirt", price: 19.99 },
        { id: 2, name: "Denim Jeans", price: 49.99 },
        { id: 3, name: "Leather Jacket", price: 129.99 },
        { id: 4, name: "Hooded Sweatshirt", price: 39.99 },
        { id: 5, name: "Summer Dress", price: 34.99 },
        { id: 6, name: "Chino Shorts", price: 24.99 },
        { id: 7, name: "Formal Shirt", price: 29.99 },
        { id: 8, name: "Sneakers", price: 59.99 },
        { id: 9, name: "Wool Scarf", price: 14.99 }]);

        const handleDelete = (id) => {
            setProducts(products.filter(p => p.id !== id));
        }

  return (
    <div style={{width:"100%"}}>
      <ProductsInfo products={products} onDelete={handleDelete} />
    </div>
  )
}
