// Efeitos em p5.js (modo instância, carregado sob demanda do cdnjs).
//   ambient()        → pétalas e corações caindo no fundo da página
//   celebrate()      → explosão de corações/confete por cima de tudo
//   polaroidWall(el) → mural de polaroides flutuando com as nossas fotos

const P5_URL = 'https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.9.4/p5.min.js';
const COLORS = ['#c2577a', '#f3b6c8', '#e9c46a', '#8aa58a', '#ffffff', '#8f3555'];
const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

let loading;
export function loadP5() {
  if (window.p5) return Promise.resolve(window.p5);
  loading ||= new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = P5_URL; s.onload = () => res(window.p5); s.onerror = rej;
    document.head.append(s);
  });
  return loading;
}

function heart(p, x, y, s) {
  p.beginShape();
  p.vertex(x, y + s * 0.3);
  p.bezierVertex(x - s * 0.55, y - s * 0.25, x - s * 0.25, y - s * 0.75, x, y - s * 0.35);
  p.bezierVertex(x + s * 0.25, y - s * 0.75, x + s * 0.55, y - s * 0.25, x, y + s * 0.3);
  p.endShape(p.CLOSE);
}

function petal(p, x, y, s) {
  p.ellipse(x, y, s, s * 0.55);
}

// Um <dialog> aberto fica na "top layer": a comemoração precisa nascer dentro dele para aparecer.
function fixedHost(z, { overDialogs = false } = {}) {
  const host = document.createElement('div');
  Object.assign(host.style, { position: 'fixed', inset: '0', zIndex: String(z), pointerEvents: 'none' });
  const parent = (overDialogs && document.querySelector('dialog[open]')) || document.body;
  parent.append(host);
  return host;
}

// ---------- fundo ambiente ----------
export async function ambient({ count = 26, z = 0, hearts = 0.35 } = {}) {
  if (reduced()) return;
  try {
    const P5 = await loadP5();
    const host = fixedHost(z);
    new P5((p) => {
      let items = [];
      const spawn = (top) => ({
        x: p.random(p.width), y: top ? p.random(-p.height, 0) : p.random(p.height),
        s: p.random(8, 20), vy: p.random(0.25, 0.8), vx: p.random(-0.2, 0.2),
        a: p.random(p.TWO_PI), va: p.random(-0.015, 0.015), sway: p.random(0.4, 1.4), t: p.random(1000),
        c: p.color(p.random(COLORS.slice(0, 4))), heart: p.random() < hearts,
      });
      p.setup = () => {
        const c = p.createCanvas(window.innerWidth, window.innerHeight);
        c.parent(host);
        p.frameRate(30);
        p.noStroke();
        items = Array.from({ length: count }, () => spawn(false));
      };
      p.windowResized = () => p.resizeCanvas(window.innerWidth, window.innerHeight);
      p.draw = () => {
        p.clear();
        for (const it of items) {
          it.t += 0.02;
          it.y += it.vy;
          it.x += it.vx + Math.sin(it.t) * it.sway * 0.3;
          it.a += it.va;
          if (it.y > p.height + 30) Object.assign(it, spawn(true), { y: -20 });
          it.c.setAlpha(120);
          p.fill(it.c);
          p.push(); p.translate(it.x, it.y); p.rotate(it.a);
          it.heart ? heart(p, 0, 0, it.s) : petal(p, 0, 0, it.s);
          p.pop();
        }
      };
    });
  } catch { /* sem rede: sem efeito */ }
}

