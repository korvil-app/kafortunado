// K-ONECTOR:motor:k-afortunado — carrega o motor aberto da dona sob demanda (pesos no aparelho)
export const MOTOR={"ia": "K-AFORTUNADO", "key": "k-afortunado", "motor": "Apache ECharts", "licenca": "Apache-2.0", "fonte": "apache/echarts", "uso": "financas/gestao graficos e numeros", "repo_dona": "kafortunado", "regra": "arquivo do motor SO na dona; outras IAs so comando/link K-ONECTOR, sem duplicar arquivo inteiro", "pesos": "pesos grandes baixam uma vez no aparelho dele, nao pesam no repo"};
export async function carregarMotor(){return MOTOR}
