import {styled} from 'styled-components'
import React from 'react'

export const MyTable:any=styled.table`
background-color:${props=>props.theme.main};
th{
    border:1px solid black;
    font-family:cursive;
    font-size:22px;
},
td{
    border:1px solid black;
    font-family:gabriola;
    font-size:22px;
    font-weight: bold;
    letter-spacing:2px;
},
button{
    background-color: #FBAB7E;
    background-image: linear-gradient(62deg, #FBAB7E 0%, #F7CE68 100%);
    border-radius:5px;
    padding:3px;
    font-family:cursive;

}`

export const theme={
    main:''
}
export const MyForm=styled.form`
display:flex;
flex-direction:column;
width:200px;
input{
    padding:10px;
    border:1px ridge green;
    border-radius:10px;
    background:#FBDA61;
    &:hover{
        background-color: #FBAB7E;
        background-image: linear-gradient(62deg, #FBAB7E 0%, #F7CE68 100%);
    }
}
select{
    padding:10px;
    border:1px ridge green;
    border-radius:10px;
    background:#FBDA61;
    &:hover{
        background-color: #FBAB7E;
        background-image: linear-gradient(62deg, #FBAB7E 0%, #F7CE68 100%);
    }
}
button{
    padding:5px;
    border:1px ridge green;
    border-radius:10px;
    background-color: #A2FF85;

    font-family:gabriola;
    font-size:22px;
    font-weight:bold;
    &:hover{
        background-color: #0ad668;
        background-image: linear-gradient(116deg, #0ad668 0%, #f1e909 100%);

    }

}
`