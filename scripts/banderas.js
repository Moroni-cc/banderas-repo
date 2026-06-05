/* Hola profesor Diego ya que lo habia terminado me puse a estudiar cada parte por eso todo tiene comentarios 
y tambien me puse a averiguar para que el codigo se vea mejor*/

// Elementos DOM
// Guardamos referencias a los elementos HTML que vamos a manipular
const gridPaises = document.getElementById("grid-paises");         // Contenedor de las tarjetas
const inputSearch = document.getElementById("input-search");       // Input de búsqueda
const selectRegion = document.getElementById("select-region");     // Dropdown de regiones
const contenedorLista = document.getElementById("contenedor-lista"); // Sección principal (lista)
const vistaDetalle = document.getElementById("vista-detalle");     // Sección de detalle de un país


// Carga de datos
// Función async porque fetch() es una operación asíncrona (tarda en responder)
async function traerDatos() {
    try {
        const response = await fetch("https://raw.githubusercontent.com/Moroni-cc/banderas-repo/refs/heads/master/data.json");  // Pide el archivo JSON al servidor
        const data = await response.json();          // Convierte la respuesta a objeto JS
        return data;                                 // Devuelve el array de países
    } catch (error) {
        console.error("Error cargando el JSON:", error); // Si algo falla, lo muestra en consola
        return [];                                        // Devuelve array vacío para no romper el resto
    }
}

// await aquí funciona porque el script tiene type="module" en el HTML
// Sin eso, este await daría error
let datos = await traerDatos();


// Mostrar tarjetas
// Recibe un array de países y los pinta como tarjetas en el grid
function mostrarPaises(listaPaises) {
    gridPaises.innerHTML = ""; // Limpia el grid antes de volver a pintarlo

    // Si no hay resultados, muestra un mensaje y sale de la función
    if (listaPaises.length === 0) {
        gridPaises.innerHTML = `
            <p class="col-span-full text-center text-gray-500 dark:text-gray-400 py-8 font-medium">
                No countries found matching your criteria.
            </p>
        `;
        return; // Detiene la función aquí, no sigue al forEach
    }

    // Recorre cada país del array y crea su tarjeta
    listaPaises.forEach(pais => {
        const tarjeta = document.createElement("article"); // Crea el elemento HTML <article>
        tarjeta.className = "bg-white dark:bg-[#2b3743] rounded-lg shadow-md overflow-hidden hover:scale-105 transition-transform duration-300 cursor-pointer flex flex-col justify-between";

        // Guarda el nombre del país en el HTML como atributo data-*
        // Esto nos permite identificar qué tarjeta se clickeó sin buscar en el array
        tarjeta.setAttribute("data-name", pais.name); // "data-name" es un atributo personalizado que usaremos luego para filtrar el array 

        // Rellena el contenido de la tarjeta con template literal
        tarjeta.innerHTML = `
            <img src="${pais.flags.png}" alt="Flag of ${pais.name}" class="w-full h-40 object-cover shadow-sm" loading="lazy">
            <div class="p-6 grow flex flex-col justify-center">
                <h2 class="font-extrabold text-lg mb-4 line-clamp-1">${pais.name}</h2>
                <div class="space-y-1 text-sm font-medium text-gray-600 dark:text-gray-300">
                    <p><span class="font-semibold text-gray-900 dark:text-white">Population:</span> ${pais.population.toLocaleString()}</p>
                    <p><span class="font-semibold text-gray-900 dark:text-white">Region:</span> ${pais.region}</p>
                    <p><span class="font-semibold text-gray-900 dark:text-white">Capital:</span> ${pais.capital || "N/A"}</p>
                </div>
            </div>
        `;
        // || "N/A" significa: si pais.capital no existe (undefined/null), usa "N/A"

        gridPaises.appendChild(tarjeta); // Agrega la tarjeta al grid en el HTML
    });
}


