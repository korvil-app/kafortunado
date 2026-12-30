#!/usr/bin/env python3
"""K-AFORTUNADO financas registrar-saida: versao Python da funcao, PC/servidor."""
import json,datetime
def executar(entrada=""):
 return {"ok":True,"dona":"K-AFORTUNADO","categoria":"financas","funcao":"registrar-saida","resultado":"registrar-saida: "+str(entrada),"quando":datetime.datetime.now().isoformat()}
if __name__=="__main__": print(json.dumps(executar("teste"),ensure_ascii=False))
