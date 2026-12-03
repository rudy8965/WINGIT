// Leksikon bahasa Indonesia untuk Narrative Engine (berbasis aturan, bukan model bahasa).
// Format kata kerja: [pola, motion engine | null, jenis, label]
export const VERBS = [
  ['berhenti berlari', 'idle', 'stop'], ['menghentikan langkah', 'idle', 'stop'], ['berhenti', 'idle', 'stop'], ['terhenti', 'idle', 'stop'],
  ['berjalan perlahan', 'walk_slow', 'loco'], ['berjalan pelan-pelan', 'walk_slow', 'loco'], ['berjalan pelan', 'walk_slow', 'loco'], ['melangkah perlahan', 'walk_slow', 'loco'],
  ['berjalan kaki', 'walk', 'loco'], ['berjalan', 'walk', 'loco'], ['melangkahkan', 'walk', 'loco'], ['melangkah', 'walk', 'loco'],
  ['menapaki', 'walk', 'loco'], ['menyusuri', 'walk', 'loco'], ['menelusuri', 'walk', 'loco'],
  ['melewati', 'walk', 'weak'], ['melintasi', 'walk', 'weak'], ['menghampiri', 'walk', 'weak'], ['mendekati', 'walk', 'weak'], ['mendatangi', 'walk', 'weak'],
  ['mengendap-endap', 'sneak', 'loco'], ['mengendap', 'sneak', 'loco'], ['berjingkat-jingkat', 'sneak', 'loco'], ['berjingkat', 'sneak', 'loco'], ['menyelinap', 'sneak', 'loco'],
  ['berlari-lari', 'run', 'loco'], ['berlari', 'run', 'loco'], ['melarikan diri', 'run', 'loco'], ['terbirit-birit', 'run', 'loco'], ['kabur', 'run', 'loco'], ['lari', 'run', 'loco'],
  ['ngebut', 'sprint', 'loco'],
  ['menoleh ke belakang', 'look_back', 'look'], ['menengok ke belakang', 'look_back', 'look'], ['melihat ke belakang', 'look_back', 'look'], ['menoleh', 'look_back', 'look'], ['menengok', 'look_back', 'look'],
  ['terdiam', 'idle', 'quiet'], ['mematung', 'idle', 'quiet'], ['membeku', 'idle', 'quiet'], ['diam', 'idle', 'quiet'],
  ['berdiri', 'idle', 'stand'], ['menunggu', 'idle', 'stand'],
  ['gemetar', 'fear', 'emo'], ['bergetar', 'fear', 'emo'], ['menggigil', 'fear', 'emo'], ['ketakutan', 'fear', 'emo'],
  ['melayang-layang', 'float', 'float'], ['melayang', 'float', 'float'], ['mengambang', 'float', 'float'], ['terbang', 'float', 'float'],
  ['melompat-lompat', 'hop', 'jump'], ['melompat', 'hop', 'jump'], ['meloncat', 'hop', 'jump'],
  ['muncul', 'idle', 'appear'], ['menampakkan diri', 'idle', 'appear'],
  // Gerakan batch 2 (kind 'act'): duduk, jatuh, merangkak, interaksi, ekspresi.
  ['duduk di lantai', 'sit_floor', 'act'], ['duduk bersila', 'sit_floor', 'act'], ['duduk', 'sit', 'act'], ['terduduk', 'sit', 'act'], ['berlutut', 'kneel', 'act'], ['bersimpuh', 'kneel', 'act'],
  ['bangkit', 'stand_up', 'act'], ['bangun', 'stand_up', 'act'], ['berdiri kembali', 'stand_up', 'act'],
  ['terjatuh', 'fall', 'act'], ['jatuh', 'fall', 'act'], ['tersungkur', 'fall', 'act'], ['tersandung', 'fall', 'act'], ['terpeleset', 'fall', 'act'],
  ['merangkak', 'crawl', 'act'], ['merayap', 'creep', 'act'],
  ['membuka pintu', 'door_open', 'act'], ['menutup pintu', 'door_close', 'act'], ['menutup', 'door_close', 'act'],
  ['mengambil', 'pickup', 'act'], ['melepas', 'pickup', 'act'], ['melepaskan', 'pickup', 'act'], ['menyembunyikan', 'look_down', 'act'], ['menyelipkan', 'look_down', 'act'], ['mengangguk', 'look_down', 'act'], ['mengaku', 'raise_hand', 'act'], ['menjawab', 'raise_hand', 'act'], ['menyarankan', 'point', 'act'], ['menyuruh', 'point', 'act'], ['turun ke', 'kneel', 'act'], ['memungut', 'pickup', 'act'], ['menunjuk', 'point', 'act'], ['mengangkat tangan', 'raise_hand', 'act'],
  ['terkejut', 'surprise', 'act'], ['tersentak', 'surprise', 'act'], ['kaget', 'surprise', 'act'],
  ['mendongak', 'look_up', 'act'], ['menengadah', 'look_up', 'act'], ['menunduk', 'look_down', 'act'], ['tertunduk', 'look_down', 'act'],
  ['berjalan mundur', 'walk_back', 'act'], ['mundur', 'walk_back', 'act'], ['melangkah mundur', 'walk_back', 'act'],
  ['meluncur', 'glide', 'float'], ['kepala berputar', 'head_spin', 'act'], ['memutar kepala', 'head_spin', 'act'], ['kejang', 'twitch', 'act'], ['tersentak-sentak', 'twitch', 'act'],
  // Dikenali, tetapi gerakannya belum ada di motion library.
  ['menghilang', null, 'unsupported', 'disappear'], ['lenyap', null, 'unsupported', 'disappear'],
  ['menyerang', null, 'unsupported', 'attack'], ['menerkam', null, 'unsupported', 'attack'], ['memukul', null, 'unsupported', 'attack'],
];

