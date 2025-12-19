import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
 message = 'Welcome!';
}

@Component({
  standalone: true,
  template: `<h1>Welcome to {{appName}}!</h1>`,
  styles: `h1 { color: #3f51b5; }`
})
export class SecondHome {
  appName = 'Angular Shop';
}