import React from 'react';

export default function Gallery() {
  const images = [
    { url: 'https://scontent-ams2-1.cdninstagram.com/v/t51.82787-15/541584421_18477385348076644_8171027775974682464_n.jpg?stp=dst-jpegr_e35_tt6&_nc_cat=105&ig_cache_key=MzcxMzY4ODA5NjQ4NDEwMDE3MA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkxNC5oZHIuQzMifQ%3D%3D&_nc_ohc=kK-BMXWZJPcQ7kNvwGD9W73&_nc_oc=AdlTwMGLhXXR3cnBqWzuD2fqrfL5D_gdtxpIQJnDznjBLZ1_Ah2k1crXv3qD1MX3CeYiju2ZNu7ItVclbQhTaZWj&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent-ams2-1.cdninstagram.com&_nc_gid=TI7I050iNSNXTTqfOPKGXw&_nc_ss=8&oh=00_AfwFK_c3hjlQ0N_Z5FWI4a-jforfOTRwDweBnjkwKm-OJA&oe=69B4D711', tall: true },
    { url: 'https://scontent-ams2-1.cdninstagram.com/v/t51.82787-15/520664723_18470174440076644_551608537447914056_n.jpg?stp=dst-jpegr_e35_tt6&_nc_cat=105&ig_cache_key=MzY4MzA4MzcyODY5NzU0MDAyOA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTg4OS5oZHIuQzMifQ%3D%3D&_nc_ohc=pPuZ08WE7w0Q7kNvwG3GAg_&_nc_oc=AdnVNHwqyb6_5H8d4g4-fIa5dS16s15WQBX57uEaot_YgRUWHcqQrgP-GF3XiO1-NGx_EHERcTHEEAfaipwKCzTD&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent-ams2-1.cdninstagram.com&_nc_gid=TI7I050iNSNXTTqfOPKGXw&_nc_ss=8&oh=00_Afyuhk85hsBDus_x-PgaQuTUsnx4r1Zsle8F_DT-gT03tg&oe=69B4D0BF', tall: false },
    { url: 'https://scontent-ams2-1.cdninstagram.com/v/t51.75761-15/497764885_18458376106076644_4772177785704210595_n.jpg?stp=dst-jpegr_e35_tt6&_nc_cat=110&ig_cache_key=MzYzMTQwMTcyMjc3MTYzMzgzMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTgwMC5oZHIuQzMifQ%3D%3D&_nc_ohc=2sai4nliF2AQ7kNvwEyWl9q&_nc_oc=AdmMcRNUDZ9rVYmeYExsOsob9pp16jz_VnJCImzywDCbrZWBzXnNCNK7n567G3HGtpQ7G9wWOT_FTJcCOrNH4UKr&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent-ams2-1.cdninstagram.com&_nc_gid=TI7I050iNSNXTTqfOPKGXw&_nc_ss=8&oh=00_AfxQIQnkV2j7-3W-U_hoG58Xj06nfkUMON7I3UeIEi7lgw&oe=69B4AE7F', tall: false },
    { url: 'https://scontent-ams2-1.cdninstagram.com/v/t51.75761-15/491440902_18456774151076644_3784214119713302931_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=102&ig_cache_key=MzYyNDI3MDI5MDg5ODk4NzM0Ng%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTgwMC5zZHIuQzMifQ%3D%3D&_nc_ohc=2avGDvaK99gQ7kNvwHohnwT&_nc_oc=Adm20xRrLt33rk3MjAKLX9yqPU-Ryb4eF2KdXRN9pWcD3wOMLAzMjJRkLrwh-siYPLQ5zdcX-wH7PgBw0kgL1Tfo&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent-ams2-1.cdninstagram.com&_nc_gid=L0iecMl1ozTmNbKSqLC-Dg&_nc_ss=8&oh=00_AfwycN5BAIP_s20OweToc5Pf7X2hngRvkMuA-emunuN7NQ&oe=69B4B63D', tall: true },
    { url: 'https://scontent-ams2-1.cdninstagram.com/v/t51.75761-15/474743582_18443968942076644_5926766978055131186_n.jpg?stp=dst-jpegr_e35_tt6&_nc_cat=105&ig_cache_key=MzU3MzA3NTc4MTYzNzMxMDcwNg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTgwMC5oZHIuQzMifQ%3D%3D&_nc_ohc=vY41EELxVmoQ7kNvwFtFOvm&_nc_oc=AdlXyqfDxpMyaivdzU_B9ngBANtpqlybKBcuK6UDoKoAGdHsaXVx3apEv8O3uCw19MiVsTLCyYWSbS2N0bQ8bLVR&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent-ams2-1.cdninstagram.com&_nc_gid=L0iecMl1ozTmNbKSqLC-Dg&_nc_ss=8&oh=00_Afw3FRqFvJehDJrSeSHsNqoaTz-5o_pFGOv3pbhZrWiKtw&oe=69B4A331', tall: true },
    { url: 'https://scontent-ams2-1.cdninstagram.com/v/t51.75761-15/465539920_18427005349076644_4979427550968276361_n.jpg?stp=dst-jpegr_e35_tt6&_nc_cat=107&ig_cache_key=MzQ5OTI5MzczODg4NTc4NzIzMw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTgwMC5oZHIuQzMifQ%3D%3D&_nc_ohc=tLzAIZW_QAsQ7kNvwFOX2l1&_nc_oc=AdmE0z_vqnSLpkmdya9Ri_ax2TzsADAxx3kVhrVQcfWM4zDhPj_IlAQRWlDRKqQgp6ER2wqUlu6RTFPPU4t3rAqL&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent-ams2-1.cdninstagram.com&_nc_gid=rvKjNmaS78jrF00QiyllkQ&_nc_ss=8&oh=00_AfxX6vo2g1e8HiXeXvQwkCr--LuviyrtyG-0RoKvG9lifg&oe=69B4D6D3', tall: false },
  ];

  const leftCol = images.filter((_, i) => i % 2 === 0);
  const rightCol = images.filter((_, i) => i % 2 !== 0);

  return (
    <section className="py-32 md:py-48 px-6 bg-stone-950 border-t border-stone-900" id="gallery">
      <div className="max-w-[1400px] mx-auto">
        
        <div className="flex flex-col md:flex-row justify-between md:items-end mb-24 md:mb-40 gap-10">
          <div>
            <div className="text-korored text-[10px] md:text-xs tracking-[0.2em] uppercase mb-10 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-korored"></span>
              Selected Archives
            </div>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-light text-white tracking-tighter mb-6">
              Proof of <span className="font-semibold italic text-stone-300">Craft</span>
            </h2>
            <p className="text-stone-400 font-light text-lg md:text-xl max-w-xl text-balance">
              We judge our work not just when it leaves the studio, but how it looks years later. Strong lines, proper depth, and contrast that holds.
            </p>
          </div>
          <a href="https://www.instagram.com/koro.tattooart/" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-6 text-stone-400 hover:text-white transition-colors text-[10px] md:text-xs font-semibold tracking-[0.2em] uppercase pb-3 border-b border-stone-800 hover:border-white w-fit">
            <span>View Full Portfolio</span>
            <span className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300">↗</span>
          </a>
        </div>

        <div className="flex flex-col md:flex-row gap-8 md:gap-16 lg:gap-24">
          <div className="flex-1 flex flex-col gap-8 md:gap-16 lg:gap-24">
            {leftCol.map((img, idx) => (
              <div key={`left-${idx}`} className={`relative group overflow-hidden ${img.tall ? 'aspect-[3/4] md:aspect-[2/3]' : 'aspect-square md:aspect-[4/3]'} bg-stone-900`}>
                <div 
                    className="absolute inset-0 bg-cover bg-center opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-[1.5s] ease-[cubic-bezier(0.19,1,0.22,1)]"
                    style={{ backgroundImage: `url("${img.url}")` }}
                ></div>
                <div className="absolute inset-x-0 bottom-0 p-8 md:p-12 bg-gradient-to-t from-stone-950 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 translate-y-4 group-hover:translate-y-0 text-right">
                    <span className="text-white text-[10px] md:text-xs tracking-widest uppercase font-semibold border-b border-white pb-1">View Project</span>
                </div>
              </div>
            ))}
          </div>
          <div className="flex-1 flex flex-col gap-8 md:gap-16 lg:gap-24 md:mt-32">
            {rightCol.map((img, idx) => (
              <div key={`right-${idx}`} className={`relative group overflow-hidden ${img.tall ? 'aspect-[3/4] md:aspect-[2/3]' : 'aspect-square md:aspect-[4/3]'} bg-stone-900`}>
                <div 
                    className="absolute inset-0 bg-cover bg-center opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-[1.5s] ease-[cubic-bezier(0.19,1,0.22,1)]"
                    style={{ backgroundImage: `url("${img.url}")` }}
                ></div>
                <div className="absolute inset-x-0 bottom-0 p-8 md:p-12 bg-gradient-to-t from-stone-950 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 translate-y-4 group-hover:translate-y-0 text-right">
                    <span className="text-white text-[10px] md:text-xs tracking-widest uppercase font-semibold border-b border-white pb-1">View Project</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
