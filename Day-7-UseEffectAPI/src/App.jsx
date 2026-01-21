import { useEffect, useState } from 'react'
import './App.css'

function App() {
  
  const [list,setList]=useState([]);

  const handleApi=async()=>{
    try {
      let res=await fetch('https://dummyjson.com/quotes');
      let data = await res.json();
      setList(data.quotes);
    } catch (error) {
      console.log(error);      
    }
  }

  useEffect(()=>{
    handleApi();
  },[]);

  console.log(list);  
  
  return (
    <>
      <div className="container">
        <div className="row justify-content-center text-center">
          <h2 className='quotes'>"Quotes"</h2>
        </div>
      </div>
      <div className='container'>
        <div className='row justify-content-center'>
          {
            list?.map((val)=>{
              return(
                <div className="col-4" key={val.id}> 
                  <div className="card">
                    <div className="tools">
                      <div className="circle">
                        <span className="red box"></span>
                      </div>
                      <div className="circle">
                        <span className="yellow box"></span>
                      </div>
                      <div className="circle">
                        <span className="green box"></span>
                      </div>
                    </div>
                    <div className="card__content">
                      <p className='card-quote'>"{val.quote}"</p>
                      <p className='author'>— {val.author}</p>
                    </div>
                  </div>
                </div>
              )
            })
          }
        </div>
      </div>
    </>
  )
}

export default App
