import { useState } from "react";

function App() {
  const products = [
      { name: 'Mela', price: 0.5 },
      { name: 'Pane', price: 1.2 },
      { name: 'Latte', price: 1.0 },
      { name: 'Pasta', price: 0.7 },
    ];

    const [addedProducts, setAddedproducts] = useState([]);

    const addToCart = product => {
      const isProductAdded = addedProducts.some(prodotto => prodotto.name === product.name);
      if(isProductAdded){
        return;
      }
      setAddedproducts(curr => [...curr, {
        ...product,
        quantity: 1
      }]);
    }

  return (
    <>
      <h2>Lista prodotti</h2>
      <ul>
        {products.map((prodotto, index) => (
          <li key={index}>
            <p>{prodotto.name} {prodotto.price}</p>
            <button onClick={() => addToCart(prodotto)}>Aggiungi al carrello</button>
          </li>
        ))}
      </ul>
      {addedProducts.length > 0 && (<>
        <h3>Prodotti nel carrello</h3>
        <ul>
          {addedProducts.map((prodotto, index) => (
            <li key={index}>
              <p>{prodotto.quantity} x {prodotto.name} {prodotto.price}</p>
            </li>
          ))}
        </ul>
      </>)}
    </>
  )
}

export default App


//   Milestone 1: Mostrare la lista dei prodotti
//  1. Parti dall’array products fornito:

//  Crea un componente che mostra la lista dei prodotti.
//  Per ogni prodotto, mostra:
//  Nome
//  Prezzo
//  Obiettivo: Vedere un elenco leggibile di tutti i prodotti con nome e prezzo.

//   Milestone 2: Aggiungere prodotti al carrello
//  Aggiungi uno stato locale addedProducts (inizialmente un array vuoto) per rappresentare i prodotti nel carrello.
//  Per ogni prodotto della lista, aggiungi un bottone "Aggiungi al carrello":
//  Al click del bottone, usa una funzione addToCart per:
//  Aggiungere il prodotto al carrello se non è già presente, con una proprietà quantity = 1.
//  Se il prodotto è già nel carrello, ignora l’azione.
//  Sotto alla lista dei prodotti, mostra una lista dei prodotti nel carrello se addedProducts contiene almeno un elemento.
//  Per ogni prodotto nel carrello, mostra:
//  Nome
//  Prezzo
//  Quantità
//  Obiettivo: L’utente può aggiungere prodotti al carrello e vedere una lista dei prodotti aggiunti.