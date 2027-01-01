// MP4/AVC de uma pista de vídeo. Script clássico, sem rede, workers ou bibliotecas.
// O chamador controla o tamanho do canvas. render(t) desenha de forma síncrona.
(() => {
  'use strict';

  const bytes = (...values) => Uint8Array.of(...values);
  const zero = n => new Uint8Array(n);
  const ascii = s => Uint8Array.from(s, ch => ch.charCodeAt(0));
  const u16 = n => bytes(n >>> 8, n);
  const u32 = n => bytes(n >>> 24, n >>> 16, n >>> 8, n);
  const matrix = bytes(
    0, 1, 0, 0,  0, 0, 0, 0,  0, 0, 0, 0,
    0, 0, 0, 0,  0, 1, 0, 0,  0, 0, 0, 0,
    0, 0, 0, 0,  0, 0, 0, 0, 64, 0, 0, 0
  );

  function box(name, ...parts) {
    const size = parts.reduce((n, p) => n + p.length, 8);
    const result = new Uint8Array(size);
    result.set(u32(size));
    result.set(ascii(name), 4);
    let at = 8;
    for (const p of parts) {
      result.set(p, at);
      at += p.length;
    }
    return result;
  }
  const full = (name, flags, ...parts) => box(name, u32(flags), ...parts);

  function table(rows, columns) {
    const data = zero(4 * rows.length * columns);
    const view = new DataView(data.buffer);
    let pos = 0;
    for (const row of rows) {
      for (const n of row) {
        view.setUint32(pos, n);
        pos += 4;
      }
    }
    return data;
  }

  // Um período inteiro por quadro, inclusive para 24000/1001, 30000/1001 e 60000/1001.
  function clock(fps) {
    const tick = Math.abs(fps * 1001 - Math.round(fps * 1001)) < 1e-6 &&
      !Number.isInteger(fps) ? 1001 : 1000;
    return { tick, scale: Math.round(fps * tick) };
  }

  function colorBox(space) {
    const {primaries, transfer, matrix, fullRange} = space || {};
    // nclx sinaliza o espaço comunicado pelo codificador. Padrão SDR HD Rec. 709.
    const p = {bt470bg: 5, smpte170m: 6, bt2020: 9, smpte432: 12}[primaries] ?? 1;
    const t = {smpte170m: 6, 'iec61966-2-1': 13, 'smpte2084': 16, 'arib-std-b67': 18}[transfer] ?? 1;
    const m = {rgb: 0, bt470bg: 5, smpte170m: 6, 'bt2020-ncl': 9}[matrix] ?? 1;
    return box('colr', ascii('nclx'), u16(p), u16(t), u16(m), bytes(fullRange ? 128 : 0));
  }

  function mux(samples, description, space, {width, height, frames, fps}) {
    const {tick, scale} = clock(fps);
    const duration = frames * tick;
    const heads = [], offsets = [], sizes = [];
    let delay = 0, dataSize = 8;
    const seen = zero(frames);

    // Os blocos chegam em ordem de decodificação. O timestamp indica o quadro exibido.
    // Ordená-los por timestamp corromperia referências entre quadros B e P.
    for (let i = 0; i < frames; i++) {
      const {data, timestamp, key} = samples[i];
      const pts = Math.round(timestamp * fps / 1e6);
      if (!Number.isInteger(pts) || pts < 0 || pts >= frames || seen[pts]) {
        throw new Error('Sequência de timestamps AVC inválida.');
      }
      seen[pts] = 1;
      delay = Math.max(delay, i - pts);
      offsets.push(pts - i);
      if (key) heads.push([i + 1]);
      sizes.push([data.length]);
      dataSize += data.length;
    }
    if (heads[0]?.[0] !== 1) throw new Error('O MP4 precisa começar com um quadro-chave.');
    if (dataSize > 0xffffffff || duration > 0xffffffff) {
      throw new RangeError('O vídeo supera o limite de tamanho ou duração deste exportador MP4.');
    }

    // ctts v0 usa deslocamentos positivos. elst desconta o atraso inicial do decodificador.
    let ctts = zero(0), edts = zero(0);
    if (delay) {
      const runs = [];
      for (const delta of offsets) {
        const value = (delay + delta) * tick;
        const last = runs[runs.length - 1];
        if (last && last[1] === value) last[0]++;
        else runs.push([1, value]);
      }
      ctts = full('ctts', 0, u32(runs.length), table(runs, 2));
      edts = box('edts', full('elst', 0,
        u32(1), u32(duration), u32(delay * tick), u16(1), u16(0)));
    }

    const ftyp = box('ftyp', ascii('isom'), u32(512), ascii('isomiso2avc1mp41'));
    const mvhd = full('mvhd', 0, zero(8), u32(scale), u32(duration), u32(65536),
      u16(256), zero(10), matrix, zero(24), u32(2));
    const tkhd = full('tkhd', 7, zero(8), u32(1), zero(4), u32(duration),
      zero(16), matrix, u32(width * 65536), u32(height * 65536));
    const mdhd = full('mdhd', 0, zero(8), u32(scale), u32(duration), u16(0x55c4), u16(0));
    const hdlr = full('hdlr', 0, zero(4), ascii('vide'), zero(12), ascii('VideoHandler'), bytes(0));
    const vmhd = full('vmhd', 1, zero(8));
    const dinf = box('dinf', full('dref', 0, u32(1), full('url ', 1)));
    const avc1 = box('avc1', zero(6), u16(1), zero(16), u16(width), u16(height),
      u32(72 * 65536), u32(72 * 65536), zero(4), u16(1), zero(32), u16(24), u16(65535),
      box('avcC', description), colorBox(space));
    const stsd = full('stsd', 0, u32(1), avc1);
    const stts = full('stts', 0, u32(1), u32(frames), u32(tick));
    const stss = full('stss', 0, u32(heads.length), table(heads, 1));
    const stsc = full('stsc', 0, u32(1), u32(1), u32(frames), u32(1));
    const stsz = full('stsz', 0, u32(0), u32(frames), table(sizes, 1));
    function movie(offset) {
      const stco = full('stco', 0, u32(1), u32(offset));
      const stbl = box('stbl', stsd, stts, ctts, stss, stsc, stsz, stco);
      const mdia = box('mdia', mdhd, hdlr, box('minf', vmhd, dinf, stbl));
      return box('moov', mvhd, box('trak', tkhd, edts, mdia));
    }
    // moov primeiro para permitir reprodução progressiva. Um chunk, sem concatenar o mdat em JS.
    const moov = movie(ftyp.length + movie(0).length + 8);
    return new Blob([ftyp, moov, u32(dataSize), ascii('mdat'), ...samples.map(s => s.data)],
      {type: 'video/mp4'});
  }

  async function configuration({width, height, fps}, hardwareAcceleration) {
    const blocks = Math.ceil(width / 16) * Math.ceil(height / 16);
    const rate = blocks * fps;
    const level = blocks <= 8192 && rate <= 245760 ? '29'
      : blocks <= 8704 && rate <= 522240 ? '2a'
      : blocks <= 36864 && rate <= 983040 ? '33' : '34';
    const bitrate = Math.round(Math.min(110e6, Math.max(1.5e6, width * height * fps * .32)));
    for (const latencyMode of ['quality', 'realtime']) {
      for (const profile of ['6400', '4d00', '42e0']) {
        const config = {
          codec: 'avc1.' + profile + level, width, height, framerate: fps, bitrate,
          latencyMode, hardwareAcceleration, avc: {format: 'avc'}
        };
        try {
          if ((await VideoEncoder.isConfigSupported(config)).supported) return config;
        } catch { /* Outra implementação ou perfil pode estar disponível. */ }
      }
    }
    return null;
  }

  const pause = () => new Promise(resolve => setTimeout(resolve, 0));
  class CodecError extends Error {}

  async function encode(options, config) {
    const {canvas, render, fps, frames, progress} = options;
    const samples = [];
    let failure, description, space;
    const encoder = new VideoEncoder({
      error(error) { failure = new CodecError(error.message); },
      output(chunk, metadata) {
        try {
          const decoder = metadata?.decoderConfig;
          if (decoder?.description) {
            const raw = decoder.description;
            const incoming = ArrayBuffer.isView(raw)
              ? new Uint8Array(raw.buffer, raw.byteOffset, raw.byteLength)
              : new Uint8Array(raw);
            if (description && (description.length !== incoming.length ||
                description.some((b, i) => b !== incoming[i]))) {
              throw new CodecError('O codificador alterou a configuração AVC durante o vídeo.');
            }
            description = incoming.slice();
          }
          if (decoder?.colorSpace) space = decoder.colorSpace;
          const data = zero(chunk.byteLength);
          chunk.copyTo(data);
          samples.push({data, timestamp: chunk.timestamp, key: chunk.type === 'key'});
        } catch (error) { failure = error; }
      }
    });
    const us = i => Math.round(1e6 * i / fps);
    const interval = Math.max(1, Math.round(fps * 2));
    try {
      try { encoder.configure(config); } catch (error) { throw new CodecError(error.message); }
      for (let i = 0; i < frames; i++) {
        while (!failure && encoder.encodeQueueSize >= 5) await pause();
        if (failure) throw failure;
        // Capturar antes de devolver o controle ao navegador (preserveDrawingBuffer pode ser false).
        render(i / fps);
        const frame = new VideoFrame(canvas, {timestamp: us(i), duration: us(i + 1) - us(i)});
        try { encoder.encode(frame, {keyFrame: i % interval === 0}); }
        catch (error) { throw new CodecError(error.message); }
        finally { frame.close(); }
        if (i + 1 < frames) progress?.((i + 1) / frames, i + 1, frames);
        if (i % 5 === 4) await pause();
      }
      try { await encoder.flush(); }
      catch (error) { throw failure || new CodecError(error.message); }
      if (failure) throw failure;
      if (samples.length !== frames) {
        throw new CodecError('O codificador entregou ' + samples.length + ' de ' + frames + ' quadros.');
      }
      if (!description || description.length < 7 || description[0] !== 1) {
        throw new CodecError('O codificador não forneceu o cabeçalho AVC (avcC).');
      }
      return mux(samples, description, space, options);
    } finally {
      if (encoder.state !== 'closed') encoder.close();
    }
  }

  window.exportarMP4 = async function exportarMP4({
    canvas, render, width = 1920, height = 1080, fps = 30, frames = 210, progress
  }) {
    if (typeof VideoEncoder === 'undefined' || typeof VideoFrame === 'undefined') {
      throw new Error('WebCodecs indisponível. Use um navegador com suporte a H.264 em contexto seguro.');
    }
    if (!canvas || canvas.width !== width || canvas.height !== height || typeof render !== 'function') {
      throw new TypeError('Forneça render(t) e ajuste o canvas ao tamanho de exportação antes de começar.');
    }
    if (![width, height].every(n => Number.isInteger(n) && n > 0 && n % 2 === 0 && n <= 65535) ||
        !Number.isInteger(frames) || frames < 1 || !Number.isFinite(fps) || fps < 1 || fps > 240) {
      throw new RangeError('Use dimensões pares, pelo menos um quadro e frequência entre 1 e 240 fps.');
    }
    const options = {canvas, render, width, height, fps, frames, progress};
    let failure;
    for (const mode of ['no-preference', 'prefer-software']) {
      const config = await configuration(options, mode);
      if (!config) continue;
      progress?.(0, 0, frames);
      try {
        const result = await encode(options, config);
        progress?.(1, frames, frames);
        return result;
      } catch (error) {
        if (!(error instanceof CodecError)) throw error;
        failure = error;
      }
    }
    throw failure || new Error('Nenhum codificador H.264 disponível para esta resolução e frequência.');
  };
})();
