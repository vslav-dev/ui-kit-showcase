import { NgComponentOutlet } from '@angular/common';
import { Component, inject, Type } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'theme-comparison',
  imports: [NgComponentOutlet],
  template: `
    <div class="theme-comparison">
      <section class="theme-preview" v-theme="flat-blue" aria-label="Light theme">
        <p class="theme-label">Light theme</p>
        <ng-container *ngComponentOutlet="demo" />
      </section>

      <section class="theme-preview dark" v-theme="flat-blue" aria-label="Dark theme">
        <p class="theme-label">Dark theme</p>
        <ng-container *ngComponentOutlet="demo" />
      </section>
    </div>
  `,
})
export class ThemeComparison {
  protected readonly demo = inject(ActivatedRoute).snapshot.data['demo'] as Type<unknown>;
}
