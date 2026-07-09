import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";

import MainLayout from "./layouts/MainLayout";
import BootScreen from "./components/Boot/BootScreen";

export default function App() {

  const [boot, setBoot] = useState(true);

  useEffect(() => {

    const timer = setTimeout(() => {

      setBoot(false);

    }, 3200);

    return () => clearTimeout(timer);

  }, []);

  return (
    <>
      <AnimatePresence>

        {boot && <BootScreen />}

      </AnimatePresence>

      {!boot && <MainLayout />}
    </>
  );
}