import React, { useState } from "react";

const Form = () => {
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);
  return (
    <form
      action=""
      className=" text-neutral-400 px-5 py-8 border border-neutral-700 bg-neutral-900 relative"
    >
      <div className="absolute w-6 h-6 border border-lime-500 bg-transparent left-0 top-0 border-r-0 border-b-0" />
      <div className="absolute w-6 h-6 border border-lime-500 bg-transparent right-0 bottom-0 border-l-0 border-t-0" />
      <div className="flex justify-between border-b border-neutral-700 pb-6 preset-6">
        <p className="text-neutral-100">new operator</p>
        <p>all required</p>
      </div>
      <div className="mt-6 space-y-6">
        <fieldset>
          <label htmlFor="callsign" className="preset-6">
            <span className="text-lime-500">&gt;</span> callsign
          </label>
          <input type="text" className="preset-4" placeholder="e.g Vortex_07" />
          <p className="mt-2 preset-7">
            3–20 characters: letters, numbers, _ or -
          </p>
        </fieldset>

        <fieldset>
          <label htmlFor="" className="preset-6 inline-block mb-2">
            <span className="text-lime-500">&gt;</span> email
          </label>
          <input
            type="mail"
            className="preset-4"
            placeholder="you@example.com"
          />
        </fieldset>

        <fieldset>
          <label htmlFor="" className="preset-6">
            <span className="text-lime-500">&gt;</span> password
          </label>
          <div className="relative">
            <input type={showPwd ? "text" : "password"} className="preset-4" />
            <button
              type="button"
              onClick={() => setShowPwd(!showPwd)}
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
            >
              {showPwd ? (
                <img src="/images/icon-eye.svg" />
              ) : (
                <img src="/images/icon-eye-off.svg" />
              )}
            </button>
          </div>
          <div className="flex gap-1 mt-2">
            <div className="h-1 bg-neutral-700 w-full " />
            <div className="h-1 bg-neutral-700 w-full " />
            <div className="h-1 bg-neutral-700 w-full " />
            <div className="h-1 bg-neutral-700 w-full " />
          </div>
          <p className="mt-2 preset-7">At least 8 caracters</p>
        </fieldset>

        <fieldset>
          <label htmlFor="" className="preset-6">
            <span className="text-lime-500">&gt;</span> confirm password
          </label>
          <div className="relative">
            <input
              type={showConfirmPwd ? "text" : "password"}
              className="preset-4"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPwd(!showConfirmPwd)}
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
            >
              {showConfirmPwd ? (
                <img src="/images/icon-eye.svg" />
              ) : (
                <img src="/images/icon-eye-off.svg" />
              )}
            </button>
          </div>
        </fieldset>

        <fieldset className="flex items-center gap-3">
          <input
            type="checkbox"
            className="accent-lime-500 border border-neutral-700 w-6 h-6 bg-neutral-950 cursor-pointer"
          />
          <span className="preset-5">
            {" "}
            I accept the <a href="#">Terms</a> and{" "}
            <a href="#">Privacy Policy</a>.
          </span>
        </fieldset>
        <button
          type="submit"
          className="preset-5-bold w-full bg-lime-500 text-neutral-950 text-center py-3 mb-6 cursor-pointer"
        >
          initialize account
        </button>
        <p className="text-center preset-5">
          Already an operator ? <a href="#">Log in</a>
        </p>
      </div>
    </form>
  );
};

export default Form;
