import { Routes } from '@angular/router';


import { Portafolio } from './pages/portafolio/portafolio';
import { About } from './pages/secciones/about/about';
import { Item } from './pages/item/item';
import { DesignStyles } from './pages/secciones/design-styles/design-styles';
import { Documentation } from './pages/secciones/documentation/documentation';
import { Contact } from './pages/contact/contact';
import { Blog } from './pages/blog/blog';

export const routes: Routes = [

{ path: '', component: Portafolio },
{ path: 'about', component: About },
{ path: 'item', component: Item },
{ path: 'design-styles', component: DesignStyles },
{ path: 'documentacion', component: Documentation },
{ path: 'contacto', component: Contact },
{ path: 'blog', component: Blog },
{ path: '**', pathMatch: 'full', redirectTo: '' }

];
