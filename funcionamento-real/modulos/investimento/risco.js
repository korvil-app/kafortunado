import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="risco",categoria="investimento",dona="K-AFORTUNADO";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kafortunado:investimento:risco",[]);h.push(registro);salvar("kafortunado:investimento:risco",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"risco: "+(texto||"pronto"),registro}}
export function historico(){return ler("kafortunado:investimento:risco",[])}
