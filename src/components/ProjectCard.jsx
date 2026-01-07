export default function ProjectCard({ project }) {
    const handleClick = () => {
        if (project.link) {
            window.open(project.link, '_blank', 'noopener,noreferrer');
        }
    };

    return (
        <article onClick={handleClick} className="group flex flex-col gap-4 cursor-pointer">
            <div className="relative overflow-hidden rounded-2xl bg-gray-100 dark:bg-surface-dark aspect-[4/3] shadow-sm border border-[#e5eadd] dark:border-[#2a382e]">
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url('${project.image}')` }}
                ></div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                <div className="absolute top-4 right-4 bg-white/90 dark:bg-black/80 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
                    <span className={`size-2 rounded-full ${project.statusColor} animate-pulse`}></span>
                    <span className="text-xs font-bold text-[#111813] dark:text-white uppercase tracking-wider">{project.status}</span>
                </div>
                {/* Github Overlay Hint */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                    <div className="bg-white/90 dark:bg-black/80 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <span className="font-bold text-sm">View on GitHub</span>
                        <span className="material-symbols-outlined text-sm">open_in_new</span>
                    </div>
                </div>
            </div>
            <div className="flex flex-col gap-1">
                <div className="flex justify-between items-start">
                    <h3 className="text-xl font-bold text-[#111813] dark:text-white group-hover:text-primary transition-colors">{project.title}</h3>
                    <span className="material-symbols-outlined -rotate-45 text-gray-400 group-hover:text-primary transition-colors">arrow_forward</span>
                </div>
                <p className="text-sm font-medium text-[#63886c] dark:text-gray-400 mb-1">{project.type} • {project.category}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">{project.description}</p>
            </div>
        </article>
    );
}
