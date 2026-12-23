import { useState } from "react";

function App(){
    let [list, setList] = useState(["자바", "오라클", "HTML"]);
    let [subject, setSubject] = useState("");

    return <>
        <h2>과목 목록</h2>
        <hr></hr>
        <ul>
            {list.map((item)=>{
                return <li>{item}</li>
            })}
        </ul>
        <hr></hr>
        <input placeholder="과목입력" value={subject} onChange={(e)=>{
            setSubject(e.target.value);
        }}></input>
        <hr></hr>
        <button onClick={()=>{
            // let newList = [...list, "리액트"]
            // console.log(newList)
            setList([...list, subject]);
            setSubject("");
        }}>추가</button>
    </>

}



export default App;
