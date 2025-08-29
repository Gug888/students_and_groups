import { group } from "console";
import React, { useContext } from "react";
import { MyContext } from "../MyContext";
import { Student } from "../type";
import { useForm } from "react-hook-form";
import { MyForm } from "../style";

export const AddStudent:React.FC=():JSX.Element=>{
    const {group,addStud}=useContext(MyContext)
    const {register,handleSubmit,reset,formState:{errors}}=useForm<Student>()
    const sve=(data:Student):void=>{
        addStud(data)
        reset()
    }
    return(<div>
        <h1 style={{color:'mediumseagreen',fontFamily:'gabriola',letterSpacing:'4px'}}>Add student</h1>
        <MyForm onSubmit={handleSubmit(sve)} >
            <input type="text"  placeholder="enter name.." {...register('name',{required:'enter student name',pattern:{
                value:/^[a-zA-z]+$/,
                message:'enter text'
            }})}/>
            {errors.name&&<small style={{color:'red'}}>{errors.name?.message}</small>}

            <input type="text" placeholder="enter surname.." {...register('surname',{required:'enter student surname',pattern:{
                value:/^[a-zA-z]+$/,
                message:'enter text'
            }})}/>
            {errors.surname&&<small style={{color:'red'}}>{errors.surname?.message}</small>}
            <select {...register('groupNme',{required:'Choose group name'})}>
                <option hidden>choose group</option>
                {group.map(el=>{
                    return(<option key={el.id} value={el.groupsName}>{el.groupsName}</option>)
                })}
            </select>
            {errors.groupNme&&<small style={{color:'red'}}>{errors.groupNme?.message}</small>}
        
            <button className="form-control btn btn-success">Add Student</button>
        </MyForm>
    </div>)
}