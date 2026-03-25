import { BrowserRouter, Route, Routes } from "react-router-dom";
import Landing from "./pages/landing";
// import { useUIEffects } from "./hooks/useUIEffects";
// import { TawkToChat } from "./hooks/talktochat";
import { UIEffectsWrapper } from "./utility/UIEffectsWrapper";
import "./App.css";
import React, { createContext, useState } from "react";
import ScrollToTop from "./utility/scrolltotop";



export const locateContext = createContext<any>({});

interface User {
  name: string;
  email: string;
  imageUrl: string;
}

const App: React.FC = () => {
  const [user, setUser] = useState<User>({
    name: "",
    email: "",
    imageUrl: "",
  });
  const [chat, setChat] = useState<Boolean>(false);

  return (
    <BrowserRouter>
      {/* Now we are inside Router, safe to use useLocation */}
      <UIEffectsWrapper>
        <locateContext.Provider
          value={{
            user,
            setUser,
            chat,
            setChat,
          }}
        >
          <ScrollToTop />
<div>

          <Routes>
            <Route path="/" element={<Landing />} />






          </Routes>
</div>

          {/* <ChatBot /> */}
        </locateContext.Provider>
      </UIEffectsWrapper>
    </BrowserRouter>
  );
};

export default App;
