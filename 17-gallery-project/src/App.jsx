import axios from 'axios'
import { useEffect, useState } from 'react';
import Card from './Components/Card';
const App = () => {

  const [userdata, setUserData] = useState([])

  const [index, setIndex] = useState(1)

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`);
    setUserData(response.data);

    console.log(response.data);
  }

  useEffect(function () {
    getData()

  }, [index])

  let printUserData = <h3 className='text-gray-400 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>LOADING...</h3>
  if (userdata.length > 0) {
    printUserData = userdata.map(function (elem, idx) {
      return <div key={idx}>
        <Card  elem = {elem}/>
      </div>
    })
  }
  return (
    <div className="bg-black overflow-auto h-screen p-4 text-white">
      {/* <h1 className='fixed text-6xl'>{index}</h1> */}
      {/* <button 
      className="bg-green-600 text-white active:scale-95 mb-3 px-5 py-2 rounded"
      onClick={getData}>Get data</button> */}

      <div className='flex flex-wrap gap-3 p-2'>
        {printUserData}
      </div>

      <div className='flex justify-center item-center p-4 gap-6'>
        <button
        style={{opacity:index == 1 ? 0.5 : 1}}
        className='bg-amber-400 text-sm cursor-pointer active:scale-95  text-black rounded px-4 py-2 font-semibold'
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1);
              setUserData([])
            }

          }}>Prev</button>

          <h4>Page {index}</h4>
        <button className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
          onClick={() => {
            setIndex(index + 1);
            setUserData([]);
          }}>Next</button>
      </div>
    </div>
  )
}

export default App;