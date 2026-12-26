import subprocess,json,concurrent.futures
def probe(pair):
 k,v=pair.split()
 p=subprocess.run(['curl','-sL','--max-time','15','--proto','=https','-o','/dev/null','-w','%{http_code}','https://'+v],capture_output=True,text=True)
 return k,p.stdout
with concurrent.futures.ThreadPoolExecutor(10) as pool:
 json.dump(dict(pool.map(probe,open('preview/sites'))),open('preview/http.json','w'),indent=2)
