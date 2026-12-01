import { defineConfig } from "vite";

const pagesFontWeights = { Light: 300, Roman: 400, Mediu: 500 };

const pagesFonts = {
  name: 'pages-fonts',
  enforce: 'pre',
  transform(code, id) {
    if (!id.endsWith('/src/styles.css')) return null;
    for (const [name, weight] of Object.entries(pagesFontWeights)) {
      const source = `url('../rsc_/fonts/NeueHaasDisplay${name}.ttf') format('truetype')`;
      if (!code.includes(source)) this.error(`Missing expected local font source for ${name}`);
      const fallback = `local('NeueHaasDisplay-${name}'),url('@fontsource/archivo/files/archivo-latin-${weight}-normal.woff2') format('woff2')`;
      code = code.replace(source, fallback);
    }
    return code;
  },
};

export default defineConfig(({ mode }) => {
  const pages = mode === 'pages-supermesh';
  return {
    base: pages ? '/transfiguracion/supermesh/' : './',
    plugins: [
      {
        name: 'experiment-generator-adapter',
        enforce: 'pre',
        transform(code, id) {
          if (!id.includes('?generator')) return null;
          return code.replace(/if \(typeof document !== 'undefined'\)[\s\S]*$/, '');
        },
      },
      ...(pages ? [pagesFonts] : []),
    ],
  };
});
