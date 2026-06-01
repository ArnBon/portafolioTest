import { Component, OnInit } from '@angular/core';
import { RouterLink } from "@angular/router";
import { InfoPagina } from '../../services/info-pagina';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {

  constructor(public _infoPagina: InfoPagina ) {


  }

  ngOnInit(){

  }


}
function ngOnInit() {
  throw new Error('Function not implemented.');
}

