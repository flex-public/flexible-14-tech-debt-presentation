<template>
  <div ref="qrcode"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import QRCode from 'qrcode'

const props = defineProps<{
  value: string
  width?: number
  height?: number
}>()

const qrcode = ref<HTMLDivElement>()

const generateQR = async () => {
  if (!qrcode.value) return

  try {
    const canvas = document.createElement('canvas')
    await QRCode.toCanvas(canvas, props.value, {
      width: props.width || 200,
      margin: 1,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      }
    })

    qrcode.value.innerHTML = ''
    qrcode.value.appendChild(canvas)
  } catch (err) {
    console.error('Failed to generate QR code:', err)
  }
}

onMounted(() => {
  generateQR()
})

watch(() => props.value, () => {
  generateQR()
})
</script>
