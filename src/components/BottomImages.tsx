import React from "react";

const BottomImages: React.FC = () => {
  return (
    <div className="relative z-10">
      {/* Left image */}
      <div className="flex-1">
        <img
          src="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/6a249254-ec58-446a-b0ef-7891127a4b00.png"
          alt="Left bottom image"
          className="w-full h-auto block rounded-2xl"
        />
      </div>

      {/* Center image - wider */}
      <div className="flex flex-[1.265]">
        <img
          src="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/113da02d-94bb-41bc-b756-cb72bcfe69f5.png"
          alt="Center bottom image"
          className="w-full h-auto block rounded-2xl"
        />
      </div>

      {/* Right image */}
      <div className="flex-1">
        <img
          src="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/b5366862-3dab-46dc-82d0-5b8e6ce9bced.png"
          alt="Right bottom image"
          className="w-full h-auto block rounded-2xl"
        />
      </div>
    </div>
  );
};

export default BottomImages;