import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

export const HeroWebGLBackdrop: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let renderer: THREE.WebGLRenderer | null = null
    let animId = 0

    try {
      const scene = new THREE.Scene()
      const width = container.clientWidth || 520
      const height = container.clientHeight || 480
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100)
      camera.position.z = 7.5

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
      renderer.setSize(width, height)
      container.appendChild(renderer.domElement)

      const ambientLight = new THREE.AmbientLight(0xfff5f0, 1.4)
      scene.add(ambientLight)

      const keyLight = new THREE.PointLight(0x970d38, 18, 25)
      keyLight.position.set(3.5, 4, 5)
      scene.add(keyLight)

      const goldLight = new THREE.PointLight(0xc6a46c, 12, 20)
      goldLight.position.set(-4, -3, 4)
      scene.add(goldLight)

      // Subtle sculpted burgundy & champagne-gold torus rings for physical 3D depth
      const ringGeo1 = new THREE.TorusGeometry(2.3, 0.045, 24, 96)
      const ringMat1 = new THREE.MeshStandardMaterial({
        color: 0x970d38,
        roughness: 0.28,
        metalness: 0.45,
        transparent: true,
        opacity: 0.24,
      })
      const ring1 = new THREE.Mesh(ringGeo1, ringMat1)
      ring1.rotation.set(0.6, 0.4, 0)
      scene.add(ring1)

      const ringGeo2 = new THREE.TorusGeometry(1.75, 0.03, 20, 84)
      const ringMat2 = new THREE.MeshStandardMaterial({
        color: 0xc6a46c,
        roughness: 0.25,
        metalness: 0.65,
        transparent: true,
        opacity: 0.3,
      })
      const ring2 = new THREE.Mesh(ringGeo2, ringMat2)
      ring2.rotation.set(-0.4, 0.7, 0.2)
      scene.add(ring2)

      // Soft floating spheres
      const spheres: THREE.Mesh[] = []
      const sphereGeo = new THREE.SphereGeometry(0.11, 20, 20)
      const sphereMat = new THREE.MeshStandardMaterial({
        color: 0xf4dfe5,
        roughness: 0.2,
        metalness: 0.2,
        transparent: true,
        opacity: 0.65,
      })
      const positions: [number, number, number][] = [
        [-2.4, 1.6, -1.2],
        [2.5, -1.4, -0.8],
        [1.9, 1.9, -1.5],
        [-2.1, -1.7, -1.0],
      ]
      positions.forEach(([x, y, z]) => {
        const mesh = new THREE.Mesh(sphereGeo, sphereMat)
        mesh.position.set(x, y, z)
        scene.add(mesh)
        spheres.push(mesh)
      })

      let visible = true
      const observer = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting
        },
        { threshold: 0.05 },
      )
      observer.observe(container)

      const clock = new THREE.Clock()
      const animate = () => {
        animId = requestAnimationFrame(animate)
        if (!visible || !renderer) return
        const t = clock.getElapsedTime()
        ring1.rotation.z = t * 0.14
        ring1.rotation.y = 0.4 + Math.sin(t * 0.35) * 0.15
        ring2.rotation.z = -t * 0.18
        ring2.rotation.x = -0.4 + Math.cos(t * 0.3) * 0.12
        spheres.forEach((s, idx) => {
          s.position.y += Math.sin(t * 1.1 + idx * 1.4) * 0.0022
        })
        renderer.render(scene, camera)
      }
      animate()

      const onResize = () => {
        if (!container || !renderer) return
        const w = container.clientWidth || 520
        const h = container.clientHeight || 480
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        renderer.setSize(w, h)
      }
      window.addEventListener('resize', onResize)

      return () => {
        window.removeEventListener('resize', onResize)
        observer.disconnect()
        cancelAnimationFrame(animId)
        if (renderer) {
          renderer.dispose()
          renderer.domElement.remove()
        }
      }
    } catch {
      // Graceful fallback for environments without WebGL
      return undefined
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  )
}
