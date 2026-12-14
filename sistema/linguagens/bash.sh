#!/usr/bin/env bash
# K-AFORTUNADO em Bash — lucro = receita - custo
calcularlucro() { echo $(( $1 + $2 )); }
echo "K-AFORTUNADO: $(calcularlucro 2 3)"
