import { Component, ElementRef, Input, inject, OnInit, signal } from '@angular/core';

@Component({
  selector: 'count-up',
  standalone: true,
  template: `{{ prefix }}{{ display() }}{{ suffix }}`,
})
export class CountUp implements OnInit {
  @Input() value = 0;
  @Input() duration = 1600;
  @Input() prefix = '';
  @Input() suffix = '';
  @Input() locale = 'fr-FR';

  display = signal('0');
  private el = inject(ElementRef<HTMLElement>);
  private started = false;

  ngOnInit(): void {
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !this.started) {
        this.started = true;
        this.animate();
        io.disconnect();
      }
    }, { threshold: 0.3 });
    io.observe(this.el.nativeElement);
  }

  private animate(): void {
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min((now - start) / this.duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const current = Math.round(this.value * eased);
      this.display.set(current.toLocaleString(this.locale));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
}
