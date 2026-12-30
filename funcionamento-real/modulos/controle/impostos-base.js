import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="impostos-base",categoria="controle",dona="K-AFORTUNADO";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kafortunado:controle:impostos-base",[]);h.push(registro);salvar("kafortunado:controle:impostos-base",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"impostos base: "+(texto||"pronto"),registro}}
export function historico(){return ler("kafortunado:controle:impostos-base",[])}
