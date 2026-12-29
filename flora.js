// Each layer: [species, left%, top%, width%, rotate, parallax px, extra classes]. top over 50 is read from the bottom.
const FLORA={
 open:[["foliage",-30,-12,72,-8,18],["foliage",56,-13,74,64,22],["anggrek",-14,-4,52,95,40],["melati",60,-6,48,18,48],["ronce",5,0,10,0,10,"hang"],["ronce",84,0,11,0,14,"hang"],["fern",-24,78,46,38,26],["melati",-9,-5,24,-22,16,"canopy-accent"],["anggrek",79,-3,25,-28,18,"canopy-accent"]],
 lives:[["sedap",-20,2,48,18,40],["melati",68,-3,44,0,25],["fern",72,70,48,-35,50,"wide"],["kenanga",-10,88,34,40,20]],
 story:[["fern",-22,8,56,70,60],["fern",66,38,58,-75,40],["foliage",70,88,48,20,25]],
 promise:[["ronce",2,0,12,0,0,"hang"],["ronce",15,-7,10,0,0,"hang"],["ronce",75,-7,10,0,0,"hang"],["ronce",86,0,12,0,0,"hang"],["melati",27,84,46,0,20]],
 count:[["kenanga",-13,4,46,-30,30],["kenanga",68,68,46,140,30]],
 day:[["sedap",-17,70,48,12,20],["sedap",69,70,48,-12,20],["anggrek",55,-3,48,10,35]],
 gallery:[["anggrek",-16,-6,40,80,24],["melati",72,86,42,0,20]],
 end:[["foliage",-20,-8,70,30,20],["foliage",52,-8,70,200,20],["anggrek",-6,-4,58,80,40],["anggrek",48,-4,58,-5,40],["melati",22,-7,56,0,60],["ronce",8,4,10,0,0,"hang"],["ronce",82,4,10,0,0,"hang"],["fern",-12,83,34,32,20,"canopy-accent"],["kenanga",78,82,28,-35,18,"canopy-accent"]]};
for(const box of document.querySelectorAll("[data-flora]"))for(const[n,l,t,w,r,d,c]of (FLORA[box.dataset.flora]||[])){
 const i=new Image();i.decoding="async";i.loading=box.dataset.flora==="open"?"eager":"lazy";i.src=`assets/flora/${n}.svg`;i.alt="";i.className="f f-"+n+" "+(c||"");i.dataset.d=d;
 const k=n==="ronce"?1.5:1;
 i.style.cssText=`left:${l}%;${t>50?`bottom:${90-t}%`:`top:${t}%`};width:min(${w*k}%,${w*k*(box.dataset.flora==="open"||box.dataset.flora==="end"?6:5)}px);--r:${r}deg`;box.append(i)}
