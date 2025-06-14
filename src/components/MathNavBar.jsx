import React from 'react'
import { Link } from 'react-router-dom'
const MathNavBar = () => {
  return (
    <div>
      <nav class="navbar navbar-expand-lg bg-dark">
        <div class="container-fluid">
          <a class="navbar-brand" href="#">
            <img src="https://i.postimg.cc/qq7tR6w2/Untitled-design-22.png" style={{
              height: '45px',            // Keep the original size small
              width: 'auto',
              marginLeft:"7px",
              transform: 'scale(1.9)',   // Scale it up visually
              transformOrigin: 'left center',
            }} alt="Logo" width="30" height="24" class="d-inline-block align-text-top" />
          </a>

          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav"style={{marginLeft:"35px"}}>
              <li class="nav-item">
                <Link class="nav-link active" aria-current="page" to="/Add"style={{fontSize:"23px",fontWeight:"bolder",color:"white"}}>Addition</Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link" to="/Sub"style={{fontSize:"23px",fontWeight:"bolder",marginLeft:"20px",color:"white  "}}>Subtraction</Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link" to="/Mul"style={{fontSize:"23px",fontWeight:"bolder",marginLeft:"20px",color:"white"}}>Multiplication</Link>
              </li>
        <li class="nav-item">
                <Link class="nav-link" to="/Div"style={{fontSize:"23px",fontWeight:"bolder",marginLeft:"20px",color:"white"}}>Division</Link>
              </li>
                <li class="nav-item">
                <Link class="nav-link" to="/Age"style={{fontSize:"23px",fontWeight:"bolder",marginLeft:"20px",color:"white"}}>Vote</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  )
}

export default MathNavBar
