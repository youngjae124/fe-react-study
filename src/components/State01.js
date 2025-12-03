import { useState } from "react";


function State01(){
    // React Hooks
    //useState -> 상태를 저장하는 변수

    //state 변수 값이 set 함수를 통해서 변경된 경우-> 화면 재렌더링(re-rendering)

    let cnt =0; // 일반변수는->재렌저링 시점에 다시 호출되서 또 초기화가됨 (값을 유지못함 )
    //const|let [변수명 ,set함수명] = useState(초기값);  
    let[count, setCount] = useState(0);

    let [num, setNum] = useState(0);


    return(
        <div className="App">
            <h1>State01</h1>
            <p>{cnt}</p>
            <button onClick={()=>{
                console.log('cnt증가버튼 클릭됨');
                cnt++;
                console.log(cnt);

                //num끼워넣기
                num++;
                console.log(num);
            }}>cnt증가버튼</button>

            <br></br>

            <p>{count}</p>
            <button onClick={()=>{
                console.log('count증가버튼 클릭됨');
                // count++; // 값 증가O (값변화 O), 재렌더링x why? set함수를 통해서 값을 바꾸지 않아서 조건만족 x
                setCount(count +1); // 재렌더링 발생 !
                setNum(num);// 재렌더링 발생조건O-> 인근에 있는 재렌더링 요소를 모아서 한번에 수행을 한다
                console.log(count);
            }}>count증가 버튼</button>
        </div>
    )

    //p선택 .textContent = cnt++;
}

export default State01;