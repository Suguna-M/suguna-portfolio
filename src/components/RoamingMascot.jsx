import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { AnimatePresence, motion } from 'motion/react'
import { ease } from '../lib/motion'

// Desktop & Mobile scroll choreography waypoints per section:
// nx: [-0.5..+0.5] across viewport width, ny: [-0.5..+0.5] bottom-to-top for feet
const WAYPOINTS_DESKTOP = [
  { id: 'top',     nx:  0.39, ny: -0.44, scale: 0.56, yaw: -0.38, clip: 'Wave',      note: 'Hi! Scroll down — I’ll walk you through my work!' },
  { id: 'about',   nx: -0.27, ny: -0.38, scale: 0.78, yaw:  0.36, clip: 'Idle',      note: 'B.Tech AI & Data Science · 8.34 CGPA in Chennai.' },
  { id: 'work',    nx:  0.38, ny: -0.43, scale: 0.60, yaw: -0.52, clip: 'Present',   note: 'FoodBridge AI connects donors & NGOs with JWT + AI!' },
  { id: 'skills',  nx: -0.39, ny: -0.43, scale: 0.58, yaw:  0.48, clip: 'Present',   note: 'Java, Spring Boot, React & MySQL are my daily stack.' },
  { id: 'contact', nx: -0.05, ny: -0.44, scale: 0.62, yaw:  0.18, clip: 'Celebrate', note: 'Open to internships — drop a message & say hi!' },
]

const WAYPOINTS_MOBILE = [
  { id: 'top',     nx:  0.32, ny: -0.45, scale: 0.38, yaw: -0.32, clip: 'Wave',      note: 'Hi! Scroll down for the tour!' },
  { id: 'about',   nx:  0.30, ny: -0.45, scale: 0.40, yaw: -0.30, clip: 'Idle',      note: 'B.Tech AI & DS · 8.34 CGPA.' },
  { id: 'work',    nx: -0.30, ny: -0.45, scale: 0.38, yaw:  0.35, clip: 'Present',   note: 'Tap FoodBridge AI for the full case study!' },
  { id: 'skills',  nx:  0.32, ny: -0.45, scale: 0.38, yaw: -0.32, clip: 'Present',   note: 'Java · Spring Boot · React · MySQL.' },
  { id: 'contact', nx:  0.30, ny: -0.45, scale: 0.40, yaw: -0.25, clip: 'Celebrate', note: 'Let’s build something useful!' },
]

function lerp(a, b, t) {
  return a + (b - a) * t
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v))
}

function smoothT(t) {
  const c = clamp(t, 0, 1)
  return c * c * (3 - 2 * c)
}

