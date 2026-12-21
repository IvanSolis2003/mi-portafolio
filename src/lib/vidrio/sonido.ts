const CIERRE_MS = 1800;

export function crearSonido() {
  let contexto: AudioContext | null = null;

  function sonar(duracion: number, volumen: number, tintineos: number) {
    try {
      contexto ??= new AudioContext();
      void contexto.resume().catch(() => {});
      const ahora = contexto.currentTime;
      const muestras = Math.floor(contexto.sampleRate * duracion);
      const bufer = contexto.createBuffer(1, muestras, contexto.sampleRate);
      const datos = bufer.getChannelData(0);
      for (let i = 0; i < muestras; i++) datos[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / muestras, 3);

      const ruido = contexto.createBufferSource();
      ruido.buffer = bufer;
      const filtro = contexto.createBiquadFilter();
      filtro.type = "highpass";
      filtro.frequency.value = 1800;
      const nivel = contexto.createGain();
      nivel.gain.value = volumen;
      ruido.connect(filtro).connect(nivel).connect(contexto.destination);
      ruido.start(ahora);

      for (let i = 0; i < tintineos; i++) {
        const cuando = ahora + Math.random() * duracion;
        const tono = contexto.createOscillator();
        const caida = contexto.createGain();
        tono.frequency.value = 2200 + Math.random() * 5200;
        caida.gain.setValueAtTime(volumen * 0.16, cuando);
        caida.gain.exponentialRampToValueAtTime(0.001, cuando + 0.18);
        tono.connect(caida).connect(contexto.destination);
        tono.start(cuando);
        tono.stop(cuando + 0.2);
      }
    } catch {}
  }

  function cerrar() {
    const actual = contexto;
    contexto = null;
    if (actual) setTimeout(() => actual.close().catch(() => {}), CIERRE_MS);
  }

  return { sonar, cerrar };
}
