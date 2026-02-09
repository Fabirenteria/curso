const a = 1; 
const b = 2;
const c = a + b; // c también es numero

// Tipado explícito
let nombre: string = 'Miguel';
let edad: number = 30;
let esProgramador: boolean = true;

// El tipo 'any' (evitarlo siempre que sea posible)
let obj: any = { x: 0 }; // Ignora el chequeo de tipos
// Tipar parámetros y retorno
function saludar(name: string): void {
  console.log(Hola ${name});
}

// Arrow functions
const sumar = (a: number, b: number): number => {
  return a + b;
}

// Funciones como parámetros (Callbacks)
const sayHiFromFunction = (fn: (name: string) => void) => {
  fn("Miguel");
}

sayHiFromFunction((name) => {
  console.log(Hola ${name});
});

// Tipo 'never' (para funciones que nunca terminan o lanzan errores)
function throwError(message: string): never {
  throw new Error(message);
}
 // Type Alias (PascalCase)
type Hero = {
  readonly id?: string; // readonly: no se puede modificar, ?: opcional
  name: string;
  age: number;
  isActive?: boolean; // Propiedad opcional
}

let hero: Hero = {
  name: 'Thor',
  age: 1500
};

function createHero(hero: Hero): Hero {
  const { name, age } = hero;
  return { name, age, isActive: true };
}

// Objeto inmutable en JS (diferente a readonly en TS)
const heroInmutable = Object.freeze({ name: 'Thor' });
// Type Alias (PascalCase)

// Ejemplo con identificadores únicos (UUID)
type HexColor = #${string};

const color: HexColor = '#0033ff'; // Correcto
// const colorMal: HexColor = '0033ff'; // Error: falta la almohadilla
//  // Escala de poder restringida a valores específicos
type HeroPowerScale = 'local' | 'planetary' | 'galactic' | 'universal' | 'multiversal';

let scale: HeroPowerScale = 'planetary';
// scale = 'super fuerte'; // Error: no está en la lista permitida

// Unión de tipos básicos
let an: number | string;
an = 10;
an = '10';


type HeroBasicInfo = {
  name: string;
  age: number;
}

type HeroProperties = {
  readonly id?: string;
  isActive?: boolean;
  powerScale?: HeroPowerScale;
}

// Uniendo los dos tipos anteriores en uno solo
type HeroIntersection = HeroBasicInfo & HeroProperties;

const thor: HeroIntersection = {
  name: 'Thor',
  age: 1500,
  isActive: true,
  powerScale: 'planetary'
};


type HeroProperties = {
  isActive: boolean;
  address: {
    planet: string;
    city: string;
  }
}

// Extraer el tipo de 'address' dentro de HeroProperties
const addressHero: HeroProperties['address'] = {
  planet: 'Earth',
  city: 'Madrid'
};

// Crear tipo desde un objeto (typeof)
const address = {
  planet: 'Mars',
  city: 'Cydonia'
};

type Address = typeof address;

// Crear tipo desde el retorno de una función (ReturnType)
function createAddress() {
  return {
    planet: 'Tierra',
    city: 'Barcelona'
  };
}

type AddressFromFunction = ReturnType<typeof createAddress>;


// Sintaxis 1 (Más común)
const languages: string[] = [];
languages.push('JavaScript');

// Sintaxis 2
const languages2: Array<string> = [];

// Arrays con múltiples tipos
const mixed: (string | number)[] = ['Hola', 2];


// Tupla clásica (ejemplo RGB)
type RGB = [number, number, number];
const black: RGB = [0, 0, 0];

// Tupla tipo useState de React
type StateTuple = [string, (newName: string) => void];

// Matriz (Array de Arrays) - Tablero de 3 en raya
type CellValue = 'X' | 'O' | '';

// Tupla de 3 elementos para definir una fila fija
type GameBoard = [
  [CellValue, CellValue, CellValue],
  [CellValue, CellValue, CellValue],
  [CellValue, CellValue, CellValue]
];

const gameBoard: GameBoard = [
  ['X', 'O', 'X'],
  ['O', 'X', 'O'],
  ['X', '', 'O']
];