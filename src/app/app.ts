import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './shared/header/header';
import { Footer } from './shared/footer/footer';
import { Portafolio } from './pages/portafolio/portafolio';
import { About } from './pages/secciones/about/about';
import { Item } from './pages/item/item';
import { InfoPagina } from './services/info-pagina';
import { DesignStyles } from './pages/secciones/design-styles/design-styles';
import { Documentation } from './pages/secciones/documentation/documentation';
import { Contact } from './pages/contact/contact';
import { Blog } from './pages/blog/blog';


@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Header,
    Footer,
    Portafolio,
    About,
    Item,
    DesignStyles,
    Documentation,
    Contact,
    Blog



  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 // protected readonly title = signal('portafolio');

  constructor( public _infoPagina: InfoPagina ){
  }
}
