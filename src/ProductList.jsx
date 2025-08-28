const ProductList = ({ products }) => {
    const handleImageError = (e) => {
        // fallback image if not found
        e.target.src = "https://placehold.co/600x400?text=No+Image";
    };

    return (
        <div className="row">
            {products.map(product => (
                <div className="col-lg-4 col-md-6 col-sm-12 mb-4" key={product.id}>
                    <div className="card h-100">
                        <img
                            src={product.imageUrl}
                            className="card-img-top"
                            alt={product.name}
                            onError={handleImageError} // ✅ fallback
                        />
                        <div className="card-body text-center">
                            <h5 className="card-title fw-bold">{product.name}</h5>
                            <p className="card-text">{product.description}</p>
                            <p className="card-text"><strong>${product.price.toFixed(2)}</strong></p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ProductList;
