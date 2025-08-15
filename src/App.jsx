import './App.css'
import PulsingElement from './components/basics/Pulse'
import RotatingElement from './components/basics/Rotate'
import SlidingElement from './components/basics/Slide'
import FlippingElement from './components/basics/Flip'

function App() {
  return (
    <>
      <section className='my-8 flex flex-col gap-y-20'>
        <h1>Basics</h1>
        <div className='flex justify-evenly p-4 m-4'>
          <FlippingElement/>
          <SlidingElement/>
          <PulsingElement/>
          <RotatingElement/>
        </div>
      </section>
      
    
      <section className='my-8 flex flex-col gap-y-20'>
        <h1>Intermediate</h1>
      </section>
      

      <section className='my-8 flex flex-col gap-y-20'>
        <h1>User Interaction Animations</h1>
      </section>
      
      <section className='my-8'>
        <h1>Chaining animations</h1>
      </section>
    </>
  )
}

export default App
