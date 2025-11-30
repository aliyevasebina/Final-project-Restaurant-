"use client";

import React from "react";
import "./menuList.css";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface MenuItem {
  id: string;
  name: string;
  title?: string;
  image?: string;
  newPrice?: number;
}

interface MenuListProps {
  items: MenuItem[];
}

const MenuList = ({ items }: MenuListProps) => {
  const router = useRouter();

  if (!items || items.length === 0) {
    return <p>No items found...</p>;
  }

  return (
    <div className="restorator-menu-container">
      <div className="restorator-menu-head">
        <p>Featured Dishes</p>
        <h2 className="title">Our Menu</h2>
      </div>

      <div className="restorator-menu-content">
        {items.map((item) => (
          <div key={item.id} className="restorator-menu-item">
            <div
              className="restorator-menu-item_entry"
              onClick={() => router.push(`/detail/${item.id}`)}
            >
              <div className="restorator-item-image">
                <Image
                  src={
                    item.image && item.image.trim() !== ""
                      ? item.image
                      : "/no-image.png"
                  }
                  width={80}
                  height={80}
                  alt={item.name || "No name"}
                />
              </div>

              <div className="restorator-menu-item_title">
                <div className="restorator-menu-item__heading">
                  <h3>{item.name}</h3>
                  <div className="long-line"></div>
                  <span>{item.newPrice}$</span>
                </div>
                <p>{item.title}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="restorator-menu-btn">
        <button>View Full Menu</button>
      </div>
    </div>
  );
};

export default MenuList;
