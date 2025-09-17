import React from "react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="flex flex-wrap items-center justify-between px-5 md:px-10 py-10 min-h-[90vh] bg-gradient-to-br from-[#003F46] to-[#005960]">
      <div className="flex-1 min-w-[400px] max-w-[600px] relative p-6">
        <h1 className="text-[#F9A825] font-bold mb-2 text-[clamp(28px,5vw,60px)]">
          BIG DREAMS
        </h1>
        <h1 className="text-white font-bold mb-5 text-[clamp(28px,5vw,60px)]">
          SMALL BUDGET
        </h1>

        <p className="text-white text-lg leading-relaxed mb-8">
          Every business deserves a chance to shine—without breaking the bank.
          <br />
          Let <b>Nexus India</b> help you build your future online.
        </p>

        <div className="flex flex-wrap gap-4 mb-6">
          <button className="bg-[#F9A825] text-white px-5 py-3 rounded-md cursor-pointer">
            Register your Business
          </button>
          <button className="text-white cursor-pointer">
            Learn more &gt;&gt;
          </button>
        </div>

        <p className="text-sm text-white">
          For further enquiries,{" "}
          <a href="#" className="underline text-white">
            Contact us
          </a>
        </p>
      </div>

      <div className="flex-1 min-w-[300px] text-center mt-5 relative">
        <div className="absolute left-[115px] top-[-35px] w-[200px] h-[117px] bg-[#D9D9D9] rounded-md z-0"></div>
        <div className="absolute right-[95px] top-[40px] w-[200px] h-[117px] bg-[#D9D9D9] rounded-md z-0"></div>
        <div className="absolute right-[95px] top-[170px] w-[200px] h-[117px] bg-[#D9D9D9] rounded-md z-0"></div>

        <Image
          src="/plant-img.png"
          alt="Plant"
          width={412}
          height={412}
          className="max-w-full h-auto object-contain mx-auto relative z-10"
        />
      </div>
    </section>
  );
}
