// ====== PARTE A ======
// 1) Selección de elementos (herramientas DOM)
const titulo = document.querySelector("#titulo");
const nota = document.querySelector("#nota");
const texto = document.querySelector(".nota__texto");
const idInterno = document.querySelector("#idInterno");
const imgNota = document.querySelector("#imgNota");

const btnCambiarTitulo = document.querySelector("#btnCambiarTitulo");
const btnToggleDestacado = document.querySelector("#btnToggleDestacado");
const btnCambiarImagen = document.querySelector("#btnCambiarImagen");

// 2) Leer contenido y atributos
idInterno.textContent = nota.dataset.id; // lee data-id
console.log("Título actual:", titulo.textContent);
console.log("Clase actual nota:", nota.className);

// 3) Actualizar contenido
btnCambiarTitulo.addEventListener("click", () => {
  titulo.textContent = "Panel de Noticias (Actualizado)";
});

// 4) Actualizar características (clases/atributos/estilos)
btnToggleDestacado.addEventListener("click", () => {
  nota.classList.toggle("destacada");
});

// 5) Cambiar atributo src (ejemplo real)
btnCambiarImagen.addEventListener("click", () => {
  const nueva = "https://upload.wikimedia.org/wikipedia/commons/4/43/The_Earth_seen_from_Apollo_17_with_transparent_background.png";
  imgNota.setAttribute("src", nueva);
  texto.textContent = "La imagen y el texto fueron actualizados desde el DOM.";
});


// ====== PARTE B y PARTE C (Opción 2: LocalStorage) ======
const formAdd = document.querySelector("#formAdd");
const inpTitulo = document.querySelector("#inpTitulo");
const inpTag = document.querySelector("#inpTag");
const lista = document.querySelector("#lista");

// Array para persistencia
let noticias = JSON.parse(localStorage.getItem("noticias") || "[]");

// Crear elemento de lista en el DOM
function crearItemDOM(noticia) {
  const li = document.createElement("li");
  li.className = "item";
  if (noticia.destacada) {
    li.classList.add("destacada");
  }
  // Se usa un data-id para vincular con el array
  li.dataset.id = noticia.id;
  li.innerHTML = `
    <div>
      <strong class="item__title"></strong>
      <div class="item__meta">
        <span class="pill"></span>
        <span class="muted"></span>
      </div>
    </div>
    <div class="actions">
      <button data-action="toggle">Destacar</button>
      <button data-action="delete">Eliminar</button>
    </div>
  `;

  li.querySelector(".item__title").textContent = noticia.titulo;
  li.querySelector(".pill").textContent = noticia.tag;
  li.querySelector(".muted").textContent = `Creado: ${noticia.fecha}`;

  return li;
}

// Renderizar la lista al cargar
function renderizarLista() {
  lista.innerHTML = "";
  // Se usa slice().reverse() porque si recorremos el array del primero al último usando prepend,
  // el último queda arriba, pero en el click handler hacemos push (que pone al final)
  // y prepend en el DOM. Para que al recargar sea congruente:
  noticias.forEach(noticia => {
    // Al usar prepend enforEach, el primero de 'noticias' quedará hasta abajo
    const item = crearItemDOM(noticia);
    lista.prepend(item);
  });
}

function guardarEnLocalStorage() {
  localStorage.setItem("noticias", JSON.stringify(noticias));
}

// Evento submit (agregar)
formAdd.addEventListener("submit", (e) => {
  e.preventDefault();

  const tituloVal = inpTitulo.value.trim();
  const tagVal = inpTag.value.trim();

  if (!tituloVal || !tagVal) return;

  const nuevaNoticia = {
    id: Date.now().toString(),
    titulo: tituloVal,
    tag: tagVal,
    fecha: new Date().toLocaleString(),
    destacada: false
  };

  // Agregar al array y guardar
  noticias.push(nuevaNoticia);
  guardarEnLocalStorage();

  // Agregar al DOM
  const item = crearItemDOM(nuevaNoticia);
  lista.prepend(item);

  formAdd.reset();
  inpTitulo.focus();
});

// Delegación de eventos (eliminar y toggle)
lista.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const li = e.target.closest(".item");
  const action = btn.dataset.action;
  const id = li.dataset.id;

  if (action === "delete") {
    // Eliminar del DOM y de persistencia
    li.remove();
    noticias = noticias.filter(n => n.id !== id);
    guardarEnLocalStorage();
  }

  if (action === "toggle") {
    // Alternar en el DOM y persistencia
    li.classList.toggle("destacada");
    const noticia = noticias.find(n => n.id === id);
    if (noticia) {
      noticia.destacada = !noticia.destacada;
      guardarEnLocalStorage();
    }
  }
});

// Inicializar renderizado
renderizarLista();
