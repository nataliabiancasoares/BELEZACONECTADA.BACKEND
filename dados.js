export function salvarUsuario(usuario){
let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

usuarios.push(usuario);

localStorage.setItem("usuarios", JSON.stringify(usuarios));
}

export function salvarAvaliacao(avaliacao){
let avaliacoes = JSON.parse(localStorage.getItem("avaliacoes")) || [];

avaliacoes.push(avaliacao);

localStorage.setItem("avaliacoes", JSON.stringify(avaliacoes));
}
