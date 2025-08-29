
import React, { useContext } from "react";
import { MyContext } from "../MyContext";
import { Students } from "../ShowStudent";
import { Group } from "../type";
import { MyTable,theme } from "../style";
import {styled} from 'styled-components'


export const Groupes:React.FC=():JSX.Element=>{
    const {group,sloe,refre}=useContext(MyContext)
    return(<div>
        <MyTable theme={{main:' #A2FF85'}}>


            <thead>
                <tr>
                    <th>Group Name</th>
                    <th>StudentsCount</th>
                    <th>button</th>
                    <th>Students</th>
          

                </tr>
            </thead>
            <tbody>
          {group.map(ele=>{
            return(<tr key={ele.id}>
                <td>{ele.groupsName}</td>

                  <td>{sloe.filter(el=>el.groupNme.includes(ele.groupsName)).length} </td>
              <td>
  
                    <button onClick={()=>refre(ele)}>See More</button>

                </td>
            
                <td>

                    {ele.done ?  
                        <Students/>
                        :<></> 
                        
              }
               </td>
            </tr>)
          })}
            </tbody>
        </MyTable>
    </div>)
}