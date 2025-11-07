// Cargar el menú desde menu.json
async function cargarMenu() {
  try {
    const res = await fetch("menu.json");
    const data = await res.json();
    renderMenu(data.menu);
  } catch (error) {
    console.error("Error al cargar el menú:", error);
  }
}

// Renderizar el menú
function renderMenu(menuData) {
  const menu = document.getElementById("menu");
  menu.innerHTML = "";

  menuData.forEach(item => {
    const li = document.createElement("li");
    const enlace = document.createElement("a");
    enlace.textContent = item.nombre;
    enlace.href = item.enlace;

    li.appendChild(enlace);

    // Submenús
    if (item.submenus) {
      const subUl = document.createElement("ul");
      item.submenus.forEach(sub => {
        const subLi = document.createElement("li");
        const subLink = document.createElement("a");
        subLink.textContent = sub.nombre;
        subLink.href = sub.enlace;
        subLi.appendChild(subLink);
        subUl.appendChild(subLi);
      });
      li.appendChild(subUl);
    }

    menu.appendChild(li);
  });
}

// Mostrar/Ocultar menú móvil
document.getElementById("menu-toggle").addEventListener("click", () => {
  document.getElementById("menu").classList.toggle("show");
});

// Agregar nuevas opciones dinámicamente
document.getElementById("add-menu-form").addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const enlace = document.getElementById("enlace").value.trim();

  if (!nombre || !enlace) {
    alert("Por favor, completa todos los campos.");
    return;
  }

  const nuevo = document.createElement("li");
  const link = document.createElement("a");
  link.textContent = nombre;
  link.href = enlace;
  nuevo.appendChild(link);

  document.getElementById("menu").appendChild(nuevo);

  document.getElementById("add-menu-form").reset();
});

// Inicializar
cargarMenu();
