export const Footer = () => {
    return (
        <footer className="bg-slate-900 text-white py-12 mt-auto border-t border-slate-800">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
                    <div className="text-center md:text-right">
                        <h3 className="font-bold text-xl mb-2">المركز الإعلامي</h3>
                        <p className="text-slate-400 max-w-sm">
                            المنبر الرسمي لأخبار وفعاليات شركة مياه الشرب والصرف الصحى بأسيوط والوادى الجديد
                        </p>
                    </div>


                </div>

                <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
                    <p>
                        جميع الحقوق محفوظة &copy; {new Date().getFullYear()} شركة مياه الشرب والصرف الصحى بأسيوط والوادى الجديد
                    </p>
                </div>
            </div>
        </footer>
    );
};
