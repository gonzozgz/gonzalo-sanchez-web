// Descargas de cada skill: skill.zip (Claude la pide en una carpeta dentro de un ZIP) y SKILL.md (Gemini acepta el archivo suelto).
import type { APIRoute } from 'astro';
import { crc32 } from 'node:zlib';

const skills = import.meta.glob('/recetas/*/*/SKILL.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export const getStaticPaths = () =>
  Object.entries(skills).flatMap(([ruta, texto]) =>
    ['skill.zip', 'SKILL.md'].map((archivo) => ({ params: { id: ruta.split('/').at(-2), archivo }, props: { texto } })),
  );

// ZIP de un solo archivo, sin comprimir.
function zip(nombre: string, texto: string) {
  const n = Buffer.from(nombre);
  const datos = Buffer.from(texto);
  const comun = Buffer.alloc(26); // versión, UTF-8, sin compresión, 1-1-1980, CRC, tamaños, largo del nombre
  comun.writeUInt16LE(20, 0);
  comun.writeUInt16LE(0x0800, 2);
  comun.writeUInt16LE(0x21, 8);
  comun.writeUInt32LE(crc32(datos), 10);
  comun.writeUInt32LE(datos.length, 14);
  comun.writeUInt32LE(datos.length, 18);
  comun.writeUInt16LE(n.length, 22);
  const local = Buffer.concat([Buffer.from('PK\x03\x04'), comun, n, datos]);
  const indice = Buffer.concat([Buffer.from('PK\x01\x02'), Buffer.from([20, 0]), comun, Buffer.alloc(14), n]);
  const fin = Buffer.alloc(22);
  fin.write('PK\x05\x06', 'latin1');
  fin.writeUInt16LE(1, 8);
  fin.writeUInt16LE(1, 10);
  fin.writeUInt32LE(indice.length, 12);
  fin.writeUInt32LE(local.length, 16);
  return Buffer.concat([local, indice, fin]);
}

export const GET: APIRoute = ({ params, props }) => {
  if (params.archivo === 'SKILL.md') return new Response(props.texto);
  const nombre = props.texto.match(/^name: (.+)$/m)![1];
  return new Response(new Uint8Array(zip(`${nombre}/SKILL.md`, props.texto)));
};
