import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="plano-metas",categoria="investimento",dona="K-AFORTUNADO";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kafortunado:investimento:plano-metas",[]);h.push(registro);salvar("kafortunado:investimento:plano-metas",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"plano metas: "+(texto||"pronto"),registro}}
export function historico(){return ler("kafortunado:investimento:plano-metas",[])}
