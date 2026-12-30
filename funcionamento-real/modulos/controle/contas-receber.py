#!/usr/bin/env python3
"""K-AFORTUNADO controle contas-receber: versao Python da funcao, PC/servidor."""
import json,datetime
def executar(entrada=""):
 return {"ok":True,"dona":"K-AFORTUNADO","categoria":"controle","funcao":"contas-receber","resultado":"contas-receber: "+str(entrada),"quando":datetime.datetime.now().isoformat()}
if __name__=="__main__": print(json.dumps(executar("teste"),ensure_ascii=False))
