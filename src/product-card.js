function ProductCard({ title, price, description, category, image }) {
    return(
        <div className="card">
            <img src={image}/>
            <p>{title} </p>
            <p>${price}</p>
            </div>
    )
}

export default ProductCard;