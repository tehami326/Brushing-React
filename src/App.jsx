import Greet from "./components/Greet.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Main from "./components/Main.jsx";
import ProductInfo from "./components/ProductInfo.jsx";
import UserList from "./components/UserList.jsx";
import Person from "./components/Person.jsx";
import ProductProps from "./components/ProductProps.jsx";
import Weather from "./components/Weather.jsx";
import UserStatus from "./components/UserStatus.jsx";
import Counter from "./components/Counter.jsx";
import TodoList from "./components/TodoList.jsx";
import Profile from "./components/Profile.jsx";
import BasicEffect from "./components/BasicEffect.jsx";
import CounterEffect from "./components/CounterEffect.jsx";
import FetchData from "./components/FetchData.jsx";
import { UserProvider } from "./components/UserContext.jsx";
import UserProfile from "./components/UserProfile.jsx";
import { useReducer } from "react";
import FocusInput from "./components/FocusInput.jsx";
import Timer from "./components/Timer.jsx";

const App = () => {

  // const initialState = { count: 1 };
  // const reducer = (state, action) => {
  //   switch (action.type) {
  //     case "increment":
  //       return { ...state, count: state.count + 1 };
  //     case "decrement":
  //       return { ...state, count: state.count - 1 };
  //     case "reset":
  //       return { ...state, count: 1 };
  //     default:
  //       return state;
  //   }
  // }


  //const [state, dispatch] = useReducer(reducer, initialState); 
  return (
    <div>
      {/* <button onClick={() => dispatch({ type: "increment" })}>+</button>
      <button onClick={() => dispatch({ type: "decrement" })}>-</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button> */}

      {/* Count:{state.count} */}
      <FocusInput />
      <Timer />
    </div>
  );
};

export default App;

