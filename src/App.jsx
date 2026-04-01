import './App.css'
import Cars from './Conponents/Cars'

const userPromise = fetch('http://localhost:3000/cars').then(res => res.json())

function App() {

  return (
    <>
    <div className='flex flex-col gap-y-4 justify-center items-center min-h-screen'>
      <h2 className='text-2xl'>Car Management</h2>
      <Cars userPromise={userPromise}></Cars>
    </div>
    </>
  )
}

export default App