export const NEGATION = ['tidak', 'tak', 'belum', 'jangan', 'bukan'];
export const MODAL = ['ingin', 'mau', 'hendak', 'berniat'];
export const BARRIERS = [',', '.', ';', 'tetapi', 'tapi', 'namun', 'lalu', 'kemudian'];
export const MOD_SLOW = ['perlahan', 'perlahan-lahan', 'pelan', 'pelan-pelan', 'lambat', 'hati-hati'];
export const MOD_FAST = ['kencang', 'sekencang-kencangnya', 'sekuat tenaga', 'sekuat-kuatnya', 'secepat mungkin'];
export const MOD_MILD_FAST = ['cepat', 'terburu-buru', 'buru-buru'];
export const MOD_ABRUPT = ['langsung', 'segera', 'mendadak'];

export const EMOTIONS = {
  fear: ['takut', 'ketakutan', 'ngeri', 'merinding', 'panik', 'gemetar', 'menggigil'],
  surprise: ['terkejut', 'kaget'], tense: ['tegang', 'waspada', 'was-was', 'curiga'], curious: ['penasaran'],
  sad: ['sedih', 'menangis', 'pilu'], angry: ['marah', 'murka'], relieved: ['lega'], calm: ['tenang'],
};

export const TIMES = [['tengah malam', 'tengah-malam'], ['dini hari', 'dini-hari'], ['malam', 'malam'], ['subuh', 'subuh'], ['fajar', 'subuh'],
  ['senja', 'senja'], ['petang', 'senja'], ['magrib', 'senja'], ['sore', 'sore'], ['siang', 'siang'], ['pagi', 'pagi']];

export const HEARD = ['terdengar', 'mendengar', 'bergema', 'menggema', 'berbunyi'];
export const SFX = [['suara', 'unknown_sound', false], ['berteriak', 'scream', true], ['teriak', 'scream', true], ['langkah kaki', 'footsteps', false], ['ketukan', 'knock', true], ['mengetuk', 'knock', true],
  ['teriakan', 'scream', true], ['jeritan', 'scream', true], ['menjerit', 'scream', true], ['tangisan', 'cry', true], ['tawa', 'laugh', true],
  ['tertawa', 'laugh', true], ['cekikikan', 'laugh', true], ['lonceng', 'bell', true], ['bisikan', 'whisper', true], ['berbisik', 'whisper', true]];
export const DIRECTIONS = [['dari belakang', 'belakang'], ['di belakang', 'belakang'], ['dari depan', 'depan'], ['dari kiri', 'kiri'], ['dari kanan', 'kanan']];
export const DEST_PREP = ['menuju', 'ke', 'kearah', 'mendekati'];
export const ARRIVE = ['tiba di', 'sampai di', 'memasuki', 'masuk ke'];

