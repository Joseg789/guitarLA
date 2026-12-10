function Guitar({ guitar, cart, setCart }) {
  //las props son

  const handleClick = (guitar) => {
    //añadir al carrito

    const itemExist = cart.findIndex((item) => item.id === guitar.id);
    if (itemExist < 0) {
      guitar.quantity = 1;
      setCart([...cart, guitar]);
    } else {
      const updatedCart = [...cart];
      updatedCart[itemExist].quantity++;
      setCart(updatedCart);
    }
  };
  return (
    <>
      <div className="col-md-6 col-lg-4 my-4 row align-items-center guitar p-3 br-10 shadow-xl  ">
        <div className="col-4">
          <img
            className="img-fluid"
            src={`/img/${guitar.image}.jpg`}
            alt="imagen guitarra"
          />
        </div>
        <div className="col-8">
          <h3 className="text-black fs-4 fw-bold text-uppercase">
            {guitar.name}
          </h3>
          <p>{guitar.description}</p>
          <p className="fw-black text-primary fs-3">${guitar.price}</p>
          <button
            type="button"
            className="btn btn-dark w-100"
            onClick={() => handleClick(guitar)}
          >
            Agregar al Carrito
          </button>
        </div>
      </div>
    </>
  );
}

export default Guitar;
