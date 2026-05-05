"use client";
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { ImageIcon } from "lucide-react";

const CATEGORIES = ["All", "Outreach", "Events", "Relief Operations"];

const galleryImages = [
  {
    id: 1,
    src: "https://scontent.fmnl35-1.fna.fbcdn.net/v/t39.30808-6/486364933_1056594339848758_3569675462561350471_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeHvryp3sikCfLayo3mhL9_KtDpNUQHqdGO0Ok1RAep0YzMDxxPTDPQc0-EIlc-UinI6Dc0RZSc9ERE1VlBO4WyQ&_nc_ohc=hNIDTCVFJ-8Q7kNvwENuW8H&_nc_oc=AdqKSdglFGEDhW1KNzE2ZDigjVZK4uLXLyJ2Llbyq0a024d-0ZE9KLJKn3q7SWkEkHA&_nc_zt=23&_nc_ht=scontent.fmnl35-1.fna&_nc_gid=PaRdZrCyrFUWA6QBeyaOeQ&_nc_ss=7b2a8&oh=00_Af5rzYLCHNHd-RFheUHOXCc70pi6uSOU2MA0xuIlTdoqnw&oe=69FF553E",
    alt: "Community Outreach Program",
    category: "Outreach",
  },
  {
    id: 2,
    src: "https://scontent.fmnl35-1.fna.fbcdn.net/v/t39.30808-6/485657423_1056594363182089_813654106363004103_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeFvR2CYPQiUaC4FnSUdD8srCdHxh7ZpC_AJ0fGHtmkL8HbLHW3wScNq5uRTf1xWDFnKRC6zsNTr8p0_vzfoo-Ss&_nc_ohc=zzkXs355AW0Q7kNvwFS0HES&_nc_oc=Adoie6M7dJgouEeh4LAUe3hh056KjUk1XHRGrog-TBmGxNpIE4SLQGlVzqVaqg1xzm8&_nc_zt=23&_nc_ht=scontent.fmnl35-1.fna&_nc_gid=J-7XFJjZ7v91DbDRm0SAbg&_nc_ss=7b2a8&oh=00_Af66IkO-DfT8i3IsERrhB_Uh6_zPQ3YZwyFPkhhPl6VaCw&oe=69FF4982",
    alt: "Relief Operations Distribution",
    category: "Relief Operations",
  },
  {
    id: 3,
    src: "https://scontent.fmnl35-1.fna.fbcdn.net/v/t39.30808-6/486126639_1056594329848759_2653828010729783231_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeEB_LqZSz1p17bUhGsKOPxfib5CWGoU5uWJvkJYahTm5XJ0Awwm2QlZII5Xpp2vcx795YVvI9jpkiWjnyo_ZwW_&_nc_ohc=iFwbO9QBGwMQ7kNvwFXHEZk&_nc_oc=AdrhbOdIpS8F0SLnkUPiVhlsQQqdn8L5H1ssEd6SDjW-fxd77mxz7N0SpU1xLsDly4U&_nc_zt=23&_nc_ht=scontent.fmnl35-1.fna&_nc_gid=xlRA9sclMebIJVRAWJzV4Q&_nc_ss=7b2a8&oh=00_Af4yCYcggEg4oxuIluZ7WjQr7SkWs8vCwSb6YPDom50WrA&oe=69FF3AAA",
    alt: "Annual Charity Event",
    category: "Events",
  },
  {
    id: 4,
    src: "https://scontent.fmnl35-1.fna.fbcdn.net/v/t39.30808-6/474837572_919950333618423_4552134565587389896_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeFjXzjkHTj0wBIDNcrB8WlZjuNQZEZy22WO41BkRnLbZQiSWIXlokGGASCTeRy4FaMwr-hHwti3P7uFywmJzhj2&_nc_ohc=g6A46KEnE48Q7kNvwEuDnV4&_nc_oc=Adoz-n1-Npa22soPqFfXGcxhDI78Sc90QnRI6GzUzy9GQg2uak5975fgzTP3Rew1HqA&_nc_zt=23&_nc_ht=scontent.fmnl35-1.fna&_nc_gid=NwartSz5yxggxgtRSM85xg&_nc_ss=7b2a8&oh=00_Af5KRZmXqfrUenO6e3HnBFwzROK6zrbtKym6HiIYgPwImA&oe=69FF6159",
    alt: "Educational Support Program",
    category: "Outreach",
  },
  {
    id: 5,
    src: "https://scontent.fmnl35-1.fna.fbcdn.net/v/t39.30808-6/485696013_1056594399848752_5763080943332248273_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeG0-pzr_vZHYs_QWspG-AeYcU-e0wbtlh9xT57TBu2WHz17gG2I1iIxFpa0KQuVNxxGF4gTi_mPxB7rHVB3ip4J&_nc_ohc=rMhDDbqt3oIQ7kNvwFyg7VO&_nc_oc=AdrdVwkQ65S4URyZV4TusNk89Uer-RLHMBfBvb86RlsFCWuShrJJzFGxnVsOp6Cr4_Y&_nc_zt=23&_nc_ht=scontent.fmnl35-1.fna&_nc_gid=vJfYpdHH-qjkFrntB04HaQ&_nc_ss=7b2a8&oh=00_Af5AHjtJ0N_n8b8xhddJZw8e1rP_LhZdouJK2S0IBPNY6w&oe=69FF4E6A",
    alt: "Disaster Relief Mission",
    category: "Relief Operations",
  },
  {
    id: 6,
    src: "https://scontent.fmnl35-1.fna.fbcdn.net/v/t39.30808-6/481422963_1041928924648633_3980564005630190439_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeFNu-auzgU8rAwX0QlvbPKHzCwDH-cDx8DMLAMf5wPHwCyijQmAjoJlPHIlW7GCWf5123vDTPzFSVS4Tj-_H6q8&_nc_ohc=avJ7wgQjhd4Q7kNvwF_fVil&_nc_oc=AdqHyy4ZTWhKJAA1pasDfwdhuzbUCMhBxvuskzvsOWgKvfAWBh0K5NmF8aFTF2h-GFg&_nc_zt=23&_nc_ht=scontent.fmnl35-1.fna&_nc_gid=oJNUrfwprzQ_0JcU065FVw&_nc_ss=7b2a8&oh=00_Af5S47Bk2XWlVC6QdQZAW63Fjxke1WwNThiYW4bZs_IETQ&oe=69FF3284",
    alt: "Community Gathering",
    category: "Events",
  },
  {
    id: 7,
    src: "https://scontent.fmnl35-1.fna.fbcdn.net/v/t39.30808-6/531964477_1206423971524888_8295132412263243074_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=dd6889&_nc_eui2=AeGL7ivTQgG6ZgJ9I-gzbwKk8XgXJGltczDxeBckaW1zMEBlRu64x3qWg5e036llG2IPBDYlpzuflqhM0RppFkMB&_nc_ohc=H-o1RbvKc8wQ7kNvwHHN_KO&_nc_oc=AdqMlE_TUr0VqxKq15krvf6Lydxu5ehw6eFeJbnHSVO6IgEhlW_q9YORHAV9JQlUO9I&_nc_zt=23&_nc_ht=scontent.fmnl35-1.fna&_nc_gid=kwPsd3UCpFOvAO4Zmu11Ug&_nc_ss=7b2a8&oh=00_Af7452xvnogc1s8v9w0XZjt6euplnRLbjAhpnexDtXAbMA&oe=69FF4391",
    alt: "Youth Empowerment Workshop",
    category: "Outreach",
  },
  {
    id: 8,
    src: "https://icare.org.ph/wp-content/uploads/2020/04/fed-4.jpg",
    alt: "Feeding Program",
    category: "Relief Operations",
  },
  {
    id: 9,
    src: "https://icare.org.ph/wp-content/uploads/2020/04/ltr-9.jpg",
    alt: "Livelihood Training",
    category: "Events",
  },
  {
    id: 10,
    src: "https://icare.org.ph/wp-content/uploads/2020/04/jap-6.jpg",
    alt: "Prison Ministry Visit",
    category: "Outreach",
  },
  {
    id: 11,
    src: "https://icare.org.ph/wp-content/uploads/2020/04/memi-12.jpg",
    alt: "Medical Mission",
    category: "Relief Operations",
  },
  {
    id: 12,
    src: "https://icare.org.ph/wp-content/uploads/2020/04/reop-5.jpg",
    alt: "Fundraising Gala",
    category: "Events",
  },
];

export default function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  const filtered =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const lightboxSlides = filtered.map((img) => ({ src: img.src }));

  return (
    <div>
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 justify-center mb-8">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
              activeCategory === cat
                ? "bg-blue-900 text-white shadow-md"
                : "bg-white text-gray-600 hover:bg-blue-50 border border-gray-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-24">
          <ImageIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 font-medium">
            No images in this category yet.
          </p>
          <p className="text-gray-400 text-sm mt-1">Check back soon!</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {filtered.map((image, index) => (
            <button
              key={image.id}
              onClick={() => setLightboxIndex(index)}
              className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-blue-900/0 group-hover:bg-blue-900/55 transition-colors duration-300 flex items-end">
                <div className="w-full p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white text-xs font-semibold text-left truncate">
                    {image.alt}
                  </p>
                  <span className="text-amber-400 text-xs">
                    {image.category}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      <Lightbox
        open={lightboxIndex >= 0}
        close={() => setLightboxIndex(-1)}
        index={lightboxIndex}
        slides={lightboxSlides}
      />
    </div>
  );
}
