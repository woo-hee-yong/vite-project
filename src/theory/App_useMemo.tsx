

import { useMemo, useState } from "react";

const getAverage = (numbers: number[]) => {
  console.log("평균 값을 계산 중입니다.");

  if(numbers.length ===0) return 0;

  const sum = numbers.reduce((a, b) => a + b);
  return sum / numbers.length;  
}

function App() {
  const [list, setList] = useState<number[]>([]);
  const [number, setNumber] = useState<string>(""); // 실제 input 태그에 입력된 숫자를 list 배열에 주입할 것이기 때문에
  // 상태 값 이름을 number로 저장 , 단 input 태그에 입력된 값이기 때문에 데이터 타입은 string

  const onInsert = () => {
    // concat : Array 인스턴스의 concat 함수는 두개 이상의 배열을 병합하는 데 사용됩니다.
    // 이 메서드는 기존 배열을 변경하지 않고, 새 배열을 반환합니다.
    // parseInt : 문자열 인자 파싱하여 정수를 반환
    const newList = list.concat(parseInt(number));
    setList(newList); // number[]
    setNumber("");
  };
  
  //배열이 갱신되었을때만 해당 함수가 호출된다.
  //number가 변할때마다 실행이 되면 입력 받을때마다 변경이 되므로
  const average = useMemo(() => getAverage(list), [list]);

  return (
    <div>
      <input type="text" value={number} onChange={(e) => setNumber(e.target.value)}/>
      <button onClick={onInsert}>등록</button>

      <ul>
        {list.map((item: number, index: number) => {
          return <li key={index}>{item}</li>
        })}
      </ul>

      <div>
        <b>평균 값 : {average}</b>
      </div>
    </div>
  );
}




export default App;