import React from "react";

const Visitors = () => {
  const visitors = [
    {
      name: "Salman",
      reason: "Meet Friend",
      contact: "+919645014263",
      date: "27/10/2025",
      time: "10:00 AM",
      img: "salman.jpg",
    },
    {
      name: "Ali",
      reason: "Delivery",
      contact: "+919888888888",
      date: "27/10/2025",
      time: "11:15 AM",
      img: "salman.jpg",
    },
    {
      name: "Faris",
      reason: "Office Visit",
      contact: "+919777777777",
      date: "27/10/2025",
      time: "12:30 PM",
      img: "salman.jpg",
    },
    {
      name: "Amir",
      reason: "Client Meeting",
      contact: "+919666666666",
      date: "27/10/2025",
      time: "1:45 PM",
      img: "salman.jpg",
    },
  ];

  return (
    <div className="px-6 mt-6">
      <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
        {visitors.map((v, i) => (
          <div
            key={i}
            className="bg-white rounded-lg shadow-md p-4 min-w-[15rem] hover:shadow-lg transition-all"
          >
            <img
              src={v.img}
              alt="profile"
              className="w-full h-44 object-cover rounded-md mb-3"
            />
            <h1 className="font-semibold text-lg text-gray-800">
              Name: {v.name}
            </h1>
            <p className="text-gray-600 text-sm">
              Reason: {v.reason}
            </p>
            <p className="text-gray-600 text-sm">
              Contact: {v.contact}
            </p>
            <p className="text-gray-600 text-sm">
              Date: {v.date}
            </p>
            <p className="text-gray-600 text-sm">
              Time: {v.time}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Visitors;
