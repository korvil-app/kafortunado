// Cérebro do K-AFORTUNADO — foco: finanças e empreendedorismo
const FOCO = "finanças e empreendedorismo";
const COMANDOS = ["ver contas", "calcular lucro", "ideia de negócio"];
function pensar(pedido){
  const p = pedido.toLowerCase();
  const cmd = COMANDOS.find(c => p.includes(c.split(' ')[0]));
  return cmd ? {acao: cmd, foco: FOCO} : {acao:'perguntar', pergunta:'Quer que eu faça isso no foco de '+FOCO+'?'};
}
if (typeof module !== 'undefined') module.exports = {pensar, FOCO, COMANDOS};
