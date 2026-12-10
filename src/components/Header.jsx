function Header({ cart, setCart }) {
  const isEmpty = () => cart.length === 0; //funcion PORQUE SI NO FUNCIONA EL CART.LENGTH === 0, NO SE PORQUE, PERO SI FUNCIONA CON UNA FUNCION
  const deleteFromCart = (guitar) => {
    const filterGuitars = cart.filter((item) => item.id !== guitar.id); //filtramos las guitarras
    setCart(filterGuitars);
  };
  const incrementQuantity = (guitar) => {
    const newGuitars = cart.map((g) => {
      if (guitar.id === g.id) {
        guitar.quantity++;
      }
      return g;
    });
    setCart(newGuitars);
  };
  const decrementQuantity = (guitar) => {
    const newGuitars = cart.map((g) => {
      if (guitar.id === g.id && guitar.quantity >= 2) {
        guitar.quantity--;
      }
      return g;
    });
    setCart(newGuitars);
  };
  const deleteCart = () => {
    setCart([]);
  };

  const cartTotal = cart.reduce(
    (total, guitar) => total + guitar.quantity * guitar.price,
    0,
  );

  return (
    <>
      <header className="py-5 header">
        <div className="container-xl">
          <div className="row justify-content-center justify-content-md-between">
            <div className="col-8 col-md-3">
              <a href="index.html">
                <img
                  className="img-fluid"
                  src="./img/logo.svg"
                  alt="imagen logo"
                />
              </a>
            </div>
            <nav className="col-md-6 a mt-5 d-flex align-items-start justify-content-end">
              <div className="carrito">
                <img
                  className="img-fluid"
                  src="./img/carrito.png"
                  alt="imagen carrito"
                />

                <div id="carrito" className="bg-white p-3">
                  {isEmpty() ? (
                    <p className="text-center">El carrito esta vacio</p>
                  ) : (
                    <>
                      <table className="w-100 table">
                        <thead>
                          <tr>
                            <th>Imagen</th>
                            <th>Nombre</th>
                            <th>Precio</th>
                            <th>Cantidad</th>
                            <th></th>
                          </tr>
                        </thead>
                        <tbody>
                          {isEmpty() ? (
                            <tr>
                              <td colSpan="5" className="text-center">
                                El carrito esta vacio
                              </td>
                            </tr>
                          ) : (
                            cart.map((guitar) => (
                              <tr key={guitar.id + Math.random()}>
                                <td>
                                  <img
                                    className="img-fluid"
                                    src={`/img/${guitar.image}.jpg`}
                                    alt="imagen guitarra"
                                  />
                                </td>
                                <td>{guitar.name}</td>
                                <td className="fw-bold">${guitar.price}</td>
                                <td className="flex align-items-start gap-4">
                                  <button
                                    type="button"
                                    className="btn btn-dark"
                                    onClick={() => decrementQuantity(guitar)}
                                    disabled={guitar.quantity < 2}
                                  >
                                    -
                                  </button>
                                  {guitar.quantity}
                                  <button
                                    type="button"
                                    className="btn btn-dark"
                                    onClick={() => incrementQuantity(guitar)}
                                    disabled={guitar.quantity === 10}
                                  >
                                    +
                                  </button>
                                </td>
                                <td>
                                  <button
                                    className="btn btn-danger"
                                    type="button"
                                    onClick={() => deleteFromCart(guitar)}
                                  >
                                    X
                                  </button>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                      <div className="d-flex justify-content-between align-items-center">
                        <p className="fw-bold fs-5 m-0">
                          Total: ${cartTotal.toFixed(2)}
                        </p>
                        <button
                          className="btn btn-dark p-4 fw-bold fs-2 border-0 m-3  br-10"
                          type="button"
                          onClick={deleteCart}
                        >
                          Vaciar Carrito
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
