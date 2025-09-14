import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  template: `
    <section class="hero">
      <h1>Welcome to My Angular Site</h1>
      <p>A minimal starter built with Angular standalone components.</p>
      <a class="cta" href="https://angular.dev" target="_blank" rel="noopener">Learn Angular</a>
    </section>
  `,
  styles: `
    .hero { text-align: center; padding: 4rem 1rem; }
    .hero h1 { font-size: 2.25rem; margin: 0 0 0.5rem; }
    .hero p { color: #555; margin: 0 0 1.25rem; }
    .cta { display: inline-block; background: #dd0031; color: #fff; padding: 0.6rem 1rem; border-radius: 6px; text-decoration: none; }
    .cta:hover { background: #b80029; }
  `
})
export class Home {

}
