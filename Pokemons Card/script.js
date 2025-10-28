const form = document.querySelector('form')
const img = document.querySelector('img')
const button = document.querySelector('button')
const attack = document.querySelector('.attack')
const defense = document.querySelector('.defense')
const speed = document.querySelector('.speed')
const health = document.querySelector('.health')
const pokemonname = document.querySelector('h1')
const type = document.querySelector('.type')
const background = document.querySelector('.halfCircle')


class Pokemons {
  type(number){
    fetch(`https://pokeapi.co/api/v2/pokemon/${number}`)
    .then(response => {
      type.innerHTML = '',
      response.json()
      .then(data => 
        data.types.forEach(element => {
          const title = document.createElement('span')
          title.classList.add('title')
          title.innerHTML = element.type.name
          title.style.backgroundColor = `rgb(${number},${number},0)`
          type.appendChild(title)
        }),
        
      )
    }
  )
  .catch(err => console.log(err))
  this.health(number)
}
health(number){
  fetch(`https://pokeapi.co/api/v2/pokemon/${number}`)
  .then(response => {
    response.json()
    .then(data => 
      health.innerHTML = data.stats[0].base_stat
    )
  }) 
  .catch(err => console.log(err))
  this.picture(number)
}
picture(number){
  fetch(`https://pokeapi.co/api/v2/pokemon/${number}`)
  .then(response => {
    response.json()
    .then(data => 
      img.src = data.sprites.other.dream_world.front_default
    )
  }) 
  .catch(err => console.log(err))
  this.names(number)
}
names(number){
  fetch(`https://pokeapi.co/api/v2/pokemon/${number}`)
  .then(response => {
    response.json()
    .then(data => 
      pokemonname.innerHTML = data.name
    )
  }) 
  .catch(err => console.log(err))
  this.attack(number)
  }
  attack(number){
    fetch(`https://pokeapi.co/api/v2/pokemon/${number}`)
    .then(response => {
      response.json()
      .then(data => 
        attack.innerHTML = data.stats[1].base_stat
      )
    }) 
    .catch(err => console.log(err))
    this.speed(number)
  }
  speed(number){
    fetch(`https://pokeapi.co/api/v2/pokemon/${number}`)
    .then(response => {
      response.json()
      .then(data => 
        speed.innerHTML = data.stats[5].base_stat
      )
    }) 
    .catch(err => console.log(err))
    this.defense(number)
  }
  defense(number){
    fetch(`https://pokeapi.co/api/v2/pokemon/${number}`)
    .then(response => {
      response.json()
      .then(data => 
        defense.innerHTML = data.stats[2].base_stat
      )
    }) 
    .catch(err => console.log(err))
  }
}

const p = new Pokemons

const handleForm = (evt) => {
  evt.preventDefault()
  
  let random = Math.floor(Math.random()*150)+1
  console.log(random);
  p.type(random)
  pokemonname.style.textTransform = "Capitalize"
  background.style.backgroundColor = `rgb(${random},${random},0)`
  const title = document.querySelector('.title')
  
}

form.addEventListener('submit' , handleForm)

// const typeColor = {
//   bug: "#26de81",
//   dragon: "#ffeaa7",
//   electric: "#fed330",
//   fairy: "#FF0069",
//   fighting: "#30336b",
//   fire: "#f0932b",
//   flying: "#81ecec",
//   grass: "#00b894",
//   ground: "#EFB549",
//   ghost: "#a55eea",
//   ice: "#74b9ff",
//   normal: "#95afc0",
//   poison: "#6c5ce7",
//   psychic: "#a29bfe",
//   rock: "#2d3436",
//   water: "#0190FF",
// };
// const url = " https://pokeapi.co/api/v2/pokemon/";
// const card = document.getElementById("card");
// const btn = document.getElementById("btn");

// let getPokeData = () => {
//   // Generate a random number between 1 and 150
//   let id = Math.floor(Math.random() * 150) + 1;
//   // Combine the pokeapi url with pokemon id
//   const finalUrl = url + id;
//   // Fetch generated URL
//   fetch(finalUrl)
//     .then((response) => response.json())
//     .then((data) => {
//       generateCard(data);
//     });
// };

// //Generate Card

// let generateCard = (data) => {
//   // Get necessary data and assign it to variables
//   console.log(data);
//   const hp = data.stats[0].base_stat;
//   const imgSrc = data.sprites.other.dream_world.front_default;
//   const pokeName = data.name[0].toUpperCase() + data.name.slice(1);
//   const statAttack = data.stats[1].base_stat;
//   const statDefense = data.stats[2].base_stat;
//   const statSpeed = data.stats[5].base_stat;

//   // Set themeColor based on pokemon type
//   const themeColor = typeColor[data.types[0].type.name];
//   console.log(themeColor);
//   card.innerHTML = `
//         <p class="hp">
//           <span>HP</span>
//             ${hp}
//         </p>
//         <img src=${imgSrc} />
//         <h2 class="poke-name">${pokeName}</h2>
//         <div class="types">
         
//         </div>
//         <div class="stats">
//           <div>
//             <h3>${statAttack}</h3>
//             <p>Attack</p>
//           </div>
//           <div>
//             <h3>${statDefense}</h3>
//             <p>Defense</p>
//           </div>
//           <div>
//             <h3>${statSpeed}</h3>
//             <p>Speed</p>
//           </div>
//         </div>
//   `;
//   appendTypes(data.types);
//   styleCard(themeColor);
// };
// let appendTypes = (types) => {
//   types.forEach((item) => {
//     let span = document.createElement("SPAN");
//     span.textContent = item.type.name;
//     document.querySelector(".types").appendChild(span);
//   });
// };
// let styleCard = (color) => {
//   card.style.background = `radial-gradient(circle at 50% 0%, ${color} 36%, #ffffff 36%)`;
//   card.querySelectorAll(".types span").forEach((typeColor) => {
//     typeColor.style.backgroundColor = color;
//   });
// };

// btn.addEventListener("click", getPokeData);
// window.addEventListener("load", getPokeData);
