let input = document.querySelector('input'),
    push = document.querySelector('.push'),
    pop = document.querySelector('.pop'),
    peek = document.querySelector('.peek'),
    form = document.querySelector('form'),
    bigBox = document.querySelector('.bigbox'),
    popDisplay = document.querySelector('.popdisplay'),
    peekDisplay = document.querySelector('.peekdisplay')

const _items = new WeakMap()

class Stack {
  constructor(evt){
    _items.set(this, [])
  }
  appendItems(){
    bigBox.innerHTML = ''
    _items.get(this).forEach(item => {
      let newBox = document.createElement('div')
      newBox.classList.add('title')
      newBox.innerHTML = item
      bigBox.appendChild(newBox)
    });
  }
  push(value){
    _items.get(this).push(value)

    this.appendItems()
    popDisplay.innerHTML = ''
    peekDisplay.innerHTML = ''

    input.value = ''
  }
  pop(){
    const items = _items.get(this)

    if(items.length === 0)
      throw 'Stack is Empty.'
    
    popDisplay.innerHTML = items.pop()
    peekDisplay.innerHTML = ''
    this.appendItems()
    
  }
  peek(){
    const items = _items.get(this)

    peekDisplay.innerHTML = items[items.length - 1]
    popDisplay.innerHTML = ''
  }
  get count(){
    return _items.get(this).length
  }
}

const s = new Stack()

const handleForm = evt => {
  evt.preventDefault()

  let value = input.value.trim()

  s.push(value)
}

form.addEventListener('submit' , handleForm)
pop.addEventListener('click' , () => s.pop())
peek.addEventListener('click' , () => s.peek())
