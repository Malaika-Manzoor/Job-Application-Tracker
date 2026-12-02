import React from 'react'
import "../styles/error.css"

export default class ErrorBoundries extends React.Component {
    constructor(props){
        super(props)

        this.state={
            hasError:false
        }
    }
    static getDerivedStateFromError(error){
        return{hasError:true}
    }

    static componentDidCatch(error,Info){
        console.error("Error Caught",error)
    }
  render() {
    if(this.state.hasError){
        return (
       <div className="errorContainer">
            <div className="errorCard">
                <div className="errorIcon">!</div>

                <h1>Something went wrong</h1>

                <p>Please try again later.</p>

                
            </div>
        </div>
    )
    }
    return this.props.children
  
  }
}
