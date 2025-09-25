import React from 'react'

const Product = (props) => {
    return (
        <section>
            <h2>Name of Product : {props.name}</h2>
            <p>Price is : {props.price}</p>
        </section>
    )
}
const ProductProps = () => {
    return (
        <div>
            <Product
                name='Lenovo'
                price={128}
            />
        </div>
    )
}

export default ProductProps
