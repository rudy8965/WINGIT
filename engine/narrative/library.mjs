// Memuat library aset dari repo untuk Narrative Engine.
import fs from 'node:fs';
import path from 'node:path';

export function loadLibrary(root) {
  const read = (rel) => JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'));
  return {
    characters: read('data/characters.json').items, props: read('data/props.json').items, effects: read('data/effects.json').items, environments: read('data/environments.json').items,
    state_machine: read('animation/state-machines/states.json'), camera_presets: read('animation/camera-presets/presets.json').presets,
  };
}
