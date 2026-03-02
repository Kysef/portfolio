import Banner1 from "../assets/banner1.jpg"
import Banner2 from "../assets/nanami.webp"
import { Github } from "lucide-react";

function Projects({ accentColor }) {
  return (
    <section className="py-20 px-4 md:px-20 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-12 px-2">
        <h2 className="text-3xl font-mono flex items-center gap-3 text-slate-300">

          <span style={{ color: accentColor }}>☆</span> 
          Featured Projects

        </h2>
        <a 
          href="#" style={{ color: accentColor, borderColor: `${accentColor}80` }} 
          className="hover:opacity-80 transition-opacity flex items-center gap-1 border-b border-dashed pb-1 text-sm"
        >View all <span className="text-lg">→</span>
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Project Card 1 */}
        <div className="bg-[#1e2536] rounded-md overflow-hidden hover:border-slate-900 transition-all group">
          <div className="bg-[#2d3748] h-64 overflow-hidden">
            <img 
              src={Banner1} alt="Project One" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"/>
          </div>

          <div className="p-6 ">

            <h3 className="text-xl font-bold mb-3" style={{ color: accentColor }}>Iyora</h3>
            <p className="text-slate-400 text-sm mb-4 leading-relaxed">
              A web application for browsing and buying clothes online, with product listings, a shopping cart, and checkout functionality
            </p>
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="px-3 py-1 bg-slate-800 text-blue-400 text-xs rounded-md">React</span>
              <span className="px-3 py-1 bg-slate-800 text-blue-300 text-xs rounded-md">Tailwind</span>
              <span className="px-3 py-1 bg-slate-800 text-gray-200 text-xs rounded-md">Express.js</span>
              <span className="px-3 py-1 bg-slate-800 text-green-400 text-xs rounded-md">Node.js</span>
              <span className="px-3 py-1 bg-slate-800 text-green-200 text-xs rounded-md">MongoDB</span>
            </div>

            <div className="flex gap-2 hover:bg-rose-400/30 w-fit p-2 rounded-xl duration-300">
              <Github size="20"/>
              <a href="#" className="text-sm">Source </a>
            </div>
            
          </div>
        </div>

        {/* Project Card 2 */}
        <div className="bg-[#1e2536] rounded-md overflow-hidden transition-all group">
          <div className="bg-[#2d3748] h-64 overflow-hidden">
            <img src={Banner2} alt="Project Two" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"/>
          </div>

          <div className="p-6">
            {/* Apply color to the Project Title */}
            <h3 className="text-xl font-bold mb-3" style={{ color: accentColor }}>jjk</h3>
            <p className="text-slate-400 text-sm mb-4 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.nam veritatis saepe accusamus vero sapiente, perferendis nostrum!.
            </p>
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="px-3 py-1 bg-slate-800 text-green-300 text-xs rounded-md">Node.js</span>
              <span className="px-3 py-1 bg-slate-800 text-purple-300 text-xs rounded-md">MongoDB</span>
            </div>

            <div className="flex gap-2 hover:bg-rose-400/30 w-fit p-2 rounded-xl duration-300">
              <Github size="20"/>
              <a href="#" className="text-sm">Source </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Projects;