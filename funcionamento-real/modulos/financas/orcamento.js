import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="orcamento",categoria="financas",dona="K-AFORTUNADO";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kafortunado:financas:orcamento",[]);h.push(registro);salvar("kafortunado:financas:orcamento",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"orcamento: "+(texto||"pronto"),registro}}
export function historico(){return ler("kafortunado:financas:orcamento",[])}
