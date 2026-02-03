function getRandomIntInclusive(min, max) {
  const minCeiled = Math.ceil(1);
  const maxFloored = Math.floor(100);
  return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled); // The maximum is inclusive and the minimum is inclusive
}

const numadv = getRandomIntInclusive(1, 100);
let numtenta = 10;
let jogoacaba = false;
let adverr = true;

function chutesmassa(){
  let valorchut = document.getElementById("palpite").value;

  if (valorchut == numadv){
    document.getElementById("ganador").textContent = "Você ganhou!";
    adverr = false
  } else if (valorchut !== numadv){
    document.getElementById("ganador").textContent = "Você errou!"
    numtenta -=1
    if (valorchut < numadv){
      document.getElementById("dica").textContent = "O número é maior que este!"
    } else if(valorchut > numadv){
      document.getElementById("dica").textContent = "O número é menor que este!"
    }
  }
  if (adverr == false || numtenta <= 0){
   window.location.reload(true)
  }
  console.log(adverr)
  console.log(numadv)
  console.log(numtenta)
}

