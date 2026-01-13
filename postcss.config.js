'use strict';

module.exports = {
  plugins: {
    '@fullhuman/postcss-purgecss': {
      content: [
        './src/index.html',
        './src/scripts/**/*.js',
      ],
      safelist: ['open', 'active', 'active-lang'],
      defaultExtractor: (content) => content.match(/[\w-/:]+(?<!:)/g) || [],
    },
  },
};
