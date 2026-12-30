import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="reserva-emergencia",categoria="investimento",dona="K-AFORTUNADO";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kafortunado:investimento:reserva-emergencia",[]);h.push(registro);salvar("kafortunado:investimento:reserva-emergencia",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"reserva emergencia: "+(texto||"pronto"),registro}}
export function historico(){return ler("kafortunado:investimento:reserva-emergencia",[])}
