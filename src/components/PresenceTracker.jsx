import { useEffect, useState } from "react";
import throttle from "lodash.throttle";

const PresenceTracker = ({ userId }) => {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const handleActivity = throttle(() => {
      setIsActive(true);
      setTimeout(() => setIsActive(false), 5000);
    }, 1000);

    window.addEventListener("mousemove", handleActivity);
    window.addEventListener("keydown", handleActivity);

    return () => {
      window.removeEventListener("mousemove", handleActivity);
      window.removeEventListener("keydown", handleActivity);
    };
  }, []);

  return (
    <div>
      {isActive ? "🟢 Activo" : "⚪️ Inactivo"}
    </div>
  );
};

export default PresenceTracker;