// Developed by Pandurang
const translations = {
 
    en: {
        search: "Search here...",
        home: "Home",
        menu: "Menu",
        plans: "Plans",
        feedback: "Feedback",
        login: "Login"
    },
 
    mr: {
        search: "येथे शोधा...",
        home: "मुख्यपृष्ठ",
        menu: "मेनू",
        plans: "प्लॅन्स",
        feedback: "अभिप्राय",
        login: "लॉगिन"
    },
 
    hi: {
        search: "यहाँ खोजें...",
        home: "होम",
        menu: "मेन्यू",
        plans: "प्लान",
        feedback: "प्रतिक्रिया",
        login: "लॉगिन"
    }
 
};
 
 
// Get Language Dropdown
 
const languageSelect = document.getElementById("languageSelect");
 
 
// Language Change Function
 
function changeLanguage(language) {
 
    const selectedTranslations = translations[language];
 
    // Change HTML Language
 
    document.documentElement.lang = language;
 
 
    // Change Text Content
 
    document.querySelectorAll("[data-i18n]").forEach(element => {
 
        const key = element.getAttribute("data-i18n");
 
        element.textContent = selectedTranslations[key];
 
    });
 
 
    // Change Placeholder
 
    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
 
        const key = element.getAttribute("data-i18n-placeholder");
 
        element.placeholder = selectedTranslations[key];
 
    });
 
}
 
 
// Dropdown Event
 
languageSelect.addEventListener("change", function() {
 
    changeLanguage(this.value);
 
});
 
 
// Default Language
 
changeLanguage("en");
 