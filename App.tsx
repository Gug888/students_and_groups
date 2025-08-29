import React, { useCallback, useState } from 'react';
import logo from './logo.svg';
import './App.css';
import { MyContext } from './MyContext';
import { Group, Student } from './type';
import { AddGrop } from './AddGroup';
import { AddStudent } from './AddStudents';
import { Groupes } from './ShowGroup';

function App() {
  const [group, setGroup] = useState<Group[]>([
    { id: 1, groupsName: 'B2', done: false },
    { id: 2, groupsName: 'S5', done: false },
    { id: 3, groupsName: 'D1', done: false },
    { id: 4, groupsName: 'SV7', done: false },
    { id: 5, groupsName: 'B8', done: false },

  ])
  const [student, setStudent] = useState<Student[]>([
    { id: 1, name: 'Aram', surname: 'Aramyan', groupNme: 'B2' },
    { id: 2, name: 'Ani', surname: 'Annanyan', groupNme: 'S5' },
    { id: 3, name: 'Gagik', surname: 'Gevogyan', groupNme: 'B2' },
    { id: 4, name: 'Areg', surname: 'Khurshudyan', groupNme: 'B8' },
    { id: 5, name: 'Tatev', surname: 'Sargsyan', groupNme: 'D1' },
    { id: 7, name: 'Tatev', surname: 'Arenyan', groupNme: 'SV7' },
    { id: 8, name: 'Suren', surname: 'Khevondyan', groupNme: 'B8' },
    { id: 9, name: 'Tevos', surname: 'Sargsyan', groupNme: 'D1' },
    { id: 10, name: 'Roma', surname: 'Khublaryan', groupNme: 'B8' },

  ])
  const [sloe, setSloe] = useState<Student[]>(student)
  const [clone, setClone] = useState<Group[]>(group)
  const addGroup = (data: Group): void => {
    setGroup([...group, { ...data, id: Date.now(), done: false }])
    
  }

  const addStud = (obj: Student): void => {
    const x = group.findIndex(el => el.groupsName == obj.groupNme)

    if ((sloe.filter(el => el.groupNme.includes(group[x].groupsName)).length) >= 6) {
      alert("In one group can't be more students that 6")
    }
    else {
      setStudent([...student, { ...obj, id: Date.now() }])
      setSloe([...sloe, { ...obj, id: Date.now() }])
    }

  }
  const refre = (el: Group, id: number): void => {
    const x = group.findIndex(ele => ele.done = !el.done)
    if (group.filter(ele => ele.done = true).length > 1) {
      group.filter(ele => ele.done = false)
    }
    el.done = !el.done
    setStudent([...sloe.filter(ele => ele.groupNme === el.groupsName)])
  }
  return (
    <div className="container">
      <MyContext.Provider value={{ sloe, clone, group, student, addGroup, refre, addStud }}>
        <div className='col col-3 bordered '>
          <AddGrop />
          <AddStudent />
        </div>
        <Groupes />
      </MyContext.Provider>
    </div>
  );
}

export default App;
