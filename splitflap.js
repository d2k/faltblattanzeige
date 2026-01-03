class SplitFlapBoard {
  constructor() {
    this.cols = CONFIG.board.cols;
    this.rows = CONFIG.board.rows;
    this.cells = [];
    this.recording = false;
    this.frames = [];
    this.init();
  }

  init() {
    this.setTheme(CONFIG.board.theme);
    this.buildBoard();
    this.setupEventListeners();
    this.setDemoText();
  }

  setTheme(mode) {
    const root = document.documentElement.style;
    if (mode === 'white') {
      root.setProperty('--theme-bg', '#ffffff');
      root.setProperty('--theme-fg', '#0b0f14');
      root.setProperty('--border', 'rgba(0,0,0,.14)');
    } else {
      root.setProperty('--theme-bg', '#0b0f14');
      root.setProperty('--theme-fg', '#e9eef5');
      root.setProperty('--border', 'rgba(255,255,255,.14)');
    }
  }

  buildBoard() {
    const board = document.getElementById('board');
    board.innerHTML = '';
    board.style.gridTemplateColumns = `repeat(${this.cols}, var(--cell-w))`;
    board.style.gridTemplateRows = `repeat(${this.rows}, var(--cell-h))`;

    this.cells = [];
    for (let i = 0; i < this.cols * this.rows; i++) {
      const cell = this.createCell(' ');
      this.cells.push(cell);
      board.appendChild(cell);
    }
  }

  createCell(ch = ' ') {
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.innerHTML = `
      <div class="card">
        <div class="half top"><span class="glyph">${ch}</span></div>
        <div class="half bottom"><span class="glyph">${ch}</span></div>
        <div class="hinge"></div>
      </div>
    `;
    cell._state = { ch };
    cell._queue = Promise.resolve();

    cell.flip = (nextCh) => {
      const prevCh = cell._state.ch;
      if (prevCh === nextCh) return Promise.resolve();

      const card = cell.querySelector('.card');
      const topGlyph = cell.querySelector('.top .glyph');
      const bottomGlyph = cell.querySelector('.bottom .glyph');

      if (cell.classList.contains('flipping')) {
        cell.classList.remove('flipping');
        card.querySelectorAll('.flip-top,.flip-bottom').forEach(n => n.remove());
      }

      const flipTop = document.createElement('div');
      flipTop.className = 'flip-top';
      flipTop.innerHTML = `<span class="glyph">${prevCh}</span>`;

      const flipBottom = document.createElement('div');
      flipBottom.className = 'flip-bottom';
      flipBottom.innerHTML = `<span class="glyph">${nextCh}</span>`;

      topGlyph.textContent = prevCh;
      bottomGlyph.textContent = nextCh;

      card.appendChild(flipTop);
      card.appendChild(flipBottom);
      cell.classList.add('flipping');

      return new Promise((resolve) => {
        flipBottom.addEventListener('animationend', () => {
          cell.classList.remove('flipping');
          flipTop.remove();
          flipBottom.remove();
          topGlyph.textContent = nextCh;
          bottomGlyph.textContent = nextCh;
          cell._state.ch = nextCh;
          resolve();
        }, { once: true });
      });
    };

    cell.spinTo = (targetCh, wheel) => {
      const idx = new Map();
      for (let i = 0; i < wheel.length; i++) idx.set(wheel[i], i);

      const cur = cell._state.ch;
      const curIdx = idx.has(cur) ? idx.get(cur) : 0;
      const tgtIdx = idx.has(targetCh) ? idx.get(targetCh) : null;

      if (tgtIdx === null || curIdx === tgtIdx) {
        return cell._queue = cell._queue.then(() => cell.flip(targetCh));
      }

      const L = wheel.length;
      const steps = (tgtIdx - curIdx + L) % L;

      return cell._queue = cell._queue.then(async () => {
        let pos = curIdx;
        for (let s = 0; s < steps; s++) {
          pos = (pos + 1) % L;
          await cell.flip(wheel[pos]);
        }
      });
    };

    return cell;
  }

  textToTargets(text) {
    const lines = (text || '').replace(/\r\n/g, '\n').split('\n');
    const targets = [];
    for (let r = 0; r < this.rows; r++) {
      const line = lines[r] || '';
      for (let c = 0; c < this.cols; c++) {
        targets.push(line[c] || ' ');
      }
    }
    return targets;
  }

  updateFromText(text) {
    const targets = this.textToTargets(text);
    const changed = [];

    for (let i = 0; i < this.cells.length; i++) {
      const cur = this.cells[i]._state.ch;
      const tgt = targets[i] || ' ';
      if (cur !== tgt) changed.push(i);
    }

    if (changed.length === 0) return;

    for (let k = 0; k < changed.length; k++) {
      const i = changed[k];
      const tgt = targets[i] || ' ';
      const delay = k * CONFIG.timing.cellStagger;

      setTimeout(() => {
        this.cells[i].spinTo(tgt, CONFIG.wheel);
      }, delay);
    }
  }

  setDemoText() {
    const demo = CONFIG.demo.slice(0, this.rows).join('\n');
    document.getElementById('text').value = demo;
    this.updateFromText(demo);
  }

  // GIF Recording
  async startRecording() {
    this.recording = true;
    this.frames = [];
    document.getElementById('recordBtn').textContent = '⏹ Stop';
    
    const captureLoop = async () => {
      if (!this.recording) return;
      const board = document.querySelector('.board-wrap');
      try {
        const canvas = await html2canvas(board, { 
          backgroundColor: '#090d12',
          scale: 1
        });
        this.frames.push(canvas);
      } catch (e) {}
      if (this.recording) {
        setTimeout(captureLoop, 80);
      }
    };
    captureLoop();
  }

  stopRecording() {
    this.recording = false;
    document.getElementById('recordBtn').textContent = '⏳ Creating GIF...';
    
    if (this.frames.length < 2) {
      alert('Not enough frames captured. Try recording longer.');
      document.getElementById('recordBtn').textContent = '🔴 Record GIF';
      return;
    }
    
    this.createGif();
  }

  createGif() {
    const gif = new GIF({
      workers: 2,
      quality: 10,
      width: this.frames[0].width,
      height: this.frames[0].height,
      workerScript: 'https://unpkg.com/gif.js.optimized@1.0.1/dist/gif.worker.js'
    });

    for (const frame of this.frames) {
      gif.addFrame(frame, { delay: 80 });
    }

    gif.on('finished', (blob) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'splitflap.gif';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      document.getElementById('recordBtn').textContent = '🔴 Record GIF';
    });

    gif.on('progress', (p) => {
      document.getElementById('recordBtn').textContent = `⏳ ${Math.round(p * 100)}%`;
    });

    gif.render();
  }

  setupEventListeners() {
    document.getElementById('theme').value = CONFIG.board.theme;
    
    document.getElementById('theme').addEventListener('change', (e) => {
      this.setTheme(e.target.value);
    });

    document.getElementById('updateBtn').addEventListener('click', () => {
      this.updateFromText(document.getElementById('text').value);
    });

    document.getElementById('demoBtn').addEventListener('click', () => {
      this.setDemoText();
    });

    document.getElementById('recordBtn').addEventListener('click', () => {
      if (this.recording) {
        this.stopRecording();
      } else {
        this.startRecording();
      }
    });

    document.getElementById('text').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        this.updateFromText(e.target.value);
      }
    });
  }
}
