// Title & Metadata Generator: hanya memakai hal yang benar-benar ada di cerita.
const cap = (s) => s.replace(/\b\p{L}/gu, (c) => c.toUpperCase());

export function generateMetadata(u, { format = 'long' } = {}) {
  const sup = u.characters.filter((c) => c.category === 'supernatural'), solid = sup.filter((c) => c.confidence !== 'low' && !c.generic);
  const named = u.characters.find((c) => c.kind === 'named' && c.category === 'human') ?? u.characters.find((c) => c.category === 'human');
  const locs = u.locations.map((l) => l.name), first = locs[0] ?? null, climax = u.scenes.find((s) => s.scene_id === u.arc.climax_scene);
  const entity = solid[0]?.asset_name ?? (sup.length ? 'Sosok Misterius' : null), hero = named?.name ?? null;
  let title;
  if (entity && first) title = `${entity} di ${first}: ${hero ? `Malam Mengerikan ${hero}` : 'Cerita Horor'}`;
  else if (entity) title = `${entity}: Cerita Horor Animasi`;
  else if (hero && first) title = `${hero} di ${first}: Cerita Horor Animasi`;
  else title = first ? `Horor di ${first}` : 'Cerita Horor Animasi';
  const max = format === 'shorts' ? 60 : 70;
  if (title.length > max) title = title.slice(0, max - 1).replace(/[\s:,-]+\S*$/, '') + '…';
  let thumb;
  if (climax?.boundary_reasons.includes('supernatural_intro')) thumb = 'SIAPA DIA?';
  else if (climax?.actions.some((a) => ['run', 'sprint'].includes(a.motion))) thumb = 'LARI!';
  else if (climax?.actions.some((a) => a.motion === 'fear')) thumb = 'KETAKUTAN';
  else thumb = (first ?? 'HOROR').toUpperCase().split(' ').slice(0, 2).join(' ');
  const opening = u.scenes[0].narration[0];
  const tags = [...new Set(['horor', 'cerita horor', 'animasi horor', 'horor indonesia', 'wayang', ...locs.map((l) => l.toLowerCase()), ...solid.map((c) => c.asset_name.toLowerCase())])];
  const hashtags = ['#horor', '#ceritahoror', '#animasihoror', '#RHStory', ...(format === 'shorts' ? ['#Shorts'] : [])];
  const description = [opening, '', `Cerita horor animasi siluet wayang Indonesia berdurasi ${Math.round(u.duration)} detik.`, `Lokasi: ${locs.join(', ') || '-'}.`, '', hashtags.join(' ')].join('\n');
  const notes = [];
  if (sup.length && !solid.length) notes.push('Sosok supernatural dikenali dengan keyakinan rendah; judul memakai "Sosok Misterius" agar tidak menyesatkan.');
  return { title, overlay_title: cap(first ?? 'RH Story').slice(0, 40), thumbnail_text: thumb, opening_line: opening, description, tags, hashtags, notes, title_note: 'Judul metadata YouTube terpisah dari overlay_title (teks di dalam video).' };
}
