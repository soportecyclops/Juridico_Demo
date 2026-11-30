/* Marchetti & Asociados: una balanza de bronce procedural. El fiel se inclina con el scroll:
   la carga de documentos en un platillo, el peso de la ley en el otro, y el equilibrio final. */
import { EscenaBase, THREE, brillo, particulas, rnd } from './motor/base3d.js';

const L = 3.4;                 // medio brazo
const Y0 = 4.2;                // altura del eje

export class Escena extends EscenaBase {
  constructor(canvas, o = {}) {
    super(canvas, { ...o, fondo: 0x07130e, bloomBase: 0.6, exposicion: 1.05, fov: 30, envInt: 0.75, extraS: { inclina: 0.2, docs: 0, glow: 0.5, sello: 0, balanceo: 0 } });
  }
  construir(scene, grupo) {
    scene.fog = new THREE.FogExp2(0x07130e, 0.018);
    const oro = new THREE.MeshStandardMaterial({ color: 0xc9a35c, metalness: 1, roughness: 0.27, envMapIntensity: 1.5 });
    const oroOsc = new THREE.MeshStandardMaterial({ color: 0x8a6f3d, metalness: 1, roughness: 0.4, envMapIntensity: 1.2 });
    const marmol = new THREE.MeshStandardMaterial({ color: 0x1d3a31, metalness: 0.2, roughness: 0.35, envMapIntensity: 0.9 });
    this.oro = oro;
    // base y columna
    const base = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.5, 0.5, 64), marmol); base.position.y = 0.25; grupo.add(base);
    const base2 = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.8, 0.35, 64), oroOsc); base2.position.y = 0.67; grupo.add(base2);
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.22, Y0 - 0.8, 32), oro); col.position.y = (Y0 + 0.85) / 2; grupo.add(col);
    for (const y of [1.2, 2.4]) { const a = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.05, 16, 40), oro); a.rotation.x = Math.PI / 2; a.position.y = y; grupo.add(a); }
    const esf = new THREE.Mesh(new THREE.SphereGeometry(0.3, 40, 24), oro); esf.position.y = Y0 + 0.05; grupo.add(esf);
    const aguja = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.9, 20), oro); aguja.position.y = Y0 + 0.7; grupo.add(aguja);
    // fiel (brazo)
    const fiel = (this.fiel = new THREE.Group()); fiel.position.y = Y0; grupo.add(fiel);
    const brazo = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, L * 2, 24), oro); brazo.rotation.z = Math.PI / 2; fiel.add(brazo);
    for (const s of [-1, 1]) {
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.14, 24, 16), oro); p.position.x = s * L; fiel.add(p);
      const t = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.5, 20), oroOsc); t.rotation.z = -s * Math.PI / 2; t.position.x = s * (L + 0.3); fiel.add(t);
    }
    // platillos
    this.platos = [-1, 1].map((s) => {
      const g = new THREE.Group(); grupo.add(g);
      const cuenco = new THREE.Mesh(new THREE.SphereGeometry(1.25, 56, 20, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xc9a35c, metalness: 1, roughness: 0.25, envMapIntensity: 1.6, side: THREE.DoubleSide }));
      cuenco.scale.y = 0.34; cuenco.position.y = -1.9; g.add(cuenco);
      const aro = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.035, 12, 80), oro); aro.rotation.x = Math.PI / 2; aro.position.y = -1.9; g.add(aro);
      const mat = new THREE.LineBasicMaterial({ color: 0xc9a35c, transparent: true, opacity: 0.9 });
      for (let k = 0; k < 3; k++) {
        const a = k / 3 * Math.PI * 2 + 0.5, pts = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(Math.cos(a) * 1.25, -1.9, Math.sin(a) * 1.25)];
        g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat));
      }
      return g;
    });
    // carga: pila de documentos (platillo izquierdo) y esfera de bronce (derecho)
    this.docs = [];
    const papel = new THREE.MeshStandardMaterial({ color: 0xf1ead9, roughness: 0.85, metalness: 0, emissive: 0x2a2418, emissiveIntensity: 0.3 });
    for (let i = 0; i < 7; i++) {
      const d = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.07, 0.72), papel);
      d.userData.i = i; d.rotation.y = (rnd() - 0.5) * 0.6; d.visible = false; this.platos[0].add(d); this.docs.push(d);
    }
    this.peso = new THREE.Mesh(new THREE.SphereGeometry(0.62, 40, 28), new THREE.MeshStandardMaterial({ color: 0x2a3b34, metalness: 1, roughness: 0.2, envMapIntensity: 1.6 }));
    this.platos[1].add(this.peso);
    // sello de lacre
    this.sello = new THREE.Mesh(new THREE.TorusGeometry(2.7, 0.018, 8, 160), new THREE.MeshBasicMaterial({ color: new THREE.Color(0, 0, 0), transparent: true }));
    this.sello.position.y = Y0 - 1; grupo.add(this.sello);
    // luces
    scene.add(new THREE.AmbientLight(0x4a6a5c, 0.5));
    const key = new THREE.SpotLight(0xffe2ac, 90, 40, 0.5, 0.6, 1.4); key.position.set(-6, 12, 8); key.target.position.set(0, 3, 0); scene.add(key, key.target); this.key = key;
    const rim = new THREE.DirectionalLight(0x6fb59a, 1.1); rim.position.set(7, 5, -7); scene.add(rim);
    this.halo = brillo(scene, '201,163,92', 0, Y0, -6, 20, 0);
    this.polvo = particulas({ n: this.movil ? 60 : 160, caja: [16, 10, 12], color: [1, 0.85, 0.55], alfa: 0.4, sube: 0.05, tam: [1.3, 2.6], px: this.renderer.getPixelRatio() });
    this.polvo.position.y = 4; scene.add(this.polvo);
  }
  puntosPx() { return [this.polvo]; }
  actualizar(u, dt, S) {
    const ig = S.ignite;
    const ang = S.inclina + Math.sin(u * 0.9) * 0.018 * (0.4 + S.balanceo);
    this.fiel.rotation.z = ang;
    this.platos.forEach((g, i) => {
      const s = i ? 1 : -1;
      g.position.set(s * L * Math.cos(ang), Y0 + s * L * Math.sin(ang) * -1 * -1, 0);
      g.position.y = Y0 + (s * -1) * L * Math.sin(ang) * -1;
      g.rotation.z = Math.sin(u * 1.3 + i) * 0.012;
    });
    // el izquierdo (s=-1) baja cuando ang > 0
    this.platos[0].position.set(-L * Math.cos(ang), Y0 - L * Math.sin(ang), 0);
    this.platos[1].position.set(L * Math.cos(ang), Y0 + L * Math.sin(ang), 0);
    this.docs.forEach((d) => { const t = Math.min(1, Math.max(0, S.docs - d.userData.i)); d.visible = t > 0.01; d.position.set(0, -1.76 + d.userData.i * 0.075 + (1 - t) * 1.2, 0); d.scale.setScalar(0.4 + 0.6 * t); });
    this.peso.position.y = -1.9 + 0.38;
    this.key.intensity = 90 * ig; this.halo.opacity = (0.1 + S.glow * 0.2) * ig;
    this.sello.material.opacity = Math.min(1, S.sello * 2) * (1 - Math.max(0, S.sello - 0.85) * 5);
    const r = 2.2 + S.sello * 2.2; this.sello.scale.set(r / 2.7, r / 2.7, r / 2.7);
    this.sello.material.color.setRGB(0.9 * 2.2 * ig, 0.7 * 2.2 * ig, 0.35 * 2.2 * ig);
    this.polvo.material.uniforms.uT.value = u;
  }
}
