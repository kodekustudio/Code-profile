export default function Hero() {
    return (
        <section className="w-full px-4 py-12 md:py-20 flex justify-center bg-white dark:bg-background-dark">
            <div className="max-w-[1280px] w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                <div className="flex flex-col gap-6 order-2 md:order-1">
                    <div className="flex flex-col gap-4">
                        <span className="w-fit px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider border border-primary/20">
                            Best Seller Package
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight text-[#111813] dark:text-white">
                            High-Converting <span className="text-primary">Landing Pages</span> for Your Business
                        </h1>
                        <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-lg">
                            Fast, responsive, and SEO-optimized website development. Get your business online and start converting visitors into customers in under 3 days.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-4 mt-2">
                        <a
                            href="https://wa.me/6285755812348?text=Halo%20KodeKu,%20saya%20tertarik%20untuk%20memesan%20website.%20Bisa%20dibantu?"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="h-12 px-8 rounded-lg bg-primary hover:bg-green-400 text-[#111813] text-base font-bold transition-all shadow-lg hover:shadow-green-500/20 flex items-center gap-2 cursor-pointer"
                        >
                            <span>Pesan Sekarang</span>
                            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                        </a>
                        <a
                            href="https://wa.me/6285755812348?text=Halo%20KodeKu,%20saya%20ingin%20konsultasi%20gratis%20mengenai%20pembuatan%20website."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="h-12 px-8 rounded-lg bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 text-[#111813] dark:text-white text-base font-bold transition-all flex items-center gap-2 cursor-pointer border border-transparent dark:border-white/10"
                        >
                            <span className="material-symbols-outlined text-[20px] text-primary">chat</span>
                            <span>Konsultasi Gratis</span>
                        </a>
                    </div>

                </div>
                <div className="order-1 md:order-2 relative group">
                    <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full opacity-50 -z-10 group-hover:opacity-70 transition-opacity duration-700"></div>
                    <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 relative">
                        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuABNCQHlYoT5IlLLJ3-UaT-fwGFEhph-HEmdc0xmz709SiEzK5kHhp7gM-DZ_JXpOUImMF7-pIDUWXODqgKzZ02Z7UFdjPAll3T9PW-vxd0ty2gYCxykIfCKEefsWTUihdm5yXqoJhCjB-OlWL-tMSv9uYL8I1brJIPXblYk-e3R-wpyE7p9vQkGV5AUzEreYkOtdKc-q8Em61tQeAbBYB0_wH25eOZR33IHoYEvFg41AuFTrliunq7_rmKFDHjlsKsyhVcbJpG4w')" }}></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
