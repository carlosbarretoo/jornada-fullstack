import { modulos, totalHoras, filtrarModulos } from "./modulos.js";

const lista = document.querySelector("#lista-modulos");
const filtro = document.querySelector("#filtro");
const resultado = document.querySelector("#resultado");

document.querySelector("#total-modulos").textContent = modulos.length;
document.querySelector("#total-horas").textContent = `${totalHoras()}h`;

function renderizar(itens) {
  lista.replaceChildren();
  resultado.textContent = `${itens.length} de ${modulos.length} módulos`;

  for (const modulo of itens) {
    const card = document.createElement("article");
    card.className = "card";
    const meta = document.createElement("p");
    meta.className = "meta";
    meta.textContent = `MÓDULO ${String(modulo.id).padStart(2, "0")}  ·  ${modulo.horas}h`;
    const titulo = document.createElement("h3");
    titulo.textContent = modulo.nome;
    const resumo = document.createElement("p");
    resumo.textContent = modulo.resumo;
    card.append(meta, titulo, resumo);
    lista.append(card);
  }

  if (itens.length === 0) {
    const aviso = document.createElement("p");
    aviso.textContent = "Nenhum módulo encontrado.";
    lista.append(aviso);
  }
}

filtro.addEventListener("input", () => renderizar(filtrarModulos(filtro.value)));
renderizar(modulos);
