function Signup() {
  return (
    <div className="flex items-center justify-center h-148 bg-gray-200">
      <div className="bg-white p-8 rounded shadow-md w-80 px-10">
        <h2 className="font-bold text-2xl text-center mb-5">Sign up</h2>
        <div className="mb-3">
          <label className="block" htmlFor="">
            Name :-
          </label>
          <input
            type="text"
            className="border h-10 w-full rounded px-1 hover:bg-blue-100"
          />
        </div>
        <div className="mb-3">
          <label className="block" htmlFor="">
            Email :-
          </label>
          <input
            type="email"
            placeholder="Enter your email."
            className="border h-full w-full rounded px-1 hover:bg-blue-100"
          />
        </div>
        <div className="mb-3">
          <label className="block" htmlFor="">
            Password :-
          </label>
          <input
            type="password"
            placeholder="Enter your password."
            className="border h-full w-full rounded px-1 hover:bg-blue-100"
          />
        </div>
        <button className="bg-green-400 text-white w-full border-2 border-black rounded">Sign up</button>
      </div>
    </div>
  );
}

export default Signup;
