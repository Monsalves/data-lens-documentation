// Generate GitHub-readable summaries from the same sources as the portal.
import {mkdir,writeFile} from 'node:fs/promises';
import {areas} from '../src/lib/vertical.ts';
import {measurements} from '../src/lib/vertical-mediciones.ts';
import {details} from '../src/lib/vertical-aplicar.ts';
const root=new URL('../docs/',import.meta.url);
const site='https://monsalves.github.io/data-lens-documentation/';
const link=(name,url)=>`[${name}](${url})`;
await mkdir(root,{recursive:true});
for(const area of areas){
 const dir=new URL(area.slug+'/',root);await mkdir(dir,{recursive:true});
 const index=[`# ${area.title}`,'',area.description,'','## Capítulos','',...area.topics.map(t=>`- [${t.title}](${t.slug}.md)`),'','[Volver al índice](../README.md) · [Portal]('+site+')',''].join('\n');
 await writeFile(new URL('README.md',dir),index);
 for(const t of area.topics){
 const body=[`# ${t.title}`,'',t.lead,'',...t.cards.flatMap(c=>[`## ${c.title}`,'',c.body,'',...(c.example?[`**Ejemplo:** ${c.example}`,'']:[])]),...(t.slug==='mediciones'?['[Consultar las 18 fichas de mediciones](../mediciones/README.md)','']:[]),`**Idea clave:** ${t.takeaway}`,'','## Fuentes','',...t.sources.map(([label,url])=>'- '+link(label,url)),'','[Capítulo completo con tablas, diagramas y navegación en el portal]('+site+'vertical/'+t.slug+'/)','','[Volver a la sección](README.md)',''].join('\n');
 await writeFile(new URL(t.slug+'.md',dir),body);
 }
}
const md=new URL('mediciones/',root);await mkdir(md,{recursive:true});
await writeFile(new URL('README.md',md),['# Catálogo de mediciones','',...measurements.map(m=>`- [${m.id} · ${m.title}](${m.id.toLowerCase()}.md) — ${m.pillar}`),'','[Volver al índice](../README.md)',''].join('\n'));
for(const m of measurements){const d=details[m.id];await writeFile(new URL(m.id.toLowerCase()+'.md',md),[`# ${m.id} · ${m.title}`,'',`**Pilar:** ${m.pillar}`,'',m.purpose,'','## Buena práctica',d.practice,'','## Alcance y método',d.scope,'',d.method,'','## Evidencia',m.evidence,'','## Indicadores',...d.indicators.map(i=>'- '+i),'','## Interpretación',m.interpretation,'','## Ejemplo ilustrativo',d.example,'','**Acción posible:** '+d.action,'','## Limitaciones',m.limit,'','[Documentación oficial de AWS]('+d.source+')','[Colector en Data Lens v1](https://github.com/Monsalves/data-lens-v1/blob/main/backend/evaluation/report/'+d.module+')','','[Ficha en el portal]('+site+'vertical/medicion/'+m.id.toLowerCase()+'/) · [Catálogo](README.md)',''].join('\n'))}
await writeFile(new URL('README.md',root),['# Documentación de Data Lens','','El portal contiene la edición completa; estas páginas Markdown permiten consultar sus conceptos y fichas directamente en GitHub.','','## Secciones','',...areas.map(a=>'- ['+a.title+']('+a.slug+'/README.md)'),'','- [Catálogo de mediciones](mediciones/README.md)','','[Portal de documentación]('+site+')',''].join('\n'));

