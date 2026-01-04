import React from "react";
import {Globe} from "lucide-react";
import { useLanguage } from "../Context/LanguageContext";


const LanguageToggle = () => {
	const {language, setLanguage} = useLanguage();

	const toggleLanguage = () => {
		setLanguage(language === "en" ? "bn" : "en");
	};

	return (
		<button
			onClick={toggleLanguage}
			className="
        flex items-center gap-1.5 px-3 py-1.5 h-9 rounded-full
        transition-all duration-300
        border border-green-500/30
        bg-green-50 hover:bg-green-100
        text-green-700 font-medium
      "
		>
			<Globe className="h-4 w-4" />
			<span>{language === "en" ? "বাংলা" : "English"}</span>
		</button>
	);
};

export default LanguageToggle;
