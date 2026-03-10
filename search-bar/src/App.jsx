import React,{useEffect, useState} from 'react'
import './App.css'

const App = () => {


  const [input, setinput] = useState('');
  const [results, setresults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [cache, setcache] = useState({});

  const fetchData = async() =>{
    if(cache[input]){
      setresults(cache[input]);
      return;
    }
    const data = await fetch('https://dummyjson.com/recipes/search?q=' + input);
    const json = await data.json();
    setresults(json?.recipes);
    setcache((prevCache) => ({
      ...prevCache,
      [input]: json?.recipes,
    }));


  }

  useEffect(() => {

    const timer = setTimeout(() => {
      fetchData();
    }, 600);

    return () => clearTimeout(timer);
  }, [input])
  return (
    <div className="app">
      <h1>Welcome to My React search Recipies</h1>
    
    <div>
      <input type="text" placeholder="Enter your name" className='search-input'  value={input} onChange={(e) => setinput(e.target.value)} onFocus={()=>setShowResults(true)} onBlur={()=>setShowResults(false)}/>
      {showResults && (
        <div className='results-container'>
          {results.map((r)=> <span className='result' key={r.id}>{r.name}</span>)}
        </div>
      )}
    </div>
    </div>
  )
}

export default App