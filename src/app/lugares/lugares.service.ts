import { inject, Injectable, signal } from '@angular/core';

import { Lugar } from './lugar.model';
import { catchError, map, tap, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { ErrorService } from '../compartido/error.service';

/**
 * ServicioLugares
 *
 * Servicio que maneja todas las operaciones HTTP relacionadas con lugares.
 * Se comunica con el backend en http://localhost:3000
 *
 * REQUISITO: El backend debe estar ejecutándose con 'npm start'
 *
 * Responsabilidades:
 * - Cargar lugares disponibles desde el backend
 * - Gestionar lugares favoritos del usuario
 * - Agregar y eliminar lugares de la lista de favoritos
 * - Manejar errores de comunicación con el servidor
 */
@Injectable({
  providedIn: 'root',
})
export class ServicioLugares {
  /** Cliente HTTP inyectado para hacer peticiones al backend */
  private httpClient = inject(HttpClient);

  /** Signal privada que almacena los lugares favoritos del usuario */
  private lugaresUsuario = signal<Lugar[]>([]);

  /** Servicio inyectado para gestionar errores */
  private errorService = inject(ErrorService);

  /** Signal pública de solo lectura con los lugares del usuario */
  lugaresUsuarioCargados = this.lugaresUsuario.asReadonly();

  /**
   * Método privado para obtener lugares desde el backend
   * @param url - La URL del endpoint del backend
   * @param mensajeError - Mensaje de error personalizado a mostrar
   * @returns Observable con array de lugares
   */
  private traerLugares(url: string, mensajeError: string) {
    return this.httpClient.get<{ lugares: Lugar[] }>(url).pipe(
      map((datosrespuesta) => datosrespuesta.lugares),
      catchError((error) => {
        console.log(error.message);
        return throwError(() => new Error(mensajeError));
      })
    );
  }

  /**
   * Carga los lugares disponibles desde el backend
   * Endpoint: GET http://localhost:3000/lugares
   * @returns Observable con array de lugares disponibles
   */
  cargarLugaresDisponibles() {
    return this.traerLugares(
      'http://localhost:3000/lugares',
      'Algo Salio mal al obtener los lugares disponibles. Porfavor, intentar mas tarde'
    );
  }

  /**
   * Carga los lugares favoritos del usuario desde el backend
   * Endpoint: GET http://localhost:3000/lugares-usuario
   * @returns Observable con array de lugares favoritos
   */
  cargarLugaresUsuario() {
    return this.traerLugares(
      'http://localhost:3000/lugares-usuario',
      'Algo Salio mal al obtener los lugares favoritos. Porfavor, intentar mas tarde'
    ).pipe(
      tap({
        next: (lugaresUsuario) => this.lugaresUsuario.set(lugaresUsuario),
      })
    );
  }

  /**
   * Agrega un lugar a los favoritos del usuario
   * Endpoint: PUT http://localhost:3000/lugares-usuario
   * @param lugar - El lugar a agregar a favoritos
   */
  agregarLugarALugaresUsuario(lugar: Lugar) {
    const lugaresAntiguos = this.lugaresUsuario();
    if (!lugaresAntiguos.some((l) => l.id === lugar.id)) {
      this.lugaresUsuario.set([...lugaresAntiguos, lugar]);
    }

    return this.httpClient
      .put(`http://localhost:3000/lugares-usuario`, {
        lugarId: lugar.id,
      })
      .pipe(
        catchError((error) => {
          this.lugaresUsuario.set(lugaresAntiguos);
          this.errorService.mostrarerror(
            'No se pudo guardar el lugar seleccionado'
          );
          return throwError(() => new Error());
        })
      )
      .subscribe({
        next: (datosRespuesta) => console.log(datosRespuesta),
      });
  }

  /**
   * Elimina un lugar de los favoritos del usuario
   * Endpoint: DELETE http://localhost:3000/lugares-usuario/:id
   * @param lugar - El lugar a eliminar de favoritos
   * @returns Observable del resultado de la eliminación
   */
  eliminarLugarUsuario(lugar: Lugar) {
    const lugaresAntiguos = this.lugaresUsuario();
    if (lugaresAntiguos.some((l) => l.id === lugar.id)) {
      this.lugaresUsuario.set(lugaresAntiguos.filter((l) => l.id !== lugar.id));
    }

    return this.httpClient
      .delete('http://localhost:3000/lugares-usuario/' + lugar.id)
      .pipe(
        catchError((error) => {
          this.lugaresUsuario.set(lugaresAntiguos);
          this.errorService.mostrarerror(
            'No se pudo Eliminar el lugar seleccionado'
          );
          return throwError(
            () => new Error('No se pudo Eliminar el lugar seleccionado')
          );
        })
      );
  }
}
