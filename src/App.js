import logo from './logo.svg';
import './App.css';
import Add from './components/Add';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Sub from './components/Sub';
import Mul from './components/Mul';
import Div from './components/Div';
import Age from './components/Age';

function App() {
  return (
    <div>
   <BrowserRouter>
   <Routes>
    <Route path='/Add' element={<Add/>}/>
    <Route path='/Sub' element={<Sub/>}/>
    <Route path='/Mul' element={<Mul/>}/>
    <Route path='/Div' element={<Div/>}/>
    <Route path='/Age' element={<Age/>}/>

    



   </Routes>
   </BrowserRouter>
    </div>
  );
}

export default App;
