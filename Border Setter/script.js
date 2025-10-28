const topLeft = document.querySelector('#topLeft')
const topRight = document.querySelector('#topRight')
const bottomLeft = document.querySelector('#bottomLeft')
const bottomRight = document.querySelector('#bottomRight')
const box = document.querySelector('.middlebox')
const clear = document.querySelector('#clear')

class BorderSetter {
  tl(){
    box.style.borderTopLeftRadius = `${topLeft.value}px`
  }
  tr(){
    box.style.borderTopRightRadius = `${topRight.value}px`
  }
  bl(){
    box.style.borderBottomLeftRadius = `${bottomLeft.value}px`
  }
  br(){
    box.style.borderBottomRightRadius = `${bottomRight.value}px`
  }
  cleaning(){
    topLeft.value = ''
    topRight.value = ''
    bottomLeft.value = ''
    bottomRight.value = ''
    box.style.borderRadius = ''
  }
}
const bs = new BorderSetter()

topLeft.addEventListener('input',bs.tl)
topRight.addEventListener('input',bs.tr)
bottomLeft.addEventListener('input',bs.bl)
bottomRight.addEventListener('input',bs.br)
clear.addEventListener('click',bs.cleaning)