import { Injectable, signal } from '@angular/core';

/**
 * ErrorService
 *
 * Servicio centralizado para gestionar errores en toda la aplicación.
 * Utiliza Angular Signals para reactividad.
 *
 * Responsabilidades:
 * - Almacenar mensajes de error
 * - Mostrar errores en el ErrorModal
 * - Limpiar errores cuando se resuelve el problema
 */
@Injectable({
  providedIn: 'root',
})
export class ErrorService {
  /** Signal privada que almacena el mensaje de error */
  private _error = signal('');

  /** Signal pública de solo lectura para acceder al error */
  error = this._error.asReadonly();

  /**
   * Establece y muestra un mensaje de error
   * @param mensaje - El texto del error a mostrar
   */
  mostrarerror(mensaje: string) {
    console.log(mensaje);
    this._error.set(mensaje);
  }

  /**
   * Limpia el mensaje de error actual
   */
  limpiarError() {
    this._error.set('');
  }
}
