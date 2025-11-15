/**
 * Interfaz Lugar
 *
 * Define la estructura de datos para un lugar de interés.
 * Se utiliza en toda la aplicación para tipar los datos de lugares.
 */
export interface Lugar {
  /** Identificador único del lugar */
  id: string;

  /** Título o nombre del lugar */
  title: string;

  /** Objeto que contiene la ruta y descripción de la imagen */
  image: {
    /** Ruta de la imagen del lugar */
    src: string;

    /** Texto alternativo para accesibilidad */
    alt: string;
  };

  /** Latitud geográfica del lugar */
  lat: number;

  /** Longitud geográfica del lugar */
  lon: number;
}