export const PROPS = ['pintu', 'jendela', 'lentera', 'lampu minyak', 'obor', 'tongkat', 'keris', 'golok', 'cangkul', 'kursi', 'meja', 'tikar',
  'sumur', 'peti', 'boneka', 'cermin', 'tali', 'kain putih', 'pohon', 'kendi', 'gentong', 'tempat tidur', 'foto keluarga'];

export const ATMOSPHERE = { fog: ['kabut', 'berkabut'], dark: ['gelap', 'kegelapan', 'pekat'], rain: ['hujan'], thunder: ['petir', 'guntur'], fire: ['api', 'kobaran'], smoke: ['asap'], wind: ['angin'] };
export const FOG_THICK = ['tebal', 'pekat', 'lebat'];
export const FOG_THIN = ['tipis'];

export const PRONOUNS = ['ia', 'dia', 'beliau'];
export const MALE_NAMES = ['rudi', 'budi', 'andi', 'agus', 'joko', 'bayu', 'dimas', 'eko', 'fajar', 'hendra', 'irfan', 'rizal', 'sandi', 'tono', 'wawan', 'yoga', 'doni', 'arif', 'bagus', 'candra', 'rahmat', 'slamet', 'anto', 'dedi'];
export const FEMALE_NAMES = ['sari', 'siti', 'dewi', 'rina', 'wati', 'lestari', 'ayu', 'rani', 'putri', 'ratna', 'mega', 'tuti', 'yanti', 'nur', 'fitri', 'lia', 'maya', 'wulan', 'sinta', 'indah'];
export const PLACE_PREFIX = ['desa', 'kampung', 'kota', 'jalan', 'sungai', 'gunung', 'kecamatan', 'dusun', 'pulau'];
export const STOP_CAPS = ['tiba-tiba', 'malam', 'pagi', 'siang', 'sore', 'subuh', 'senja', 'di', 'ke', 'dari', 'pada', 'ketika', 'saat', 'lalu', 'kemudian', 'namun', 'tetapi', 'tapi',
  'setelah', 'sebelum', 'dan', 'yang', 'itu', 'ini', 'ia', 'dia', 'mereka', 'kami', 'kita', 'aku', 'saya', 'sesosok', 'sosok', 'seorang', 'sebuah', 'suara', 'angin', 'hujan', 'kabut',
  'pintu', 'tiba', 'akhirnya', 'sementara', 'semua', 'tidak', 'hari', 'tengah', 'dini', 'dengan', 'karena', 'jika', 'kalau', 'meskipun', 'sambil', 'sana', 'sini', 'tak', 'sebuah', 'cahaya', 'bulan'];
// Kata benda yang jika diikuti nama tokoh library hanya menjadi pewatas ('tali pocong', 'kain kafan'), bukan tokoh.
export const NOUN_MODIFIED = ['tali', 'ikatan', 'kain', 'mayat', 'suara', 'bayangan', 'cerita', 'kisah', 'rumah', 'pintu', 'jendela', 'kuburan', 'makam'];
export const HONORIFIC = { pak: 'ayah', bapak: 'ayah', om: 'ayah', bu: 'ibu', tante: 'ibu', mbak: 'ibu', mas: 'pemuda', mbah: 'kakek', eyang: 'kakek', mbok: 'ibu', nyai: 'ibu', ki: 'kakek', bang: 'pemuda', kak: 'pemuda' };
export const LOC_SKIP_PREV = ['dari', 'balik']; // "dari kuburan", "di balik pohon beringin": asal/penghalang, bukan lokasi tokoh
export const PLURAL = ['mereka'];
export const IGNORE_VERBS = ['bersama', 'berbagai', 'berapa', 'mengenai', 'menjadi', 'terdengar', 'mendengar', 'tentang', 'bernama', 'berada', 'menjelang', 'menurut', 'memang', 'memiliki', 'berasal', 'terlihat', 'tampak', 'bertemu'];

// Kata keadaan properti: kata yang muncul dalam 3 token setelah nama properti mengubah state properti itu (jika propertinya punya state tsb).
export const PROP_STATE_MAP = { terbuka: 'open', dibuka: 'open', membuka: 'open', tertutup: 'default', ditutup: 'default', menutup: 'default',
  menyala: 'lit', dinyalakan: 'lit', bercahaya: 'lit', padam: 'unlit', mati: 'unlit', dipadamkan: 'unlit',
  jatuh: 'fallen', terjatuh: 'fallen', terguling: 'fallen', tumpah: 'fallen', roboh: 'fallen', bergeser: 'geser', bergerak: 'geser' };
