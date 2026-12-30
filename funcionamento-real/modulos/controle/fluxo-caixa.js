import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="fluxo-caixa",categoria="controle",dona="K-AFORTUNADO";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kafortunado:controle:fluxo-caixa",[]);h.push(registro);salvar("kafortunado:controle:fluxo-caixa",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"fluxo caixa: "+(texto||"pronto"),registro}}
export function historico(){return ler("kafortunado:controle:fluxo-caixa",[])}
