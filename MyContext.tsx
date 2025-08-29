import React from "react";
import { Group, Student } from "./type";
interface Data{
group:Group[]
student:Student[]
addGroup:Function
refre:Function
addStud:Function
sloe:Student[]
clone:Group[]

}

export const MyContext=React.createContext<Data>({}as Data);