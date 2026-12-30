import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="simular-juros",categoria="investimento",dona="K-AFORTUNADO";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kafortunado:investimento:simular-juros",[]);h.push(registro);salvar("kafortunado:investimento:simular-juros",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"simular juros: "+(texto||"pronto"),registro}}
export function historico(){return ler("kafortunado:investimento:simular-juros",[])}
