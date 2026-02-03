import { setCurrencyCode } from "@syncfusion/ej2/base";
import React, { createContext, useContext, useState } from "react";

const StateContext = createContext();

const initialState = {
  chat: false,
  cart: false,
  userProfile: false,
  notification: false,
};

export const ContextProvider = ({ children }) => {
  const [activeMenu, setActiveMenu] = useState(true);
  const [screenSize, setScreenSize] = useState(undefined);
  const [isClicked, setIsClicked] = useState(initialState);
  const [themeSettings, setThemeSettings] = useState(false);
  const [currentMode, setCurrentMode] = useState("Light");
  const [currentColor, setCurrentColor] = useState("#FB9678");

  const handleClick = (clicked) =>
    setIsClicked({ ...initialState, [clicked]: true });

  const setMode = (e) => {
    setCurrentMode(e.target.value);
    localStorage.setItem("currentMode", e.target.value);
    setThemeSettings(false);
  };

  const setColor = (color) => {
    console.log(color);
    setCurrentColor(color);
    localStorage.setItem("currentColor", color);
    setThemeSettings(false);
  };

  return (
    // eslint-disable-next-line react/jsx-no-constructed-context-values
    <StateContext.Provider
      value={{
        activeMenu,
        setActiveMenu,
        isClicked,
        setIsClicked,
        handleClick,
        screenSize,
        setScreenSize,
        setColor,
        setMode,
        currentMode,
        currentColor,
        setThemeSettings,
        themeSettings,
        setCurrentColor,
        setCurrentMode,
      }}
    >
      {children}
    </StateContext.Provider>
  );
};

export const useStateContext = () => useContext(StateContext);
