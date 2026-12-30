import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="comparar-opcoes",categoria="investimento",dona="K-AFORTUNADO";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kafortunado:investimento:comparar-opcoes",[]);h.push(registro);salvar("kafortunado:investimento:comparar-opcoes",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"comparar opcoes: "+(texto||"pronto"),registro}}
export function historico(){return ler("kafortunado:investimento:comparar-opcoes",[])}
