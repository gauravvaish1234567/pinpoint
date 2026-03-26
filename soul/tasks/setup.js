'use strict';

module.exports = function() { // eslint-disable-line func-names
  // Global variables
  const plugins              = this.opts.plugins,
        config               = this.opts.configs,
        path                 = require('path'),

        // Create a relative symlink in project root to /vendor/snowdog/soul
        relativeDirectory    = path.relative(config.projectPath, plugins.fs.realpathSync('./')),
        symlinkDirectoryName = plugins.util.env.symlink || 'tools',

        // Set config files paths
        configSamplesPath    = './config/',
        configPath           = config.projectPath + 'dev/tools/soul/config/';

  
  try {
    plugins.fs.symlinkSync(path.resolve('./') + '/hooks/pre-commit', config.projectPath + '.git/hooks/pre-commit');

    plugins.util.log(
      plugins.util.colors.green('Symlink created. Pre-compile hook installed')
    );
  }
  catch (error) {
    plugins.util.log(
      plugins.util.colors.yellow('Pre-compile symlink already exists. Skipped it.')
    );
  }


  try {
    plugins.fs.symlinkSync(relativeDirectory, config.projectPath + '/' + symlinkDirectoryName, 'dir');

    plugins.util.log(
      plugins.util.colors.green('Symlink created. You can now use Soul from the "' + symlinkDirectoryName + '" directory.')
    );
  }
  catch (error) {
    plugins.util.log(
      plugins.util.colors.yellow(symlinkDirectoryName + ' already exists. Skipped it.')
    );
  }

  // Copy all all non existent config files to /dev/tools/soul/config/
  plugins.fs.readdirSync(configSamplesPath).forEach((fileName) => {
    const newFileName = fileName.replace('.sample', '');

    try {
      plugins.fs.copySync(configSamplesPath + fileName, configPath + newFileName, {
        overwrite: false,
        errorOnExist: true
      });

      plugins.util.log('File ' + fileName + ' copied to /dev/tools/soul/config/' + newFileName);
    }
    catch (error) {
      plugins.util.log(
        plugins.util.colors.yellow('File ' + newFileName + ' already exists. Skipped it.')
      );
    }
  });

  plugins.util.log(
    plugins.util.colors.green('Setup complete! Go to "/dev/tools/soul/config/" directory and edit the configuration there.')
  );
};
