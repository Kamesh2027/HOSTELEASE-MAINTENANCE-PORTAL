import React, { useState, useEffect } from "react";
import Modal from "../../components/Modal";
import API from "../../api";
import MenuCard from "../../components/MenuCard";
import EditMenuModal from "../../components/EditMenuModal";

const daysOfWeek = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function AdminMenu() {
  const [menu, setMenu] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDayMenu, setSelectedDayMenu] = useState(null);
  const [modal, setModal] = useState({ open: false, message: '' });

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const editable = user && user.role === "admin";

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    try {
      const res = await API.get("/menu");
      setMenu(res.data);
    } catch (err) {
      console.error("Failed to fetch menu");
    }
  };

  const handleEditMenu = (dayMenu) => {
    setSelectedDayMenu(dayMenu);
    setModalOpen(true);
  };

  const handleSaveMenu = async (updatedMenu) => {
    try {
      if (!selectedDayMenu) {
        setModal({ open: true, message: "No menu selected for editing." });
        return;
      }
      if (selectedDayMenu._id) {
        // Update existing menu
        await API.put(`/admin/menu/${selectedDayMenu._id}`, {
          ...selectedDayMenu,
          breakfast: [updatedMenu.breakfast],
          lunch: [updatedMenu.lunch],
          dinner: [updatedMenu.dinner],
        });
      } else {
        // Create new menu for this day
        await API.post(`/admin/menu`, {
          day: selectedDayMenu.day,
          breakfast: [updatedMenu.breakfast],
          lunch: [updatedMenu.lunch],
          dinner: [updatedMenu.dinner],
        });
      }
      setModalOpen(false);
      setSelectedDayMenu(null);
      fetchMenu();
    } catch (err) {
      console.error("Menu save error:", err);
      setModal({ open: true, message: "Failed to update menu" });
    }
  };

  const images = [
    "/monday.avif",
    "/tuesday.avif",
    "/wednesday.avif",
    "/thursday.avif",
    "/friday.avif",
    "/saturday.avif",
    "/sunday.avif"
  ];
  return (
    <div>
      <h2>Manage Weekly Menu</h2>

      {/* Weekly Menu Cards */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
        {daysOfWeek.map((day, idx) => {
          const dayMenu = menu.find((m) => m.day === day) || {
            day,
            breakfast: [""],
            lunch: [""],
            dinner: [""],
            _id: null,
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
              editable={editable}
              image={images[idx]}
              onEdit={() => handleEditMenu(dayMenu)}
            />
          );
        })}
      </div>

      {/* Edit Modal */}
      <EditMenuModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setSelectedDayMenu(null);
        }}
        menu={{
          breakfast: selectedDayMenu?.breakfast?.[0] || "",
          lunch: selectedDayMenu?.lunch?.[0] || "",
          dinner: selectedDayMenu?.dinner?.[0] || "",
        }}
        onSave={handleSaveMenu}
      />
    </div>
  );
}