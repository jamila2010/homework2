import img from './img1.png'
import './App.css';

function App() {
  return (
    <div className="App">
     <div className='card App-header'>
    <img src={img} />
    <h1>Jessica Randall</h1>
    {/* #C4F82A */}
    <h3>London, United Kingdom</h3> 
    <p>"Front-end developer and avid reader."</p>
    {/* Grey */}
    <a href='https://github.com/' target='blank'><button>GitHub </button></a>
    <a target='blank' href='#'><button>Frontend Mentor</button></a>
    <a target='blank' href='#'> <button>LinkedIn</button> </a>
    <a target='blank' href='#'> <button>Twitter</button> </a>
    <a target='blank' href='#'> <button>Instagram</button> </a>
     </div>
    </div>
  );
}

export default App;
