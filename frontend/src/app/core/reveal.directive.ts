import { Directive, ElementRef, inject, OnInit } from '@angular/core';

// Ajoute la classe .is-visible quand l'élément entre dans le viewport (scroll-reveal).
@Directive({ selector: '[reveal]', standalone: true })
export class RevealDirective implements OnInit {
  private el = inject(ElementRef<HTMLElement>);

  ngOnInit(): void {
    const node = this.el.nativeElement;
    node.classList.add('reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          node.classList.add('is-visible');
          io.unobserve(node);
        }
      });
    }, { threshold: 0.12 });
    io.observe(node);
  }
}
