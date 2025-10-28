let ul = document.querySelector('.tasks')


const addTask = () => {
	if(document.querySelector('.task').value != ''){
		let task = document.querySelector('.task').value
	
	let li = document.createElement('li')
	ul.appendChild(li)
	li.className = 'eachTask'

	let span = document.createElement('p')
	span.textContent = task;
	li.appendChild(span)

	

	

	let del = document.createElement('i')
	li.appendChild(del)
	del.className = "fa-solid fa-square-check toDelete"
	
	let anotherSpan = document.createElement('span')
	li.appendChild(anotherSpan)
	anotherSpan.textContent = '+'
	anotherSpan.className = 'thatSpan'

	document.querySelector('.task').value = ''
	}else{
		alert('enter a task first then add')
	}
}

ul.addEventListener('click', (e) => {
	if(e.target.tagName == "I"){
		let li = e.target.parentElement
		if(li.className != 'makeRed'){
			
			li.className = 'makeRed'
		}else{
			
			li.className = ''
		}
	}else if(e.target.tagName === "SPAN"){
		e.target.parentElement.remove()
	}
})

