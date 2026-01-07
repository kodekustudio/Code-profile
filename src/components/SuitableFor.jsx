export default function SuitableFor() {
    const items = [
        { icon: "rocket_launch", text: "Peluncuran Produk" },
        { icon: "storefront", text: "UMKM / UKM" },
        { icon: "person", text: "Portofolio Pribadi" },
        { icon: "event", text: "Pendaftaran Event" },
        { icon: "campaign", text: "Kampanye Iklan" },
        { icon: "apartment", text: "Company Profile" }
    ];

    return (
        <section className="w-full px-4 py-16 bg-white dark:bg-background-dark">
            <div className="max-w-[1280px] mx-auto">
                <div className="flex flex-col md:flex-row gap-12 items-center">
                    <div className="flex-1 space-y-6">
                        <h2 className="text-3xl font-bold tracking-tight">Cocok Untuk Siapa?</h2>
                        <p className="text-gray-600 dark:text-gray-400 text-lg">Paket landing page kami dirancang fleksibel dan efektif untuk berbagai kebutuhan bisnis.</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {items.map((item, i) => (
                                <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-white/5">
                                    <span className="material-symbols-outlined text-primary">{item.icon}</span>
                                    <span className="font-medium">{item.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="flex-1 w-full flex justify-center">
                        <div className="relative w-full max-w-md aspect-square bg-gray-100 dark:bg-[#1a2e20] rounded-2xl p-8 flex items-center justify-center">
                            <div
                                className="absolute inset-0 opacity-10"
                                style={{ backgroundImage: "radial-gradient(#19e64d 1px, transparent 1px)", backgroundSize: "20px 20px" }}
                            ></div>
                            <img
                                className="relative z-10 w-full h-full object-cover rounded-xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500"
                                alt="Tim bekerja bersama"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7wshIExHDOJF461MG0sQUjxeQz_wLoaMsctNZHyZvSb-0bnDj-yu2_zBh6a_n6ocKiTd9sX_HPZpdJ6hagkUxYnSZW9Y9S5fxHto8P0qdw-kHX4tYsphNOIg1vimRMZiU8KNjkNoO8dXf1-IUGuzax6jNDvTMLoV_yK_6fLUz4MihGY19xp7Oj4_3YlR5kJitfhP7LdhTcMjTCAw56X8NdOMnK9pll0MvtTk4oHbL_u2p6u319FTtfQpxvLmwBPyXw6OeVV2v5w"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
