#!/usr/bin/env python3
"""K-AFORTUNADO financas relatorio-mes: versao Python da funcao, PC/servidor."""
import json,datetime
def executar(entrada=""):
 return {"ok":True,"dona":"K-AFORTUNADO","categoria":"financas","funcao":"relatorio-mes","resultado":"relatorio-mes: "+str(entrada),"quando":datetime.datetime.now().isoformat()}
if __name__=="__main__": print(json.dumps(executar("teste"),ensure_ascii=False))
