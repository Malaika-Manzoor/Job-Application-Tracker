import {useReducer,useEffect} from 'react'
import "../styles/filter.css"

const initialState = {
    filter:"All"
}

function Filterreducer(state,action){
    if(action.type==="Set-Filter"){
        return{
            filter:action.payload
        }
    }else{
        return state
    }
}

function FilterButton({onFilterChange}) {
  const [state,dispatch] = useReducer(Filterreducer,initialState)
  
  useEffect(()=>{
    onFilterChange(state.filter)
  },[state.filter,onFilterChange])

  return (
     <>

        <div className="ButtonDiv">
            <button  className="allBtn" onClick={()=>dispatch({type:"Set-Filter",payload:"All"})}>All</button>
            <button  className="appliedBtn" onClick={()=>dispatch({type:"Set-Filter",payload:"Applied"})}>Applied</button>
            <button  className="interviewBtn" onClick={()=>dispatch({type:"Set-Filter",payload:"Interview"})}>Interview</button>
            <button  className="offerBtn" onClick={()=>dispatch({type:"Set-Filter",payload:"Offer"})}>Offer</button>
            <button  className="rejectedBtn" onClick={()=>dispatch({type:"Set-Filter",payload:"Rejected"})}>Rejected</button>
             <p>Selected Filter: {state.filter}</p>
        </div>
     
     </>
  )
}

export default FilterButton