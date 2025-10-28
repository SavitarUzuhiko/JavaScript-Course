async function makeRequest(name) {
  const APIkey = `43b81d5add69f27960a885e72473c42b`
  const Url = `https://api.openweathermap.org/data/2.5/weather`
  try{
    const response = await fetch(`${Url}?q=${name}&units=metric&appid=${APIkey}`)

          if(!response.ok){
            throw new "Ma'lumot topilmadi"
          }
          
          const data = await response.json()
          
            degree.innerHTML = `${Math.ceil(data.main.temp)}&deg`
            city.innerHTML = `${data.name}`
  }
  catch(error){console.log(error)}

  input.value = ''
}

const form = document.querySelector('form')
const input = document.querySelector('input')
const button = document.querySelector('button')
const city = document.querySelector('.city')
const degree = document.querySelector('.degree')

const handleForm = (evt) => {
  evt.preventDefault()
  makeRequest(input.value)
}

form.addEventListener('submit' , handleForm)