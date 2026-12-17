import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { pages } from '@app/app.routes';

@Component({
  selector: 'navigation',
  templateUrl: './navigation.html',
  styleUrl: './navigation.scss',
  imports: [RouterLink, RouterLinkActive],
})
export class Navigation {
  protected readonly pages = pages;
}
