import ProjectCard from '../components/ProjectCard';

export default function Portfolio() {
    const projects = [
        {
            title: "Portofolio Company",
            type: "Aplikasi Web",
            category: "SaaS / Starter",
            description: "Landing page modern dengan Next.js 15, Clerk, dan Supabase.",
            image: "/projects/portofolio-company-mockup.png",
            status: "Dalam Proses",
            statusColor: "bg-amber-500",
            link: "https://github.com/Ayadewa07/Portofolio-Company"
        },
        {
            title: "Company Profile Agency",
            type: "Company Profile",
            category: "Agensi",
            description: "Website company profile profesional dengan React dan Vite.",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAvZs6lQxJDNmK_61QYwwMKkA9grciP-gJ1rMtT4XnVHru6geTFv8dWfJ-M6fHPYRl-KkUcgv3pBlCRvAuud7JcpeRT9NXJ_jgJe1tfnIMQgi-oLV7gbK7mgV1xFpfhEsnoaSnnuEtta8A0DKtwLIoFEhso4O2SpVUy5TBSHbRKdG64LZjNPgygfKnLwRciMs6Z5oiTS3uleLe85Q12nImrzKcwVxWIeersPXMWr6oVQp57-Fb2Na8h1Mf3PsryBdT3-SgaxOujXg",
            status: "Live",
            statusColor: "bg-primary",
            link: "https://github.com/Ayadewa07/Company-profile"
        },
        {
            title: "Web Profile",
            type: "Personal Branding",
            category: "Portofolio",
            description: "Website portofolio pribadi dengan Next.js App Router.",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCOVBD3_u59L7KhUEQ3Jc8gMsHv_FBKO_vbQkeZm5AWrwSyXBv2_VNsea47bjwnoxXe4jFlc9LzaCkuaBLogUE0Fkq5fvG7KYrgCSh469WDxnluKzD8BPik2xW29thlqx_5SmV5KMz6zn_uuYByhMJ8rmA-21ZJggFD-VxWXL6dP_DxFijB5jncaLx4jnv5e5bfyMG4bJ_1ikYq_KPoCV15MCQ74CqZfE8oxrfgCVKdk2bV5ipfoPBX2qvU853wBL0zma1NxbYlpg",
            status: "Konsep",
            statusColor: "bg-purple-500",
            link: "https://github.com/Ayadewa07/web-profile"
        },
        {
            title: "AI Chatbot Service",
            type: "Aplikasi Web",
            category: "AI / Support",
            description: "Proyek integrasi chatbot layanan pelanggan.",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfSvRlDme1_88j1A7E0WNsgYfkTeOGYeh7eHBSX_cIT0lbYpWY8srXzNSjteVL7iGXZQbUT-9BSkAUEpYDO9mRQRRovSncuTYjBEvHqVFOw38dvjr6M6uQDO6HFByWDJQb6n1J7SiD_CyaD7cA3PXrDepnA7MxKnKj8K8N6mXfSxcWFoNGjIdsvYfW-0L1MqyBrZrOFECGuim-XAaUTHGaqgC3ikLpTuORE2Mh-h1MDWo-C6OZO_1lT7Jfzce_H8hRElgcKrFoVA",
            status: "Konsep",
            statusColor: "bg-purple-500",
            link: "https://github.com/Ayadewa07/chatbot-customer-sevice"
        }
    ];

    return (
        <div className="w-full flex-grow flex flex-col items-center">
            <div className="w-full max-w-[1280px] px-6 lg:px-10 py-12 lg:py-20 flex flex-col gap-10">

                {/* Page Heading */}
                <div className="flex flex-col gap-6 max-w-3xl">
                    <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#e5eadd] dark:border-[#2a382e] bg-surface-light dark:bg-surface-dark px-3 py-1 shadow-sm">
                        <span className="flex size-2 rounded-full bg-primary animate-pulse"></span>
                        <span className="text-xs font-bold uppercase tracking-wide text-[#63886c] dark:text-gray-400">Karya Pilihan</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight text-[#111813] dark:text-white">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-600">Karya Pilihan</span> Kami
                    </h2>
                    <p className="text-lg text-[#63886c] dark:text-gray-300 max-w-2xl leading-relaxed">
                        Jelajahi proyek pengembangan web terbaru kami yang dirancang untuk membantu bisnis berkembang dan membangun kehadiran digital yang kuat.
                    </p>
                </div>


                {/* Project Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-12">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} />
                    ))}
                </div>
            </div>
        </div>
    );
}
