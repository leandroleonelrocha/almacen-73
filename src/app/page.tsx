const products = [
  {
    id: 1,
    name: "Coca Cola",
    category: "Bebidas",
    price: 3500,
    image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e"
  },
  {
    id: 2,
    name: "Oreo",
    category: "Galletitas",
    price: 1800,
    image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52"
  },
  {
    id: 3,
    name: "Detergente Magistral",
    category: "Limpieza",
    price: 2200,
    image: "https://images.unsplash.com/photo-1583947581924-a6d7a3b3c7af"
  },
  {
    id: 4,
    name: "Alfajor Bon o Bon",
    category: "Golosinas",
    price: 900,
    image: "https://images.unsplash.com/photo-1617196039890-4c4d3e7c93e1"
  }
];

export default function Home() {
  return (
    <div className="container">

      <h1 className="mb-4">Catálogo de Productos</h1>

      <div className="row">

        {products.map((product) => (
          <div className="col-md-3 mb-4" key={product.id}>

            <div className="card h-100">

              <img
                src={product.image}
                className="card-img-top"
                style={{ height: "200px", objectFit: "cover" }}
              />

              <div className="card-body">

                <h5 className="card-title">
                  {product.name}
                </h5>

                <p className="text-muted">
                  {product.category}
                </p>

                <p className="fw-bold">
                  ${product.price}
                </p>

                <a
                  href={`https://wa.me/5491155715830?text=Hola quiero ${product.name}`}
                  className="btn btn-success w-100"
                  target="_blank"
                >
                  Pedir por WhatsApp
                </a>

              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}