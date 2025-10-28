const btn = document.querySelector('.find'),
      input = document.querySelector('.input');

btn.addEventListener('click' , () => {
  if(input.classList.contains('checkinput'))
    input.classList.remove('checkinput')
  else
  input.classList.add('checkinput')
})