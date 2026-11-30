import Dashboard from "./pages/Dashboard/Dashboard";
import { HashRouter, Routes, Route } from "react-router-dom";
import { routePath } from "./routes/routePath";
import PrivateRoutes from "./routes/PrivateRoutes";
import CommonOutlet from "./routes/CommonOutlet";
import Login from "./pages/Login/Login";

export default function App() {
  // Browser fallback
  // if (!window.api) {
  //   return (
  //     <div style={{ padding: 20 }}>
  //       <h2>Desktop App Required</h2>
  //       <p>Please run this application using the Electron desktop app.</p>
  //     </div>
  //   );
  // }

  return (
    <HashRouter>
      <Routes>
        <Route path={routePath.login} element={<Login />} />
        <Route
          element={
            <PrivateRoutes>
              <CommonOutlet />
            </PrivateRoutes>
          }
        >
          <Route path={routePath.dashboard} element={<Dashboard />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
