const tbody = document.querySelector('tbody'),
      fname = document.querySelector('.fname'),
      lname = document.querySelector('.lname'),
      ages = document.querySelector('.age')


let count = 3
const bigData = []

function go(){
  const tr = document.createElement('tr')
  tbody.appendChild(tr)
  
  tr.innerHTML = `
  <tr>
  <th scope="row">${count}</th>
  <td>${fname.value}</td>
  <td>${lname.value}</td>
  <td>${ages.value}</td>
  </tr>
  `
  const data = []
  data.push(fname.value , lname.value , ages.value)
  count++
  bigData.push(data)

  console.log(data);
  console.log(bigData);

  fname.value = ''
  lname.value = ''
  ages.value = ''
}

