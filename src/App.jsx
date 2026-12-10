import "./App.css";
import Header from "./components/Header";
import Guitar from "./components/Guitar";
import { db } from "./data/db";
import { useState } from "react";
import { useEffect } from "react";

function App() {
  const cartFromLocalStorage = JSON.parse(localStorage.getItem("cart")) || [];
  const [cart, setCart] = useState(cartFromLocalStorage);

  //calcular el total del carrito
  //reduce es un metodo de array que permite iterar sobre un array y acumular un valor
  //recibe dos parametros, el primero es una funcion que recibe dos parametros, el segundo es el valor inicial del acumulador
  //el primer parametro de la funcion es el acumulador, el segundo es el elemento actual del array
  //el valor inicial del acumulador es 0 se le pasa como segundo parametro de reduce

  //guardar en localStorage el carrito
  //useEffect es un hook que permite ejecutar una funcion cuando el componente se monta o cuando una variable cambia
  //recibe dos parametros, el primero es una funcion que se ejecuta cuando el componente se monta o cuando una variable cambia, el segundo es un array de dependencias, si alguna de las variables del array cambia, se ejecuta la funcion
  //si el array de dependencias esta vacio, se ejecuta la funcion solo cuando el componente se monta
  //si el array de dependencias tiene variables, se ejecuta la funcion cuando alguna de las variables cambia

  function saveCartToLocalStorage() {
    localStorage.setItem("cart", JSON.stringify(cart));
    //JSON.stringify convierte un objeto en una cadena de texto para poder guardarlo en localStorage
    //localStorage.setItem guarda un valor en localStorage, recibe dos parametros, el primero es la clave, el segundo es el valor
  }
  function loadCartFromLocalStorage() {
    const savedCart = localStorage.getItem("cart");
    //setCart es una funcion que actualiza el estado del carrito, recibe un parametro, el nuevo valor del carrito
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }

  useEffect(() => {
    loadCartFromLocalStorage();
  }, []); // solo se ejecuta cuando el componente se monta

  useEffect(() => {
    saveCartToLocalStorage();
  }, [cart]); // cada vez que el carrito cambie, se guardara en localStorage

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
