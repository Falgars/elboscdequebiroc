import subprocess,numpy as np
from PIL import Image
O=Image.new('RGB',(12*150,5*264))
for r,v in enumerate(range(41,46)):
    raw=subprocess.run(['ffmpeg','-loglevel','error','-i',f'cab-{v}.mp4','-vf','scale=90:156','-f','rawvideo','-pix_fmt','gray','-'],capture_output=True).stdout
    a=np.frombuffer(raw,np.uint8).reshape(-1,156,90).astype(float);d=np.abs(np.diff(a,axis=0)).mean((1,2))
    m=np.array([np.median(d[max(0,i-8):i+9]) for i in range(len(d))]);q=d/(m+.4);k=np.argsort(-q)[:6]
    print(v,len(a),[(round((i+1)/30,2),round(d[i],1),round(q[i],1)) for i in k])
    vd=subprocess.run(['ffmpeg','-i',f'cab-{v}.mp4','-af','volumedetect','-vn','-f','null','-'],capture_output=True,text=True).stderr
    print([l.split('] ')[1] for l in vd.splitlines() if 'mean_vol' in l or 'max_vol' in l])
    raw=subprocess.run(['ffmpeg','-loglevel','error','-ss','1','-i',f'cab-{v}.mp4','-vf','fps=1/3.1,scale=150:260','-frames:v','12','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    n=len(raw)//(150*260*3)
    for i in range(n):O.paste(Image.frombytes('RGB',(150,260),raw[i*117000:(i+1)*117000]),(i*150,r*264))
O.save('fulls.jpg',quality=88)
