import { useState } from "react";

function App() {
  const products = [
      { name: 'Mela', price: 0.5 },
      { name: 'Pane', price: 1.2 },
      { name: 'Latte', price: 1.0 },
      { name: 'Pasta', price: 0.7 },
    ];

    const [addedProducts, setAddedproducts] = useState([]);

    const updateProductQuantity = (name, quantity) => {
      setAddedproducts(curr => curr.map(prodotto => prodotto.name === name ? {...prodotto, quantity} : prodotto));
    }

    const addToCart = product => {
      const addedProduct = addedProducts.find(prodotto => prodotto.name === product.name);
      if(addedProduct){
        updateProductQuantity(addedProduct.name, addedProduct.quantity + 1);
        return;
      }
      setAddedproducts(curr => [...curr, {
        ...product,
        quantity: 1
      }]);
    }

    const removeFromCart = product => {
      setAddedproducts(curr => curr.filter(prodotto => prodotto.name !== product.name))
    }

    const total = addedProducts.reduce((acc, prodotto) => acc + (prodotto.price * prodotto.quantity), 0);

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
              <button onClick={() => removeFromCart(prodotto)}>Rimuovi dal carrello</button>
            </li>
          ))}
        </ul>
        <h4>Da Pagare: {total} €</h4>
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

//   Milestone 3: Modificare il carrello
//  Al click successivo del bottone "Aggiungi al carrello", se il prodotto è già presente:
//  Usa una funzione updateProductQuantity per incrementare la proprietà quantity del prodotto esistente.
//  Per ogni prodotto nel carrello, aggiungi un bottone "Rimuovi dal carrello":
//  Al click, usa una funzione removeFromCart per rimuovere il prodotto dal carrello.
//  Sotto alla lista del carrello, mostra il totale da pagare:
//  Calcola il totale moltiplicando il prezzo per la quantità di ogni prodotto e somma tutti i risultati.
//  Obiettivo: Gestire l’aggiunta, la rimozione e il calcolo del totale del carrello in modo dinamico.