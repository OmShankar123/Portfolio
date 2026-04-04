import { useState, useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'
import data from '../../data/cv.json'

function Word({ children, ...props }) {
  const colorObj = useMemo(() => new THREE.Color(), [])
  const quatObj = useMemo(() => new THREE.Quaternion(), [])
  const fontProps = {
    fontSize: 0.35,
    letterSpacing: -0.05,
    lineHeight: 1,
    'material-toneMapped': false
  }
  const ref = useRef()
  const [hovered, setHovered] = useState(false)
  const over = (e) => (e.stopPropagation(), setHovered(true))
  const out = () => setHovered(false)
  
  useFrame(() => {
    ref.current.quaternion.copy(quatObj)
    ref.current.material.color.lerp(colorObj.set(hovered ? '#00f2ff' : '#666666'), 0.1)
  })

  return (
    <Text 
      ref={ref} 
      onPointerOver={over} 
      onPointerOut={out} 
      {...props} 
      {...fontProps} 
      children={children} 
    />
  )
}

export default function Cloud({ count = 8, radius = 2.5 }) {
  const words = useMemo(() => {
    const temp = []
    const spherical = new THREE.Spherical()
    const phiSpan = Math.PI / (data.skills.length + 1)
    const thetaSpan = (Math.PI * 2) / data.skills.length

    for (let i = 0; i < data.skills.length; i++) {
        const phi = Math.acos(-1 + (2 * i) / data.skills.length)
        const theta = Math.sqrt(data.skills.length * Math.PI) * phi
        const pos = new THREE.Vector3().setFromSphericalCoords(radius, phi, theta)
        temp.push([pos, data.skills[i].name])
    }
    return temp
  }, [radius])

  return words.map(([pos, word], index) => (
    <Word key={index} position={pos}>
      {word}
    </Word>
  ))
}
