export default function Features() {
    const features = [
        {
            icon: "smartphone",
            title: "Responsif di Semua Perangkat",
            desc: "Website Anda akan terlihat sempurna di smartphone, tablet, dan desktop secara otomatis."
        },
        {
            icon: "search",
            title: "Ramah SEO",
            desc: "Dibangun dengan struktur kode yang bersih untuk membantu website Anda tampil lebih baik di Google."
        },
        {
            icon: "bolt",
            title: "Loading Cepat",
            desc: "Aset dan caching yang dioptimasi memastikan pengunjung tidak perlu menunggu lama."
        },
        {
            icon: "chat",
            title: "Integrasi WhatsApp",
            desc: "Tombol chat mengambang untuk memudahkan pelanggan menghubungi Anda langsung via WhatsApp."
        },
        {
            icon: "language",
            title: "Domain Gratis",
            desc: "Termasuk domain .com atau .id gratis selama 1 tahun untuk brand Anda."
        },
        {
            icon: "bar_chart",
            title: "Siap Analytics",
            desc: "Sudah terintegrasi dengan Google Analytics untuk melacak pengunjung dan performa website."
        }
    ];

    return (
        <section className="w-full px-4 py-16 bg-background-light dark:bg-[#0c180f]">
            <div className="max-w-[1280px] mx-auto flex flex-col gap-10">
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="text-3xl font-bold tracking-tight mb-4">Fitur Unggulan</h2>
                    <p className="text-gray-600 dark:text-gray-400">Semua yang Anda butuhkan untuk membangun kehadiran online profesional, tersedia dalam satu paket sederhana.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, i) => (
                        <div key={i} className="p-6 rounded-xl bg-white dark:bg-[#1a2e20] border border-gray-100 dark:border-gray-800 hover:border-primary/50 transition-colors shadow-sm group">
                            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-[#111813] transition-colors">
                                <span className="material-symbols-outlined text-3xl">{feature.icon}</span>
                            </div>
                            <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
