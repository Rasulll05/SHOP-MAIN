import { products } from './data.js'

function showProducts () {
      products.forEach(prod => {
        const card = document.createElement('article')
        card.Classname = 'card'
        const prodTop = document.createElement('div')
        prodTop.Classname = 'prod-top'
        const prodMid = document.createElement('div')
        prodMid.className = 'prod-mid'
        const prodBottom = document.createElement('div')
        prodBottom.className = 'prod-bottom'
        const img = document.createElement('p')

        const prodName = document.createElement('button')
        prodName.className= 'prod-name'
        const prodPrice = documentElement('p')
        prodPrice.className = 'prod-price'
        const addBtn = document.createElement('button')
        addBtn.className = 'prod-add-cart'
        addBtn.addEventListener('click',event => {
            
        })

        img.src = prod.image
        prodName.textContent = prod.name + ''
        prodPrice.textContent = 'добавить в корзину'

        prodBottom.append(addBtn)
        prodMid.append(prodName,prodPrice)
        prodTop.append(img)
        card.append(prodTop, prodMid, prodBottom)
        document.querySelector('.products').append(card)
      })
}

function main() {
    showProducts()
} 
main()