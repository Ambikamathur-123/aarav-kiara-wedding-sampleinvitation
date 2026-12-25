import sys; sys.path.insert(0,'/home/claude/w')
from r import *
def save(im,n,q=82): im.save(f'public/art/{n}.webp',quality=q)
save(cluster(70,90,42,.9)[0],'corner'); save(BL['pink'],'pink'); save(BL['peach'],'peach'); save(BL['cream'],'cream'); save(BL['red'],'red')
save(paper().crop((0,0,720,720)),'paper',60)
pal=b_venue().crop((110,940,970,1660)); save(pal,'palace',86)
sun=grad([(0,(94,46,57)),(.6,(217,167,161)),(1,(243,214,170))],860,720); p=pal.copy(); p.putalpha(ImageChops.invert(p.convert('L')).point(lambda v:min(255,v*3))); sun.alpha_composite(p); save(sun,'sunset')
save(b_mandap().crop((110,520,970,1700)),'mandap')
g=paper((200,202,180),(150,155,128))
for i in range(55):
    s=random.randint(90,260); g.alpha_composite(BL[random.choice(list(BL))].resize((s,s)),(random.randint(0,820),random.randint(500,1500)))
save(g.crop((0,200,1080,1600)).resize((720,933)),'garden')
