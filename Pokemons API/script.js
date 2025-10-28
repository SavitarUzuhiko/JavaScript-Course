
function makeRequest(name) {
    fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
      .then(response => {
        if(!response.ok)
          console.log("Xatolik");
          text.innerHTML = 'Xatolik'

        response.json()
        .then(data => {
          pic.src = data.sprites.front_default
          text.innerHTML = ''
        })
      })

      .catch(error => {
        text.innerHTML = error
      })
  }
  const form = document.querySelector('.form')
  const input = document.querySelector('.input')
  const pic = document.querySelector('.pic')
  const text = document.querySelector('.text')

  const handleForm = (evt) => {
    evt.preventDefault()
    text.innerHTML = "Kutib turing ..."
    let val = input.value
    makeRequest(val)
    pic.style.display = 'block'
}
form.addEventListener('submit' , handleForm)