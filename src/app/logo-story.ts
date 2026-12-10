import { Component, DestroyRef, ElementRef, afterNextRender, inject, signal } from '@angular/core';

interface Stage {
  label: string;
  text: string;
  /** How long the stage stays on screen, in ms. */
  hold: number;
}

/**
 * The mark, told as a story: an agent (circle) gains skills (block), people use it (arch),
 * it grows into verticals (columns); seen top-down, the four become a person next to a robot.
 */
@Component({
  selector: 'app-logo-story',
  templateUrl: './logo-story.html',
  styleUrl: './logo-story.css',
})
export class LogoStory {
  protected readonly stages: Stage[] = [
    { label: 'Agent', text: 'It starts with one capable, general-purpose agent.', hold: 2600 },
    { label: 'Skills', text: 'Experts teach it new skills simply by talking to it.', hold: 2800 },
    { label: 'People', text: 'Teams put those skills to work, each with the access their role allows.', hold: 2800 },
    { label: 'Verticals', text: 'Proven skills grow into focused products for whole industries.', hold: 3000 },
    { label: 'side by side', text: 'A person and one agent, working as one team.', hold: 5200 },
  ];

  /** Rendered at build time on the last stage, so the page shows the whole mark before scripts run. */
  protected readonly stage = signal(this.stages.length - 1);

  private timer?: ReturnType<typeof setTimeout>;
  /** Set by an IntersectionObserver; it stays false (no autoplay) when the reader prefers reduced motion. */
  private visible = false;

  constructor() {
    const host: HTMLElement = inject(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const observer = new IntersectionObserver(([entry]) => {
        this.visible = entry.isIntersecting;
        if (this.visible && !this.timer) this.schedule(1200);
      });
      observer.observe(host);
      destroyRef.onDestroy(() => {
        observer.disconnect();
        clearTimeout(this.timer);
      });
    });
  }

  protected go(index: number): void {
    this.stage.set(index);
    this.schedule(this.stages[index].hold);
  }

  private schedule(delay: number): void {
    clearTimeout(this.timer);
    this.timer = undefined;
    if (!this.visible) return;
    this.timer = setTimeout(() => this.go((this.stage() + 1) % this.stages.length), delay);
  }
}
