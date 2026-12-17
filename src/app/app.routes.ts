import { ThemeComparison } from '@app/components/ui-showcase/theme-comparison';
import { Routes } from '@angular/router';
import { TonalExperimental } from '@app/components/ui-showcase/pages/tonal-experimental/tonal-experimental';
import { VButtonPage } from '@app/components/ui-showcase/pages/v-button/v-button';
import { VCardPage } from '@app/components/ui-showcase/pages/v-card/v-card';
import { VCheckboxPage } from '@app/components/ui-showcase/pages/v-checkbox/v-checkbox';
import { VDropdownPage } from '@app/components/ui-showcase/pages/v-dropdown/v-dropdown';
import { VExpandPage } from '@app/components/ui-showcase/pages/v-expand/v-expand';
import { VIconPage } from '@app/components/ui-showcase/pages/v-icon/v-icon';
import { VInputPage } from '@app/components/ui-showcase/pages/v-input/v-input';
import { VModalPage } from '@app/components/ui-showcase/pages/v-modal/v-modal';
import { VPickersPage } from '@app/components/ui-showcase/pages/v-pickers/v-pickers';
import { VProgressPage } from '@app/components/ui-showcase/pages/v-progress/v-progress';
import { VSliderPage } from '@app/components/ui-showcase/pages/v-slider/v-slider';
import { VTogglePage } from '@app/components/ui-showcase/pages/v-toggle/v-toggle';

export const pages = [
  { path: 'v-button', label: 'Buttons', component: VButtonPage },
  { path: 'v-checkbox', label: 'Checkbox & switch', component: VCheckboxPage },
  { path: 'v-input', label: 'Inputs', component: VInputPage },
  { path: 'v-card', label: 'Cards', component: VCardPage },
  { path: 'v-dropdown', label: 'Dropdowns & chips', component: VDropdownPage },
  { path: 'v-expand', label: 'Expand & accordion', component: VExpandPage },
  { path: 'v-icon', label: 'Icons', component: VIconPage },
  { path: 'v-modal', label: 'Dialogs & toasts', component: VModalPage },
  { path: 'v-progress', label: 'Progress', component: VProgressPage },
  { path: 'v-slider', label: 'Sliders', component: VSliderPage },
  { path: 'v-toggle', label: 'Segmented choices', component: VTogglePage },
  { path: 'v-pickers', label: 'Pickers', component: VPickersPage },
  { path: 'tonal-exp', label: 'Tonal surfaces', component: TonalExperimental },
] as const;

export const routes: Routes = [
  ...pages.map(({ path, component }) => ({ path, component: ThemeComparison, data: { demo: component } })),
  { path: '', redirectTo: pages[0].path, pathMatch: 'full' },
  { path: '**', redirectTo: pages[0].path, pathMatch: 'full' },
];
