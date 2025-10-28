const elrow = document.querySelector('.row')
const elbtn = document.querySelector('.btn')


elbtn.addEventListener('click', ()=> {
  let note = document.createElement('textarea')
  note.classList.add('textbox') 
  elrow.prepend(note)
  note.addEventListener('dblclick', (evt) => {
    elrow.removeChild(evt.target)
  })
});