export default function RoamingMascot() {
  const hostRef = useRef(null)
  const hitRef = useRef(null)
  const bubbleWrapRef = useRef(null)

  const [ready, setReady] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [activeLabel, setActiveLabel] = useState('Waving')
  const [bubbleText, setBubbleText] = useState(WAYPOINTS_DESKTOP[0].note)
  const [showBubble, setShowBubble] = useState(true)

  const pausedRef = useRef(paused)
  const hiddenRef = useRef(hidden)
  const reactTimerRef = useRef(null)
  const forcedClipRef = useRef(null)
  const dragYawRef = useRef(0)

  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  useEffect(() => {
    hiddenRef.current = hidden
  }, [hidden])

  // Auto-hide initial greeting bubble gently after 6s so screen stays super clean, re-opens on click!
  useEffect(() => {
    if (!showBubble) return
    const id = setTimeout(() => setShowBubble(false), 5500)
    return () => clearTimeout(id)
  }, [showBubble, bubbleText])

  useEffect(() => {
    const container = hostRef.current
    if (!container) return

    let disposed = false
    let rafId = 0
    let renderer

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.12
    renderer.domElement.className = 'roam__canvas'
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const CAM_Z = 4.8
    const CAM_Y = 0.85
    const FOV = 28
    const camera = new THREE.PerspectiveCamera(FOV, window.innerWidth / window.innerHeight, 0.1, 30)
    camera.position.set(0, CAM_Y, CAM_Z)
    camera.lookAt(0, CAM_Y, 0)

    // Soft bright 3-point studio lighting following the viewport
    const hemi = new THREE.HemisphereLight(0xfff8f2, 0x2a2628, 1.18)
    scene.add(hemi)

    const key = new THREE.DirectionalLight(0xfff5ea, 2.15)
    key.position.set(-2.4, 3.2, 3.8)
    scene.add(key)

    const fill = new THREE.DirectionalLight(0xeef3ff, 0.95)
    fill.position.set(2.8, 1.8, 2.6)
    scene.add(fill)

    const rimL = new THREE.DirectionalLight(0xd2e4ca, 1.35)
    rimL.position.set(1.6, 2.6, -2.6)
    scene.add(rimL)

    const rimR = new THREE.DirectionalLight(0xffe6e0, 0.95)
    rimR.position.set(-1.6, 2.3, -2.3)
    scene.add(rimR)

    // Root mover group (translates & scales across the viewport!)
    const mover = new THREE.Group()
    scene.add(mover)

    // Grounded contact shadow disc that moves right under her sandals!
    const shadowGeo = new THREE.CircleGeometry(0.28, 32)
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x070706,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    })
    const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat)
    shadowDisc.rotation.x = -Math.PI / 2
    shadowDisc.position.y = 0.003
    mover.add(shadowDisc)

    const pivot = new THREE.Group()
    mover.add(pivot)

    let mixer = null
    const actions = {}
    let currentClipName = null
    let headBone = null
    let modelHeight = 1.6

    const fadeToClip = (name, duration = 0.3) => {
      if (!actions[name] || currentClipName === name) return
      const next = actions[name]
      const prev = currentClipName ? actions[currentClipName] : null
      next.reset()
      next.setEffectiveTimeScale(1)
      next.setEffectiveWeight(1)
      next.play()
      if (prev) {
        prev.crossFadeTo(next, duration, true)
      }
      currentClipName = name
      const labels = {
        Wave: 'Waving',
        Walk: 'Walking',
        Idle: 'Chilling',
        Present: 'Presenting',
        Celebrate: 'Cheering',
      }
      setActiveLabel(labels[name] || name)
    }

    const resize = () => {
      if (disposed) return
      const w = window.innerWidth || 1280
      const h = window.innerHeight || 800
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h, false)
    }
    resize()
    window.addEventListener('resize', resize)

    // Pointer tracking across window for subtle live head/eye contact
    const pointer = { nx: 0, ny: 0 }
    const onWindowMove = (e) => {
      pointer.nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1
      pointer.ny = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1)
    }
    window.addEventListener('pointermove', onWindowMove, { passive: true })

    // Scroll velocity & section progress sampling
    let lastScrollY = window.scrollY
    let scrollVel = 0
    let currentSectionIdx = 0

    const sampleWaypoint = () => {
      const isMobile = window.innerWidth <= 860
      const wps = isMobile ? WAYPOINTS_MOBILE : WAYPOINTS_DESKTOP
      const vh = Math.max(1, window.innerHeight)

      // Measure each section's center relative to viewport center (0.45 * vh)
      const centers = wps.map((wp) => {
        const el = document.getElementById(wp.id)
        if (!el) return 0
        const rect = el.getBoundingClientRect()
        return window.scrollY + rect.top + Math.min(rect.height * 0.36, vh * 0.45)
      })

      const probe = window.scrollY + vh * 0.48
      if (probe <= centers[0]) {
        currentSectionIdx = 0
        return { ...wps[0], idx: 0 }
      }
      const last = centers.length - 1
      if (probe >= centers[last]) {
        currentSectionIdx = last
        return { ...wps[last], idx: last }
      }

      for (let i = 0; i < last; i++) {
        if (probe >= centers[i] && probe <= centers[i + 1]) {
          const span = Math.max(1, centers[i + 1] - centers[i])
          const rawT = (probe - centers[i]) / span
          const t = smoothT(rawT)
          const a = wps[i]
          const b = wps[i + 1]
          const idx = rawT < 0.5 ? i : i + 1
          currentSectionIdx = idx
          return {
            nx: lerp(a.nx, b.nx, t),
            ny: lerp(a.ny, b.ny, t),
            scale: lerp(a.scale, b.scale, t),
            yaw: lerp(a.yaw, b.yaw, t),
            clip: wps[idx].clip,
            note: wps[idx].note,
            idx,
          }
        }
      }
      return { ...wps[0], idx: 0 }
    }

    // Load multi-clip animated chibi GLB
    const loader = new GLTFLoader()
    loader.load(
      '/suguna-chibi.glb',
      (gltf) => {
        if (disposed) return
        const model = gltf.scene
        const box = new THREE.Box3().setFromObject(model)
        const size = box.getSize(new THREE.Vector3())
        const center = box.getCenter(new THREE.Vector3())
        model.position.x -= center.x
        model.position.z -= center.z
        model.position.y -= box.min.y
        modelHeight = size.y || 1.6

        model.traverse((node) => {
          if (node.isBone && node.name === 'Head') {
            headBone = node
          }
        })

        pivot.add(model)

        mixer = new THREE.AnimationMixer(model)
        gltf.animations.forEach((clip) => {
          actions[clip.name] = mixer.clipAction(clip)
        })

        const initWp = sampleWaypoint()
        const visH = 2 * CAM_Z * Math.tan(THREE.MathUtils.degToRad(FOV * 0.5))
        const visW = visH * camera.aspect
        state.x = initWp.nx * visW
        state.y = CAM_Y + initWp.ny * visH
        state.scale = initWp.scale
        state.yaw = initWp.yaw

        mover.position.set(state.x, state.y, 0)
        mover.scale.setScalar(state.scale)
        pivot.rotation.y = state.yaw

        fadeToClip(actions[initWp.clip] ? initWp.clip : Object.keys(actions)[0], 0.1)
        setBubbleText(initWp.note)
        setReady(true)
      },
      undefined,
      () => {},
    )

    // Interactive drag-spin & click reaction on the floating hit-target
    const hitEl = hitRef.current
    let isDragging = false
    let dragMoved = false
    let dragStartX = 0

    const onHitDown = (e) => {
      isDragging = true
      dragMoved = false
      dragStartX = e.clientX
      hitEl?.setPointerCapture?.(e.pointerId)
    }
    const onHitMove = (e) => {
      if (!isDragging) return
      const dx = e.clientX - dragStartX
      if (Math.abs(dx) > 4) dragMoved = true
      dragYawRef.current += dx * 0.014
      dragStartX = e.clientX
    }
    const onHitUp = (e) => {
      if (isDragging && !dragMoved) {
        // Play cheerful reaction & show current section's speech bubble!
        const wps = window.innerWidth <= 860 ? WAYPOINTS_MOBILE : WAYPOINTS_DESKTOP
        const wp = wps[currentSectionIdx] || wps[0]
        setBubbleText(wp.note)
        setShowBubble(true)
        forcedClipRef.current = currentSectionIdx % 2 === 0 ? 'Celebrate' : 'Wave'
        clearTimeout(reactTimerRef.current)
        reactTimerRef.current = setTimeout(() => {
          forcedClipRef.current = null
        }, 2500)
      }
      isDragging = false
      hitEl?.releasePointerCapture?.(e.pointerId)
    }

    if (hitEl) {
      hitEl.addEventListener('pointerdown', onHitDown)
      hitEl.addEventListener('pointermove', onHitMove)
      hitEl.addEventListener('pointerup', onHitUp)
      hitEl.addEventListener('pointercancel', onHitUp)
    }

    const state = { x: 0.9, y: -0.2, scale: 0.56, yaw: -0.35, leanZ: 0, headYaw: 0, headPitch: 0 }
    const headOffsetEuler = new THREE.Euler(0, 0, 0, 'YXZ')
    const headOffsetQuat = new THREE.Quaternion()
    let lastSyncedSection = 0
    const projFoot = new THREE.Vector3()
    const projHead = new THREE.Vector3()
    const clock = new THREE.Clock()

    const tick = () => {
      if (disposed) return
      rafId = requestAnimationFrame(tick)
      const dt = Math.min(clock.getDelta(), 0.05)

      if (hiddenRef.current) {
        renderer.clear()
        return
      }

      // 1. Sample scroll velocity & target waypoint
      const sy = window.scrollY
      const instantVel = (sy - lastScrollY) / Math.max(dt, 0.008)
      lastScrollY = sy
      scrollVel = lerp(scrollVel, instantVel, Math.min(1, dt * 10))

      const wp = sampleWaypoint()
      if (wp.idx !== lastSyncedSection) {
        lastSyncedSection = wp.idx
        setBubbleText(wp.note)
      }
      const visH = 2 * CAM_Z * Math.tan(THREE.MathUtils.degToRad(FOV * 0.5))
      const visW = visH * camera.aspect

      const goalX = wp.nx * visW
      const goalY = CAM_Y + wp.ny * visH
      const goalScale = wp.scale

      // 2. Smooth spring travel across the screen
      const follow = pausedRef.current ? 1 : Math.min(1, dt * 4.8)
      const prevX = state.x
      state.x = lerp(state.x, goalX, follow)
      state.y = lerp(state.y, goalY, follow)
      state.scale = lerp(state.scale, goalScale, follow)

      const vx = (state.x - prevX) / Math.max(dt, 0.008)
      const isTravelling = !pausedRef.current && (Math.abs(goalX - state.x) > 0.065 || Math.abs(scrollVel) > 135)

      // Decay user spin gently when she starts walking to the next section
      if (isTravelling && !isDragging) {
        dragYawRef.current = lerp(dragYawRef.current, 0, Math.min(1, dt * 4))
      }

      // 3. Choose orientation & active animation clip dynamically!
      let desiredYaw = wp.yaw + dragYawRef.current + pointer.nx * 0.16
      let desiredClip = forcedClipRef.current || wp.clip

      if (isTravelling && actions.Walk) {
        desiredClip = 'Walk'
        if (Math.abs(vx) > 0.08) {
          // Turn smoothly toward her horizontal walking direction (+X right vs -X left) while still angled slightly toward viewer!
          desiredYaw = vx > 0 ? 0.88 : -0.88
        } else {
          // Pure vertical scroll trot
          desiredYaw = wp.yaw * 0.6 + (scrollVel > 0 ? 0.12 : -0.12)
        }
        const walkRate = clamp(0.9 + Math.abs(vx) * 0.85 + Math.abs(scrollVel) / 1400, 0.9, 1.85)
        actions.Walk.setEffectiveTimeScale(walkRate)
      }

      fadeToClip(desiredClip, isTravelling ? 0.2 : 0.38)

      state.yaw = lerp(state.yaw, desiredYaw, Math.min(1, dt * 6.5))
      state.leanZ = lerp(state.leanZ, clamp(-vx * 0.045, -0.1, 0.1), Math.min(1, dt * 7))

      mover.position.set(state.x, state.y, 0)
      mover.scale.setScalar(state.scale)
      pivot.rotation.y = state.yaw
      pivot.rotation.z = state.leanZ

      // 4. Advance skeletal animation + additive cursor head tracking!
      if (mixer && !pausedRef.current) {
        mixer.update(dt)
        if (headBone) {
          state.headYaw = lerp(state.headYaw, clamp(pointer.nx * 0.28, -0.28, 0.28), Math.min(1, dt * 6))
          state.headPitch = lerp(state.headPitch, clamp(-pointer.ny * 0.16, -0.16, 0.16), Math.min(1, dt * 6))
          headOffsetEuler.set(state.headPitch, state.headYaw, 0, 'YXZ')
          headOffsetQuat.setFromEuler(headOffsetEuler)
          headBone.quaternion.multiply(headOffsetQuat)
        }
      }

      renderer.render(scene, camera)

      // 5. Project 3D feet & head to 2D viewport pixels for localized click/drag hit-box & floating speech bubble!
      const vw = window.innerWidth
      const vh = window.innerHeight
      projFoot.set(state.x, state.y, 0).project(camera)
      projHead.set(state.x, state.y + modelHeight * state.scale * 1.03, 0).project(camera)

      const fx = (projFoot.x * 0.5 + 0.5) * vw
      const fy = (-projFoot.y * 0.5 + 0.5) * vh
      const hx = (projHead.x * 0.5 + 0.5) * vw
      const hy = (-projHead.y * 0.5 + 0.5) * vh
      const pxHeight = Math.max(80, fy - hy)
      const pxWidth = pxHeight * 0.52

      if (hitRef.current) {
        hitRef.current.style.transform = `translate3d(${(fx - pxWidth * 0.5).toFixed(1)}px, ${hy.toFixed(1)}px, 0)`
        hitRef.current.style.width = `${pxWidth.toFixed(0)}px`
        hitRef.current.style.height = `${pxHeight.toFixed(0)}px`
      }
      if (bubbleWrapRef.current) {
        const bx = clamp(hx, 140, vw - 140)
        const by = Math.max(76, hy - 14)
        bubbleWrapRef.current.style.transform = `translate3d(${bx.toFixed(1)}px, ${by.toFixed(1)}px, 0)`
      }
    }
    tick()

    return () => {
      disposed = true
      clearTimeout(reactTimerRef.current)
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onWindowMove)
      if (hitEl) {
        hitEl.removeEventListener('pointerdown', onHitDown)
        hitEl.removeEventListener('pointermove', onHitMove)
        hitEl.removeEventListener('pointerup', onHitUp)
        hitEl.removeEventListener('pointercancel', onHitUp)
      }
      if (mixer) mixer.stopAllAction()
      scene.traverse((obj) => {
        if (obj.isMesh) {
          obj.geometry?.dispose()
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose())
          else obj.material?.dispose()
        }
      })
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return (
    <>
      <div className={`roam ${hidden ? 'is-hidden' : ''}`} ref={hostRef} aria-hidden="true" />

      {!hidden && (
        <button
          ref={hitRef}
          type="button"
          className="roam__hit"
          aria-label="Suguna 3D companion — click to greet, drag to spin"
          title="Click to greet · Drag to spin"
        />
      )}

      <div ref={bubbleWrapRef} className="roam__bubble-anchor">
        <AnimatePresence mode="wait">
          {ready && !hidden && showBubble && (
            <motion.button
              key={bubbleText}
              type="button"
              className="roam__bubble"
              onClick={() => setShowBubble(false)}
              initial={{ opacity: 0, y: 10, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.95 }}
              transition={{ duration: 0.25, ease }}
            >
              <span className="status-dot" aria-hidden="true" />
              <span>{bubbleText}</span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {ready && (
        <div className="roam__hud" role="region" aria-label="3D companion controls">
          <button
            type="button"
            className="roam__pill"
            onClick={() => {
              if (hidden) {
                setHidden(false)
                setShowBubble(true)
              } else {
                setShowBubble((b) => !b)
              }
            }}
          >
            <span className="status-dot" aria-hidden="true" />
            <span>{hidden ? 'Show 3D guide' : `Suguna · ${activeLabel}`}</span>
          </button>
          {!hidden && (
            <>
              <button
                type="button"
                className="roam__ctrl"
                onClick={() => setPaused((p) => !p)}
                aria-pressed={paused}
                title={paused ? 'Resume 3D movement' : 'Pause 3D movement'}
              >
                {paused ? 'Play' : 'Pause'}
              </button>
              <button
                type="button"
                className="roam__ctrl"
                onClick={() => setHidden(true)}
                title="Hide 3D companion"
                aria-label="Hide 3D companion"
              >
                Hide
              </button>
            </>
          )}
        </div>
      )}
    </>
  )
}
