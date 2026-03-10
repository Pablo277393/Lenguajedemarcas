// Configurar Gulp para:
// 1. SASS -> CSS
// 2. JS -> dist/js
// 3. HTML -> dist/
// 4. Watch
const { src, dest, watch, series, parallel } = require("gulp");
const sass = require("gulp-sass")(require("sass"));

// 1. SASS -> CSS
function styles() {
  return src("src/scss/**/*.scss")
    .pipe(sass().on("error", sass.logError))
    .pipe(dest("dist/css"));
}

// 2. JS -> dist/js
function scripts() {
  return src("src/js/**/*.js")
    .pipe(dest("dist/js"));
}

// 3. HTML -> dist/
function html() {
  return src("src/*.html")
    .pipe(dest("dist"));
}

// 4. Watch
function watchFiles() {
  watch("src/scss/**/*.scss", styles);
  watch("src/js/**/*.js", scripts);
  watch("src/*.html", html);
}

// Exportar tareas
exports.default = series(
  parallel(styles, scripts, html),
  watchFiles
);