# Tres variacions sense lluna, amb fanal i cuques (31-12-2026)
import re
g4=open('gen4.py').read().split("P={'1'")[0];exec(g4)
_cel=cel
def cel(seed):return re.sub(r'<circle cx="999".*?/><circle cx="999".*?/>','',_cel((999,338),seed))
base=lambda:forat(308,418,1.32,1,1)+ombra(98,492,46)+bustia(98,392,1.32,58)+sign(104,528,'Repte del dia',184,26)
def V1():
    return cel(5)+roureE(1)+penjats(139)+branqueta(388,210)+fanal(332,268,208,140,1.1)+base()+cuques([(196,330),(222,372),(186,452),(232,522),(30,338)])
def V2():
    s=cel(8)+mir(roureE(1))+penjats(251)+mir(branqueta(388,210))+fanal(58,268,208,140,1.1)
    s+=forat(80,418,1.32)+ombra(292,492,46)+bustia(292,392,1.32,58)+sign(286,528,'Repte del dia',184,26)+flors([(26,524),(58,540),(94,526),(130,542)])
    return s+cuques([(192,332),(168,376),(206,440),(172,512),(366,330)])
def V3():
    s=cel(11)+roureE(1)+penjats(139)
    s+='<path d="M186 498V352Q186 326 208 326Q228 326 228 344" fill="none" stroke="#2f1a08" stroke-width="10" stroke-linecap="round"/><path d="M186 498V352Q186 326 208 326Q228 326 228 344" fill="none" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/>'
    s+=fanal(228,384,344,165,.95)
    return s+forat(318,418,1.22,1,1)+ombra(94,492,46)+bustia(88,392,1.26,60)+sign(104,528,'Repte del dia',184,26)+cuques([(312,250),(356,310),(300,330),(256,520),(26,340)])
P={'1':V1,'2':V2,'3':V3};HC={k:'#222c60' for k in P}
t=open('gen4.py').read().split("for k in P}\n")[1].replace('Reptes tres variacions de nit','Reptes amb fanal i cuques').replace("open('gen2.py')","open('gen2.py')")
exec(t)
