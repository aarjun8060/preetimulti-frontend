import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Toast configuration
export const showToast = (message, type = "success") => {
  toast[type](message, {
    position: "top-right",
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    theme: "dark",
  });
};

// Toast container (must be included in App.js or the main layout)
const Toast = () => {
  return <>{toast.container && toast.container()}</>;
};

export default Toast;
