import {
  decrement,
  increment,
  incrementByAmount,
  reset,
} from "./redux/counterSlice";
import { useAppDispatch, useAppSelector } from "./redux/store";
import { lgoOff, login } from "./redux/userSlice";
import UserProfile from "./UserProfile";

const App = () => {
  const value = useAppSelector((state) => state.counter.value);
  const email = useAppSelector((state) => state.user.email);
  const token = useAppSelector((state) => state.user.token);
  const dispatch = useAppDispatch();

  const handleIncrement = () => {
    dispatch(increment());
  };

  const handleDecrement = () => {
    dispatch(decrement());
  };

  const handleReset = () => {
    dispatch(reset());
  };

  const handleIncrementByValue = (value: number) => {
    dispatch(incrementByAmount(value));
  };

  const handleLogin = (email: string) => {
    dispatch(login({ email }));
  };

  const handleLogOff = () => {
    dispatch(lgoOff());
  };

  return (
    <div className="flex flex-col gap-4 p-4">
      <h1 className="text-2xl">Redux-101</h1>
      <span className="text-2xl">{value}</span>
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={handleReset}
          className="bg-gray-700 px-4 py-2 rounded text-white"
        >
          Reset
        </button>
        <button
          onClick={handleDecrement}
          className="bg-red-500 px-4 py-2 rounded text-white"
        >
          Decrement
        </button>
        <button
          onClick={handleIncrement}
          className="bg-blue-500 px-4 py-2 rounded text-white"
        >
          Increment
        </button>
        <button
          onClick={() => handleIncrementByValue(5)}
          className="bg-purple-500 px-4 py-2 rounded text-white"
        >
          Increment +5
        </button>
        <button
          onClick={() => handleIncrementByValue(15)}
          className="bg-orange-500 px-4 py-2 rounded text-white"
        >
          Increment +15
        </button>
      </div>
      <hr />
      <div className="flex gap-4">
        <button
          onClick={handleLogOff}
          className="bg-red-500 px-4 py-2 rounded text-white"
        >
          Sign Out
        </button>
        <button
          onClick={() => handleLogin("hizirrkocaman@gmail.com")}
          className="bg-blue-500 px-4 py-2 rounded text-white"
        >
          Sign In
        </button>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-xl text-gray-500 font-light">
          Email: <span className="text-black font-normal">{email}</span>
        </span>
        <span className="text-xl text-gray-500 font-light">
          Token: <span className="text-black font-normal">{token}</span>
        </span>
      </div>
      <hr />
      <div className="flex flex-col">
        <h1 className="text-2xl">User Profile Component</h1>
        <UserProfile />
      </div>
    </div>
  );
};

export default App;
