import React, { useState } from "react";

function Accordin() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="mt-5 mx-auto w-[80%] space-y-3">

      {/* Item 1 */}
      <div className="bg-slate-800 text-white rounded border-b">
        <button className="w-full p-4 flex justify-between items-center" onClick={() => toggle(0)}>
          <p>How to use Url Shortener?</p>
          <span className={`transition duration-300 ${openIndex === 0 ? "rotate-90" : ""}`}>
            ➤
          </span>
        </button>

        <div className={`transition-all duration-300 overflow-hidden ${openIndex === 0 ? "max-h-40 p-4" : "max-h-0 p-0"}`}>
          <p className="text-sm text-gray-300">
            Simply paste your URL and press shorten!
          </p>
        </div>
      </div>


      {/* Item 2 */}
      <div className="bg-slate-800 text-white rounded border-b">
        <button className="w-full p-4 flex justify-between items-center" onClick={() => toggle(1)}>
          <p>What analytics are available?</p>
          <span className={`transition duration-300 ${openIndex === 1 ? "rotate-90" : ""}`}>
            ➤
          </span>
        </button>

        <div className={`transition-all duration-300 overflow-hidden ${openIndex === 1 ? "max-h-40 p-4" : "max-h-0 p-0"}`}>
          <p className="text-sm text-gray-300">
            Click tracking, device insights & referrer data.
          </p>
        </div>
      </div>


      {/* Item 3 */}
      <div className="bg-slate-800 text-white rounded border-b">
        <button className="w-full p-4 flex justify-between items-center" onClick={() => toggle(2)}>
          <p>Is it accessible?</p>
          <span className={`transition duration-300 ${openIndex === 2 ? "rotate-90" : ""}`}>
            ➤
          </span>
        </button>

        <div className={`transition-all duration-300 overflow-hidden ${openIndex === 2 ? "max-h-40 p-4" : "max-h-0 p-0"}`}>
          <p className="text-sm text-gray-300">
            Yes, works across devices and browsers.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Accordin;

