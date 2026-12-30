import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="ponto-equilibrio",categoria="negocio",dona="K-AFORTUNADO";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kafortunado:negocio:ponto-equilibrio",[]);h.push(registro);salvar("kafortunado:negocio:ponto-equilibrio",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"ponto equilibrio: "+(texto||"pronto"),registro}}
export function historico(){return ler("kafortunado:negocio:ponto-equilibrio",[])}
