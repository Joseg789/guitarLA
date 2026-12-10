import "./App.css";
import Header from "./components/Header";
import Guitar from "./components/Guitar";
import { db } from "./data/db";
import { useState } from "react";

function App() {
  const [cart, setCart] = useState([]);

  const isEmpty = cart.length === 0;
  //calcular el total del carrito
  //reduce es un metodo de array que permite iterar sobre un array y acumular un valor
  //recibe dos parametros, el primero es una funcion que recibe dos parametros, el segundo es el valor inicial del acumulador
  //el primer parametro de la funcion es el acumulador, el segundo es el elemento actual del array
  //el valor inicial del acumulador es 0 se le pasa como segundo parametro de reduce

  return (
    <>
      <Header cart={cart} setCart={setCart} />
      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">
          {
            //iterando la data para renderizarla
            db.map((guitar) => (
              <Guitar
                guitar={guitar}
                key={guitar.id}
                cart={cart}
                setCart={setCart}
              />
            ))
          }
        </div>
      </main>

      <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
          <p className="text-white text-center fs-4 mt-4 m-md-0">
            GuitarLA - Todos los derechos Reservados
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
