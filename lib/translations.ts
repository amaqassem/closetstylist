'use client';

interface Translation {
    [key: string]: string;
}

export const translations = {
    ar: {
        home: 'الرئيسية',
        wardrobe: 'خزانتك',
        upload: 'رفع ملابسك',
        styleMe: '"نسّق لي"',
        analytics: 'الإحصائيات',
        login: 'تسجيل الدخول',
        logout: 'تسجيل الخروج',
        settings: 'الإعدادات',
        privacy: 'سياسة الخصوصية',
        myProfile: 'الملف الشخصي'
    },
    en: {
        home: 'Home',
        wardrobe: 'My Wardrobe',
        upload: 'Upload Clothes',
        styleMe: '"Style Me"',
        analytics: 'Analytics',
        login: 'Login',
        logout: 'Logout',
        settings: 'Settings',
        privacy: 'Privacy Policy',
        myProfile: 'My Profile'
    }
};

export function useLanguage() {
    return React.useContext(LanguageContext);
}
