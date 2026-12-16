const gulp = require('gulp')
const {deleteSync} = require('del')
const zip  = require('gulp-zip')

const packageFiles = [
  'src/**/*',
  '_locales/**/*',
  'icons/*.png',
  'options.html',
  'LICENSE',
  'manifest.json',
  'README.md'
]

const manifest = require('./manifest.json')

const outFile = `open-links-in-tabs-${manifest.version}.zip`

function clean(cb) {
  deleteSync(['dist/' + outFile]);
  cb();
}

function package() {
  // gulp 5 reads files as utf8 by default, which corrupts binaries (PNGs)
  return gulp.src(packageFiles, { base: './', encoding: false })
    .pipe(zip(outFile))
    .pipe(gulp.dest('dist'));
}

function defaultTask(cb) {
  gulp.series(package);
}

exports.package = gulp.series(clean, package)
exports.clean = clean
exports.default = exports.package
