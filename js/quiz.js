
const pergunta=document.getElementById('pergunta');
pergunta.textContent='Quantos espermatozoides surgem ao final da meiose?';

function responder(valor){
const resultado=document.getElementById('resultado');
resultado.textContent = valor==='4' ? 'Correto!' : 'Resposta incorreta.';
}
