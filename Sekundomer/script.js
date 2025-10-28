const startwatch = document.querySelector('.btn1'),
    stopwatch = document.querySelector('.btn2'),
    resetwatch = document.querySelector('.btn3'),
    agebtn = document.querySelector(".agebtn"),
    text = document.querySelector('.text')
    
    

function Stopwatch () {
  let running=false, startTime , endTime , duration=0

  const stoptime = document.querySelector('.stoptime'),
  nick = document.querySelector('.title')

  this.start = function () {
    try{
      if(running){
        nick.textContent = 'Start is already clicked'
      }
      else{
        running = true
        startTime = new Date().getTime()
        nick.textContent = 'Started'
        duration = 0
      }
    }
    catch(err){
      text.textContent = err
    }
  }

  let interval = setInterval(()=>{
    if(running){
      this.runTime = new Date().getTime()
      stoptime.textContent = duration
      duration = (this.runTime - startTime)/1000
    }
    },30)

  this.stop = function() {
    try{
      if(!running){throw "Stopwatch is stopped ."}

      running = false
      endTime = new Date().getTime()
      nick.textContent = 'Stopped'
      duration = (endTime - startTime)/1000
      stoptime.textContent = duration
    }
    catch(err){
      nick.textContent = err
    }
  }

  this.reset = function () {
    nick.textContent = 'Click Start !'
    stoptime.textContent = 0
  }
  this.clock = function() {
    const hour = document.querySelector('.hour'),
          minute = document.querySelector('.minute'),
          second = document.querySelector('.second')
  
    this.hour = new Date().getHours()
    this.minute = new Date().getMinutes()
    this.second = new Date().getSeconds()
    
    hour.textContent = this.hour
    minute.textContent = this.minute
    second.textContent = this.second
  }
}

//Stopwatch
const sw = new Stopwatch()

startwatch.addEventListener('click' , sw.start)
stopwatch.addEventListener('click' , sw.stop)
resetwatch.addEventListener('click' , sw.reset)

// Clock
const clock = setInterval(sw.clock,1000)