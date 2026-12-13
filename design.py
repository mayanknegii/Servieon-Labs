import re
forms={'solutions':7,'services':0,'industries':2,'blog':5,'case-studies':4,'ai-labs':3,'careers':6,'contact':8,'book-a-meeting':1,'about':0,'workflow-lab':6,'privacy-policy':0,'cookies':3,'terms':8,'404':6}
for root in ['solutions','services','industries','blog']:
 for i,k in enumerate(x for x in pages if x.startswith(root+'/')):forms[k]=(i+forms[root]+1)%9
def art(n,lazy=True):return f'<img class="form" width="512" height="512" alt="" src="form{n}.webp" loading="{"lazy" if lazy else "eager"}">'
def featured():
 picks=[('solutions','Solution concepts','Explore the platform.','Trace twelve ServiceNow scenarios, from the first support ticket to a change that spans teams.'),('ai-labs','AI Labs','Inside an AI draft.','See how a technician turns a support message into a reply and checks what the AI has missed.'),('industries','Industry scenarios','Across industries.','Compare a shift change on the factory floor with a busy morning at a clinic.'),('blog','Insights','Notes from the lab.','Read practical guides to better approvals, new hire onboarding and AI summaries.')]
 slides=''.join(f'<div class="slide" {"hidden" if i else ""}><div><div class="tag">0{i+1} / {label}</div><h2>{a.rsplit(" ",1)[0]} <em>{a.split()[-1]}</em></h2><p>{b}</p>{button(u,"Explore "+(label if label=="AI Labs" else label.lower()))}</div>{art(forms[u])}</div>' for i,(u,label,a,b) in enumerate(picks))
 return '<section class="showcase" aria-label="Explore Servieon Labs">'+slides+'<div class="controls"><button aria-label="Previous slide">←</button><div class="dots">'+''.join(f'<button aria-label="Show {a}"></button>' for _,a,*_ in picks)+'</div><button aria-label="Next slide">→</button></div></section>'
def enrich(k,body):
 group=k.split('/')[0]
 n=forms.get(k,8)
 if k=='':body=body.replace('<section id="about">',featured()+'<section id="about">')
 if 'class="intro"' in body:
  body=body.replace('<div class="sky"></div>',f'<div class="sky"></div><div class="sculpt">{art(n,False)}</div>')
 if '/' in k:
  body=body.replace('<div class="tag">',link(group,'← '+pages[group][0],'crumb')+'<div class="tag">',1)
 if '<article>' in body:
  items=re.findall('<h2>(.*?)</h2><p>(.*?)</p>',body.split('<article>',1)[1].split('</article>',1)[0])
  toc=''.join(f'<a href="{url(k)}#item{i}"><span>0{i}</span>{a}</a>' for i,(a,b) in enumerate(items,1))
  blocks=''.join(f'<div class="chapter" id="item{i}"><span class="num">0{i} / 0{len(items)}</span><h2>{a}</h2><p>{b}</p></div>' for i,(a,b) in enumerate(items,1))
  body=re.sub('<article>.*?</article>',f'<article><aside><strong>On this page</strong>{toc}</aside><div>{blocks}</div></article>',body)
 def card(m):
  slug=m[1].strip('/')
  i=int(m[2]);j=forms.get(slug,(i+3)%9)
  return f'<a href="{m[1]}"><div class="tile">{art(j)}</div><span>{i:02} <b>→</b></span>'
 body=re.sub(r'<a href="([^"]+)"><span>(\d+) <b>↗</b></span>',card,body)
 if k in ('solutions','services','industries'):
  body=body.replace('<div class="cards">',f'<div class="finder"><strong>Browse {k}</strong><input type="search" aria-label="Search {k}" placeholder="Search {k}…"></div><p id="empty" role="status" hidden>No matches. Try another keyword.</p><div class="cards">')
 if k in ('about','workflow-lab','contact'):
  body=body.replace('<h2>','<h1>',1).replace('</h2>','</h1>',1)
 if k=='contact':body=body.replace('<div class="tag">','<div class="halos" aria-hidden="true"></div><div class="tag">',1)
 if '/' in k:
  siblings=[x for x in pages if x.startswith(group+'/')]
  nxt=siblings[(siblings.index(k)+1)%len(siblings)]
  body+=link(nxt,'<span>Up next</span><strong>'+pages[nxt][0]+'</strong><b>→</b>','upnext')
 return body
