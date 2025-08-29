import React, { useContext } from "react";
import { MyContext } from "../MyContext";
import { Group } from "../type";
import { MyTable,theme } from "../style";
import {styled} from 'styled-components'


export const Students:React.FC=React.memo(():JSX.Element=>{
      const {student,group}=useContext(MyContext)
return(<div>
    <MyTable theme={{main:'#F1E909'
}}>
    <thead>
     <tr>
        <th>Name & Surname</th>
        <th>Group</th>

     </tr>
    </thead>
    <tbody>
    {student.map(el=>{
        return(<tr key={el.id}>
            <td>{el.name+", "+el.surname}</td>
            <td>{el.groupNme}</td>

        </tr>)
    })}

    </tbody>
  </MyTable> 

  

   
    
     

    </div>)
})
  
