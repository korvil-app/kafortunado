#!/usr/bin/env python3
"""K-AFORTUNADO investimento reserva-emergencia: versao Python da funcao, PC/servidor."""
import json,datetime
def executar(entrada=""):
 return {"ok":True,"dona":"K-AFORTUNADO","categoria":"investimento","funcao":"reserva-emergencia","resultado":"reserva-emergencia: "+str(entrada),"quando":datetime.datetime.now().isoformat()}
if __name__=="__main__": print(json.dumps(executar("teste"),ensure_ascii=False))
