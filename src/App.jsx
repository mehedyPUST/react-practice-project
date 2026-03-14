import { Suspense } from "react"
import Data from "./Data"

function App() {

  const fetchData = fetch('https://phi-lab-server.vercel.app/api/v1/lab/issues')
    .then(res => res.json())


  return (
    <>
      <h1 className='btn btn-primary'>Tailwind working</h1>

      <Suspense fallback={<p>Loading........... </p>}>
        <Data fetchData={fetchData}> </Data>
      </Suspense>
    </>



  )
}

// Feature Card Component


export default App