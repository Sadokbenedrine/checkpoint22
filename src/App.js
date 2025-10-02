import React from 'react';
import './App.css';
import Compon from './compo/compont';

class App extends React.Component{
 constructor(){
    super()
    this.state={
      persone : {
        Name : "cristiano",
        bio : "koora",
        imgSrc : "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSYaPnbTNaUm_8C_9JdFV3HLuDaD1eB1T6vwQajvuX2CQoeL6ZpjOF7XlRlsxocNBEyRdJPC-9LQlzOG9OoV6fbqKCuk3fY1xfcncK-6qEPe954QPHIpWPMB7e-qNDjUok-KtluWtoRRmpj",
        profession : "footballeur"},
      show : false,


      

    }
  }

    
    render(){
      return(
       <div>
        <button onClick={()=>this.setState({show : !this.state.show})}>show</button>
          {
          this.state.show && <Compon persone ={this.state.persone}></Compon>
          
            
        }
        
      </div>
       )
    }

  

   
}





export default App;
