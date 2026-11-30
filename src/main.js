import { gsap } from 'gsap';
import './motor/motor.css';
import './tema.css';
import { iniciar } from './motor/motor.js';
import { crearSonido } from './motor/sonido.js';
import { T, turnero } from './config.js';
import { iniciarOrientacion } from './extra.js';

const PRE = {
  hero:  { camZ: 17, camY: 4.4, orbita: 0.35, lookY: 3.6, offX: -0.22, offY: 0, tilt: 0, inclina: 0.2, docs: 0, glow: 0.5, sello: 0, balanceo: 0, bloom: 1 },
  t1:    { camZ: 16, camY: 4, orbita: 0.1, lookY: 3.4, offX: -0.22, offY: 0, tilt: 0, inclina: 0.3, docs: 0, glow: 0.6, sello: 0, balanceo: 0.5, bloom: 1 },
  t2:    { camZ: 15, camY: 3, orbita: -0.35, lookY: 3, offX: -0.24, offY: 0, tilt: 0, inclina: -0.28, docs: 6, glow: 0.8, sello: 0, balanceo: 0.2, bloom: 1 },
  t3:    { camZ: 15, camY: 5, orbita: 0.2, lookY: 3.6, offX: -0.22, offY: 0, tilt: 0, inclina: 0, docs: 6, glow: 1, sello: 0.6, balanceo: 1, bloom: 1.05 },
  t4:    { camZ: 17, camY: 4, orbita: 0.7, lookY: 3.6, offX: -0.22, offY: 0, tilt: 0, inclina: 0, docs: 6, glow: 1.2, sello: 1, balanceo: 0, bloom: 1.1 },
  fuera: { camZ: 24, camY: 5, orbita: 1.0, lookY: 3.2, offX: -0.3, offY: 0, tilt: 0, inclina: 0, docs: 6, glow: 0.5, sello: 0, balanceo: 0, bloom: 0.8 },
};
const sonido = crearSonido({});
iniciar({
  clave: 'marchetti', T, turnero, PRE, sonido,
  escena: () => import('./scene.js'),
  camEntrada: 30, volverA: 't4', apagarEn: '#oficio',
  fases: [['Turno', '48 hs'], ['Documentos', 'su carpeta'], ['Evaluación', '40 min'], ['Convenio', 'por escrito']],
  duraciones: [2.2, 1.8, 1.8, 2.2],
  encender(escena, g, quieto) {
    const S = escena.S;
    if (quieto) { S.ignite = 1; escena.dibujar(0); return g.timeline(); }
    return g.timeline().to(S, { ignite: 1, duration: 1.6, ease: 'power2.inOut' });
  },
  intro: {
    colores: ['#C9A35C', '#8FB59A'],
    html: `<div class="intro__caja">
      <svg class="intro__dibujo" viewBox="0 0 320 120" aria-hidden="true" focusable="false">
        <path class="d" d="M160 100V24M120 100H200"/><path class="d s r" d="M70 36H250"/>
        <path class="d s r" d="M70 36L50 76H90Z"/><path class="d s b" d="M250 36L230 76H270Z"/>
      </svg>
      <p class="intro__marca">Marchetti<small>&amp; Asociados</small></p>
      <p class="intro__cuenta"><span id="intro-n">0</span>%</p>
      <button type="button" class="golpe intro__entrar" disabled>Entrar al estudio</button>
    </div>`,
  },
  modulos: [iniciarOrientacion],
});
