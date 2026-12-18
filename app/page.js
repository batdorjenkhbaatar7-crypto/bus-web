"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const API = "http://localhost:4000";
  const [buses, setBuses] = useState([]);

  const getBusesList = async () => {
    const busesListResponse = await fetch(`${API}/buses`);
    const busesData = await busesListResponse.json();

    setBuses(busesData);
  };

  useEffect(() => {
    getBusesList();
  }, []);

  return (
    <div className="flex flex-col p-10 w-screen h-screen gap-20 bg-[#f5f5f4]">
      <div className="flex flex-col gap-4">
        <h1 className="font-bold text-6xl">🚌 Автобусны тасалбар</h1>
        <p className="text-[#918c88] text-xl">
          Улаанбаатараас явах автобусаа сонгоорой
        </p>
      </div>
      <div className="flex flex-wrap gap-4">
        {buses.map((bus) => {
          return (
            <Link
              href={`${bus.id}`}
              key={bus.id}
              className="flex rounded-[20px] bg-white w-[500px] h-[250px] hover:shadow-xl"
            >
              <div className="w-[250px] flex justify-center items-center rounded-[20px] h-full bg-black">
                <h1 className="text-7xl">{bus.emoji}</h1>
              </div>
              <div className="flex flex-col justify-center w-[250px] h-full gap-4 p-10">
                <h1 className="text-[#918c88]">Улаанбаатар →</h1>
                <h1 className="font-bold text-xl">{bus.city}</h1>

                <p className="text-[#918c88]">
                  {bus.time} · {bus.price}₮
                </p>

                <p
                  className={
                    bus.seats === 0
                      ? "text-red-500"
                      : "text-green-600 font-semibold"
                  }
                >
                  Үлдсэн суудал:{bus.seats}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
