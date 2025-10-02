 import React from 'react';
 import Card from 'react-bootstrap/Card';

class Compon extends React.Component{
 constructor(props){
    super(props)
    this.state ={
        cons:0
    }
 }


 componentDidMount(){
    setInterval( ()=> {this.setState({cons:this.state.cons+1})}, 1000);
 }


 render(){
    return(
        <div>
            <h3>{this.state.cons}</h3>
            <Card style={{ width: '18rem' }}>
            <Card.Img variant="top" src={this.props.persone.imgSrc} />
            <Card.Body>
            <Card.Title>{this.props.persone.Name}</Card.Title>
            <Card.Text>
              {this.props.persone.bio}
            </Card.Text>
            <Card.Text>
             {this.props.persone.profession}
            </Card.Text>
            </Card.Body>
            </Card>
        </div>
    )
 }
}
export default Compon