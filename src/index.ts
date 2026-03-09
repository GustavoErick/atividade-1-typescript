import { Category } from "./model/category.model.js"
import { Product } from "./model/product.model.js"
import { Cart } from "./model/cart.model.js"

const category =  new Category(1, 'Perfumaria')
const product = new Product(1, 'Essencial Sentir', 110, category)
const product2 = new Product(2, 'ZAAD Expedition', 270, category)
const cart = new Cart()

cart.addItem(product, 2)
cart.addItem(product, 3)
cart.addItem(product2, 1)

console.log('Carrinho:\n', cart.cartItems)
console.log('Quantidade de itens:', cart.getTotalItems())
console.log('Valor total dos produtos:', cart.getFinalPrice())