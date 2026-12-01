// GAMFA 2026/27 — datos editables manualmente por la organización.
const lineups = {
  rayo: [
    {name:"Saúl", role:"POR", x:50, y:91},
    {name:"Sebas", role:"DEF", x:25, y:70},
    {name:"Álex", role:"DEF", x:75, y:70},
    {name:"Mario", role:"MED", x:35, y:48},
    {name:"Stefano", role:"MED", x:65, y:48},
    {name:"Sam", role:"MED", x:50, y:34},
    {name:"Santi", role:"DEL", x:35, y:13},
    {name:"Jotica", role:"DEL", x:65, y:13}
  ],
  durum: [
    {name:"Portero", role:"POR", x:50, y:91},
    {name:"Nacho", role:"DEF", x:25, y:70},
    {name:"Adrián", role:"DEF", x:75, y:70},
    {name:"Martín", role:"MED", x:35, y:48},
    {name:"Matías", role:"MED", x:65, y:48},
    {name:"Abdul", role:"MED", x:50, y:34},
    {name:"Enzo", role:"DEL", x:35, y:13},
    {name:"Hugo", role:"DEL", x:65, y:13}
  ]
};
const playersEl = document.getElementById("players");
const teamSelect = document.getElementById("team-select");
function renderLineup(team) {
  playersEl.innerHTML = "";
  (lineups[team] || []).forEach(p => {
    const node = document.createElement("div");
    node.className = "player " + (team === "durum" ? "durum" : "rayo");
    node.style.left = p.x + "%";
    node.style.top = p.y + "%";
    node.innerHTML = `<span class="shirt">${p.role}</span><span>${p.name}</span>`;
    playersEl.appendChild(node);
  });
}
teamSelect.addEventListener("change", e => renderLineup(e.target.value));
renderLineup("rayo");

// Añade, modifica o elimina noticias en esta lista. Formato de fecha: DD/MM/AAAA.
const news = [
  {type:"COMUNICADO OFICIAL", title:"Bienvenidos a la web de GAMFA", text:"Este es el espacio oficial para consultar la información de la temporada 2026/27. Aquí se publicarán comunicados, noticias y novedades.", date:"Temporada 2026/27"},
  {type:"CLASIFICACIÓN", title:"Rayo Gabriela lidera la tabla", text:"Según los datos iniciales facilitados, Rayo Gabriela ocupa la primera posición con cuatro Copas Gabriela Diarias.", date:"Actualización inicial"},
  {type:"PRÓXIMAMENTE", title:"Novedades y competiciones", text:"En esta sección se anunciarán resultados, posibles cambios, nuevas competiciones y otros avisos de la organización.", date:"GAMFA™"}
];
const newsList = document.getElementById("news-list");
news.forEach(item => {
  const article = document.createElement("article");
  article.className = "news-card";
  const type = document.createElement("span"); type.className = "news-type"; type.textContent = item.type;
  const title = document.createElement("h3"); title.textContent = item.title;
  const text = document.createElement("p"); text.textContent = item.text;
  const date = document.createElement("time"); date.textContent = item.date;
  article.append(type, title, text, date); newsList.appendChild(article);
});

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(opened));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open"); menuButton.setAttribute("aria-expanded", "false");
}));
