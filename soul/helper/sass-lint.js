'use strict';
module.exports = function (gulp, plugins, config, name, file) { // eslint-disable-line func-names
  const theme = config.themes[name],
    srcBase = config.projectPath + 'app/design/frontend',
    sassLintConfig = require('../helper/config-loader')('sass-lint.yml', plugins, config);

  return gulp.src([
      file || srcBase + '/**/*.scss',
     '!' + srcBase + '/**/styles/lib/**/'
    ])
    .pipe(plugins.if(
      !plugins.util.env.ci,
      plugins.plumber()
    ))
    .pipe(plugins.sassLint(sassLintConfig))
    .pipe(plugins.sassLint.format())
    .pipe(plugins.sassLint.failOnError());
};
