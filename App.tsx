import { useEffect, useRef, useState, useCallback } from 'react'
import * as THREE from 'three'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navigation from './sections/Navigation'
import HeroOverlay from './sections/HeroOverlay'
import About from './sections/About'
import Services from './sections/Services'
import Governance from './sections/Governance'
import Sustainability from './sections/Sustainability'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

gsap.registerPlugin(ScrollTrigger)

const vertexShader = `
uniform float uTime;
uniform vec2 uMouse;
uniform float animationValue;
uniform sampler2D texture1;
uniform sampler2D texture2;
varying vec2 vUv;
varying float vDistort;

float circle(vec2 uv, vec2 circlePosition, float radius) {
  float dist = distance(circlePosition, uv);
  return 1. - smoothstep(0.0, radius, dist);
}

float elevation(float intensity, vec2 uv) {
  vec4 texture2 = texture2D(texture2, vUv);
  float circleShape = circle(uv, (uMouse * 0.5) + 0.5, 0.2);
  return circleShape * intensity * (texture2.r * 0.05 * 2.);
}

void main() {
  vec3 p = position;
  float distort = elevation(3.2, uv);
  vDistort = distort;
  p.z += distort;
  vUv = uv;
  vec4 modelViewPosition = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * modelViewPosition;
}
`

const fragmentShader = `
uniform sampler2D texture1;
uniform sampler2D texture2;
uniform vec2 uMouse;
uniform float uTime;
varying vec2 vUv;
varying float vDistort;

float circle(vec2 uv, vec2 circlePosition, float radius) {
  float dist = distance(circlePosition, uv);
  return 1.0 - smoothstep(0.0, radius, dist);
}

void main() {
  vec2 uv = vUv;
  float circleShape = circle(uv, (uMouse * 0.5) + 0.5, 0.2);
  vec4 depthMap = texture2D(texture2, uv);
  uv.x += circleShape * (uMouse.x * 0.05 * (depthMap.r * 0.5));
  uv.y += circleShape * (uMouse.y * 0.05 * (depthMap.r * 0.5));
  vec4 finalTexture = texture2D(texture1, uv);
  gl_FragColor = finalTexture;
}
`

function HeroCanvas() {
  const canvasContainerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<{
    scene: THREE.Scene
    camera: THREE.PerspectiveCamera
    renderer: THREE.WebGLRenderer
    mesh: THREE.Mesh
    material: THREE.ShaderMaterial
    mouse: THREE.Vector2
    targetMouse: THREE.Vector2
    rafId: number
  } | null>(null)

  useEffect(() => {
    const container = canvasContainerRef.current
    if (!container) return

    // Scene setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    )
    camera.position.z = 10

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)
    container.appendChild(renderer.domElement)

    // Mouse tracking
    const mouse = new THREE.Vector2(0, 0)
    const targetMouse = new THREE.Vector2(0, 0)
    const mouseLerpSpeed = 0.05

    // Texture loading
    const loader = new THREE.TextureLoader()

    const loadTexture = (url: string): Promise<THREE.Texture> => {
      return new Promise((resolve) => {
        loader.load(url, (texture) => {
          texture.minFilter = THREE.LinearFilter
          texture.magFilter = THREE.LinearFilter
          resolve(texture)
        })
      })
    }

    let disposed = false

    Promise.all([
      loadTexture('/images/hero-mine.jpg'),
      loadTexture('/images/hero-depth.jpg'),
    ]).then(([mainTexture, depthTexture]) => {
      if (disposed) return

      const uniforms = {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        texture1: { value: mainTexture },
        texture2: { value: depthTexture },
        animationValue: { value: 0 },
      }

      const material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms,
        transparent: true,
      })

      const geometry = new THREE.PlaneGeometry(10, 10, 64, 64)
      const mesh = new THREE.Mesh(geometry, material)
      scene.add(mesh)

      // Resize function
      const resize = () => {
        const aspect = window.innerWidth / window.innerHeight
        camera.aspect = aspect
        camera.updateProjectionMatrix()
        const camHeight =
          camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5))
        const camWidth = camHeight * aspect
        mesh.scale.set(camWidth, camHeight, 1)
        renderer.setSize(window.innerWidth, window.innerHeight)
      }

      resize()

      // Mouse handler
      const handleMouseMove = (e: MouseEvent) => {
        targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1
        targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1
      }
      window.addEventListener('mousemove', handleMouseMove)

      // Resize handler
      window.addEventListener('resize', resize)

      // Store refs
      sceneRef.current = {
        scene,
        camera,
        renderer,
        mesh,
        material,
        mouse,
        targetMouse,
        rafId: 0,
      }

      // Animation loop
      const render = (time: number) => {
        if (disposed) return

        const t = time * 0.001
        material.uniforms.uTime.value = t

        // Lerp mouse
        mouse.x += (targetMouse.x - mouse.x) * mouseLerpSpeed
        mouse.y += (targetMouse.y - mouse.y) * mouseLerpSpeed
        material.uniforms.uMouse.value.set(mouse.x, mouse.y)

        renderer.render(scene, camera)
        sceneRef.current!.rafId = requestAnimationFrame(render)
      }

      sceneRef.current.rafId = requestAnimationFrame(render)
    })

    return () => {
      disposed = true
      if (sceneRef.current) {
        cancelAnimationFrame(sceneRef.current.rafId)
      }
      window.removeEventListener('mousemove', () => {})
      window.removeEventListener('resize', () => {})
      renderer.dispose()
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      id="hero-canvas"
      ref={canvasContainerRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        zIndex: 0,
      }}
    />
  )
}

export default function App() {
  const lenisRef = useRef<Lenis | null>(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      duration: 1.2,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })
    gsap.ticker.lagSmoothing(0)

    // Track scroll for nav background
    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.5)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      lenis.destroy()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id)
    if (el && lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -72 })
    }
  }, [])

  return (
    <div>
      {/* Hero Section */}
      <section id="hero" style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
        <HeroCanvas />
        <HeroOverlay onScrollToAbout={() => scrollToSection('about')} />
        {/* Bottom gradient overlay */}
        <div
          className="gradient-overlay"
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '100%',
            height: '30%',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />
      </section>

      {/* Navigation */}
      <Navigation scrolled={scrolled} onNavClick={scrollToSection} />

      {/* Content Sections */}
      <main>
        <About />
        <Services />
        <Governance />
        <Sustainability />
        <Contact />
      </main>

      <Footer onNavClick={scrollToSection} />
    </div>
  )
}
