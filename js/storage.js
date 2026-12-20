/* FORJA · dados guardados neste aparelho (IndexedDB) e backup em arquivo.
   O estado principal continua no localStorage (leitura instantânea) e é espelhado
   no IndexedDB. As fotos de medidas ficam só no IndexedDB. */
const FDB = (() => {
  let dbp = null;
  const open = () => dbp || (dbp = new Promise((res, rej) => {
    const r = indexedDB.open('forja', 1);
    r.onupgradeneeded = () => {
      const d = r.result;
      if (!d.objectStoreNames.contains('kv')) d.createObjectStore('kv');
      if (!d.objectStoreNames.contains('fotos')) d.createObjectStore('fotos');
    };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  }));
  const run = async (store, mode, fn) => {
    const d = await open();
    return new Promise((res, rej) => {
      const t = d.transaction(store, mode);
      const req = fn(t.objectStore(store));
      t.oncomplete = () => res(req ? req.result : undefined);
      t.onerror = () => rej(t.error);
      t.onabort = () => rej(t.error);
    });
  };
  return {
    get: k => run('kv', 'readonly', s => s.get(k)),
    set: (k, v) => run('kv', 'readwrite', s => s.put(v, k)),
    fotoPut: (k, b) => run('fotos', 'readwrite', s => s.put(b, k)),
    fotoGet: k => run('fotos', 'readonly', s => s.get(k)),
    fotoDel: k => run('fotos', 'readwrite', s => s.delete(k))
  };
})();

/* Endereço de uma imagem: caminho do repositório ou foto guardada no aparelho ("idb:chave"). */
const PURL = {};
const U = x => typeof x === 'string' && x.startsWith('idb:') ? (PURL[x] || '') : x;

async function loadPhotos(list) {
  for (const f of list || []) {
    if (f && typeof f.a === 'string' && f.a.startsWith('idb:') && !PURL[f.a]) {
      try { const b = await FDB.fotoGet(f.a.slice(4)); if (b) PURL[f.a] = URL.createObjectURL(b); } catch (e) {}
    }
  }
}
async function savePhotoBlob(blob) {
  const key = 'ph_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  await FDB.fotoPut(key, blob);
  const a = 'idb:' + key;
  PURL[a] = URL.createObjectURL(blob);
  return a;
}
function delPhoto(a) {
  if (typeof a !== 'string' || !a.startsWith('idb:')) return;
  FDB.fotoDel(a.slice(4)).catch(() => {});
  if (PURL[a]) { URL.revokeObjectURL(PURL[a]); delete PURL[a]; }
}

const blobToDataURL = b => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(b); });
const dataURLToBlob = async u => (await fetch(u)).blob();

/* Monta o arquivo de backup: {app, v, at, st, drafts, photos:{chave: dataURL}} */
async function buildBackup(st, drafts) {
  const photos = {};
  for (const f of (st.prof && st.prof.photos) || []) {
    if (!f || typeof f.a !== 'string' || photos[f.a]) continue;
    try {
      let b = null;
      if (f.a.startsWith('idb:')) b = await FDB.fotoGet(f.a.slice(4));
      if (b) photos[f.a] = await blobToDataURL(b);
    } catch (e) {}
  }
  return { app: 'forja', v: 1, at: new Date().toISOString(), st, drafts, photos };
}

/* Lê um backup (do artefato do Claude ou desta versão) e devolve {st, drafts} com as fotos já gravadas aqui. */
async function readBackup(text) {
  const o = JSON.parse(text);
  const st = o && o.st ? o.st : o;                       // aceita também o "Copiar backup" antigo
  if (!st || !st.prof || !Array.isArray(st.ses)) throw new Error('formato');
  const photos = (o && o.photos) || {};
  const kept = [];
  for (const f of st.prof.photos || []) {
    if (!f || typeof f.a !== 'string') continue;
    const src = photos[f.a];
    try {
      if (src) { kept.push(Object.assign({}, f, { a: await savePhotoBlob(await dataURLToBlob(src)) })); }
      else if (f.a.startsWith('idb:') && await FDB.fotoGet(f.a.slice(4))) { kept.push(f); }
    } catch (e) {}
  }
  st.prof.photos = kept;
  return { st, drafts: (o && o.drafts) || null, nPhotos: kept.length };
}

/* Entrega um arquivo ao usuário. */
function downloadFile(name, text) {
  const u = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  const a = document.createElement('a'); a.href = u; a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 5000);
}
async function shareFile(name, text) {
  const f = new File([text], name, { type: 'application/json' });
  if (!(navigator.canShare && navigator.canShare({ files: [f] }))) return false;
  await navigator.share({ files: [f], title: 'Backup do FORJA' });
  return true;
}
