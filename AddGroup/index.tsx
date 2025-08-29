import React, { useContext } from "react";
import { Group } from "../type";
import { MyContext } from "../MyContext";
import { useForm } from "react-hook-form";
import { MyForm } from "../style";



export const AddGrop:React.FC=():JSX.Element=>{
    const {group,addGroup}=useContext(MyContext)
    const {register,reset,handleSubmit}=useForm<Group>()
    const save=(data:Group)=>{
        addGroup(data)
        reset()
    }
    return(<div>
        <h1  style={{color:'mediumseagreen',fontFamily:'gabriola',letterSpacing:'4px'}}>Add Group</h1>
        <MyForm onSubmit={handleSubmit(save)}>
            <input type="text" className="form-control" placeholder="groupname..." {...register('groupsName')}/>
            <button className="form-control btn btn-success">Save</button>
        </MyForm>
    </div>)
}