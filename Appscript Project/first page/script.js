const form = document.querySelector('form'),
      loader = document.querySelector('.loader'),
      next = document.querySelector('.next'),
      firstPage = document.querySelector('.firstPage'),
      secondPage = document.querySelector('.secondPage'),
      table = document.querySelector('.table'),
      previous = document.querySelector('.previous'),
      add = document.querySelector('.add'),
      request = document.querySelector('.request')

function toggles(){
  firstPage.classList.toggle('none')
  secondPage.classList.toggle('none')
  add.classList.toggle('none')
  previous.classList.toggle('none')
  next.classList.toggle('none')
  table.classList.toggle('none')
  request.classList.toggle('none')
}
next.addEventListener('click' , (evt) => {
  evt.preventDefault()
  toggles()
})
previous.addEventListener('click' , (evt) => {
  evt.preventDefault()
  toggles()
})

// request.addEventListener('click' ,(evt) => {
//   evt.preventDefault()

//   const name = document.getElementById('name').value,
//         surname = document.getElementById('surname').value,
//         fathername = document.getElementById('fathername').value,
//         date_birth = document.getElementById('date_birth').value,
//         region = document.getElementById('region').value,
//         nationality = document.getElementById('nationality').value,
//         information = document.getElementById('information').value,
//         faculty = document.getElementById('faculty').value,
//         direction = document.getElementById('direction').value,
//         year_work = document.getElementById('year_work').value,
//         date_work = document.getElementById('date_work').value,
//         day_work = document.getElementById('day_work').value,
//         award = document.getElementById('award').value,
//         name_work = document.getElementById('name_work').value
        

//         console.log(
//           name,
//           surname,
//           fathername,
//           date_birth,
//           region,
//           nationality,
//           information,
//           faculty,
//           direction,
//           year_work,
//           date_work,
//           day_work,
//           award,
//           name_work
//         );
        

//         google.script.run
//         .withSuccessHandler(function(response) {
//           alert(response);
//           // loader.style.display = 'none';
//         })
//         .withFailureHandler(function(error) {
//           alert('Shartnoma tayyorlashda xatolik yuz berdi: ' + error);
//           // loader.style.display = 'none';
//         })
//         .createAgreement({
//           name : name,
//           surname : surname,
//           fathername : fathername
//         });
// })
form.addEventListener("submit", function(event) {
  event.preventDefault();
  var formData = new FormData(this);
  var submitButton = document.getElementById("request");
  // var loader = document.getElementById("loader");
  // submitButton.disabled = true; 
  // loader.style.display = "block"; 
  fetch("https://script.google.com/macros/s/AKfycbzQ5LH9-sfdz0aBeCrLKX1HIvlfhE8fgLxN1ksLBvRQ2xewJ4WJpRMPNhGJM0TXNU7E/exec", {
      method: "POST",
      body: formData
  })
  .then(response => {
      if (!response.ok) {
          throw new Error("Network response was not ok");
      }
  })
  .catch(error => {
      console.error("Error:", error);
  })
  .finally(() => {
      // submitButton.disabled = false; 
      // loader.style.display = "none"; 
  });
});