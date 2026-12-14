export const initialState = {
    cart: [],
    cartLength:0,
    deliveryCharges: 150,
    platformCharges: 10,
    discountPercentage: 5
}


function cartReducer(state, action) {
    switch (action.type) {
        case "ADD_TO_CART":
            console.log("ADD PRODUCT TO CART")
            console.log(action.payload)
            const existingIndex = state.cart.findIndex(p => p.prodId === action.payload.prodId)
            // If product is NOT in cart, add it with quantity 1
            if (existingIndex === -1) {
                console.log(state.cart)
                
                const updatedCart = [...state.cart, { ...action.payload, quantity: 1 }]
                console.log(updatedCart, "new")
                let cartLength = updatedCart.length
                
                return {...state, cart:updatedCart, cartLength:cartLength}
            }

            // If product IS in cart, create a new array with updated quantity
            const updatedCart = state.cart.map((item, index) =>
                index === existingIndex
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            );
            console.log(updatedCart,"quantity update")
            return {
                ...state,
                cart: updatedCart,
            };

        case "INCREASE_QUANTITY":
            console.log("===============",action.payload)
            const existingIndex1 = state.cart.findIndex(p => p.prodId === action.payload)
            console.log(existingIndex1)
            const updatedCart1 = state.cart.map((item, index) =>
                index === existingIndex1
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            );
            return {
        ...state,
        cart: updatedCart1,
        cartLength: updatedCart1.length
    };


        case "DESCRESE_QUANTITY":
            console.log(action.payload)
            const existingIndex2 = state.cart.findIndex(p => p.prodId === action.payload)
            let updatedCart2
            console.log("&&&&&&&&&&&&&",state.cart[existingIndex2].quantity)
            if (state.cart[existingIndex2].quantity === 1) {
                updatedCart2 = state.cart.filter(
                        item => item.prodId !== action.payload
                         );
            } else {
                updatedCart2 = state.cart.map((item, index) =>
                    index === existingIndex2
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
        );
    }
            console.log(updatedCart2,"quantity update")
                 let cartLength2 = updatedCart2.length

            return {
                ...state,
                cart: updatedCart2,cartLength:cartLength2
            };

        case "REMOVE_PRODUCT":
            console.log(action.payload)
            const existingIndex3 = state.cart.findIndex(p => p.prodId === action.payload)
            const updatedCart3 = state.cart.splice(existingIndex3,1)
             let cartLength3 = updatedCart3.length

            return {
                ...state,
                cart: updatedCart3,cartLength:cartLength3
            };
        case "CLEAR_CART":
                return {
                ...state,
                cart: [],cartLength:0
            };

        default:
            state

    }
}

export default cartReducer