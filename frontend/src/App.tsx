import { FrappeProvider } from "frappe-react-sdk";
import { AppRouter } from "./router";
import { Provider as ReduxProvider } from "react-redux";
import { store } from "./app/store";
import { ToastProvider } from "@heroui/toast";
import feather from "feather-icons";
import { useEffect } from "react";

function App() {
  useEffect(() => {
    feather.replace();
  }, []);

  return (
    <FrappeProvider
      socketPort={import.meta.env.VITE_SOCKET_PORT ?? "9003"}
      enableSocket={false}
      swrConfig={{
        shouldRetryOnError: false,
      }}
    >
      <ToastProvider />
      <ReduxProvider store={store}>
        <AppRouter />
      </ReduxProvider>
    </FrappeProvider>
  );
}

export default App;
