import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="precificar",categoria="negocio",dona="K-AFORTUNADO";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kafortunado:negocio:precificar",[]);h.push(registro);salvar("kafortunado:negocio:precificar",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"precificar: "+(texto||"pronto"),registro}}
export function historico(){return ler("kafortunado:negocio:precificar",[])}
