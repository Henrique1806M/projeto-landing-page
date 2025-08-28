var Leonardo = window.document.getElementById("Leonardo")
var Samantha = window.document.getElementById("Samantha")
var Bruna = window.document.getElementById("Bruna")
var Seta = window.document.getElementById("seta")
var seta2 = window.document.getElementsById("seta2")

function RolarParaDireita() {
    Leonardo.style ="display:none"
    Bruna.style ="display:flex"
    Seta.style = "opacity: 0"
}

function RolarParaEsquerda() {
    Leonardo.style = "display:flex"
    Bruna.style = "display:none"
    Seta.style ="display:flex"
    seta2.style = "opacity: 0"
}
