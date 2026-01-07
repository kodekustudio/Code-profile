export default function Pricing() {
    const included = [
        "Desain UI/UX Modern",
        "Bantuan Copywriting",
        "Optimasi Kecepatan (Skor 90+)",
        "Hosting & Domain Gratis (1 Tahun)",
        "3 Kali Revisi",
        "Dukungan 30 Hari"
    ];

    return (
        <section className="w-full px-4 py-20 bg-[#f0f4f1] dark:bg-[#0c180f]">
            <div className="max-w-[1280px] mx-auto">
                <div className="bg-white dark:bg-[#1a2e20] rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100 dark:border-gray-800 flex flex-col md:flex-row gap-12 relative overflow-hidden">
                    {/* Decorative bg */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                    <div className="flex-1 flex flex-col justify-center gap-6 relative z-10">
                        <h2 className="text-3xl md:text-4xl font-black">Paket Lengkap Landing Page</h2>
                        <p className="text-gray-600 dark:text-gray-300">Dapatkan semua yang Anda butuhkan untuk mulai berjualan online. Tanpa biaya tersembunyi, hanya hasil.</p>
                        <div className="flex items-baseline gap-2 mt-2">
                            <span className="text-sm text-gray-500 font-medium uppercase tracking-wider">Mulai dari</span>
                            <span className="text-4xl md:text-5xl font-black text-primary">Rp 1.500k</span>
                        </div>
                        <div className="flex gap-4 mt-4">
                            <a
                                href="https://wa.me/6285755812348?text=Halo%20KodeKu,%20saya%20tertarik%20dengan%20paket%20All-in-One%20Landing%20Page.%20Bisa%20dibantu?"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="h-12 px-8 rounded-lg bg-primary hover:bg-green-400 text-[#111813] text-base font-bold transition-all shadow-lg hover:shadow-green-500/20 w-full sm:w-auto cursor-pointer flex items-center justify-center"
                            >
                                Pesan Sekarang
                            </a>
                            <button className="h-12 px-8 rounded-lg border-2 border-gray-200 dark:border-gray-700 hover:border-primary text-[#111813] dark:text-white text-base font-bold transition-all w-full sm:w-auto cursor-pointer">
                                Lihat Demo
                            </button>
                        </div>
                    </div>
                    <div className="flex-1 relative z-10">
                        <div className="bg-gray-50 dark:bg-black/20 rounded-2xl p-6 h-full">
                            <h3 className="font-bold text-lg mb-4">Yang Termasuk:</h3>
                            <ul className="space-y-4">
                                {included.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <span className="material-symbols-outlined text-primary shrink-0">check_circle</span>
                                        <span className="text-sm md:text-base">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
