import { crearTiempo } from './motor/tiempo.js';
import { crearTurnero } from './motor/turnero.js';

export const T = crearTiempo({
  paso: 60, abre: 540, cierra: 1080, abierto: (d) => d >= 1 && d <= 5,
  textoAbierto: 'Atendiendo con turno', verbo: 'cerramos',
  servicios: [
    { id: 'primera', n: 'Primera consulta (sin cargo)', p: 0, m: 40, d: '40 min' },
    { id: 'video', n: 'Primera consulta por videollamada', p: 0, m: 40, d: '40 min' },
  ],
  equipo: [
    { id: 'martin', n: 'Martín Marchetti', corto: 'Martín', rol: 'Laboral y daños', esp: 'Despidos, accidentes de trabajo y responsabilidad civil.', libres: [3], desde: 540, tono: '#C9A35C' },
    { id: 'paula', n: 'Paula Ibáñez', corto: 'Paula', rol: 'Familia', esp: 'Divorcios, alimentos y cuidado personal. Prioriza el acuerdo.', libres: [5], desde: 600, tono: '#8FB59A' },
    { id: 'ricardo', n: 'Ricardo Sosa', corto: 'Ricardo', rol: 'Sucesiones', esp: 'Declaratorias, inscripciones y particiones.', libres: [2], desde: 540, tono: '#9AA9C4' },
  ],
});
export const turnero = crearTurnero({
  T, WA: '5491120001994', negocio: 'Marchetti & Asociados', lugar: 'Av. Callao\\, Balvanera\\, CABA',
  equipo: { rotulo: 'Abogado', titulo: 'Elija con quién hablar', recomendado: 'Sugerido para su caso', sin: 'El primer horario con lugar, con quien esté.' },
  tituloServicio: 'Elija cómo quiere la consulta', prefijoNota: 'Orientación',
  campos: [{ id: 'tel', label: 'Teléfono (WhatsApp)', tipo: 'tel', auto: 'tel', req: true, err: 'Déjenos un teléfono donde ubicarlo.' }],
  etiquetaNota: 'De qué se trata', placeholderNota: 'Cuéntenos en una línea de qué se trata. Queda amparado por el secreto profesional.',
  mensaje: (est, c) => 'Hola, soy ' + est.nombre + '. Quisiera reservar «' + c.servicio.n + '»' + (c.pro ? ' con ' + c.pro.corto : '') + ' el ' + c.cuando + '. Mi teléfono: ' + (est.campos.tel || '-') + '.' + (est.nota ? ' ' + est.nota : ''),
  notaDemo: 'Demo: el turno no queda registrado hasta que lo confirme el estudio. La primera consulta no tiene costo. Lo que cuente queda amparado por el secreto profesional.',
});
