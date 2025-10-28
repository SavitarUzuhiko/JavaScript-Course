let form = document.querySelector('form'),  
    input = document.querySelector('input'),
    ul = document.querySelector('ul')


  form.addEventListener('submit' , (evt) => {
    evt.preventDefault()
    
    let li = document.createElement('li'),
        title = document.createElement('span'),
        setting = document.createElement('span'),
        check = document.createElement('i'),
        trash = document.createElement('i')
  
    ul.appendChild(li)
    li.appendChild(title)
    title.classList.add('title')
    title.textContent = input.value
    li.appendChild(check)
    check.className = 'fa-solid fa-square-check check'
    li.appendChild(trash)
    trash.className = 'fa-solid fa-trash trash'
    
    li.addEventListener('click' , (evt) => {
      if(evt.target.classList.contains('fa-trash')){
        ul.removeChild(evt.target.parentNode)
      }
      else if(evt.target.classList.contains('fa-square-check')){
        if(check.classList.contains('checked')){
          title.classList.remove('line')
          check.classList.remove('checked')
        }
        else{
          check.classList.add('checked')
          title.classList.add('line')
        }
      }
    } )

    input.value = ''
    
  })