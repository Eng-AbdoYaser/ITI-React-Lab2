import React from 'react'

export default function ProductsInfo({products,onDelete}) {
    
  return (
    <div style={{display:"flex",flexDirection:"row",flexWrap:"wrap",gap:"10px"}}>
      {products.map(p => (
        <div key={p.id} style={{border:"1px solid teal",padding:"10px",display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"column", width:"25%"}}>
          <h2>{p.name}</h2>
          <p>Price: ${p.price}</p>
          <button onClick={() => onDelete(p.id)}>Delete</button>
        </div>
      ))}
    </div>
  )
}
