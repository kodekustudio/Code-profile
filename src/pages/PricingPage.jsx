import { useState } from 'react';

export default function PricingPage() {
    const [billingCycle, setBillingCycle] = useState('monthly');

    return (
        <div className="w-full flex-grow flex flex-col items-center">
            {/* Hero Section */}
            <section className="w-full max-w-[1280px] px-4 sm:px-10 py-12 md:py-20">
                <div className="w-full rounded-2xl overflow-hidden relative min-h-[400px] flex flex-col items-center justify-center text-center p-8 bg-cover bg-center" style={{ backgroundImage: 'linear-gradient(rgba(17, 33, 21, 0.7), rgba(17, 33, 21, 0.8)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCViMCiIk57nuGH8oY973aOOQhkfJQuQ8gsp3De-OTav1g12k2vBOp7Ijn1C219nlfjiUMEI0uc1vxkkZPhwZGKnc9OyD6R7OjS2SRQvZy67JqJyZeGi4NKLd2jB6GSjnVnTyPNlKFG5j8PKyXdkB962_X9ixzciUQe2nro4aDy0XMUa_WqArlGykniv-VkuzWbDx5LId-kkQbnHhefKAzecMr97ZWyHsChJbCIOjav5gR454zGVhZfrovdvV1sSWZxzsyCqXtLEg")' }}>
                    <div className="max-w-3xl flex flex-col gap-6 relative z-10">
                        <h1 className="text-white text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight">
                            Harga Transparan untuk <br /> <span className="text-primary">Pertumbuhan Digital Anda</span>
                        </h1>
                        <p className="text-slate-200 text-base sm:text-lg max-w-2xl mx-auto">
                            Pilih paket yang sesuai dengan kebutuhan Anda. Baik Anda startup atau perusahaan besar, kami punya solusi untuk membantu Anda berkembang.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-4">
                            <div className="flex items-center justify-center bg-surface-light/10 dark:bg-surface-dark/40 backdrop-blur-sm rounded-full p-1 border border-white/20">
                                <button
                                    onClick={() => setBillingCycle('monthly')}
                                    className={`px-6 py-2 rounded-full text-sm font-bold shadow-sm transition-all ${billingCycle === 'monthly' ? 'bg-primary text-slate-900' : 'text-white hover:bg-white/10'}`}
                                >
                                    Bulanan
                                </button>
                                <button
                                    onClick={() => setBillingCycle('yearly')}
                                    className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${billingCycle === 'yearly' ? 'bg-primary text-slate-900' : 'text-white hover:bg-white/10'}`}
                                >
                                    Tahunan (Hemat 20%)
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing Cards */}
            <section className="w-full max-w-[1280px] px-4 sm:px-10 pb-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-start">

                    {/* Landing Page Package */}
                    <div className="flex flex-col gap-6 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-6 sm:p-8 hover:shadow-xl hover:border-primary/50 transition-all duration-300">
                        <div className="flex flex-col gap-2">
                            <h3 className="text-slate-900 dark:text-white text-xl font-bold">Landing Page</h3>
                            <p className="text-slate-500 dark:text-slate-400 text-sm">Sempurna untuk menampilkan satu produk atau portofolio pribadi.</p>
                            <div className="flex items-baseline gap-1 mt-4">
                                <span className="text-slate-900 dark:text-white text-4xl font-extrabold tracking-tight">Rp 799.000</span>
                                <span className="text-slate-500 dark:text-slate-400 text-base font-medium">/proyek</span>
                            </div>
                        </div>
                        <a
                            href="https://wa.me/6285755812348?text=Halo%20KodeKu,%20saya%20tertarik%20dengan%20paket%20Landing%20Page%20(Rp%20799.000).%20Bisa%20dibantu?"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full h-12 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700 text-sm font-bold transition-colors cursor-pointer flex items-center justify-center"
                        >
                            Pilih Starter
                        </a>
                        <div className="flex flex-col gap-3 pt-2 border-t border-border-light dark:border-border-dark">
                            {['Desain Satu Halaman', 'Layout Responsif', 'SEO Dasar', 'Form Kontak'].map(feature => (
                                <div key={feature} className="flex gap-3 text-sm text-slate-700 dark:text-slate-300">
                                    <span className="material-symbols-outlined text-primary shrink-0 text-[20px]">check_circle</span>
                                    {feature}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Personal Branding Package */}
                    <div className="flex flex-col gap-6 rounded-2xl border-2 border-primary bg-surface-light dark:bg-surface-dark p-6 sm:p-8 relative shadow-lg shadow-primary/10 scale-100 md:scale-105 z-10">
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-slate-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                            Paling Populer
                        </div>
                        <div className="flex flex-col gap-2">
                            <h3 className="text-slate-900 dark:text-white text-xl font-bold">Personal Branding</h3>
                            <p className="text-slate-500 dark:text-slate-400 text-sm">Ideal untuk konsultan, freelancer, dan kreator kecil.</p>
                            <div className="flex items-baseline gap-1 mt-4">
                                <span className="text-slate-900 dark:text-white text-4xl lg:text-5xl font-extrabold tracking-tight">Rp 1.200.000</span>
                                <span className="text-slate-500 dark:text-slate-400 text-base font-medium">/proyek</span>
                            </div>
                        </div>
                        <a
                            href="https://wa.me/6285755812348?text=Halo%20KodeKu,%20saya%20tertarik%20dengan%20paket%20Personal%20Branding%20(Rp%201.200.000).%20Bisa%20dibantu?"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full h-12 rounded-lg bg-primary text-slate-900 hover:bg-green-400 text-sm font-bold transition-colors shadow-md cursor-pointer flex items-center justify-center"
                        >
                            Pilih Pro
                        </a>
                        <div className="flex flex-col gap-3 pt-2 border-t border-border-light dark:border-border-dark">
                            {['Situs Multi-halaman (hingga 5)', 'Integrasi Blog', 'SEO Lanjutan', 'Form Kontak Kustom', 'Integrasi Media Sosial'].map(feature => (
                                <div key={feature} className="flex gap-3 text-sm text-slate-700 dark:text-slate-300">
                                    <span className="material-symbols-outlined text-primary shrink-0 text-[20px]">check_circle</span>
                                    {feature}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Company Profile Package */}
                    <div className="flex flex-col gap-6 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-6 sm:p-8 hover:shadow-xl hover:border-primary/50 transition-all duration-300">
                        <div className="flex flex-col gap-2">
                            <h3 className="text-slate-900 dark:text-white text-xl font-bold">Company Profile</h3>
                            <p className="text-slate-500 dark:text-slate-400 text-sm">Solusi lengkap untuk bisnis yang sedang berkembang.</p>
                            <div className="flex items-baseline gap-1 mt-4">
                                <span className="text-slate-900 dark:text-white text-4xl font-extrabold tracking-tight">Rp 1.900.000</span>
                                <span className="text-slate-500 dark:text-slate-400 text-base font-medium">/proyek</span>
                            </div>
                        </div>
                        <a
                            href="https://wa.me/6285755812348?text=Halo%20KodeKu,%20saya%20tertarik%20dengan%20paket%20Company%20Profile%20(Rp%201.900.000).%20Bisa%20dibantu?"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full h-12 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700 text-sm font-bold transition-colors cursor-pointer flex items-center justify-center"
                        >
                            Pilih Business
                        </a>
                        <div className="flex flex-col gap-3 pt-2 border-t border-border-light dark:border-border-dark">
                            {['Desain Lanjutan', 'Integrasi CMS', 'Setup Analytics', 'Dukungan Prioritas', 'Integrasi Newsletter', 'Setup Database'].map(feature => (
                                <div key={feature} className="flex gap-3 text-sm text-slate-700 dark:text-slate-300">
                                    <span className="material-symbols-outlined text-primary shrink-0 text-[20px]">check_circle</span>
                                    {feature}
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </section>

            {/* Bonus Section */}
            <section className="w-full bg-white dark:bg-surface-dark border-y border-border-light dark:border-border-dark py-16">
                <div className="max-w-[1280px] mx-auto px-4 sm:px-10">
                    <div className="flex flex-col gap-10">
                        <div className="flex flex-col gap-4 max-w-2xl">
                            <h2 className="text-slate-900 dark:text-white text-3xl font-extrabold tracking-tight">
                                Bonus Spesial
                            </h2>
                            <p className="text-slate-600 dark:text-slate-400 text-lg">
                                Setiap paket dilengkapi dengan benefit eksklusif untuk membantu Anda memulai dengan sempurna, sepenuhnya gratis.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[
                                { icon: 'public', title: 'Domain Gratis', desc: 'Dapatkan domain .com gratis untuk tahun pertama. Kami yang mengurus registrasi dan setup.' },
                                { icon: 'lock', title: 'SSL Gratis', desc: 'Amankan situs Anda dan bangun kepercayaan pengunjung dengan enkripsi SSL standar industri.' },
                                { icon: 'build', title: 'Maintenance 1 Bulan', desc: 'Kami menangani update, perbaikan bug, dan penyesuaian minor selama bulan pertama setelah peluncuran.' }
                            ].map((bonus, i) => (
                                <div key={i} className="flex flex-col gap-4 rounded-xl border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark p-6">
                                    <div className="size-12 rounded-lg bg-primary/20 flex items-center justify-center">
                                        <span className="material-symbols-outlined text-primary text-[28px]">{bonus.icon}</span>
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <h3 className="text-slate-900 dark:text-white text-lg font-bold">{bonus.title}</h3>
                                        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{bonus.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="w-full max-w-[960px] px-4 sm:px-10 py-16 md:py-24">
                <div className="flex flex-col items-center gap-10">
                    <div className="text-center space-y-3">
                        <h2 className="text-slate-900 dark:text-white text-3xl font-extrabold tracking-tight">Pertanyaan yang Sering Diajukan</h2>
                        <p className="text-slate-600 dark:text-slate-400">Semua yang perlu Anda ketahui tentang produk dan pembayaran.</p>
                    </div>
                    <div className="w-full flex flex-col gap-4">
                        {[
                            { q: 'Berapa lama proses pengerjaannya?', a: 'Waktu pengerjaan bervariasi tergantung paket. Landing page biasanya 3-5 hari, Personal Branding 1-2 minggu, dan Company Profile 2-4 minggu tergantung kompleksitas dan fitur yang dibutuhkan.' },
                            { q: 'Apakah saya memiliki source code?', a: 'Ya, tentu saja. Setelah proyek dibayar lunas, Anda memiliki 100% source code, aset desain, dan konten. Kami tidak mengunci Anda ke platform kami.' },
                            { q: 'Apakah hosting termasuk dalam harga?', a: 'Hosting tidak termasuk dalam harga pengembangan. Namun, kami dapat membantu Anda menyiapkan hosting dengan provider yang kami rekomendasikan atau deploy ke provider pilihan Anda.' },
                            { q: 'Bisakah saya upgrade paket nanti?', a: 'Ya! Kami membangun dengan skalabilitas. Anda bisa mulai dengan landing page dan upgrade ke situs multi-halaman atau menambah fitur CMS nanti. Anda hanya membayar selisih atau biaya upgrade kustom.' }
                        ].map((faq, i) => (
                            <details key={i} className="group bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl overflow-hidden transition-all duration-200">
                                <summary className="flex cursor-pointer items-center justify-between gap-6 p-6 select-none list-none">
                                    <h4 className="text-slate-900 dark:text-white text-base font-bold">{faq.q}</h4>
                                    <span className="material-symbols-outlined text-slate-500 group-open:rotate-180 transition-transform duration-300">expand_more</span>
                                </summary>
                                <div className="px-6 pb-6 text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                    {faq.a}
                                </div>
                            </details>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
