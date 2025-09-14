import { createRoot } from 'react-dom/client'
import { Loader } from '@react-three/drei'
import Scene from './Scene'
import Overlay from './Overlay/Overlay'
import Lenis from '@studio-freight/lenis'

const root = createRoot(document.getElementById('root'))


const lenis = new Lenis({
  duration: 4.5,  // scroll tezligi
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) 
})

function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}

requestAnimationFrame(raf)


root.render(
  <>
    <Scene />
    <Overlay />
    <Loader />
  </>
)

