"use client";

import React, { createContext, useState, useEffect, useContext, ReactNode } from "react";
import axios from "axios";

interface MenuItem {
  id: string;
  name: string;
  title?: string;
  image?: string;
  newPrice?: number;
}

interface GlobalContextType {
  allData: MenuItem[];
}

export const GlobalContext = createContext<GlobalContextType>({ allData: [] });

export const GlobalProvider = ({ children }: { children: ReactNode }) => {
  const [allData, setAllData] = useState<MenuItem[]>([]);

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const res = await axios.get<MenuItem[]>(
          "https://6918bfa421a963594871144f.mockapi.io/products"
        );
        console.log("Fetched data:", res.data); // ✅ burada data görünəcək
        setAllData(res.data.slice(0, 8));
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };

    fetchApi();
  }, []);

  return (
    <GlobalContext.Provider value={{ allData }}>
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobalContext = () => useContext(GlobalContext);
