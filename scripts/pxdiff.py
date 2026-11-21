# Compare two screenshot folders. Channel differences <= TOL (default 2/255) are treated as anti-aliasing noise.
import sys,glob,os
from PIL import Image, ImageChops
A,B=sys.argv[1],sys.argv[2]; TOL=int(sys.argv[3]) if len(sys.argv)>3 else 2
bad=0
for f in sorted(glob.glob(A+'/*.png')):
  a=Image.open(f).convert('RGB'); b=Image.open(B+'/'+os.path.basename(f)).convert('RGB')
  if a.size!=b.size: print(os.path.basename(f),'SIZE',a.size,b.size); bad+=1; continue
  d=ImageChops.difference(a,b).point(lambda v:255 if v>TOL else 0)
  box=d.getbbox()
  if box: print(os.path.basename(f),'DIFF',box); bad+=1
print('done —',bad,'changed of',len(glob.glob(A+'/*.png')))
