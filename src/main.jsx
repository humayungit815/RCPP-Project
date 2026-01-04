import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import "./index.css";
import router from "./route/Route.jsx";
import {RouterProvider} from "react-router";
import {LanguageProvider} from "./components/Context/LanguageContext.jsx";

createRoot(document.getElementById("root")).render(
	<StrictMode>
		<LanguageProvider>
			<RouterProvider router={router} />
		</LanguageProvider>
	</StrictMode>
);
