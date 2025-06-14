import React, { useState } from 'react'
import MathNavBar from './MathNavBar';
const Age = () => {


  const [input,setInput]=useState(
    {num2:0}
  )

const[result,setResult]=useState( 0 )

  const inputHandler=(e)=>{
    setInput({...input,[e.target.name]:e.target.value})
  }
  const readValues=()=>{
    console.log(input);
    if  (parseInt(input.num2)>=18){
     setResult("Eligible to vote")}
    else{
      setResult("Not Eligible") 
    }
  }
  return (
      <div>
        <MathNavBar/>
      <div className="container">
        <div className="row justify-content-center">
    <div className="d-flex justify-content-center align-items-start" style={{ minHeight: '100vh', paddingTop: '100px' }}>
      <div className="card shadow-lg" style={{ width: '24rem' ,marginBottom:"40px"}}>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUf32_7A4Uo5N0a6skMapTS4HZCvCzMxiujQ&s" className="card-img-top" alt="..." />
        <div className="card-body"style={{marginBottom:"40px"}}>
          <h5 className="card-title text-center w-100"style={{height:"40px",fontWeight:'bolder',fontSize:"40px",textDecoration:"underline",textDecorationThickness:"6px"}}>Voting</h5>
          <div className="row"style={{paddingTop:"25px"}}>
            <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                <label htmlFor="" className="form-label text-center w-100"style={{fontWeight:"bolder",fontFamily:"cursive",fontSize:"24px"}}>Age</label>
                <input onChange={inputHandler} name='num2' value={input.num2} type="text" className="form-control" placeholder='Enter the Input 2'/>
            </div>
          </div>
          <div className='d-flex justify-content-center'style={{ marginTop: '50px' }}>
          <a onClick={readValues}href="#" className="btn btn-primary d-flex justify-content-center align-items-center"style={{fontSize:"24px",width:"100px",height:"70px",fontFamily:"cursive",fontWeight:"bolder"}}>Submit</a>
          </div>
               <div className="mt-4 px-3">
  <label className="form-label text-center w-100" style={{ fontWeight: "bolder", fontFamily: "cursive",fontSize:"23px" }}>Eligibility Status</label>
  <input type="text" style={{height:"60px",fontFamily:"cursive",fontSize:"29px"}}className="form-control text-center" value={result} readOnly />
</div>
        </div>
        </div>
        </div>
        </div>
      </div>
    </div>
  );
};

export default Age;
