/* CANOPUS BBS — Zero-Dependency WebAudio Telecom & Modem Synthesizer
 * Synthesizes authentic DTMF touch-tones, US Ringback (440+480 Hz),
 * US Busy Signal (480+620 Hz), Bell 103 (300 baud FSK),
 * Bell 212A (1200 baud 2225 Hz + PSK hiss), V.22bis (2400 baud), and CRT Bell.
 */
(function (global) {
  "use strict";

  const DTMF = {
    "1": [697, 1209], "2": [697, 1336], "3": [697, 1477],
    "4": [770, 1209], "5": [770, 1336], "6": [770, 1477],
    "7": [852, 1209], "8": [852, 1336], "9": [852, 1477],
    "*": [941, 1209], "0": [941, 1336], "#": [941, 1477],
  };

  class ModemAudio {
    constructor() {
      this.ctx = null;
      this.muted = false;
    }

    ensureCtx() {
      if (this.muted) return null;
      if (!this.ctx) {
        const AC = global.AudioContext || global.webkitAudioContext;
        if (!AC) return null;
        this.ctx = new AC();
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    setMuted(m) {
      this.muted = Boolean(m);
    }

    sleep(ms) {
      return new Promise((r) => setTimeout(r, ms));
    }

    tone(freqs, durationMs, gainLevel = 0.08, type = "sine") {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const end = now + durationMs / 1000;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, now);
      master.gain.exponentialRampToValueAtTime(gainLevel, now + 0.008);
      master.gain.setValueAtTime(gainLevel, Math.max(now + 0.01, end - 0.012));
      master.gain.exponentialRampToValueAtTime(0.0001, end);
      master.connect(ctx.destination);

      for (const f of freqs) {
        const osc = ctx.createOscillator();
        osc.type = type;
        osc.frequency.setValueAtTime(f, now);
        osc.connect(master);
        osc.start(now);
        osc.stop(end + 0.01);
      }
    }

    noiseBurst(durationMs, centerHz = 1800, q = 1.8, gainLevel = 0.07) {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const sampleRate = ctx.sampleRate;
      const frames = Math.max(1, Math.floor((sampleRate * durationMs) / 1000));
      const buf = ctx.createBuffer(1, frames, sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < frames; i++) {
        ch[i] = Math.random() * 2 - 1;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = centerHz;
      filter.Q.value = q;

      const gain = ctx.createGain();
      const now = ctx.currentTime;
      const end = now + durationMs / 1000;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(gainLevel, now + 0.02);
      gain.gain.setValueAtTime(gainLevel, Math.max(now + 0.03, end - 0.03));
      gain.gain.linearRampToValueAtTime(0.0001, end);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(now);
      src.stop(end + 0.02);
    }

    bell() {
      this.tone([1046], 110, 0.07, "square");
    }

    keyClick() {
      // Very subtle Atari 400 membrane beep optional (disabled by default unless called)
      this.tone([1950], 12, 0.02, "square");
    }

    async dialNumber(phoneStr) {
      const digits = String(phoneStr || "").replace(/[^0-9*#]/g, "");
      // Brief dial tone (350 + 440 Hz)
      this.tone([350, 440], 260, 0.055);
      await this.sleep(300);
      for (const d of digits) {
        const pair = DTMF[d];
        if (pair) {
          this.tone(pair, 65, 0.065);
          await this.sleep(92);
        }
      }
      await this.sleep(220);
    }

    async ringOnce() {
      this.tone([440, 480], 680, 0.05);
      await this.sleep(900);
    }

    async busySignal(pulses = 4) {
      for (let i = 0; i < pulses; i++) {
        this.tone([480, 620], 240, 0.07);
        await this.sleep(480);
      }
    }

    async handshake(audioMode) {
      if (this.muted) {
        await this.sleep(650);
        return;
      }
      if (audioMode === "bell103") {
        // 1982 Bell 103 (300 baud): pure clean FSK answer 2225 Hz + originate 1270 Hz + quick mark/space chirps!
        this.tone([2225], 420, 0.065);
        await this.sleep(440);
        this.tone([2225, 1270], 240, 0.055);
        await this.sleep(260);
        const chirps = [
          [2025, 1070], [2225, 1270], [2025, 1270],
          [2225, 1070], [2025, 1070], [2225, 1270],
        ];
        for (const pair of chirps) {
          this.tone(pair, 55, 0.05, "sine");
          await this.sleep(58);
        }
        await this.sleep(120);
        return;
      }
      if (audioMode === "bell212a") {
        // 1985 Bell 212A (1200 baud): 2225 Hz answer tone + brief PSK scrambling hiss
        this.tone([2225], 460, 0.065);
        await this.sleep(480);
        this.tone([1200, 2400], 180, 0.05);
        await this.sleep(190);
        this.noiseBurst(460, 1850, 2.2, 0.085);
        this.tone([2225, 1200], 200, 0.04);
        await this.sleep(490);
        return;
      }
      // 1988 V.22bis (2400 baud) and higher: 2100 Hz CED + dual-carrier phase train + classic screech hiss
      this.tone([2100], 380, 0.065);
      await this.sleep(400);
      this.tone([1200, 2400], 160, 0.055);
      await this.sleep(170);
      this.tone([1800, 2250], 130, 0.055, "sawtooth");
      await this.sleep(140);
      this.noiseBurst(520, 1750, 1.5, 0.09);
      this.tone([1200, 2400], 220, 0.04);
      await this.sleep(560);
    }
  }

  global.CanopusModemAudio = ModemAudio;
})(window);
