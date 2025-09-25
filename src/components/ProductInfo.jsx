import React from 'react'

const product = {
    name: 'Lenovo',
    price: '$123',
    availability: "In stock",
};
const ProductInfo = () => {
    return (
        <div>
            <p>Name : {product.name}</p>
            <p>Availability : {product.availability}</p>
            <p>price : {product.price}</p>
        </div>
    )
}

export default ProductInfo
