/* "Orientá tu caso": materia + urgencia + documentación → balanza, faltantes y abogado sugerido. No da asesoramiento legal. */
const MAT = {
  laboral: { n: 'Laboral', pro: 'martin', hon: 'Cuota litis, pactada por escrito', docs: ['Recibos de sueldo', 'Telegramas o cartas documento', 'Mensajes o mails con el empleador', 'Contrato o constancia de alta', 'Certificados médicos (si hubo accidente)'] },
  familia: { n: 'Familia', pro: 'paula', hon: 'Honorarios por etapa', docs: ['DNI de ambas partes', 'Partida de matrimonio o de hijos', 'Comprobantes de ingresos y gastos', 'Convenios o acuerdos previos', 'Mensajes sobre cuidado o alimentos'] },
  sucesiones: { n: 'Sucesiones', pro: 'ricardo', hon: 'Honorarios por etapa', docs: ['Partida de defunción', 'DNI y partidas de los herederos', 'Escrituras o títulos de inmuebles', 'Testamento (si existe)', 'Cuentas o bienes registrables'] },
  danos: { n: 'Daños y perjuicios', pro: 'martin', hon: 'Cuota litis, pactada por escrito', docs: ['Denuncia o acta del hecho', 'Fotos y videos', 'Historia clínica o certificados', 'Presupuestos o facturas de gastos', 'Datos de testigos y de la otra parte'] },
};
const NS = 'http://www.w3.org/2000/svg';
const SVG = `
<svg class="bal-svg" viewBox="0 0 520 300" role="img" aria-labelledby="bl-t" focusable="false">
  <title id="bl-t">Balanza que se equilibra con la documentación reunida</title>
  <rect x="236" y="262" width="48" height="10" rx="3" fill="#8a6f3d"/><rect x="214" y="272" width="92" height="12" rx="3" fill="#c9a35c"/>
  <rect x="256" y="62" width="8" height="200" rx="3" fill="#c9a35c"/><circle cx="260" cy="58" r="10" fill="#e3c88a"/>
  <g id="fiel"><rect x="90" y="54" width="340" height="8" rx="4" fill="#c9a35c"/></g>
    <g id="pl-i"><path d="M0 0 L-60 90 M0 0 L60 90" stroke="#c9a35c" stroke-width="1.5" fill="none"/><path d="M-70 90 H70 Q60 120 0 120 Q-60 120 -70 90Z" fill="#c9a35c"/><g id="pila"></g></g>
    <g id="pl-d"><path d="M0 0 L-60 90 M0 0 L60 90" stroke="#c9a35c" stroke-width="1.5" fill="none"/><path d="M-70 90 H70 Q60 120 0 120 Q-60 120 -70 90Z" fill="#c9a35c"/><circle cx="0" cy="76" r="14" fill="#2a3b34" stroke="#e3c88a" stroke-width="2"/></g>
  <text id="bal-t" x="260" y="30" text-anchor="middle" class="b-v">0 de 5</text>
  <text x="260" y="296" text-anchor="middle" class="b-s">documentación reunida</text>
</svg>`;

export function iniciarOrientacion({ gsap: g, turnero, irA, quieto }) {
  const raiz = document.getElementById('armar'); if (!raiz) return;
  raiz.querySelector('.armar__escena').insertAdjacentHTML('afterbegin', SVG);
  const $ = (s) => raiz.querySelector(s);
  const sel = { materia: 'laboral', urg: 'normal' }, marcados = new Set();
  const lista = $('#docs-lista'), fiel = $('#fiel'), pila = $('#pila');
  const A = { ang: 0 };
  const dibujar = () => {
    const a = A.ang, r = a * Math.PI / 180, L = 170;
    fiel.setAttribute('transform', `rotate(${a} 260 58)`);
    const x1 = 260 - L * Math.cos(r), y1 = 58 - L * Math.sin(r), x2 = 260 + L * Math.cos(r), y2 = 58 + L * Math.sin(r);
    $('#pl-i').setAttribute('transform', `translate(${x1} ${y1 + 4})`);
    $('#pl-d').setAttribute('transform', `translate(${x2} ${y2 + 4})`);
  };
  function armarLista() {
    lista.innerHTML = ''; marcados.clear();
    MAT[sel.materia].docs.forEach((t, i) => {
      const l = document.createElement('label'); l.className = 'check'; l.innerHTML = '<input type="checkbox" value="' + i + '"><span></span>'; l.querySelector('span').textContent = t;
      l.querySelector('input').addEventListener('change', (e) => { e.target.checked ? marcados.add(i) : marcados.delete(i); pintar(); });
      lista.appendChild(l);
    });
  }
  function pintar() {
    const m = MAT[sel.materia], n = marcados.size, tot = m.docs.length;
    $('#bal-t').textContent = n + ' de ' + tot;
    pila.innerHTML = '';
    for (let i = 0; i < n; i++) { const r = document.createElementNS(NS, 'rect'); r.setAttribute('x', -30 + (i % 2) * 3); r.setAttribute('y', 84 - i * 7); r.setAttribute('width', 60); r.setAttribute('height', 6); r.setAttribute('rx', 1); r.setAttribute('fill', '#f1ead9'); r.setAttribute('stroke', '#8a6f3d'); r.setAttribute('stroke-width', .6); pila.appendChild(r); }
    const tgt = 7 - (n / tot) * 7;   // vacío: pesa la duda; completo: equilibrio
    const tilt = -tgt * 0.0 + (tot ? (1 - n / tot) * 9 : 0); // izquierdo (documentos) sube si está vacío
    if (quieto) { A.ang = tilt; dibujar(); } else g.to(A, { ang: tilt, duration: 0.8, ease: 'elastic.out(1,0.55)', onUpdate: dibujar });
    const faltan = m.docs.filter((_, i) => !marcados.has(i));
    const urg = sel.urg === 'ya' ? 'Llame hoy al 11 2000-1994: con un plazo corriendo conviene no esperar al turno.' : 'Turno dentro de las 48 horas hábiles.';
    $('#armar-lectura').innerHTML =
      '<li><b>' + m.n + '</b><span>Lo lleva el equipo de ' + (sel.materia === 'familia' ? 'Paula Ibáñez' : sel.materia === 'sucesiones' ? 'Ricardo Sosa' : 'Martín Marchetti') + '. <em>' + m.hon + '</em></span></li>' +
      '<li><b>Falta reunir</b><span>' + (faltan.length ? faltan.map((x) => x.toLowerCase()).join(', ') + '.' : 'Nada: tiene todo lo habitual para una primera reunión.') + '</span></li>' +
      '<li><b>Plazo</b><span>' + urg + ' Los plazos para reclamar son limitados: en la consulta confirmamos el suyo.</span></li>';
    const b = $('#armar-reservar'); b.dataset.pro = m.pro;
    b.dataset.nota = m.n + (sel.urg === 'ya' ? ' (urgente: hay un plazo corriendo)' : '') + ' · documentación: ' + n + ' de ' + tot + (faltan.length ? ' (falta: ' + faltan.join(', ') + ')' : '');
  }
  raiz.querySelectorAll('input[type=radio]').forEach((i) => i.addEventListener('change', () => { sel[i.name] = i.value; if (i.name === 'materia') armarLista(); pintar(); }));
  $('#armar-reservar').addEventListener('click', (e) => { turnero.preparar('primera', e.currentTarget.dataset.nota, e.currentTarget.dataset.pro); irA('#turnero'); });
  armarLista(); pintar();
}
