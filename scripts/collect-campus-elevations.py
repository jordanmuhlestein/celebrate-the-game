# Run from the repository root only when intentionally refreshing the static USGS samples.
import urllib.request,urllib.parse,json,concurrent.futures,time, pathlib, sys, math
locations=json.load(open('lib/schoolFacts/campusLocations.json'))
pilot={'brigham-young','delaware-state-university','kansas','ohio-state','south-carolina'}
records=[(s,p) for s,p in locations.items() if s not in pilot]
endpoint='https://elevation.nationalmap.gov/arcgis/rest/services/3DEPElevation/ImageServer/getSamples'
def batch(items):
 points=[[p['longitude'],p['latitude']] for _,p in items]
 params={'geometry':json.dumps({'points':points,'spatialReference':{'wkid':4326}},separators=(',',':')),'geometryType':'esriGeometryMultipoint','returnFirstValueOnly':'true','f':'json'}
 url=endpoint+'?'+urllib.parse.urlencode(params)
 for attempt in range(3):
  try:
   with urllib.request.urlopen(url,timeout=35) as r: body=json.load(r)
   samples=body['samples'];out={}
   for sample in samples:
    i=sample['locationId'];s,p=items[i]
    assert abs(sample['location']['x']-p['longitude']) < 1e-5 and abs(sample['location']['y']-p['latitude']) < 1e-5,(s,sample)
    m=float(sample['value'])
    assert math.isfinite(m) and -100<m<4500,(s,m)
    assert s not in out
    out[s]={'meters':round(m,3),'latitude':p['latitude'],'longitude':p['longitude']}
   assert len(out)==len(items),(len(out),len(items),body)
   print('batch',items[0][0],len(out),flush=True)
   return out
  except Exception as e:
   print('retry',items[0][0],attempt,repr(e)[:200],flush=True);time.sleep(2+attempt*2)
 raise RuntimeError(items[0][0])
out={}
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
 for result in pool.map(batch,[records[i:i+30] for i in range(0,len(records),30)]):out.update(result)
assert len(out)==356
pathlib.Path('lib/schoolFacts/campusElevations.json').write_text(json.dumps(dict(sorted(out.items())),separators=(',',':'))+'\n')
print('completed',len(out), 'min/max',min(out.items(),key=lambda i:i[1]['meters']),max(out.items(),key=lambda i:i[1]['meters']),flush=True)
