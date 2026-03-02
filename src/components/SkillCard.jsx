import React from 'react';

const SkillCard = React.memo(({ name, icon }) => {
  return (
    <div className="group flex items-center gap-3 p-5 rounded-xl border border-white/[0.04] hover:bg-white/[0.02] transition-all duration-300 cursor-default">
      <div className="w-6 h-6 flex-shrink-0 flex items-center justify-center">
        <img 
          src={icon} 
          alt={name} 
          loading="lazy"
          className="w-full h-full object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 ease-out" 
        />
      </div>
      <span className="text-[13px] font-medium text-gray-400 group-hover:text-white transition-colors duration-300 truncate tracking-tight">
        {name}
      </span>
    </div>
  );
});

export default SkillCard;