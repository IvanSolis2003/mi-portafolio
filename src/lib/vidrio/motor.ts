import { Fractura, Punto, fracturar, grietaLocal } from "./geometria";
import { crearSonido } from "./sonido";

export const GOLPES_PARA_ROMPER = 3;

const GRIETA_MS = 300;
const BLANCO_APARECE_MS = 700;
const BLANCO_ONDA_MS = 1800;
const BLANCO_RADIO = 46;
const BLANCO_COLOR = "#fb7185";
const ANCHO_MOVIL = 640;

interface Pieza {
  imagen: HTMLCanvasElement;
  ancho: number;
  alto: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  giro: number;
  volteo: number;
  zoom: number;
  retraso: number;
}

interface Astilla {
  vx: number;
  vy: number;
  tamano: number;
  giro: number;
  vida: number;
}

interface Opciones {
  alRomper: () => void;
  alTerminar: () => void;
}

export function crearVidrio(lienzo: HTMLCanvasElement, { alRomper, alTerminar }: Opciones) {
  const contexto = lienzo.getContext("2d");
  if (!contexto) throw new Error("El navegador no permite dibujar el vidrio");
  const ctx: CanvasRenderingContext2D = contexto;

  const sonido = crearSonido();
  const puntero = { x: 0, y: 0, vistoX: 0, vistoY: 0, activo: false };
  const creado = performance.now();
  const ultimoGolpe = { x: 0, y: 0, momento: creado };
  const marcas: Punto[][][] = [];
  let ancho = 0;
  let alto = 0;
  let escala = 1;
  let textura = document.createElement("canvas");
  let fractura: Fractura | null = null;
  let piezas: Pieza[] = [];
  let astillas: Astilla[] = [];
  let inicioRotura = 0;
  let cuadroId = 0;
  let terminado = false;

  function pintarTextura() {
    const imagen = document.createElement("canvas");
    imagen.width = ancho * escala;
    imagen.height = alto * escala;
    const g = imagen.getContext("2d");
    if (!g) return imagen;
    g.scale(escala, escala);
    const largo = Math.hypot(ancho, alto);

    const tinte = g.createLinearGradient(0, 0, ancho, alto);
    tinte.addColorStop(0, "rgba(6,14,30,0.86)");
    tinte.addColorStop(0.45, "rgba(10,28,48,0.72)");
    tinte.addColorStop(1, "rgba(16,10,38,0.88)");
    g.fillStyle = tinte;
    g.fillRect(0, 0, ancho, alto);

    g.save();
    g.translate(ancho / 2, alto / 2);
    g.rotate(-0.5);
    for (const [desde, grosor, fuerza] of [[-0.34, 0.12, 0.1], [-0.17, 0.025, 0.14], [0.2, 0.17, 0.055]]) {
      const brillo = g.createLinearGradient(desde * largo, 0, (desde + grosor) * largo, 0);
      brillo.addColorStop(0, "rgba(160,220,255,0)");
      brillo.addColorStop(0.5, `rgba(186,230,253,${fuerza})`);
      brillo.addColorStop(1, "rgba(160,220,255,0)");
      g.fillStyle = brillo;
      g.fillRect(desde * largo, -largo, grosor * largo, largo * 2);
    }
    g.restore();

    const sombra = g.createRadialGradient(ancho / 2, alto / 2, Math.min(ancho, alto) * 0.25, ancho / 2, alto / 2, largo * 0.62);
    sombra.addColorStop(0, "rgba(0,0,0,0)");
    sombra.addColorStop(1, "rgba(0,0,0,0.55)");
    g.fillStyle = sombra;
    g.fillRect(0, 0, ancho, alto);

    for (let i = 0; i < (ancho * alto) / 900; i++) {
      g.fillStyle = `rgba(255,255,255,${Math.random() * 0.07})`;
      g.fillRect(Math.random() * ancho, Math.random() * alto, 1, 1);
    }
    g.strokeStyle = "rgba(125,211,252,0.28)";
    g.lineWidth = 2;
    g.strokeRect(1, 1, ancho - 2, alto - 2);
    return imagen;
  }

  function medir() {
    ancho = lienzo.clientWidth;
    alto = lienzo.clientHeight;
    escala = Math.min(window.devicePixelRatio || 1, 2);
    lienzo.width = ancho * escala;
    lienzo.height = alto * escala;
    textura = pintarTextura();
  }

  function trazarGrieta(puntos: Punto[], fuerza: number) {
    ctx.beginPath();
    puntos.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)));
    ctx.strokeStyle = `rgba(125,211,252,${0.22 * fuerza})`;
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.strokeStyle = `rgba(240,250,255,${0.9 * fuerza})`;
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  function dibujarMarcas() {
    for (const marca of marcas) for (const linea of marca) trazarGrieta(linea, 0.9);
  }

  function dibujarRed(avance: number, origen: Punto) {
    if (!fractura) return;
    const { anillos, alcance } = fractura;
    const limite = avance * alcance * 0.85;
    const alcanzado = ([a, b]: Punto) => Math.hypot(a - origen[0], b - origen[1]) <= limite;
    for (let j = 0; j < anillos[0].length; j++) {
      const radio: Punto[] = [anillos[0][j]];
      for (let i = 1; i < anillos.length && alcanzado(anillos[i][j]); i++) radio.push(anillos[i][j]);
      trazarGrieta(radio, 1);
    }
    for (let i = 1; i < anillos.length - 1 && alcanzado(anillos[i][0]); i++) {
      trazarGrieta([...anillos[i], anillos[i][0]], 0.75);
    }
  }

  function crearPieza(puntos: Punto[], origen: Punto, alcance: number): Pieza | null {
    const xs = puntos.map((p) => p[0]);
    const ys = puntos.map((p) => p[1]);
    const x0 = Math.max(0, Math.floor(Math.min(...xs)));
    const y0 = Math.max(0, Math.floor(Math.min(...ys)));
    const x1 = Math.min(ancho, Math.ceil(Math.max(...xs)));
    const y1 = Math.min(alto, Math.ceil(Math.max(...ys)));
    if (x1 - x0 < 2 || y1 - y0 < 2) return null;

    const imagen = document.createElement("canvas");
    imagen.width = (x1 - x0) * escala;
    imagen.height = (y1 - y0) * escala;
    const g = imagen.getContext("2d");
    if (!g) return null;
    g.scale(escala, escala);
    g.translate(-x0, -y0);
    g.beginPath();
    puntos.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b)));
    g.closePath();
    g.save();
    g.clip();
    g.drawImage(textura, 0, 0, ancho, alto);
    const mezcla = Math.random();
    const reflejo = g.createLinearGradient(x0, y0, x1, y1);
    reflejo.addColorStop(0, `rgba(186,230,253,${mezcla * 0.22})`);
    reflejo.addColorStop(0.5, "rgba(186,230,253,0)");
    reflejo.addColorStop(1, `rgba(167,139,250,${(1 - mezcla) * 0.2})`);
    g.fillStyle = reflejo;
    g.fillRect(x0, y0, x1 - x0, y1 - y0);
    g.strokeStyle = "rgba(125,211,252,0.35)";
    g.lineWidth = 5;
    g.stroke();
    g.restore();
    g.strokeStyle = "rgba(224,242,254,0.75)";
    g.lineWidth = 0.8;
    g.stroke();

    const x = (x0 + x1) / 2;
    const y = (y0 + y1) / 2;
    const distancia = Math.hypot(x - origen[0], y - origen[1]);
    const angulo = Math.atan2(y - origen[1], x - origen[0]);
    const impulso = 120 + Math.random() * 380 * Math.max(0.2, 1 - distancia / alcance);
    return {
      imagen,
      ancho: x1 - x0,
      alto: y1 - y0,
      x,
      y,
      vx: Math.cos(angulo) * impulso + (Math.random() - 0.5) * 110,
      vy: Math.sin(angulo) * impulso - 60 - Math.random() * 170,
      giro: (Math.random() - 0.5) * 7,
      volteo: 2 + Math.random() * 6,
      zoom: 0.2 + Math.random() * 1.1,
      retraso: (distancia / alcance) * 0.4 + Math.random() * 0.07,
    };
  }

  function dibujarLuz() {
    if (!puntero.activo) return;
    puntero.vistoX += (puntero.x - puntero.vistoX) * 0.14;
    puntero.vistoY += (puntero.y - puntero.vistoY) * 0.14;
    const luz = ctx.createRadialGradient(puntero.vistoX, puntero.vistoY, 0, puntero.vistoX, puntero.vistoY, 220);
    luz.addColorStop(0, "rgba(186,230,253,0.2)");
    luz.addColorStop(0.35, "rgba(96,165,250,0.08)");
    luz.addColorStop(1, "rgba(96,165,250,0)");
    ctx.fillStyle = luz;
    ctx.fillRect(0, 0, ancho, alto);
  }

  function dibujarDestello(ahora: number) {
    const fase = (ahora % 6500) / 1600;
    if (fase >= 1) return;
    const x = -ancho * 0.5 + fase * ancho * 2;
    const barrido = ctx.createLinearGradient(x - 130, 0, x + 130, 90);
    barrido.addColorStop(0, "rgba(224,242,254,0)");
    barrido.addColorStop(0.5, "rgba(224,242,254,0.09)");
    barrido.addColorStop(1, "rgba(224,242,254,0)");
    ctx.fillStyle = barrido;
    ctx.fillRect(0, 0, ancho, alto);
  }

  function trazarArco(radio: number, color: string, grosor: number, desde = 0, hasta = Math.PI * 2) {
    ctx.beginPath();
    ctx.arc(0, 0, radio, desde, hasta);
    ctx.strokeStyle = color;
    ctx.lineWidth = grosor;
    ctx.stroke();
  }

  function rellenarDisco(radio: number, color: string) {
    ctx.beginPath();
    ctx.arc(0, 0, radio, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }

  function dibujarBlanco(ahora: number) {
    const golpes = marcas.length;
    const aparicion = Math.max(0, Math.min(1, (ahora - creado) / BLANCO_APARECE_MS));
    const latido = 1 + Math.sin(ahora / 260) * 0.06;
    const radio = BLANCO_RADIO * latido * (golpes ? 0.75 : 1) * (2 - aparicion);

    ctx.save();
    ctx.translate(golpes ? ultimoGolpe.x : ancho / 2, golpes ? ultimoGolpe.y : alto / 2);
    ctx.globalAlpha = aparicion;
    for (const desfase of [0, BLANCO_ONDA_MS / 2]) {
      const onda = ((ahora + desfase) % BLANCO_ONDA_MS) / BLANCO_ONDA_MS;
      trazarArco(radio + onda * 62, `rgba(186,230,253,${0.6 * (1 - onda)})`, 2);
    }
    rellenarDisco(radio + 6, "rgba(6,14,30,0.45)");
    ctx.shadowColor = BLANCO_COLOR;
    ctx.shadowBlur = 18;
    trazarArco(radio, "rgba(255,255,255,0.95)", 3);
    trazarArco(radio * 0.64, BLANCO_COLOR, radio * 0.16);
    trazarArco(radio * 0.32, "rgba(255,255,255,0.95)", 3);
    rellenarDisco(radio * 0.13, BLANCO_COLOR);
    ctx.shadowBlur = 0;
    for (let i = 0; golpes && i < GOLPES_PARA_ROMPER; i++) {
      const tramo = (Math.PI * 2) / GOLPES_PARA_ROMPER;
      const desde = -Math.PI / 2 + tramo * i + 0.16;
      trazarArco(radio + 12, i < golpes ? "#67e8f9" : "rgba(255,255,255,0.28)", 4, desde, desde + tramo - 0.32);
    }
    ctx.restore();
  }

  function sacudir(fuerza: number) {
    ctx.translate((Math.random() - 0.5) * fuerza, (Math.random() - 0.5) * fuerza);
  }

  function dibujarRotura(segundos: number) {
    let vivas = 0;
    for (const pieza of piezas) {
      const t = Math.max(0, segundos - pieza.retraso);
      const x = pieza.x + pieza.vx * t;
      const y = pieza.y + pieza.vy * t + 1150 * t * t;
      const opacidad = Math.max(0, 1 - Math.max(0, t - 0.5) / 0.65);
      if (y - pieza.alto * 2 > alto || opacidad <= 0) continue;
      vivas++;
      const zoom = 1 + pieza.zoom * t;
      const canto = Math.cos(pieza.volteo * t);
      ctx.save();
      ctx.globalAlpha = opacidad;
      ctx.translate(x, y);
      ctx.rotate(pieza.giro * t);
      ctx.scale(zoom * (Math.abs(canto) < 0.12 ? 0.12 : canto), zoom);
      ctx.drawImage(pieza.imagen, -pieza.ancho / 2, -pieza.alto / 2, pieza.ancho, pieza.alto);
      if (t > 0 && Math.abs(canto) < 0.4) {
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = opacidad * (0.4 - Math.abs(canto));
        ctx.drawImage(pieza.imagen, -pieza.ancho / 2, -pieza.alto / 2, pieza.ancho, pieza.alto);
      }
      ctx.restore();
    }

    for (const astilla of astillas) {
      if (segundos > astilla.vida) continue;
      const x = ultimoGolpe.x + astilla.vx * segundos;
      const y = ultimoGolpe.y + astilla.vy * segundos + 600 * segundos * segundos;
      const giro = astilla.giro * segundos;
      ctx.fillStyle = `rgba(224,242,254,${(1 - segundos / astilla.vida) * 0.9})`;
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(giro) * astilla.tamano, y + Math.sin(giro) * astilla.tamano);
      ctx.lineTo(x + Math.cos(giro + 2.4) * astilla.tamano * 0.5, y + Math.sin(giro + 2.4) * astilla.tamano * 0.5);
      ctx.lineTo(x + Math.cos(giro + 4.2) * astilla.tamano * 0.7, y + Math.sin(giro + 4.2) * astilla.tamano * 0.7);
      ctx.fill();
    }

    if (segundos < 0.2) {
      ctx.fillStyle = `rgba(210,238,255,${(0.2 - segundos) * 1.5})`;
      ctx.fillRect(0, 0, ancho, alto);
    }
    return vivas;
  }

  function cuadro(ahora: number) {
    if (terminado) return;
    ctx.setTransform(escala, 0, 0, escala, 0, 0);
    ctx.clearRect(0, 0, ancho, alto);

    if (!fractura) {
      const golpe = marcas.length ? Math.max(0, 1 - (ahora - ultimoGolpe.momento) / 220) : 0;
      sacudir(golpe * (5 + marcas.length * 3));
      ctx.drawImage(textura, 0, 0, ancho, alto);
      dibujarLuz();
      dibujarDestello(ahora);
      dibujarMarcas();
      dibujarBlanco(ahora);
    } else if (ahora - inicioRotura < GRIETA_MS) {
      const avance = Math.max(0, ahora - inicioRotura) / GRIETA_MS;
      sacudir((1 - avance) * 14);
      ctx.drawImage(textura, 0, 0, ancho, alto);
      dibujarMarcas();
      dibujarRed(1 - Math.pow(1 - avance, 3), [ultimoGolpe.x, ultimoGolpe.y]);
    } else {
      alRomper();
      if (!dibujarRotura((ahora - inicioRotura - GRIETA_MS) / 1000)) {
        terminado = true;
        alTerminar();
        return;
      }
    }
    cuadroId = requestAnimationFrame(cuadro);
  }

  function presionar(x: number = ancho / 2, y: number = alto / 2) {
    if (fractura || terminado) return;
    ultimoGolpe.x = x;
    ultimoGolpe.y = y;
    ultimoGolpe.momento = performance.now();
    const golpe = marcas.length + 1;

    if (golpe < GOLPES_PARA_ROMPER) {
      marcas.push(grietaLocal(x, y, 60 + golpe * 80));
      sonido.sonar(0.12 + golpe * 0.08, 0.18 + golpe * 0.09, golpe * 4);
      navigator.vibrate?.(20 + golpe * 20);
      return;
    }

    fractura = fracturar(x, y, ancho, alto);
    const { alcance, poligonos } = fractura;
    piezas = poligonos.flatMap((puntos) => crearPieza(puntos, [x, y], alcance) ?? []);
    astillas = Array.from({ length: ancho < ANCHO_MOVIL ? 90 : 220 }, () => {
      const angulo = Math.random() * Math.PI * 2;
      const velocidad = 90 + Math.random() * 700;
      return {
        vx: Math.cos(angulo) * velocidad,
        vy: Math.sin(angulo) * velocidad - 140,
        tamano: Math.random() * 5 + 2,
        giro: Math.random() * 12,
        vida: 0.5 + Math.random(),
      };
    });
    sonido.sonar(1.1, 0.45, 28);
    navigator.vibrate?.([50, 30, 90]);
    inicioRotura = performance.now();
  }

  function alPresionar(evento: PointerEvent) {
    if (!evento.isPrimary) return;
    evento.preventDefault();
    presionar(evento.clientX, evento.clientY);
  }

  function alMover(evento: PointerEvent) {
    if (!puntero.activo) {
      puntero.vistoX = evento.clientX;
      puntero.vistoY = evento.clientY;
    }
    puntero.activo = true;
    puntero.x = evento.clientX;
    puntero.y = evento.clientY;
  }

  function alSalir() {
    puntero.activo = false;
  }

  function alRedimensionar() {
    if (!fractura) medir();
  }

  function destruir() {
    terminado = true;
    cancelAnimationFrame(cuadroId);
    lienzo.removeEventListener("pointerdown", alPresionar);
    lienzo.removeEventListener("pointermove", alMover);
    lienzo.removeEventListener("pointerleave", alSalir);
    window.removeEventListener("resize", alRedimensionar);
    sonido.cerrar();
  }

  medir();
  lienzo.addEventListener("pointerdown", alPresionar);
  lienzo.addEventListener("pointermove", alMover);
  lienzo.addEventListener("pointerleave", alSalir);
  window.addEventListener("resize", alRedimensionar);
  cuadroId = requestAnimationFrame(cuadro);

  return { presionar, destruir };
}
