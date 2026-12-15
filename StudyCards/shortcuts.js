'use strict';
/* ================= Shortcut icons (used by server.js, Windows only) =================
   The Estudiamos shortcuts on the Desktop, in the Start menu and pinned to the taskbar get the icon in your theme color.
   Only shortcuts whose icon is one of this copy's own estudiar*.ico files are changed, and only the icon's name inside them:
   everything else in the .lnk file (what it opens, the taskbar's app ID) stays as it was. */
const fs = require('fs'), path = require('path'), { execFile } = require('child_process');
const ICONS = { blue: 'estudiar.ico', orange: 'estudiar-orange.ico', red: 'estudiar-red.ico' };
const OURS = /^estudiar(-orange|-red)?\.ico$/i;

/* A .lnk file: header (76 bytes), then optional parts in this order: list of IDs, link info, text fields (the last is the icon), extra blocks.
   Gives back the changed file, or null if it isn't one of ours or already has that icon. Format: Microsoft's [MS-SHLLINK]. */
function setLinkIcon(buf, app, icon) {
  if (buf.length < 76 || buf.readUInt32LE(0) !== 0x4C) return null;
  const flags = buf.readUInt32LE(20); if (!(flags & 0x40)) return null;   // no icon of its own
  const wide = !!(flags & 0x80), size = wide ? 2 : 1;
  let p = 76;
  if (flags & 1) p += 2 + buf.readUInt16LE(p);
  if (flags & 2 && !(flags & 0x100)) p += buf.readUInt32LE(p);
  for (const f of [4, 8, 16, 32]) if (flags & f) p += 2 + buf.readUInt16LE(p) * size;
  const at = p, n = buf.readUInt16LE(p), end = p + 2 + n * size; if (end > buf.length) return null;
  const old = buf.toString(wide ? 'utf16le' : 'latin1', p + 2, end), full = old.replace(/%([^%]+)%/g, (m, v) => process.env[v] ?? m);
  if (!OURS.test(path.win32.basename(full)) || path.win32.dirname(full).toLowerCase() !== path.win32.resolve(app).toLowerCase()) return null;
  const swap = s => s.slice(0, s.length - path.win32.basename(s).length) + icon, now = swap(old);
  const text = Buffer.from(now, wide ? 'utf16le' : 'latin1'), len = Buffer.alloc(2); len.writeUInt16LE(now.length);
  const rest = Buffer.from(buf.subarray(end));
  // the same path can be in there a second time, with %USERPROFILE% in it (a fixed-size block: 260 letters plain, then 260 in UTF-16)
  for (let q = 0; q + 8 <= rest.length;) {
    const s = rest.readUInt32LE(q); if (s < 8 || q + s > rest.length) break;
    if (rest.readUInt32LE(q + 4) === 0xA0000007 && s >= 788) {
      for (const [from, bytes, enc] of [[q + 8, 260, 'latin1'], [q + 268, 520, 'utf16le']]) {
        const cur = rest.toString(enc, from, from + bytes).split('\0')[0]; if (!OURS.test(path.win32.basename(cur))) continue;
        const b = Buffer.from(swap(cur), enc); if (b.length > bytes - 2) return null;
        rest.fill(0, from, from + bytes); b.copy(rest, from);
      }
    }
    q += s;
  }
  const out = Buffer.concat([buf.subarray(0, at), len, text, rest]);
  return out.equals(buf) ? null : out;
}

const run = (exe, args) => new Promise(r => execFile(exe, args, { windowsHide: true, timeout: 8000 }, (e, out) => r(e ? '' : String(out))));
const sys = f => path.join(process.env.SystemRoot || 'C:\\Windows', 'System32', f);
/* where shortcuts live. The Desktop can be moved (OneDrive does that), so ask Windows */
async function places() {
  const home = process.env.USERPROFILE || '', data = process.env.APPDATA || '', menu = path.join(data, 'Microsoft', 'Windows', 'Start Menu', 'Programs');
  const m = (await run(sys('reg.exe'), ['query', 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\User Shell Folders', '/v', 'Desktop'])).match(/REG_(?:EXPAND_)?SZ\s+(.+?)\s*$/m);
  const desk = m ? m[1].replace(/%([^%]+)%/g, (x, v) => process.env[v] ?? x) : path.join(home, 'Desktop');
  return [...new Set([desk, menu, path.join(menu, 'Startup'), path.join(data, 'Microsoft', 'Internet Explorer', 'Quick Launch', 'User Pinned', 'TaskBar')])];
}
/* dirs: only for tests (ESTUDIAR_SHORTCUTS); normally the real places. Returns how many shortcuts changed */
async function setColor(app, color, dirs) {
  if (process.platform !== 'win32' || !Object.hasOwn(ICONS, color) || !fs.existsSync(path.join(app, ICONS[color]))) return 0;
  let changed = 0;
  for (const dir of dirs || await places()) {
    let names = []; try { names = fs.readdirSync(dir).filter(f => /\.lnk$/i.test(f)); } catch { continue; }
    for (const f of names) {
      const file = path.join(dir, f);
      try {
        const was = fs.readFileSync(file), now = setLinkIcon(was, app, ICONS[color]); if (!now) continue;
        try { fs.writeFileSync(file, now); changed++; } catch (e) { try { fs.writeFileSync(file, was); } catch {} throw e; }
      } catch (e) { console.error(`Could not change the icon of ${f}:`, e.message); }   // another shortcut may still work
    }
  }
  if (changed) await run(sys('ie4uinit.exe'), ['-show']);   // Windows' own tool: redraws icons, so the new one shows without signing out
  return changed;
}
module.exports = { setColor, setLinkIcon };
