import React, {createContext, useContext, useState, useEffect} from "react";

const LanguageContext = createContext();

export const LanguageProvider = ({children}) => {
	const [language, setLanguage] = useState(
		localStorage.getItem("language") || "bn"
	);

	useEffect(() => {
		localStorage.setItem("language", language);
	}, [language]);

	// ✅ translate function
	const translate = (enText, bnText) => {
		return language === "en" ? enText : bnText;
	};

	return (
		<LanguageContext.Provider value={{language, setLanguage, translate}}>
			{children}
		</LanguageContext.Provider>
	);
};

export const useLanguage = () => {
	const context = useContext(LanguageContext);

	if (!context) {
		throw new Error("useLanguage must be used inside LanguageProvider");
	}

	return context;
};
