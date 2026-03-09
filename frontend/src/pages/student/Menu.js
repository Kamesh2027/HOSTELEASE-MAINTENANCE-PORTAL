import React, { useEffect, useState } from "react";
import API from "../../api";
import MenuCard from "../../components/MenuCard";

const daysOfWeek = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function StudentMenu() {
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    API.get("/menu")
      .then((res) => setMenu(res.data))
      .catch(() => setMenu([]));
  }, []);

  // Images for each day (use same as admin)
  const images = [
    "/monday.avif",
    "/tuesday.avif",
    "/wednesday.avif",
    "/thursday.avif",
    "/friday.avif",
    "/saturday.avif",
    "/sunday.avif",
  ];

  return (
    <div>
      <h2>Weekly Meal Menu</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
        {daysOfWeek.map((day, idx) => {
          const dayMenu = menu.find((m) => m.day === day) || {
            day,
            breakfast: [""],
            lunch: [""],
            dinner: [""],
          };
          return (
            <MenuCard
              key={day}
              day={day}
              menu={{
                Breakfast: dayMenu.breakfast[0] || "",
                Lunch: dayMenu.lunch[0] || "",
                Dinner: dayMenu.dinner[0] || "",
              }}
              editable={false}
              image={images[idx]}
            />
          );
        })}
      </div>
    </div>
  );
}
