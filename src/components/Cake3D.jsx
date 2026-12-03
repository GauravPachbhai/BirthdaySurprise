import * as THREE from 'three'
import { NAME } from '../config.js'

function makeFlameGeometry(scale = 1) {
  return new THREE.LatheGeometry(
    [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.055 * scale, 0.035 * scale),
      new THREE.Vector2(0.105 * scale, 0.12 * scale),
      new THREE.Vector2(0.085 * scale, 0.22 * scale),
      new THREE.Vector2(0.045 * scale, 0.32 * scale),
      new THREE.Vector2(0, 0.39 * scale),
    ],
    16
  )
}

function makeRadialTexture(innerColor, middleColor) {
  const textureCanvas = document.createElement('canvas')
  textureCanvas.width = 64
  textureCanvas.height = 64
  const context = textureCanvas.getContext('2d')
  const gradient = context.createRadialGradient(32, 32, 2, 32, 32, 32)
  gradient.addColorStop(0, innerColor)
  gradient.addColorStop(0.35, middleColor)
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
  context.fillStyle = gradient
  context.fillRect(0, 0, 64, 64)
  return new THREE.CanvasTexture(textureCanvas)
}

function makeInscriptionTexture() {
  const inscriptionCanvas = document.createElement('canvas')
  inscriptionCanvas.width = 1024
  inscriptionCanvas.height = 192
  const context = inscriptionCanvas.getContext('2d')
  context.clearRect(0, 0, inscriptionCanvas.width, inscriptionCanvas.height)

  context.shadowColor = 'rgba(95, 31, 48, 0.3)'
  context.shadowBlur = 12
  context.shadowOffsetY = 8
  context.beginPath()
  context.moveTo(24, 38)
  context.lineTo(180, 38)
  context.lineTo(180, 154)
  context.lineTo(24, 154)
  context.lineTo(68, 96)
  context.closePath()
  context.moveTo(1000, 38)
  context.lineTo(844, 38)
  context.lineTo(844, 154)
  context.lineTo(1000, 154)
  context.lineTo(956, 96)
  context.closePath()
  context.fillStyle = '#b92d54'
  context.fill()

  context.shadowBlur = 0
  context.shadowOffsetY = 0
  context.beginPath()
  context.roundRect(130, 24, 764, 144, 30)
  const ribbonGradient = context.createLinearGradient(0, 24, 0, 168)
  ribbonGradient.addColorStop(0, '#f16d8d')
  ribbonGradient.addColorStop(0.5, '#dc456c')
  ribbonGradient.addColorStop(1, '#bd3158')
  context.fillStyle = ribbonGradient
  context.fill()
  context.lineWidth = 5
  context.strokeStyle = 'rgba(255, 226, 218, 0.88)'
  context.stroke()

  context.beginPath()
  context.moveTo(160, 38)
  context.lineTo(160, 154)
  context.moveTo(864, 38)
  context.lineTo(864, 154)
  context.lineWidth = 2
  context.strokeStyle = 'rgba(255, 223, 215, 0.45)'
  context.stroke()

  context.fillStyle = '#fff9ee'
  context.shadowColor = 'rgba(101, 28, 48, 0.35)'
  context.shadowBlur = 3
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  context.font = "700 176px 'Caveat', cursive"
  const nameWidth = context.measureText(NAME).width
  if (nameWidth > 700) {
    context.font = `700 ${Math.floor(176 * (700 / nameWidth))}px 'Caveat', cursive`
  }
  context.fillText(NAME, 512, 96)
  const texture = new THREE.CanvasTexture(inscriptionCanvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

export function createCake(canvas, onCandlesLeft) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.setClearColor(0x000000, 0)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100)
  camera.position.set(0, 4.45, 10.5)
  camera.lookAt(0, 1.55, 0)
  scene.add(new THREE.HemisphereLight(0xfff5dc, 0x70504c, 2.2))

  const keyLight = new THREE.DirectionalLight(0xffffff, 3.2)
  keyLight.position.set(-3, 5, 4)
  scene.add(keyLight)

  const cake = new THREE.Group()
  scene.add(cake)

  const plate = new THREE.Mesh(
    new THREE.CylinderGeometry(2.45, 2.45, 0.15, 48),
    new THREE.MeshStandardMaterial({ color: 0xf2d6ae, roughness: 0.42 })
  )
  plate.position.y = 0.02
  cake.add(plate)

  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(2, 2, 1.1, 48),
    new THREE.MeshStandardMaterial({ color: 0xf4b6c2, roughness: 0.45 })
  )
  base.position.y = 0.65
  cake.add(base)

  const lowerIcing = new THREE.Mesh(
    new THREE.CylinderGeometry(2.06, 2.06, 0.14, 48),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.38 })
  )
  lowerIcing.position.y = 1.25
  cake.add(lowerIcing)

  const upperTier = new THREE.Mesh(
    new THREE.CylinderGeometry(1.4, 1.4, 0.9, 48),
    new THREE.MeshStandardMaterial({ color: 0xe88aa3, roughness: 0.45 })
  )
  upperTier.position.y = 1.75
  cake.add(upperTier)

  const upperIcing = new THREE.Mesh(
    new THREE.CylinderGeometry(1.46, 1.46, 0.14, 48),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.38 })
  )
  upperIcing.position.y = 2.22
  cake.add(upperIcing)

  const inscriptionTexture = makeInscriptionTexture()
  const inscription = new THREE.Mesh(
    new THREE.PlaneGeometry(2.32, 0.55),
    new THREE.MeshBasicMaterial({
      map: inscriptionTexture,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  )
  inscription.position.set(0, 1.76, 1.495)
  inscription.renderOrder = 2
  cake.add(inscription)

  const creamMaterial = new THREE.MeshStandardMaterial({ color: 0xfff8ed, roughness: 0.25 })
  const flowerCenterMaterial = new THREE.MeshStandardMaterial({ color: 0xe9a64e, roughness: 0.3 })
  const flowerGeometry = new THREE.SphereGeometry(0.055, 12, 10)
  const flowerCenterGeometry = new THREE.SphereGeometry(0.04, 12, 10)
  const addIcingFlower = (angle, radius, y, size) => {
    const flower = new THREE.Group()
    flower.position.set(Math.sin(angle) * radius, y, Math.cos(angle) * radius)
    flower.rotation.y = angle

    for (let petalIndex = 0; petalIndex < 5; petalIndex += 1) {
      const petalAngle = (petalIndex / 5) * Math.PI * 2
      const petal = new THREE.Mesh(flowerGeometry, creamMaterial)
      petal.position.set(
        Math.cos(petalAngle) * size * 0.68,
        Math.sin(petalAngle) * size * 0.68,
        0.025
      )
      flower.add(petal)
    }

    const center = new THREE.Mesh(flowerCenterGeometry, flowerCenterMaterial)
    center.position.z = 0.04
    center.scale.setScalar(size / 0.14)
    flower.add(center)
    cake.add(flower)
  }

  for (let index = 0; index < 32; index += 1) {
    const angle = (index / 32) * Math.PI * 2
    const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 10), creamMaterial)
    pearl.position.set(Math.cos(angle) * 2.01, 1.25, Math.sin(angle) * 2.01)
    cake.add(pearl)
  }

  for (let index = 0; index < 12; index += 1) {
    if (index === 0) continue
    addIcingFlower((index / 12) * Math.PI * 2, 2.015, 0.67, 0.2)
  }

  for (let index = 0; index < 8; index += 1) {
    if (index === 0 || index === 1 || index === 7) continue
    addIcingFlower((index / 8) * Math.PI * 2, 1.405, 2.0, 0.13)
  }

  for (let index = 0; index < 16; index += 1) {
    const angle = (index / 16) * Math.PI * 2
    const dripLength = 0.12 + ((index * 7) % 4) * 0.035
    const drip = new THREE.Mesh(new THREE.SphereGeometry(0.105, 12, 10), creamMaterial)
    drip.scale.set(0.72, 1 + dripLength, 0.72)
    drip.position.set(Math.cos(angle) * 1.96, 1.16 - dripLength * 0.28, Math.sin(angle) * 1.96)
    cake.add(drip)
  }

  const berryMaterial = new THREE.MeshStandardMaterial({ color: 0xc9364f, roughness: 0.38 })
  const leafMaterial = new THREE.MeshStandardMaterial({ color: 0x527b4e, roughness: 0.52 })
  for (let index = 0; index < 6; index += 1) {
    const angle = (index / 6) * Math.PI * 2 + 0.2
    const berry = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.32, 14), berryMaterial)
    berry.rotation.x = Math.PI
    berry.position.set(Math.cos(angle) * 1.02, 2.48, Math.sin(angle) * 1.02)
    cake.add(berry)

    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), leafMaterial)
    leaf.scale.set(1.35, 0.32, 0.8)
    leaf.position.set(Math.cos(angle) * 1.02, 2.64, Math.sin(angle) * 1.02)
    cake.add(leaf)
  }

  const bowMaterial = new THREE.MeshStandardMaterial({ color: 0xe94f78, roughness: 0.42 })
  for (const side of [-1, 1]) {
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.075, 12, 24), bowMaterial)
    loop.scale.set(1.2, 0.72, 0.55)
    loop.position.set(side * 0.24, 0.78, 2.035)
    loop.rotation.z = side * -0.35
    cake.add(loop)
  }
  const bowKnot = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), bowMaterial)
  bowKnot.scale.set(1.1, 0.82, 0.6)
  bowKnot.position.set(0, 0.78, 2.12)
  cake.add(bowKnot)

  const bowTailShape = new THREE.Shape()
  bowTailShape.moveTo(-0.08, 0.05)
  bowTailShape.lineTo(-0.22, -0.48)
  bowTailShape.lineTo(0, -0.34)
  bowTailShape.lineTo(0.22, -0.48)
  bowTailShape.lineTo(0.08, 0.05)
  bowTailShape.closePath()
  const bowTail = new THREE.Mesh(new THREE.ShapeGeometry(bowTailShape), bowMaterial)
  bowTail.position.set(0, 0.62, 2.1)
  cake.add(bowTail)

  const glowTexture = makeRadialTexture('rgba(255, 247, 203, 0.95)', 'rgba(255, 137, 37, 0.46)')
  const smokeTexture = makeRadialTexture('rgba(196, 187, 176, 0.4)', 'rgba(151, 143, 137, 0.2)')
  const candles = [
    { x: -0.55, z: 0.2 },
    { x: 0.55, z: 0.2 },
    { x: 0, z: -0.6 },
  ].map(({ x, z }, index) => {
    const candleGroup = new THREE.Group()
    candleGroup.position.set(x, 0, z)
    cake.add(candleGroup)

    const candle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.085, 0.82, 20),
      new THREE.MeshStandardMaterial({ color: index % 2 ? 0xfff1d0 : 0xffc7d1, roughness: 0.32 })
    )
    candle.position.y = 2.73
    candleGroup.add(candle)

    const stripeMaterial = new THREE.MeshStandardMaterial({ color: 0xb03a5e, roughness: 0.42 })
    for (let stripe = 0; stripe < 5; stripe += 1) {
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.076, 0.009, 5, 18), stripeMaterial)
      band.rotation.x = Math.PI / 2
      band.position.y = 2.43 + stripe * 0.14
      candleGroup.add(band)
    }

    const wick = new THREE.Mesh(
      new THREE.CylinderGeometry(0.012, 0.012, 0.09, 8),
      new THREE.MeshStandardMaterial({ color: 0x45352b, roughness: 0.9 })
    )
    wick.position.y = 3.18
    candleGroup.add(wick)

    const flameGroup = new THREE.Group()
    flameGroup.position.y = 3.22
    candleGroup.add(flameGroup)

    const outerFlame = new THREE.Mesh(
      makeFlameGeometry(),
      new THREE.MeshBasicMaterial({ color: 0xff8a24, transparent: true, opacity: 0.92 })
    )
    outerFlame.userData.candleIndex = index
    flameGroup.add(outerFlame)

    const innerFlame = new THREE.Mesh(
      makeFlameGeometry(0.62),
      new THREE.MeshBasicMaterial({ color: 0xfff0a2, transparent: true, opacity: 0.96 })
    )
    innerFlame.position.y = 0.015
    flameGroup.add(innerFlame)

    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTexture,
        color: 0xffbd4b,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    )
    halo.position.y = 0.17
    halo.scale.set(0.72, 0.9, 1)
    flameGroup.add(halo)

    const light = new THREE.PointLight(0xffaa45, 1.7, 3.5)
    light.position.y = 0.18
    flameGroup.add(light)

    const smoke = Array.from({ length: 5 }, (_, puffIndex) => {
      const puff = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: smokeTexture,
          color: 0xd2c7ba,
          transparent: true,
          opacity: 0,
          depthWrite: false,
        })
      )
      puff.visible = false
      puff.position.y = 3.22
      puff.userData.delay = puffIndex * 0.11
      candleGroup.add(puff)
      return puff
    })

    return {
      candleGroup,
      candle,
      flameGroup,
      outerFlame,
      innerFlame,
      halo,
      light,
      wick,
      smoke,
      lit: true,
      extinguishedAt: 0,
      phase: index * 2.1,
    }
  })

  const resize = () => {
    const width = Math.max(canvas.clientWidth, 1)
    const height = Math.max(canvas.clientHeight, 1)
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
  }
  const resizeObserver = typeof ResizeObserver === 'undefined'
    ? null
    : new ResizeObserver(resize)
  resizeObserver?.observe(canvas)
  resize()

  const timer = new THREE.Timer()
  const remaining = () => candles.filter((candle) => candle.lit).length
  const extinguish = (index) => {
    const candle = candles[index]
    if (!candle?.lit) return
    candle.lit = false
    candle.extinguishedAt = timer.getElapsed()
    candle.wick.material.color.setHex(0x171311)
    onCandlesLeft(remaining())
  }
  const blowCandles = () => {
    candles.forEach((candle, index) => {
      if (candle.lit) extinguish(index)
    })
  }

  const extinguishAt = (event) => {
    const bounds = canvas.getBoundingClientRect()
    let nearestIndex = -1
    let nearestDistance = Number.POSITIVE_INFINITY
    cake.updateMatrixWorld(true)
    camera.updateMatrixWorld(true)

    candles.forEach((candle, index) => {
      if (!candle.lit) return
      const worldPosition = candle.candleGroup.localToWorld(new THREE.Vector3(0, 3.05, 0))
      const projected = worldPosition.project(camera)
      const screenX = bounds.left + ((projected.x + 1) / 2) * bounds.width
      const screenY = bounds.top + ((1 - projected.y) / 2) * bounds.height
      const distance = Math.hypot(event.clientX - screenX, event.clientY - screenY)
      if (distance < nearestDistance) {
        nearestDistance = distance
        nearestIndex = index
      }
    })

    if (nearestIndex >= 0) extinguish(nearestIndex)
  }

  let lastTapAt = 0
  let touchGesture
  const extinguishAtCoordinates = (clientX, clientY) => {
    extinguishAt({ clientX, clientY })
    lastTapAt = performance.now()
  }

  let drag
  const handlePointerDown = (event) => {
    drag = {
      x: event.clientX,
      startX: event.clientX,
      startY: event.clientY,
      moved: false,
      startedAt: performance.now(),
    }
    try {
      canvas.setPointerCapture?.(event.pointerId)
    } catch {
      // Some mobile browsers do not support pointer capture for synthetic events.
    }
  }
  const handlePointerMove = (event) => {
    if (!drag) return
    const delta = event.clientX - drag.x
    if (Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) > 12) {
      drag.moved = true
    }
    cake.rotation.y += delta * 0.01
    drag.x = event.clientX
  }
  const handlePointerUp = (event) => {
    const now = performance.now()
    const duplicateTouch = event.pointerType === 'touch' && now - lastTapAt < 350
    if (drag && !duplicateTouch && !drag.moved && now - drag.startedAt < 700) {
      extinguishAtCoordinates(event.clientX, event.clientY)
    } else {
      lastTapAt = now
    }
    drag = null
  }
  const handlePointerCancel = () => {
    drag = null
    lastTapAt = performance.now()
  }
  const handleTouchStart = (event) => {
    const touch = event.touches[0]
    if (touch) touchGesture = { x: touch.clientX, y: touch.clientY, moved: false, startedAt: performance.now() }
  }
  const handleTouchMove = (event) => {
    const touch = event.touches[0]
    if (touchGesture && touch && Math.hypot(touch.clientX - touchGesture.x, touch.clientY - touchGesture.y) > 12) {
      touchGesture.moved = true
    }
  }
  const handleTouchEnd = (event) => {
    const now = performance.now()
    if (lastTapAt && now - lastTapAt < 350) {
      touchGesture = null
      return
    }
    const touch = event.changedTouches[0]
    if (touch && touchGesture && !touchGesture.moved && now - touchGesture.startedAt < 700) {
      extinguishAtCoordinates(touch.clientX, touch.clientY)
    }
    touchGesture = null
  }
  canvas.addEventListener('pointerdown', handlePointerDown)
  canvas.addEventListener('pointermove', handlePointerMove)
  canvas.addEventListener('pointerup', handlePointerUp)
  canvas.addEventListener('pointercancel', handlePointerCancel)
  canvas.addEventListener('touchstart', handleTouchStart, { passive: true })
  canvas.addEventListener('touchmove', handleTouchMove, { passive: true })
  canvas.addEventListener('touchend', handleTouchEnd, { passive: true })

  let animationFrame
  const render = (timestamp) => {
    animationFrame = requestAnimationFrame(render)
    timer.update(timestamp)
    const time = timer.getElapsed()
    candles.forEach((candle) => {
      if (candle.lit) {
        const flicker = Math.sin(time * 17 + candle.phase) * 0.08 + Math.sin(time * 31 + candle.phase) * 0.035
        candle.flameGroup.rotation.z = Math.sin(time * 4 + candle.phase) * 0.08
        candle.flameGroup.scale.set(1 + flicker * 0.45, 1 + flicker, 1)
        candle.halo.material.opacity = 0.58 + flicker * 0.75
        candle.light.intensity = 1.45 + flicker * 4
        return
      }

      const age = Math.max(0, time - candle.extinguishedAt)
      const fade = Math.min(age / 0.38, 1)
      const ease = 1 - (1 - fade) ** 2
      candle.flameGroup.scale.set(1 - ease * 0.78, 1 - ease * 0.96, 1 - ease * 0.78)
      candle.flameGroup.rotation.z = 0.62 * ease
      candle.outerFlame.material.opacity = 0.92 * (1 - fade)
      candle.innerFlame.material.opacity = 0.96 * (1 - fade)
      candle.halo.material.opacity = 0.65 * (1 - fade)
      candle.light.intensity = 1.7 * (1 - fade)
      if (fade >= 1) candle.flameGroup.visible = false

      candle.smoke.forEach((puff) => {
        const puffAge = age - puff.userData.delay
        const duration = 1.25
        if (puffAge < 0 || puffAge > duration) {
          puff.visible = false
          return
        }
        puff.visible = true
        const progress = puffAge / duration
        puff.position.set(
          Math.sin(puffAge * 3 + puff.userData.delay * 8) * (0.05 + progress * 0.12),
          3.22 + puffAge * 0.48,
          Math.cos(puffAge * 2 + puff.userData.delay * 5) * 0.04
        )
        puff.scale.setScalar(0.08 + progress * 0.22)
        puff.material.opacity = Math.sin(progress * Math.PI) * 0.34
      })
    })
    renderer.render(scene, camera)
  }
  render()

  let stream
  let audioContext
  let musicGain
  let reverbNode
  let reverbReturn
  let muted = false
  let tunePlayed = false
  let micFrame
  let blowStartedAt = 0
  let lastBlowAt = 0
  const startMic = async () => {
    if (audioContext) return
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (!navigator.mediaDevices?.getUserMedia || !AudioContextClass) {
      throw new Error('Microphone input is unavailable')
    }

    stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false,
      },
    })
    audioContext = new AudioContextClass()
    await audioContext.resume()
    const analyser = audioContext.createAnalyser()
    analyser.fftSize = 1024
    analyser.smoothingTimeConstant = 0.12
    audioContext.createMediaStreamSource(stream).connect(analyser)
    const samples = new Uint8Array(analyser.fftSize)

    const listen = () => {
      analyser.getByteTimeDomainData(samples)
      const rms = Math.sqrt(
        samples.reduce((sum, sample) => sum + ((sample - 128) / 128) ** 2, 0) /
          samples.length
      )
      const now = performance.now()

      if (rms > 0.075) {
        blowStartedAt ||= now
        if (now - blowStartedAt > 180 && now - lastBlowAt > 520) {
          blowCandles()
          lastBlowAt = now
        }
      } else {
        blowStartedAt = 0
      }

      if (remaining() > 0) micFrame = requestAnimationFrame(listen)
    }
    listen()
  }

  const setMuted = (nextMuted) => {
    muted = nextMuted
    if (musicGain && audioContext) {
      musicGain.gain.setTargetAtTime(muted ? 0 : 0.72, audioContext.currentTime, 0.035)
    }
  }

  const playBirthdayTune = async () => {
    if (tunePlayed) return
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (!AudioContextClass) return
    tunePlayed = true
    audioContext ||= new AudioContextClass()
    await audioContext.resume()

    musicGain = audioContext.createGain()
    musicGain.gain.value = muted ? 0 : 0.72
    musicGain.connect(audioContext.destination)

    reverbNode = audioContext.createConvolver()
    const impulseLength = Math.floor(audioContext.sampleRate * 1.7)
    const impulse = audioContext.createBuffer(2, impulseLength, audioContext.sampleRate)
    for (let channel = 0; channel < impulse.numberOfChannels; channel += 1) {
      const samples = impulse.getChannelData(channel)
      for (let sample = 0; sample < samples.length; sample += 1) {
        const remaining = 1 - sample / samples.length
        samples[sample] = (Math.random() * 2 - 1) * remaining ** 2.8
      }
    }
    reverbNode.buffer = impulse
    reverbReturn = audioContext.createGain()
    reverbReturn.gain.value = 0.16
    reverbNode.connect(reverbReturn)
    reverbReturn.connect(musicGain)

    const melody = [
      [392, 0, 0.28], [392, 0.32, 0.28], [440, 0.66, 0.55],
      [392, 1.28, 0.55], [523.25, 1.9, 0.55], [493.88, 2.52, 0.9],
      [392, 3.55, 0.28], [392, 3.88, 0.28], [440, 4.22, 0.55],
      [392, 4.84, 0.55], [587.33, 5.46, 0.55], [523.25, 6.08, 0.9],
      [392, 7.12, 0.28], [392, 7.45, 0.28], [783.99, 7.78, 0.55],
      [659.25, 8.4, 0.55], [523.25, 9.02, 0.55], [493.88, 9.64, 0.55], [440, 10.26, 0.95],
      [698.46, 11.3, 0.28], [698.46, 11.63, 0.28], [659.25, 11.96, 0.55],
      [523.25, 12.58, 0.55], [587.33, 13.2, 0.55], [523.25, 13.82, 1.05],
    ]
    const startAt = audioContext.currentTime + 0.08

    melody.forEach(([frequency, offset, duration], index) => {
      const noteStart = startAt + offset
      const noteEnd = noteStart + duration
      const envelope = audioContext.createGain()
      const panner = audioContext.createStereoPanner()
      panner.pan.value = Math.sin(index * 0.72) * 0.12
      envelope.gain.setValueAtTime(0.0001, noteStart)
      envelope.gain.exponentialRampToValueAtTime(0.16, noteStart + 0.018)
      envelope.gain.setTargetAtTime(0.024, noteStart + 0.06, Math.max(duration * 0.45, 0.08))
      envelope.gain.exponentialRampToValueAtTime(0.0001, noteEnd)
      envelope.connect(panner)
      panner.connect(musicGain)
      panner.connect(reverbNode)

      ;[
        { ratio: 1, level: 1, type: 'sine' },
        { ratio: 2, level: 0.24, type: 'sine' },
        { ratio: 3, level: 0.09, type: 'triangle' },
        { ratio: 4, level: 0.035, type: 'sine' },
      ].forEach(({ ratio, level, type }) => {
        const oscillator = audioContext.createOscillator()
        const partialGain = audioContext.createGain()
        oscillator.type = type
        oscillator.frequency.setValueAtTime(frequency * ratio, noteStart)
        partialGain.gain.value = level
        oscillator.connect(partialGain)
        partialGain.connect(envelope)
        oscillator.start(noteStart)
        oscillator.stop(noteEnd + 0.04)
      })
    })

    const bassNotes = [
      [98, 0, 0.82], [130.81, 1.9, 0.82], [146.83, 3.55, 0.82],
      [130.81, 5.46, 0.82], [98, 7.12, 0.82], [164.81, 9.02, 0.82],
      [146.83, 11.3, 0.82], [130.81, 13.2, 1.35],
    ]
    bassNotes.forEach(([frequency, offset, duration]) => {
      const noteStart = startAt + offset
      const oscillator = audioContext.createOscillator()
      const envelope = audioContext.createGain()
      oscillator.type = 'triangle'
      oscillator.frequency.setValueAtTime(frequency, noteStart)
      envelope.gain.setValueAtTime(0.0001, noteStart)
      envelope.gain.exponentialRampToValueAtTime(0.075, noteStart + 0.055)
      envelope.gain.setTargetAtTime(0.0001, noteStart + 0.2, duration * 0.35)
      oscillator.connect(envelope)
      envelope.connect(musicGain)
      oscillator.start(noteStart)
      oscillator.stop(noteStart + duration)
    })

    const bellNotes = [
      [783.99, 0.66], [1046.5, 1.9], [987.77, 2.52],
      [880, 4.22], [1174.66, 5.46], [1046.5, 6.08],
      [1567.98, 7.78], [1318.51, 9.02], [1396.91, 11.3],
      [1174.66, 13.2], [1046.5, 13.82],
    ]
    bellNotes.forEach(([frequency, offset], index) => {
      const noteStart = startAt + offset
      const oscillator = audioContext.createOscillator()
      const envelope = audioContext.createGain()
      const panner = audioContext.createStereoPanner()
      oscillator.type = 'sine'
      oscillator.frequency.setValueAtTime(frequency, noteStart)
      panner.pan.value = index % 2 === 0 ? 0.22 : -0.22
      envelope.gain.setValueAtTime(0.0001, noteStart)
      envelope.gain.exponentialRampToValueAtTime(0.055, noteStart + 0.012)
      envelope.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.72)
      oscillator.connect(envelope)
      envelope.connect(panner)
      panner.connect(musicGain)
      panner.connect(reverbNode)
      oscillator.start(noteStart)
      oscillator.stop(noteStart + 0.75)
    })

    const percussionTimes = [0.02, 0.66, 1.28, 1.9, 2.52, 3.55, 4.22, 4.84, 5.46, 6.08, 7.12, 7.78, 8.4, 9.02, 9.64, 10.26, 11.3, 11.96, 12.58, 13.2, 13.82]
    const noiseBuffer = audioContext.createBuffer(1, audioContext.sampleRate * 0.12, audioContext.sampleRate)
    const noiseSamples = noiseBuffer.getChannelData(0)
    for (let sample = 0; sample < noiseSamples.length; sample += 1) {
      noiseSamples[sample] = (Math.random() * 2 - 1) * (1 - sample / noiseSamples.length)
    }
    percussionTimes.forEach((offset, index) => {
      const noteStart = startAt + offset
      const noise = audioContext.createBufferSource()
      const filter = audioContext.createBiquadFilter()
      const envelope = audioContext.createGain()
      const panner = audioContext.createStereoPanner()
      noise.buffer = noiseBuffer
      filter.type = 'highpass'
      filter.frequency.value = 6500
      panner.pan.value = index % 2 === 0 ? -0.18 : 0.18
      envelope.gain.setValueAtTime(0.018, noteStart)
      envelope.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.085)
      noise.connect(filter)
      filter.connect(envelope)
      envelope.connect(panner)
      panner.connect(musicGain)
      noise.start(noteStart)
      noise.stop(noteStart + 0.1)
    })
  }

  const dispose = () => {
    cancelAnimationFrame(animationFrame)
    cancelAnimationFrame(micFrame)
    resizeObserver?.disconnect()
    canvas.removeEventListener('pointerdown', handlePointerDown)
    canvas.removeEventListener('pointermove', handlePointerMove)
    canvas.removeEventListener('pointerup', handlePointerUp)
    canvas.removeEventListener('pointercancel', handlePointerCancel)
    canvas.removeEventListener('touchstart', handleTouchStart)
    canvas.removeEventListener('touchmove', handleTouchMove)
    canvas.removeEventListener('touchend', handleTouchEnd)
    stream?.getTracks().forEach((track) => track.stop())
    audioContext?.close()
    scene.traverse((object) => {
      if (object.geometry) object.geometry.dispose()
      if (object.material) {
        const materials = Array.isArray(object.material) ? object.material : [object.material]
        materials.forEach((material) => material.dispose())
      }
    })
    glowTexture.dispose()
    smokeTexture.dispose()
    inscriptionTexture.dispose()
    reverbNode?.disconnect()
    reverbReturn?.disconnect()
    musicGain?.disconnect()
    renderer.dispose()
  }

  return { startMic, blowCandles, playBirthdayTune, setMuted, dispose }
}