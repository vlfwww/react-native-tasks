import { View, Text, Button, TextInput } from "react-native";
import React, { use, useState,useEffect } from "react";
import { Background } from "@react-navigation/elements";
import { FontDisplay } from "expo-font";

//1.Создай кнопку, при нажатии на которую увеличивается число на экране. (счетчик)
// function MainPage(){
//     const [count, setCount] = useState(0);
//     return (
//         <View>
//             <Text>{count}</Text>
//             <Button title="Increment" onPress={() => setCount(count + 1)} />
//             <Button title="Decrement" onPress={() => setCount(count - 1)}/>
//         </View>
//     );
// }
// export default MainPage;

//2. Добавь текстовое поле, в которое пользователь вводит текст, и отображай введённый текст под ним.
// function MainPage(){
//     const [text, setText] = useState('');
//     return (
//         <View>
//             <TextInput onChangeText={setText}/>
//             <Text>{text}</Text>
//         </View>
//     );
// }
// export default MainPage;

//3. Реализуйкнопку, при каждомнажатиименяющую цветфонаслучайнымобразом.
// function MainPage(){
//     const [color, setColor] = useState('#ffffff');
//     const change =  () => {
//         const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
//         setColor(randomColor);
//     }
//     return (
//         <View style={{ backgroundColor: color, padding: 10 }}>
//             <Button title="click" onPress={change} />
//         </View>
//     );
// }
// export default MainPage;

//4 Сделайкнопку, которая скрывает ипоказывает блок с текстомпо нажатию.
// function MainPage() {
//   const [view, setView] = useState(true);
//   const change = () => {
//     setView(!view);
//   };
//   return (
//     <View>
//       <Button title="click" onPress={change} />
//       {view && <Text>This is a text block</Text>}
//     </View>
//   );
// }
// export default MainPage;

//5. Выводивконсольсообщение каждыйраз,когдазначениесчётчикаменяется.
// function MainPage(){
//     const [count, setCount] = useState(0);
//     useEffect(() => {
//         console.log(`Count has changed to: ${count}`);}, [count]);
//     return (
//         <View>
//             <Text>{count}</Text>
//             <Button title="Increment" onPress={() => setCount(count + 1)} />
//             <Button title="Decrement" onPress={() => setCount(count - 1)}/>
//         </View>
//     );
// }
// export default MainPage;

//.6. Добавь текстовое поле, при фокусе на котором появляется подсказка, а при потере фокуса — исчезает.
// function MainPage() {
//   const [text, setText] = useState('');
//   const [isFocused, setIsFocused] = useState(false);

//   return (
//     <View>
//       <TextInput
//         onChangeText={setText}
//         onFocus={() => setIsFocused(true)}
//         onBlur={() => setIsFocused(false)}
//         style={{ borderColor: 'gray', borderWidth: 1, padding: 10 }}
//       />
//       {isFocused && <Text>Enter your text here</Text>}
//       <Text>{text}</Text>
//     </View>
//   );
// }
// export default MainPage;

// 7. Сделай переключатель (toggle), который по нажатию меняет текст с “Включено” на “Выключено” иобратно.
// function MainPage() {
//   const [isOn, setIsOn] = useState(false);

//   return (
//     <View>
//       <Button
//         title={isOn ? "Выключено" : "Включено"}
//         onPress={() => setIsOn(!isOn)}
//       />
//       <Text>{isOn ? "Состояние: Включено" : "Состояние: Выключено"}</Text>
//     </View>
//   );
// }
// export default  MainPage ;

//8. Показывай сообщение “Добро пожаловать” на 3 секунды после загрузки приложения, затемскрывай его.
// function MainPage() {
//   const [visible, setVisible] = useState(true);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setVisible(false);
//     }, 3000);
//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <View>
//       {visible && <Text>Добро пожаловать</Text>}
//     </View>
//   );
// }
// export default MainPage;

// 9. Показывайнаэкране текущее времяиобновляй егокаждуюсекунду.
function MainPage() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <View>
      <Text>Текущее время: {time.toLocaleTimeString()}</Text>
    </View>
  );
}
export default MainPage;