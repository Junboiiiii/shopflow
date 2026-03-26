import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { ToastComponent } from './shared/components/toast/toast.component';
import { routeAnimations } from './core/animations/route-animations';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, ToastComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  animations: [routeAnimations]
})
export class AppComponent {
  getRouteState(outlet: RouterOutlet) {
  try {
    if (outlet && outlet.isActivated) {
      return outlet.activatedRouteData['animation'] ||
        outlet.activatedRoute.snapshot.url[0]?.path ||
        'home';
    }
  } catch {
    return 'home';
  }
  return 'home';
}
}

