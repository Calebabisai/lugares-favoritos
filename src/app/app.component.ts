/**
 * ════════════════════════════════════════════════════════════════════════════════
 * INSTRUCCIONES PARA EJECUTAR LA APLICACIÓN:
 * ════════════════════════════════════════════════════════════════════════════════
 *
 * 1. Abre una terminal en la carpeta "backend":
 *    cd backend
 *
 * 2. Instala las dependencias (si no lo has hecho):
 *    npm install
 *
 * 3. Inicia el servidor backend:
 *    npm start
 *
 *    El servidor estará disponible en: http://localhost:3000
 *
 * 4. En otra terminal, ejecuta la aplicación Angular:
 *    ng serve
 *
 *    La aplicación estará disponible en: http://localhost:4200
 *
 * ════════════════════════════════════════════════════════════════════════════════
 */

import { Component, inject } from '@angular/core';

import { LugaresDisponiblesComponent } from './lugares/lugares-disponibles/lugares-disponibles.component';
import { LugaresUsuarioComponent } from './lugares/lugares-usuario/lugares-usuario.component';
import { ErrorService } from './compartido/error.service';
import { ErrorModalComponent } from './compartido/modal/error-modal/error-modal.component';

/**
 * Componente raíz de la aplicación
 *
 * Responsabilidades:
 * - Gestiona la estructura principal de la aplicación
 * - Integra los componentes de lugares disponibles y lugares del usuario
 * - Maneja la visualización de errores mediante el ErrorService
 */
@Component({
  selector: 'app-raiz',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  imports: [
    LugaresDisponiblesComponent,
    LugaresUsuarioComponent,
    ErrorModalComponent,
  ],
})
export class ComponenteApp {
  /** Servicio inyectado para gestionar errores en la aplicación */
  private errorService = inject(ErrorService);

  /** Signal reactivo que contiene el mensaje de error actual (solo lectura) */
  error = this.errorService.error;
}