// Mostrar detalle de un país
function mostrarDetallePais(pais) {
    // Alterna la visibilidad: oculta la lista y muestra el detalle
    contenedorLista.classList.add("hidden");
    vistaDetalle.classList.remove("hidden");

    // Prepara los datos que pueden ser arrays, uniéndolos en un string
    // .map() transforma cada objeto en solo su nombre, .join() los une con coma
    const monedas = pais.currencies ? pais.currencies.map(c => c.name).join(", ") : "N/A";
    const lenguajes = pais.languages ? pais.languages.map(l => l.name).join(", ") : "N/A";
    const dominios = pais.topLevelDomain ? pais.topLevelDomain.join(", ") : "N/A";
    // El operador ternario (? :) significa: si existe → procésalo, si no → "N/A"

    // Inyecta el HTML completo de la vista detalle
    // Incluye el div#contenedor-fronteras vacío que luego llenamos con JS
    vistaDetalle.innerHTML = `
        <button id="btn-back" class="mb-16 bg-white dark:bg-[#2b3743] px-8 py-2 rounded shadow-md flex items-center gap-3 font-semibold text-sm cursor-pointer border border-transparent hover:border-gray-300 dark:hover:border-gray-600 select-none">⭠ Back
        </button>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <img src="${pais.flags.svg || pais.flags.png}" alt="Flag of ${pais.name}" class="w-full rounded-md shadow-sm max-h-100 object-cover">
            
            <div>
                <h2 class="text-3xl font-extrabold mb-6">${pais.name}</h2>
                
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10 text-sm font-medium text-gray-700 dark:text-gray-300">
                    <div class="space-y-2">
                        <p><span class="font-bold text-gray-900 dark:text-white">Native Name:</span> ${pais.nativeName || pais.name}</p>
                        <p><span class="font-bold text-gray-900 dark:text-white">Population:</span> ${pais.population.toLocaleString()}</p>
                        <p><span class="font-bold text-gray-900 dark:text-white">Region:</span> ${pais.region}</p>
                        <p><span class="font-bold text-gray-900 dark:text-white">Sub Region:</span> ${pais.subregion || "N/A"}</p>
                        <p><span class="font-bold text-gray-900 dark:text-white">Capital:</span> ${pais.capital || "N/A"}</p>
                    </div>
                    <div class="space-y-2">
                        <p><span class="font-bold text-gray-900 dark:text-white">Top Level Domain:</span> ${dominios}</p>
                        <p><span class="font-bold text-gray-900 dark:text-white">Currencies:</span> ${monedas}</p>
                        <p><span class="font-bold text-gray-900 dark:text-white">Languages:</span> ${lenguajes}</p>
                    </div>
                </div>

                <div class="flex flex-col sm:flex-row sm:items-center gap-4 text-sm">
                    <span class="font-bold text-gray-900 dark:text-white whitespace-nowrap">Border Countries:</span>
                    <div id="contenedor-fronteras" class="flex flex-wrap gap-2"></div>
                </div>
            </div>
        </div>
    `;

    // Ahora que el HTML ya está en el DOM, podemos seleccionar el contenedor de fronteras
    const contenedorFronteras = document.getElementById("contenedor-fronteras");

    if (pais.borders && pais.borders.length > 0) {
        // Si el país tiene fronteras, crea un botón por cada código (ej: "COL", "BRA")
        pais.borders.forEach(codigoFrontera => {
            const btnFrontera = document.createElement("button");
            btnFrontera.className = "bg-white dark:bg-[#2b3743] px-6 py-1 text-xs rounded shadow-sm border border-transparent font-medium cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700";
            btnFrontera.textContent = codigoFrontera; // Muestra el código alpha3 en el botón

            // Guarda el código como atributo para identificarlo en el click
            btnFrontera.setAttribute("data-border", codigoFrontera);
            contenedorFronteras.appendChild(btnFrontera);
        });
    } else {
        // Si no tiene fronteras (ej: islas), muestra "None"
        contenedorFronteras.innerHTML = "<span class=\"text-gray-400 dark:text-gray-500 italic font-normal\">None</span>";
    }
}


// Filtrar países
function filtrarPaises() {
    const busqueda = inputSearch.value.toLowerCase().trim(); // Texto del input, normalizado
    const region = selectRegion.value;                       // Valor del dropdown ("Europe", "Asia", etc.)

    // .filter() devuelve un nuevo array solo con los países que pasen ambas condiciones
    const filtrados = datos.filter(pais => {
        const cumpleNombre = pais.name.toLowerCase().includes(busqueda);
        // .includes() devuelve true si el nombre contiene el texto buscado

        const cumpleRegion = region === "" || pais.region === region;
        // Si no hay región seleccionada (valor vacío "") → pasa todos
        // Si hay región → solo los que coincidan

        return cumpleNombre && cumpleRegion; // Debe cumplir AMBAS condiciones
    });

    mostrarPaises(filtrados); // Repinta el grid con los resultados
}


// Event Listeners

// Click en el grid: detecta qué tarjeta se clickeó usando delegación de eventos
gridPaises.addEventListener("click", (e) => {
    // .closest() sube por el DOM desde el elemento clickeado hasta encontrar un <article data-name>
    // Esto funciona aunque hagas click en la imagen o el texto dentro de la tarjeta
    const tarjeta = e.target.closest("article[data-name]");
    if (tarjeta) {
        const nombrePais = tarjeta.getAttribute("data-name"); // Lee el nombre del atributo data-*
        const paisEncontrado = datos.find(p => p.name === nombrePais); // Busca el objeto completo
        if (paisEncontrado) mostrarDetallePais(paisEncontrado);
    }
});

// Click en la vista detalle: maneja tanto el botón Back como los botones de fronteras
vistaDetalle.addEventListener("click", (e) => {
    // ¿Se clickeó el botón Back?
    if (e.target.closest("#btn-back")) {
        vistaDetalle.classList.add("hidden");       // Oculta el detalle
        contenedorLista.classList.remove("hidden"); // Muestra la lista
        return; // Sale del listener, no evalúa lo de abajo
    }

    // ¿Se clickeó un botón de país fronterizo?
    const botonFrontera = e.target.closest("button[data-border]");
    if (botonFrontera) {
        const codigo = botonFrontera.getAttribute("data-border"); // Ej: "COL"
        // Busca el país cuyo alpha3Code coincida con el código del botón
        const paisFronterizo = datos.find(p => p.alpha3Code === codigo);
        if (paisFronterizo) mostrarDetallePais(paisFronterizo); // Muestra ese país
    }
});

// Se dispara con cada tecla escrita en el input
inputSearch.addEventListener("input", filtrarPaises);

// Se dispara al cambiar la opción del dropdown
selectRegion.addEventListener("change", filtrarPaises);


// Inicio
// Pintamos todos los países al cargar la página por primera vez
mostrarPaises(datos);