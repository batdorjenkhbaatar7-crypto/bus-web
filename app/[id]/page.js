"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

const API = "http://localhost:4000";
export default function Bus() {
  const params = useParams();
  const id = params.id;

  const [bus, setBus] = useState(null);
  const [customer, setCustomer] = useState("");
  const [tickets, setTickets] = useState([]);
  const [quantity, setQuantity] = useState(1);

  const getBus = async () => {
    const busResponse = await fetch(`${API}/buses/${id}`);
    const busData = await busResponse.json();
    setBus(busData);
  };
  const getTickets = async () => {
    const ticketsResponse = await fetch(`${API}/buses/${id}/bookings`);
    const ticket = await ticketsResponse.json();
    setTickets(ticket);
  };
  const buyTicket = async () => {
    if (!customer) return;
    const response = await fetch(`${API}/buses/${id}/bookings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ customer: customer, quantity: quantity }),
    });
    if (response.ok) {
      getBus();
      getTickets();
      alert("Zahialga amjilttai! ✅");
    }
  };
  const handleCustomer = (event) => {
    setCustomer(event.target.value);
  };
  const handleQuantity = (event) => {
    const num = Number(event.target.value);
    setQuantity(num);
  };

  useEffect(() => {
    getBus();
    getTickets();
  }, []);
  return (
    <div className="flex flex-col p-10 w-screen h-screen gap-20 bg-[#f5f5f4]">
      <div className="flex flex-col gap-4 ml-80">
        <h1 className="font-bold text-6xl">Автобусны тасалбар</h1>
        <p className="text-[#918c88] text-xl">
          Улаанбаатараас явах автобусаа сонгоорой
        </p>
        <Link href={"/"} className="text-red-400 mt-10">
          ← Бүх автобус
        </Link>
      </div>
      {bus && (
        <div className="flex flex-col justify-center items-center mx-auto gap-10">
          <div className="flex justify-center items-center mx-auto flex gap-10">
            <div className="bg-black w-[300px] h-[300px] rounded-[20px] flex justify-center items-center">
              <h1 className="text-8xl">{bus.emoji}</h1>
            </div>
            <div className="rounded-[20px] p-5 gap-2 bg-white w-150 h-[300px] flex flex-col">
              <h1 className="font-bold text-3xl mt-5">{bus.city}</h1>
              <h1
                className={
                  bus.seats === 0 ? "text-red-500" : "text-xl text-green-600"
                }
              >
                Үлдсэн суудал: {bus.seats}
              </h1>
              <input
                onChange={handleCustomer}
                className="border-1 p-2 rounded-[10px]"
                placeholder="Нэрээ бичнэ үү!"
              />
              <input
                onChange={handleQuantity}
                value={quantity}
                type="number"
                className="border-1 rounded-[10px] p-1 w-[200px]"
                placeholder="Хэдэн суудал захиалах вэ?"
              />
              <button
                onClick={() => {
                  if (bus.seats > 0) {
                    buyTicket();
                  }
                }}
                className="rounded-full border-1 w-50 mx-auto mt-3 text-xl bg-white text-black p-2 hover:bg-green-300"
              >
                Захиалах
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-10">
            <h1 className="font-bold text-2xl">{`Тасалбар авсан хүмүүс (${tickets.length})`}</h1>
            <div className="flex flex-col gap-2">
              {tickets.map((ticket, index) => {
                return (
                  <div className="bg-white shadow-xl rounded-[10px] flex justify-center items-center p-2">
                    <h1>№</h1>
                    <h1 className="font-bold">{ticket.customer}</h1>
                    <p className="ml-4">{ticket.total}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
