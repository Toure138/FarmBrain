import { Component, signal } from '@angular/core';
import { TPipe } from '../../core/t.pipe';

interface Box { x: number; y: number; w: number; h: number; type: 'healthy' | 'disease'; conf: number; shown: boolean; }

@Component({
  selector: 'fb-ai-vision',
  standalone: true,
  imports: [TPipe],
  templateUrl: './ai-vision.html',
  styleUrl: './ai-vision.scss',
})
export class AiVision {
  state = signal<'idle' | 'running' | 'done'>('idle');
  counted = signal(0);
  confidence = signal(0);

  boxes = signal<Box[]>([
    { x: 8,  y: 58, w: 15, h: 30, type: 'healthy', conf: 98, shown: false },
    { x: 27, y: 52, w: 13, h: 26, type: 'healthy', conf: 96, shown: false },
    { x: 44, y: 60, w: 12, h: 24, type: 'disease', conf: 91, shown: false },
    { x: 60, y: 50, w: 13, h: 25, type: 'healthy', conf: 97, shown: false },
    { x: 75, y: 57, w: 14, h: 27, type: 'healthy', conf: 95, shown: false },
    { x: 36, y: 40, w: 10, h: 18, type: 'disease', conf: 88, shown: false },
    { x: 54, y: 38, w: 10, h: 18, type: 'healthy', conf: 94, shown: false },
  ]);

  get healthyCount() { return this.boxes().filter(b => b.type === 'healthy').length; }
  get diseaseCount() { return this.boxes().filter(b => b.type === 'disease').length; }

  run() {
    if (this.state() === 'running') return;
    this.reset();
    this.state.set('running');
    const all = this.boxes();
    all.forEach((_, i) => {
      setTimeout(() => {
        this.boxes.update(list => list.map((b, j) => j === i ? { ...b, shown: true } : b));
        this.counted.update(c => c + 1);
        if (i === all.length - 1) {
          const avg = Math.round(all.reduce((s, b) => s + b.conf, 0) / all.length);
          this.confidence.set(avg);
          this.state.set('done');
        }
      }, 350 + i * 320);
    });
  }

  reset() {
    this.state.set('idle');
    this.counted.set(0);
    this.confidence.set(0);
    this.boxes.update(list => list.map(b => ({ ...b, shown: false })));
  }
}
