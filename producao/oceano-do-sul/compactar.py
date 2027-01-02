"""Cópia de conferência para o celular, limitada a 30 MiB. Não recodifica a voz."""
from entregar import D, cache, SOUND, PREFIX, timing, read, write, digest, ff, streams, aac_hash, require, decode
import tempfile
from pathlib import Path

def main():
    parts, frames = timing()
    dest = D/(PREFIX+'compacto.mp4')
    with tempfile.TemporaryDirectory(dir=D, prefix='cel-') as tmp:
        stage = Path(tmp)/dest.name
        index = Path(tmp)/'lista.ffconcat'
        files = ['ffconcat version 1.0']
        for ch in parts:
            clip = cache(ch['index'],'h264_nvenc')/'celular.mp4'
            data = read(clip.parent/'ok.json')
            require(digest(clip)==data['hashes'][1] and ch['frames']==data['frames'], str(clip))
            name = clip.resolve().as_posix().replace("'", "'\\''")
            files += [f"file '{name}'",f"duration {ch['frames']/30:.9f}"]
        index.write_text('\n'.join(files)+'\n', encoding='utf8')
        ff('-threads','2','-f','concat','-safe','0','-i',index,'-i',SOUND,
           '-map','0:v','-map','1:a','-map_metadata','-1','-filter_threads','2',
           '-vf','fps=15:round=up,scale=640:360:flags=lanczos','-c:v','h264_nvenc',
           '-profile:v','high','-preset','p6','-tune','hq','-rc','cbr','-b:v','180k',
           '-maxrate','180k','-bufsize','360k','-g','90','-bf','3','-multipass','fullres',
           '-spatial-aq','1','-temporal-aq','1','-rc-lookahead','24','-c:a','copy',
           '-metadata:s:a:0','language=por','-movflags','+faststart',stage)
        v,a = streams(stage)
        size = stage.stat().st_size
        require(0 < size <= 30*1024**2, 'Tamanho acima do teto')
        require((v['width'],v['height']) == (640,360) and v['avg_frame_rate']=='15/1', 'Imagem')
        require(int(v['nb_frames'])==(frames+1)//2 and v['start_pts']==a['start_pts']==0,'Relógio')
        require(int(a['duration_ts'])==frames*1600 and abs(float(v['duration'])-frames/30)<.034,
                'A imagem deve terminar até meio quadro de 15 fps depois do som')
        fingerprint = aac_hash(stage)
        require(fingerprint==aac_hash(SOUND),'AAC')
        decode(stage,int(v['nb_frames']))
        row=dict(file=dest.name,sha256=digest(stage),bytes=size,MiB=round(size/2**20,2),
                 width=640,height=360,fps=15,quadros=int(v['nb_frames']),video_s=float(v['duration']),
                 audio_s=float(a['duration']),aac_sha256=fingerprint,decodificacao_integral=True)
        stage.replace(dest)
        write(D/'compacto.json',row)
        print(row)
if __name__=='__main__':main()
