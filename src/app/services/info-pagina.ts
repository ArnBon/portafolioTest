import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { InfoPaginaInterface } from './../interfaces/info-pagina.interface';


@Injectable({
  providedIn: 'root',
})
export class InfoPagina {
  private http = inject(HttpClient); // Inyección moderna de HttpClient sin usar constructor

  // Usamos un Signal para almacenar la info. Empezamos con un objeto vacío.
  public info = signal<InfoPaginaInterface>({});
  public cargada = signal(false);

  constructor(){// Al ejecutarse el servicio, disparamos la lectura del JSON automáticamente
    this.getDatos();
  }

  getDatos() {
    this.http.get<InfoPaginaInterface>('assets/data/data-pagina.json') // Apunta a la ruta real de tu archivo JSON
    .subscribe({
      next: (resp) => {
        this.info.set(resp);
        this.cargada.set(true);
        console.log('Datos del JSON cargados', resp);
      },
      error: (err) => {
        console.error('Error al cargar el archivo JSON:', err);
      }
    });
  }
}
