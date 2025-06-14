import React, { useState } from 'react'
import MathNavBar from './MathNavBar';
const Mul = () => {

 const [input,setInput]=useState(
    {num1:0,num2:0}
  )

const[result,setResult]=useState(0)

  const inputHandler=(e)=>{
    setInput({...input,[e.target.name]:e.target.value})
  }
  const readValues=()=>{
    console.log(input)
    let mul = parseInt(input.num1) * parseInt(input.num2)
    setResult(mul)
  }


    return (
        <div>
            <MathNavBar />
            <div className="container">
                <div className="row justify-content-center">
                    <div className="d-flex justify-content-center align-items-start" style={{ minHeight: '100vh', paddingTop: '100px' }}>
                        <div className="card shadow-lg" style={{ width: '24rem' }}>
                            <img src="https://t3.ftcdn.net/jpg/08/54/81/42/360_F_854814299_jxH9RAa2kpxCulmX3KImJXWE83GCZYVy.jpg" className="card-img-top" alt="..." />
                            <div className="card-body" style={{ marginBottom: "10px" }}>
                                <h5 className="card-title text-center w-100" style={{ height: "40px", fontWeight: 'bolder', fontSize: "40px", textDecoration: "underline", textDecorationThickness: "6px" }}>Multiplication</h5>
                                <div className="row" style={{ paddingTop: "25px" }}>
                                    <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                                        <label htmlFor="" className="form-label text-center w-100" style={{ fontWeight: "bolder", fontFamily: "cursive", textAlign: "center" }}>Input 1</label>
                                        <input onChange={inputHandler} name='num1' value={input.num1} type="text" className="form-control" placeholder='Enter the Input 1' />
                                    </div>
                                    <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                                        <label htmlFor="" className="form-label text-center w-100" style={{ fontWeight: "bolder", fontFamily: "cursive" }}>Input 2</label>
                                        <input  onChange={inputHandler} name='num2' value={input.num2} type="text" className="form-control" placeholder='Enter the Input 2' />
                                    </div>
                                </div>
                                <div className='d-flex justify-content-center' style={{ marginTop: '50px' }}>
                                    <a onClick={readValues} href="#" className="btn btn-primary d-flex justify-content-center align-items-center" style={{ fontSize: "90px", width: "90px", height: "80px" }}><span style={{ marginTop: "-17px", display: "inline-block", fontFamily: "cursive" }}>×</span></a>
                                </div>
                                 <div className="mt-4 px-3">
  <label className="form-label text-center w-100" style={{ fontWeight: "bolder", fontFamily: "cursive",fontSize:"23px" }}>Result</label>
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

export default Mul;
