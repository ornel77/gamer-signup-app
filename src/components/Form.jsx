import React from "react";

const Form = () => {
  return (
    <form
      action=""
      className="preset-6 text-neutral-400 px-5 py-8 border border-neutral-700 bg-neutral-900 "
    >
      <div className="flex justify-between">
        <p className="text-neutral-100">new operator</p>
        <p>all required</p>
      </div>
      <div className="space-y-2.5">
        <label htmlFor="callsign">callsign</label>
      </div>
    </form>
  );
};

export default Form;
