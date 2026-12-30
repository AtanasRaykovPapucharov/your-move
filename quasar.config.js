// Quasar CLI (Vite) configuration
import { defineConfig } from '#q-app/wrappers'

export default defineConfig((/* ctx */) => {
  return {
    boot: ['gbh', 'i18n', 'fonts'],
    css: ['app.scss'],
    extras: ['material-icons'],

    build: {
      // <gbh-hub-link> е custom element от gamebookhub.com/embed/hub-link.js
      viteVuePluginOptions: {
        template: { compilerOptions: { isCustomElement: (tag) => tag.startsWith('gbh-') } }
      },
      target: {
        browser: ['es2022', 'firefox115', 'chrome115', 'safari14'],
        node: 'node20'
      },
      vueRouterMode: 'hash',
      publicPath: './',
      extendViteConf (viteConf) {
        viteConf.build = viteConf.build || {}
        viteConf.build.chunkSizeWarningLimit = 1200
        viteConf.base = './'
      }
    },

    devServer: {
      open: false
    },

    framework: {
      config: {
        dark: false,
        brand: {
          primary: '#3d5afe',
          secondary: '#ff4081',
          accent: '#ffb300',
          positive: '#21ba45',
          negative: '#e53935',
          info: '#29b6f6',
          warning: '#ffa000'
        }
      },
      lang: 'bg',
      iconSet: 'material-icons',
      plugins: ['Dark', 'Notify', 'Dialog', 'LocalStorage']
    },

    animations: ['fadeIn', 'fadeOut', 'fadeInUp', 'zoomIn', 'bounceIn'],

    pwa: {},
    capacitor: { hideSplashscreen: true },
    electron: { bundler: 'packager' }
  }
})
