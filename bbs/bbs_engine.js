/* CANOPUS BBS — Authentic Serial UART, Era-Aware ANSI/ASCII Display & XMODEM Engine
 * Handles real 300 / 1200 / 2400 / TURBO character pacing, Ctrl-S/Q XOFF/XON flow control,
 * Ctrl-C abort, Space fast-forward, 23-line -- MORE -- pager, 300-baud phone line noise,
 * era-gated ANSI SGR styling, client-side Art Carnage SVG -> ASCII/ANSI rendering,
 * and XMODEM / ZMODEM file transfer simulation.
 */
(function (global) {
  "use strict";

  const ANSI_COLORS = {
    30: "#1a1f24", 31: "#e05252", 32: "#52e078", 33: "#e8c454",
    34: "#5288e8", 35: "#d06ce8", 36: "#4dd8e0", 37: "#d8dce0",
    90: "#6e7781", 91: "#ff7b72", 92: "#7ee787", 93: "#f9e27d",
    94: "#79c0ff", 95: "#d2a8ff", 96: "#76e4f7", 97: "#ffffff",
  };

  const LINE_NOISE_GLYPHS = ["~", "{", "@", "^", "`", "|", "%", "#"];
  const ASCII_RAMP = " .:-=+*#%@";
  const CP437_RAMP = " \u2591\u2592\u2593\u2588";

  class SerialTerminalEngine {
    constructor({ outputEl, screenEl, ledsEl, onLedChange }) {
      this.outputEl = outputEl;
      this.screenEl = screenEl;
      this.ledsEl = ledsEl || null;
      this.onLedChange = onLedChange || (() => {});

      this.era = {
        era_id: "era_300",
        year: 1982,
        baud: 300,
        cps: 30,
        ms_per_char: 33.3,
        default_cols: 40,
        charset: "ascii7",
        ansi_color: false,
        box_drawing: false,
        line_noise_prob: 0.0022,
        transfer_protocol: "XMODEM-CHECKSUM (128B)",
        transfer_block_bytes: 128,
      };
      this.cols = 40;
      this.turbo = false;
      this.rowsPerPage = 22;

      this.queue = [];
      this.isPrinting = false;
      this.pausedXoff = false;
      this.aborted = false;
      this.burstCurrent = false;
      this.linesSincePause = 0;
      this.waitingMore = false;
      this.moreResolver = null;
      this.pagingEnabled = true;
      this.nonstopCurrent = false;

      // Active ANSI span style state
      this.curColor = null;
      this.curBold = false;
      this.curReverse = false;
      this.curSpan = null;

      this._rdBlinkTimer = null;
      this._sdBlinkTimer = null;
    }

    setEra(eraObj, preserveCols = false) {
      this.era = Object.assign({}, this.era, eraObj || {});
      if (!preserveCols && this.era.default_cols) {
        this.setCols(this.era.default_cols);
      }
    }

    setCols(c) {
      this.cols = c === 40 ? 40 : 80;
      if (this.screenEl) {
        this.screenEl.classList.toggle("cols-40", this.cols === 40);
        this.screenEl.classList.toggle("cols-80", this.cols === 80);
      }
    }

    setTurbo(flag) {
      this.turbo = Boolean(flag);
    }

    setLed(name, on) {
      this.onLedChange(name, Boolean(on));
      if (!this.ledsEl) return;
      const el = this.ledsEl.querySelector(`[data-led="${name}"]`);
      if (el) el.classList.toggle("on", Boolean(on));
    }

    pulseLed(name, ms = 85) {
      this.setLed(name, true);
      const key = name === "RD" ? "_rdBlinkTimer" : "_sdBlinkTimer";
      if (this[key]) clearTimeout(this[key]);
      this[key] = setTimeout(() => this.setLed(name, false), ms);
    }

    clear() {
      this.outputEl.textContent = "";
      this.curColor = null;
      this.curBold = false;
      this.curReverse = false;
      this.curSpan = null;
      this.linesSincePause = 0;
    }

    scrollBottom() {
      if (this.screenEl) {
        this.screenEl.scrollTop = this.screenEl.scrollHeight;
      }
    }

    abortOutput() {
      this.aborted = true;
      this.pausedXoff = false;
      if (this.waitingMore && this.moreResolver) {
        const res = this.moreResolver;
        this.waitingMore = false;
        this.moreResolver = null;
        res("abort");
      }
    }

    toggleXoff() {
      if (!this.isPrinting) return;
      this.pausedXoff = !this.pausedXoff;
    }

    triggerBurst() {
      if (this.isPrinting && !this.waitingMore) {
        this.burstCurrent = true;
      }
    }

    answerMore(choice) {
      if (!this.waitingMore || !this.moreResolver) return false;
      const res = this.moreResolver;
      this.waitingMore = false;
      this.moreResolver = null;
      res(choice);
      return true;
    }

    resetStyle() {
      this.curColor = null;
      this.curBold = false;
      this.curReverse = false;
      this.curSpan = null;
    }

    applySgr(codeStr) {
      const codes = String(codeStr || "0").split(";").map((x) => parseInt(x, 10) || 0);
      for (const code of codes) {
        if (code === 0) {
          this.curColor = null;
          this.curBold = false;
          this.curReverse = false;
        } else if (code === 1) {
          this.curBold = true;
        } else if (code === 7) {
          this.curReverse = true;
        } else if (code === 27) {
          this.curReverse = false;
        } else if (ANSI_COLORS[code]) {
          // Only apply color when the current Era supports 16-color ANSI!
          if (this.era.ansi_color) {
            this.curColor = ANSI_COLORS[code];
          } else if (this.era.charset === "cp437_mono" && code >= 90) {
            this.curBold = true;
          }
        }
      }
      this.curSpan = null;
    }

    _appendRawChar(ch) {
      const hasStyle = Boolean(this.curColor || this.curBold || this.curReverse);
      if (!hasStyle) {
        this.curSpan = null;
        this.outputEl.appendChild(document.createTextNode(ch));
        return;
      }
      if (!this.curSpan) {
        const sp = document.createElement("span");
        if (this.curColor) sp.style.color = this.curColor;
        if (this.curBold) sp.classList.add("ansi-bold");
        if (this.curReverse) sp.classList.add("ansi-rev");
        this.outputEl.appendChild(sp);
        this.curSpan = sp;
      }
      this.curSpan.appendChild(document.createTextNode(ch));
    }

    downgradeForEra(text) {
      let s = String(text || "");
      if (!this.era.box_drawing) {
        s = s
          .replace(/[\u2554\u2557\u255a\u255d\u250c\u2510\u2514\u2518\u2560\u2563\u251c\u2524]/g, "+")
          .replace(/[\u2550]/g, "=")
          .replace(/[\u2500]/g, "-")
          .replace(/[\u2551\u2502]/g, "|")
          .replace(/[\u2588]/g, "#")
          .replace(/[\u2593]/g, "%")
          .replace(/[\u2592]/g, "*")
          .replace(/[\u2591]/g, ".");
      }
      return s;
    }

    /**
     * Stream text through the simulated UART at the active baud rate.
     * Supports ANSI ESC[...m sequences (honored only per active era).
     */
    async write(text, opts = {}) {
      const paging = opts.paging !== undefined ? Boolean(opts.paging) : this.pagingEnabled;
      const instant = Boolean(opts.instant);
      const allowNoise = opts.allowNoise !== false;
      const clean = this.downgradeForEra(text);

      this.isPrinting = true;
      this.aborted = false;
      this.burstCurrent = false;
      this.nonstopCurrent = false;

      let i = 0;
      let accMs = 0;
      let lastTick = performance.now();

      try {
        while (i < clean.length) {
          if (this.aborted) {
            this.resetStyle();
            this._appendRawChar("\n^C [ABORTED]\n");
            this.scrollBottom();
            return "aborted";
          }

          while (this.pausedXoff && !this.aborted) {
            await new Promise((r) => setTimeout(r, 40));
            lastTick = performance.now();
          }

          // Parse ANSI escape sequence instantaneously (0 display bytes)
          if (clean.charCodeAt(i) === 27 && clean[i + 1] === "[") {
            const mEnd = clean.indexOf("m", i + 2);
            if (mEnd !== -1 && mEnd - i <= 18) {
              this.applySgr(clean.slice(i + 2, mEnd));
              i = mEnd + 1;
              continue;
            }
          }

          const fast = instant || this.turbo || this.burstCurrent;
          const batchLimit = fast ? 140 : (this.era.baud >= 2400 ? 6 : (this.era.baud >= 1200 ? 3 : 1));
          let emitted = 0;

          while (i < clean.length && emitted < batchLimit) {
            if (clean.charCodeAt(i) === 27 && clean[i + 1] === "[") break;

            let ch = clean[i++];
            // Authentic subtle 300-baud acoustic coupler line noise!
            if (
              allowNoise &&
              !fast &&
              this.era.line_noise_prob > 0 &&
              ch !== "\n" &&
              ch !== " " &&
              Math.random() < this.era.line_noise_prob
            ) {
              const glitch = LINE_NOISE_GLYPHS[Math.floor(Math.random() * LINE_NOISE_GLYPHS.length)];
              this._appendRawChar(glitch);
            }
            this._appendRawChar(ch);
            emitted++;

            if (ch === "\n") {
              this.linesSincePause++;
              if (paging && !this.nonstopCurrent && !instant && this.linesSincePause >= this.rowsPerPage) {
                this.scrollBottom();
                const action = await this._promptMore();
                if (action === "abort" || action === "quit") {
                  this.resetStyle();
                  this._appendRawChar("\n");
                  this.scrollBottom();
                  return "aborted";
                }
                if (action === "nonstop") {
                  this.nonstopCurrent = true;
                }
                this.linesSincePause = 0;
                lastTick = performance.now();
                break;
              }
            }
          }

          if (!fast) {
            this.pulseLed("RD", 70);
          }
          this.scrollBottom();

          if (fast) {
            if (i < clean.length) {
              await new Promise((r) => setTimeout(r, 4));
            }
          } else {
            const targetWait = Math.max(8, emitted * this.era.ms_per_char);
            await new Promise((r) => setTimeout(r, targetWait));
            const now = performance.now();
            accMs += now - lastTick;
            lastTick = now;
          }
        }
      } finally {
        this.isPrinting = false;
        this.burstCurrent = false;
        this.resetStyle();
        this.scrollBottom();
      }
      return "ok";
    }

    async writeLine(line = "", opts = {}) {
      return this.write(String(line) + "\n", opts);
    }

    _promptMore() {
      return new Promise((resolve) => {
        this.waitingMore = true;
        this.moreResolver = resolve;
        const bar = document.createElement("span");
        bar.className = "more-prompt";
        bar.textContent = "-- MORE -- [Enter/Y=Next  N/Q=Stop  C=NonStop] ";
        this.outputEl.appendChild(bar);
        this.scrollBottom();

        const wrappedResolve = (choice) => {
          bar.remove();
          resolve(choice);
        };
        this.moreResolver = wrappedResolve;
      });
    }

    /**
     * Render a real Art Carnage SVG URL into era-authentic ASCII (300b),
     * CP437 blocks (1200b), or 16-color ANSI block art (2400b) via offscreen canvas!
     */
    async renderSvgToTerminalArt(svgUrl) {
      const width = this.cols === 40 ? 36 : 64;
      const height = this.cols === 40 ? 18 : 26;
      const res = await fetch(svgUrl, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const svgText = await res.text();
      const blob = new Blob([svgText], { type: "image/svg+xml;charset=utf-8" });
      const blobUrl = URL.createObjectURL(blob);

      try {
        const img = await new Promise((resolve, reject) => {
          const im = new Image();
          im.onload = () => resolve(im);
          im.onerror = () => reject(new Error("SVG decode failed"));
          im.src = blobUrl;
        });

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#F7F3E9";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        const data = ctx.getImageData(0, 0, width, height).data;

        const outLines = [];
        const border = "+" + "-".repeat(width) + "+";
        outLines.push(border);

        for (let y = 0; y < height; y++) {
          let row = "|";
          let lastAnsi = "";
          for (let x = 0; x < width; x++) {
            const idx = (y * width + x) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
            // Invert darkness so ink on cream canvas reads cleanly on dark CRT
            const ink = Math.max(0, Math.min(1, 1 - lum));

            if (this.era.ansi_color) {
              const code = this._rgbToAnsi16(r, g, b);
              const ch = CP437_RAMP[Math.min(CP437_RAMP.length - 1, Math.floor(ink * CP437_RAMP.length))];
              if (ch === " ") {
                if (lastAnsi) { row += "\x1b[0m"; lastAnsi = ""; }
                row += " ";
              } else {
                if (lastAnsi !== code) { row += `\x1b[${code}m`; lastAnsi = code; }
                row += ch;
              }
            } else if (this.era.charset === "cp437_mono") {
              row += CP437_RAMP[Math.min(CP437_RAMP.length - 1, Math.floor(ink * CP437_RAMP.length))];
            } else {
              row += ASCII_RAMP[Math.min(ASCII_RAMP.length - 1, Math.floor(ink * ASCII_RAMP.length))];
            }
          }
          if (lastAnsi) row += "\x1b[0m";
          row += "|";
          outLines.push(row);
        }
        outLines.push(border);
        return outLines.join("\n") + "\n";
      } finally {
        URL.revokeObjectURL(blobUrl);
      }
    }

    _rgbToAnsi16(r, g, b) {
      const bright = (r + g + b) > 380;
      const rr = r > 135 ? 1 : 0;
      const gg = g > 135 ? 1 : 0;
      const bb = b > 135 ? 1 : 0;
      const key = (rr << 2) | (gg << 1) | bb;
      const map = {
        0: "90", 1: "34", 2: "32", 3: "36",
        4: "31", 5: "35", 6: "33", 7: "37",
      };
      const base = parseInt(map[key] || "37", 10);
      return String(bright && base < 90 ? base + 60 : base);
    }

    /**
     * Simulate an authentic XMODEM-Checksum / XMODEM-CRC / ZMODEM transfer,
     * then trigger the real browser file download!
     */
    async runProtocolTransfer(fileObj) {
      const proto = this.era.transfer_protocol || "XMODEM-CHECKSUM (128B)";
      const blkSize = this.era.transfer_block_bytes || 128;
      const totalBytes = Math.max(128, Number(fileObj.bytes || 2048));
      const totalBlocks = Math.max(1, Math.ceil(totalBytes / blkSize));
      const estSec = Math.max(1, Math.round(totalBytes / Math.max(30, this.era.cps || 30)));

      await this.writeLine("");
      await this.writeLine(`PROTOCOL  : ${proto}`, { paging: false });
      await this.writeLine(`FILE      : ${fileObj.dos_name} (${totalBytes.toLocaleString()} bytes)`, { paging: false });
      await this.writeLine(`BLOCKS    : ${totalBlocks} x ${blkSize}B | EST @ ${this.era.baud} BAUD: ~${estSec}s`, { paging: false });
      await this.writeLine("INITIATING HANDSHAKE... (CTRL-C TO CANCEL)", { paging: false });

      const steps = Math.min(totalBlocks, this.turbo ? 3 : 8);
      for (let s = 1; s <= steps; s++) {
        if (this.aborted) {
          await this.writeLine("\nCAN CAN CAN -- TRANSFER ABORTED BY CALLER.\n", { paging: false });
          return false;
        }
        const blkNum = Math.min(totalBlocks, Math.ceil((s / steps) * totalBlocks));
        const pct = Math.min(100, Math.round((blkNum / totalBlocks) * 100));
        const barW = this.cols === 40 ? 14 : 28;
        const filled = Math.round((pct / 100) * barW);
        const bar = "#".repeat(filled) + ".".repeat(barW - filled);
        const chk = ((blkNum * 137 + 42) & 0xffff).toString(16).toUpperCase().padStart(4, "0");
        const tag = proto.startsWith("ZMODEM") ? `ZDATA POS=${(blkNum * blkSize).toString(10)}` : `SOH BLK ${String(blkNum).padStart(3, "0")} CRC=${chk} ACK`;
        await this.writeLine(`[${bar}] ${String(pct).padStart(3, " ")}%  ${tag}`, { paging: false, allowNoise: false });
        this.pulseLed("RD", 140);
        await new Promise((r) => setTimeout(r, this.turbo ? 45 : Math.max(90, Math.min(340, 2200 / steps))));
      }

      await this.writeLine("EOT RECEIVED -- CHECKSUM VERIFIED. SAVING FILE TO LOCAL DRIVE...", { paging: false });

      // Trigger real browser download
      try {
        const a = document.createElement("a");
        a.href = fileObj.url;
        a.download = fileObj.dos_name;
        a.target = "_blank";
        a.rel = "noopener";
        document.body.appendChild(a);
        a.click();
        a.remove();
      } catch (_) {}

      await this.writeLine(`TRANSFER COMPLETE: ${fileObj.dos_name} SAVED.\n`, { paging: false });
      return true;
    }
  }

  global.CanopusBbsEngine = SerialTerminalEngine;
})(window);
