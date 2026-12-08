const names = {
  pages: "GitHub Pages",
  netlify: "Netlify",
  vercel: "Vercel",
  sftp: "SFTP"
};

const form = document.getElementById("chooser");
const result = document.getElementById("result");
const table = document.getElementById("compare");

function recommend() {
  const preview = document.getElementById("needPreview").checked;
  const framework = document.getElementById("needFramework").checked;
  const server = document.getElementById("ownServer").checked;

  if (server) {
    return { id: "sftp", why: "есть свой сервер, файлы загружаются по SFTP (не по обычному FTP)." };
  }
  if (framework) {
    return { id: "vercel", why: "платформа хорошо работает с фреймворками и сама определяет настройки сборки." };
  }
  if (preview) {
    return { id: "netlify", why: "есть preview для веток и pull request, удобный журнал сборки." };
  }
  return { id: "pages", why: "простой HTML/CSS/JS-проект уже в GitHub, ничего лишнего настраивать не нужно." };
}

function highlight(id) {
  const column = Array.from(table.querySelectorAll("thead th")).findIndex(
    (th) => th.dataset.id === id
  );
  table.querySelectorAll("tr").forEach((row) => {
    Array.from(row.children).forEach((cell, i) => {
      cell.classList.toggle("pick", i === column);
    });
  });
}

function update() {
  const pick = recommend();
  result.textContent = "Подходит: " + names[pick.id] + ". Причина: " + pick.why;
  highlight(pick.id);
}

form.addEventListener("change", update);
document.getElementById("loaded").textContent = new Date().toLocaleString("ru-RU");
update();
