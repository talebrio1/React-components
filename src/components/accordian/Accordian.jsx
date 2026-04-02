// import { SlArrowUp } from "react-icons/sl";
import { useState } from "react";
import accordianData from "./data";
import "./index.css";
const Accordian = () => {
  const [currentId, setCurrentId] = useState(0);
  const [multiSelect, setMultiSelect] = useState(false);
  const [multiSelectIds, setMultiSelectIds] = useState([]);

  const handleMultiSelect = (id) => {
     
    const copydata = [...multiSelectIds];
    
    const multiT = copydata.includes(id);

    if(multiT){
      setMultiSelectIds(prev => prev.filter((itemId) => itemId !== id));
    }else{
      setMultiSelectIds(prev => [...prev, id]);
    }
  }
  const handleMulti = () => {
    setMultiSelect(!multiSelect)
    setMultiSelectIds([]);
  }
  return (
    <>
    <div className="accordian-container">
      <button className="accordian-btn" onClick={handleMulti}> 
        Enable Multi-Select
      </button>
     {
        accordianData.map((item) => { 
          return (
            <div className="accordian-item" key={item.id}>
              <div className="accordian-question">
                 <h3>{item.question}</h3>
                  {/* <span> <SlArrowUp /> </span> */}
                  <div >
                    {
                      multiSelect ?  
                      <span onClick={() => handleMultiSelect(item.id)}> {multiSelectIds.includes(item.id)?'-':'+'}</span> 
                      :currentId === item.id ? 
                      <span onClick={() => setCurrentId(0)}>-</span> : 
                      <span onClick={() => setCurrentId(item.id)}>+</span>
                    }
                  </div>
              </div>
              <p>{
                    multiSelect ?
                    multiSelectIds.includes(item.id) ? item.answer : null
                    :
                currentId === item.id ? item.answer : null
                }</p>
            </div>
          )
        })
     }
    </div>
    </>
  )
}

export default Accordian