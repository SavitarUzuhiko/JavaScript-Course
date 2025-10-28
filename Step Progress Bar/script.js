const left = document.querySelector('.left'),
      right = document.querySelector('.right'),
      step = document.querySelectorAll('.step'),
      line = document.querySelectorAll('.topline'),
      icon = document.querySelectorAll('.fa-solid'),
      titles = document.querySelectorAll('.title'),
      stepArray = [],
      lineArray = [],
      iconArray = [],
      titleArray = []


step.forEach(element => {
  stepArray.push(element)
});
line.forEach(element => {
  lineArray.push(element)
});
icon.forEach(element => {
  iconArray.push(element)
});
titles.forEach(element => {
  titleArray.push(element)
});

 i = 0



right.addEventListener('click' , () => {
  lineArray[i].classList.add('checkline')
  setTimeout(function light() {
    stepArray[i].classList.add('checked')
    iconArray[i].className = `fa-solid fa-check`
    if(i === titleArray.length-1){
      titleArray[i].innerHTML = `Final`
    }else{
      titleArray[i].innerHTML = `${i} step`
    }
  },440)
  i+=1
  if(i === titleArray.length-1){
    right.classList.remove('checkbtn')
  }
  if(i > 0){
    left.classList.add('checkbtn')
  }
})

left.addEventListener('click' , () => {
  iconArray[i].className = `fa-solid fa-x`
  titleArray[i].innerHTML = ``
  i-=1
  if(i < titleArray.length-1){
    right.classList.add('checkbtn')
  }
  if(i<1){
    left.classList.remove('checkbtn')
  }
  lineArray[i].classList.remove('checkline')
  stepArray[i+1].classList.remove('checked')
})
console.log(i);


