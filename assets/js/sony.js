/**
 * CLASE BASE: ProductoSony
 * Contiene los atributos comunes de cualquier producto del catálogo.
 */
class ProductoSony {
  constructor(nombre, modelo, precio, categoria) {
    this.nombre = nombre;
    this.modelo = modelo;
    this.precio = precio;
    this.categoria = categoria;
  }

  /**
   * ⚠️ FALLO INTENCIONAL: Se omitió 'this.' al llamar a la variable precio.
   * Esto lanzará un ReferenceError: precio is not defined cuando se ejecute el método.
   */
  mostrarInformacion() {
    console.log(`[${this.categoria}] ${this.nombre} | Modelo: ${this.modelo} | Precio: $${this.precio};
  }
}

/**
 * CLASES HIJAS POR CATEGORÍA
 */
class Televisor extends ProductoSony {
  constructor(nombre, modelo, precio, pulgadas, resolucion) {
    super(nombre, modelo, precio, "Televisores");
    this.pulgadas = pulgadas;
    this.resolucion = resolucion;
  }
}

class Camara extends ProductoSony {
  constructor(nombre, modelo, precio, megapixeles, tipoLente) {
    super(nombre, modelo, precio, "Cámaras");
    this.megapixeles = megapixeles;
    this.tipoLente = tipoLente;
  }
}

class Consola extends ProductoSony {
  constructor(nombre, modelo, precio, almacenamiento) {
    super(nombre, modelo, precio, "Consolas");
    this.almacenamiento = almacenamiento;
  }

  const tvSony = new Televisor(
  "Bravia 4K",
  "XR55",
  799990,
  55,
  "4K"
);

const camaraSony = new Camara(
  "Alpha",
  "A7 IV",
  2499990,
  33,
  "FE"
);

const playStation = new Consola(
  "PlayStation 5",
  "PS5 Slim",
  599990,
  "1TB"
);

tvSony.mostrarInformacion();
camaraSony.mostrarInformacion();
playStation.mostrarInformacion();
}