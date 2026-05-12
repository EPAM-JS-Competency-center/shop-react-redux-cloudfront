import React from "react";
import { createRoot } from "react-dom/client";
import axios from "axios";
import App from "~/components/App/App";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "react-query";
import { ReactQueryDevtools } from "react-query/devtools";
import { theme } from "~/theme";

axios.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    if (status === 401) {
      alert("Unauthorized: Missing or invalid Authorization header.");
    } else if (status === 403) {
      alert("Forbidden: Access denied. Your credentials are invalid.");
    }
    return Promise.reject(error);
  },
);

// Extract id_token from Cognito Hosted UI redirect (implicit / code grant)
// URL hash looks like: #id_token=eyJ...&access_token=...&token_type=Bearer
const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));
const idToken = hashParams.get("id_token");
if (idToken) {
  localStorage.setItem("authorization_token", idToken);
  // Clean the token from the URL bar without a page reload
  window.history.replaceState(
    null,
    "",
    window.location.pathname + window.location.search,
  );
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { refetchOnWindowFocus: false, retry: false, staleTime: Infinity },
  },
});

if (import.meta.env.DEV) {
  const { worker } = await import("./mocks/browser");
  worker.start({ onUnhandledRequest: "bypass" });
}

const container = document.getElementById("app");
// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
const root = createRoot(container!);
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <App />
        </ThemeProvider>
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
