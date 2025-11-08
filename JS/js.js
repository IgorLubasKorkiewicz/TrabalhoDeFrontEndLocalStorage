function ativar()
      { 
const root = document.documentElement;
let Mauro = Math.trunc(Math.random()*2);
// Mauro = 1;
if (Mauro == 0)
      {
 root.style.setProperty('--global-text-family','"Yarndings 20", system-ui')
      }

      if (Mauro == 1){

            linkElement.rel = 'stylesheet';
linkElement.href = '../CSS/cssmacabro.css';
document.head.appendChild(linkElement);

            document.querySelector("body").innerHTML = 
            `<main class ='flexbox' > <h1 class = 'titulo'>Você não deveria ter feito isso.</h1>
            <br>
            <h2 class = 'titulo'>Eu estou aqui, olhe para trás.</h2>
            </main>
            `
      }
      }


    //<link rel="stylesheet" href="../CSS/cssmacabro.css">
    //<link rel="stylesheet" href="../CSS/css.css" id = 'myCssLink'></link>