import { useState, useReducer } from "react";

export default function Cart () {
    const products = [
      { name: 'Mela', price: 0.5 },
      { name: 'Pane', price: 1.2 },
      { name: 'Latte', price: 1.0 },
      { name: 'Pasta', price: 0.7 },
      { name: 'Cola', price: 0.8 },
      { name: 'Acqua', price: 0.3 },
    ];

    // const [cart, setCart] = useState([]);

    const cartInitialData = [];

    const [cart, dispatchCart] = useReducer(cartReducer, cartInitialData);

    function cartReducer(cart, action) {
      switch (action.type) {
        case 'ADD_ITEM':{
            let product = action.payload;

            if (!cart.some(p => p.name === product.name)) {
                return [...cart, {...product, quantity: 1}];
            }
            else {
                return cart.map(p => p.name === product.name ? {...p, quantity: p.quantity +1} : p);
            };
        };

        case 'REMOVE_ITEM':{
            const product = action.payload;
            return cart.filter(p => p.name !== product.name);
        };

        case 'UPDATE_QUANTITY':{
            const {product, quantity} = action.payload;

            if(quantity < 1 || isNaN(quantity)) {
                return cart;
            }

            return cart.map(p => p.name === product.name ? { ...p, quantity } : p);
        };
          
        default:
          return cart;
      };
    };

    // const updateQuantity = (product, quantity) => {
    //   setCart(cart.map(p => {
    //     if (p.name === product.name) {
    //       if (quantity !== undefined) {
    //         if (quantity < 1 || isNaN(quantity)) return p;
    //         return { ...p, quantity };
    //       } else {
    //         return { ...p, quantity: p.quantity + 1 };
    //       }
    //     }
    //     return p;
    //   }));
    // };

    // const addToCart = (product) => {
    //     if (!cart.some(p => p.name === product.name)) setCart([...cart, {...product, quantity: 1}]);
    //     else updateQuantity(product);
    // };

    // const deleteToCart = (product) => {
    //     setCart(cart.filter((p) => p.name !== product.name));
    // };

    return (
        <>
            <h1>Prodotti</h1>
                <ul>
                    {products.map((p, i) => (
                        <div className="card" key={i}>
                            <h3>Nome: {p.name}</h3>
                            <p><strong>Prezzo:</strong> {p.price.toFixed(2)}€</p>
                            <button onClick={() => dispatchCart({type: 'ADD_ITEM', payload: p})}>Aggiungi al carrello</button>
                        </div>
                    ))}
                </ul>
                <hr />
            <h1>Carrello</h1>
            {cart.length > 0 ?
            <>
            <ul>
                {cart.map((cp, i) => (
                    <div className="card" key={i}>
                            <h3>Nome: {cp.name}</h3>
                            <p><strong>Quantità:</strong>
                                <input type="number"
                                className="input-quantity" 
                                value={cp.quantity}
                                onChange={(e) => dispatchCart({type: 'UPDATE_QUANTITY', payload: { product: cp, quantity: parseInt(e.target.value) }})}/>
                            </p>
                            <p><strong>Prezzo:</strong> {(cp.quantity * cp.price).toFixed(2)}€</p>         
                            <button onClick={() => dispatchCart({type: 'REMOVE_ITEM', payload: cp})}>Elimina</button>
                        </div>
                ))}
            </ul>
            <h1>Totale: {cart.reduce((acc, curr) => (acc + (curr.price * curr.quantity)), 0).toFixed(2)}€</h1>
            </>
            : <h2>Carrello vuoto...</h2>
            }
        </>
    );
};