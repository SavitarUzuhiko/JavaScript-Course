const naruto = (num) => {
  fetch(`https://narutodb.xyz/api/tailed-beast/num`)
  .then(response => response.json().then(data =>
    console.log(data)
  )
)
}


const form = document.querySelector('form')
const input = document.querySelector('input')
const button = document.querySelector('button')
const text = document.querySelector('.text')
const img = document.querySelector('.img')
const names = []

const handleForm = (evt) => {
  evt.preventDefault()

  naruto(random)

  img.style.display = 'block'
  
  console.log(random);
  let random = Math.floor(Math.random() *10)+1
  
}

form.addEventListener('submit' , handleForm)