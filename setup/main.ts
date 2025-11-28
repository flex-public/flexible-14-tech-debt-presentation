import { defineAppSetup } from '@slidev/types'
import QRCodeVue3 from 'qrcode.vue'

export default defineAppSetup(({ app }) => {
  // Register QRCodeVue3 component globally
  app.component('QRCodeVue3', QRCodeVue3)
})