// ---------- comemoração ----------
let burstSketch = null;
let burstQueue = [];
export async function celebrate({ big = false } = {}) {
  if (reduced()) return;
  try {
    const P5 = await loadP5();
    const n = big ? 260 : 110;
    const make = (p, ox) => {
      const ang = p.random(-p.PI * 0.9, -p.PI * 0.1);
      const sp = p.random(big ? 9 : 7, big ? 20 : 15);
      return {
        x: ox, y: p.height * 0.75, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp,
        s: p.random(8, big ? 22 : 16), a: p.random(p.TWO_PI), va: p.random(-0.2, 0.2),
        c: p.random(COLORS), heart: p.random() < 0.45, life: 1,
      };
    };
    const enqueue = (p) => {
      const origins = big ? [p.width * 0.15, p.width * 0.5, p.width * 0.85] : [p.width * 0.5];
      origins.forEach((ox) => { for (let i = 0; i < n / origins.length; i++) burstQueue.push(make(p, ox)); });
    };
    if (burstSketch) { enqueue(burstSketch); return; }
    const host = fixedHost(9999, { overDialogs: true });
    burstSketch = new P5((p) => {
      p.setup = () => {
        p.createCanvas(window.innerWidth, window.innerHeight).parent(host);
        p.noStroke();
        enqueue(p);
      };
      p.draw = () => {
        p.clear();
        burstQueue = burstQueue.filter((b) => b.life > 0 && b.y < p.height + 40);
        for (const b of burstQueue) {
          b.vy += 0.32; b.vx *= 0.985; b.vy *= 0.985;
          b.x += b.vx; b.y += b.vy; b.a += b.va; b.life -= 0.006;
          const c = p.color(b.c); c.setAlpha(255 * Math.min(1, b.life * 1.6)); p.fill(c);
          p.push(); p.translate(b.x, b.y); p.rotate(b.a);
          b.heart ? heart(p, 0, 0, b.s) : p.rect(-b.s / 2, -b.s / 4, b.s, b.s / 2, 2);
          p.pop();
        }
        if (!burstQueue.length) { p.remove(); host.remove(); burstSketch = null; }
      };
    });
  } catch { /* sem rede: sem efeito */ }
}

// ---------- mural de polaroides ----------
// photos: [{ url, cap }]. Preenche o elemento `el` (tamanho dado pelo CSS).
export async function polaroidWall(el, photos, { count = 9 } = {}) {
  try {
    const P5 = await loadP5();
    new P5((p) => {
      const imgs = [];
      let cards = [];
      const W = () => el.clientWidth, H = () => el.clientHeight;
      const card = (i) => {
        const size = p.random(0.2, 0.28) * Math.min(W(), H() * 1.6);
        return {
          i, size, x: p.random(W()), y: p.random(H()),
          vx: p.random(-0.25, 0.25), vy: p.random(-0.18, 0.18),
          a: p.random(-0.18, 0.18), va: p.random(-0.0008, 0.0008), z: p.random(),
        };
      };
      p.preload = () => { photos.forEach((ph, k) => { imgs[k] = p.loadImage(ph.url); }); };
      p.setup = () => {
        p.createCanvas(W(), H()).parent(el);
        p.frameRate(30);
        p.textFont('Great Vibes');
        p.textAlign(p.CENTER, p.CENTER);
        cards = Array.from({ length: Math.min(count, photos.length) }, (_, k) => card(k));
        cards.sort((a, b) => a.z - b.z);
      };
      p.windowResized = () => p.resizeCanvas(W(), H());
      p.draw = () => {
        p.clear();
        for (const c of cards) {
          c.x += c.vx; c.y += c.vy; c.a += c.va;
          if (c.x < -c.size / 2 || c.x > W() + c.size / 2) c.vx *= -1;
          if (c.y < -c.size / 3 || c.y > H() + c.size / 3) c.vy *= -1;
          const img = imgs[c.i];
          const s = c.size, pad = s * 0.06;
          p.push(); p.translate(c.x, c.y); p.rotate(c.a);
          p.noStroke(); p.fill(0, 0, 0, 40); p.rect(-s / 2 + 6, -s / 2 + 8, s, s * 1.18, 4);
          p.fill(255); p.rect(-s / 2, -s / 2, s, s * 1.18, 4);
          if (img && img.width) {
            const side = Math.min(img.width, img.height);
            p.image(img, -s / 2 + pad, -s / 2 + pad, s - pad * 2, s - pad * 2,
              (img.width - side) / 2, (img.height - side) / 2, side, side);
          }
          p.fill(143, 53, 85); p.textSize(s * 0.11);
          p.text(photos[c.i].cap || '', 0, s * 0.5 + s * 0.04);
          p.pop();
        }
      };
      // troca uma foto de vez em quando
      setInterval(() => {
        if (!cards.length || photos.length <= cards.length) return;
        const used = new Set(cards.map((c) => c.i));
        const free = photos.map((_, k) => k).filter((k) => !used.has(k));
        const victim = cards[Math.floor(Math.random() * cards.length)];
        victim.i = free[Math.floor(Math.random() * free.length)];
      }, 4000);
    });
  } catch {
    // sem p5: grade simples de fotos
    el.style.display = 'grid'; el.style.gridTemplateColumns = 'repeat(4, 1fr)'; el.style.gap = '8px';
    photos.slice(0, 8).forEach((ph) => { const i = new Image(); i.src = ph.url; i.style.cssText = 'width:100%;aspect-ratio:1;object-fit:cover;border-radius:8px'; el.append(i); });
  }
}
