export default function FAQ() {
    return (
        <section className="w-full px-4 py-16 bg-white dark:bg-background-dark">
            <div className="max-w-[800px] mx-auto">
                <h2 className="text-3xl font-bold tracking-tight text-center mb-10">Pertanyaan yang Sering Ditanyakan</h2>
                <div className="space-y-4">
                    <details className="group bg-gray-50 dark:bg-[#1a2e20] rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800">
                        <summary className="flex justify-between items-center p-5 cursor-pointer list-none">
                            <span className="font-bold text-lg">Berapa lama proses pengerjaannya?</span>
                            <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                        </summary>
                        <div className="px-5 pb-5 text-gray-600 dark:text-gray-400 leading-relaxed">
                            Biasanya, landing page standar selesai dalam 3-5 hari kerja setelah kami menerima semua materi yang diperlukan (teks, gambar, panduan branding).
                        </div>
                    </details>
                    <details className="group bg-gray-50 dark:bg-[#1a2e20] rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800">
                        <summary className="flex justify-between items-center p-5 cursor-pointer list-none">
                            <span className="font-bold text-lg">Apakah saya perlu bayar hosting bulanan?</span>
                            <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                        </summary>
                        <div className="px-5 pb-5 text-gray-600 dark:text-gray-400 leading-relaxed">
                            Tidak! Hosting dan domain tahun pertama sudah termasuk dalam harga paket. Anda hanya perlu memperpanjang secara tahunan mulai tahun kedua.
                        </div>
                    </details>
                    <details className="group bg-gray-50 dark:bg-[#1a2e20] rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800">
                        <summary className="flex justify-between items-center p-5 cursor-pointer list-none">
                            <span className="font-bold text-lg">Bisakah saya edit konten sendiri nanti?</span>
                            <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                        </summary>
                        <div className="px-5 pb-5 text-gray-600 dark:text-gray-400 leading-relaxed">
                            Ya, kami membangun landing page menggunakan platform CMS yang mudah digunakan (seperti WordPress) atau menyediakan akses untuk mengedit teks dan gambar dengan mudah.
                        </div>
                    </details>
                </div>
            </div>
        </section>
    );
}
