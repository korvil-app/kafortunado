import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="ideia-negocio",categoria="negocio",dona="K-AFORTUNADO";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kafortunado:negocio:ideia-negocio",[]);h.push(registro);salvar("kafortunado:negocio:ideia-negocio",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"ideia negocio: "+(texto||"pronto"),registro}}
export function historico(){return ler("kafortunado:negocio:ideia-negocio",[])}
