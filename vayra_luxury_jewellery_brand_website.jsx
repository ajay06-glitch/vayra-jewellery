// VERCEL READY – VAYRA LUXURY JEWELLERY WEBSITE
// ------------------------------------------------
// DEPLOYMENT GUIDE:
// 1. Download this project
// 2. Create a GitHub repository
// 3. Upload files to GitHub
// 4. Go to https://vercel.com
// 5. Import GitHub repository
// 6. Click Deploy
// 7. Connect custom domain like: www.vayrajewellery.com
//
// REQUIRED FILES:
// package.json
// next.config.js
// app/page.js
// app/globals.css
//
// PACKAGE.JSON
// ------------------------------------------------
// {
//   "name": "vayra-jewellery",
//   "version": "1.0.0",
//   "private": true,
//   "scripts": {
//     "dev": "next dev",
//     "build": "next build",
//     "start": "next start"
//   },
//   "dependencies": {
//     "next": "latest",
//     "react": "latest",
//     "react-dom": "latest"
//   }
// }
//
// NEXT.CONFIG.JS
// ------------------------------------------------
// const nextConfig = {
//   images: {
//     remotePatterns: [
//       {
//         protocol: 'https',
//         hostname: '**.unsplash.com'
//       }
//     ]
//   }
// }
//
// module.exports = nextConfig
//
// GLOBALS.CSS
// ------------------------------------------------
// body {
//   margin: 0;
//   padding: 0;
//   background: #f6f1ea;
//   font-family: serif;
// }
//
// * {
//   box-sizing: border-box;
// }
//
// ------------------------------------------------
// ------------------------------------------------
// HOW TO USE:
// 1. Create a Shopify store at https://shopify.com
// 2. Go to Online Store > Themes
// 3. Click Edit Code
// 4. Create a new custom section named: vayra-homepage.liquid
// 5. Paste this design into the Shopify section
// 6. Add products using Shopify admin panel
// 7. Customize text, images, and collections
// 8. Publish the theme
//
// INCLUDED SECTIONS:
// - Luxury Hero Banner
// - Featured Jewellery Collection
// - Brand Story
// - Product Showcase
// - Mobile Responsive Layout
// - Luxury Typography + Colors
//
// RECOMMENDED SHOPIFY APPS:
// - Judge.me (reviews)
// - Shopify Inbox (customer chat)
// - Instafeed (Instagram feed)
// - Shopify Email
//
// RECOMMENDED DOMAIN:
// www.vayrajewellery.com

export default function VayraWebsite() {
  const products = [
    {
      name: 'Ocean Flow Pendant',
      image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=1200&auto=format&fit=crop',
      desc: 'Inspired by flowing waves and crafted in textured 18KT gold.'
    },
    {
      name: 'Forest Leaf Earrings',
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1200&auto=format&fit=crop',
      desc: 'Minimal elegance with organic textures and diamond detailing.'
    },
    {
      name: 'Molten Ring',
      image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?q=80&w=1200&auto=format&fit=crop',
      desc: 'Raw luxury inspired by molten gold and natural forms.'
    }
  ];

  return (
    <div className="bg-[#f6f1ea] text-[#2b2118] min-h-screen font-serif">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1600&auto=format&fit=crop"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 text-center text-white px-6 max-w-3xl">
          <h1 className="text-6xl md:text-8xl tracking-[0.3em] font-light mb-6">
            VAYRA
          </h1>
          <p className="uppercase tracking-[0.4em] text-sm mb-8 opacity-80">
            Modern Luxury Jewellery
          </p>
          <p className="text-lg md:text-xl leading-relaxed mb-10 text-neutral-200">
            Inspired by nature. Crafted with textures. Designed for elegance.
          </p>

          <button className="px-8 py-4 border border-white hover:bg-white hover:text-black transition-all duration-300 tracking-widest text-sm uppercase">
            Explore Collection
          </button>
        </div>
      </section>

      {/* About */}
      <section className="py-24 px-6 md:px-16 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <img
            src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=1200&auto=format&fit=crop"
            className="rounded-3xl shadow-2xl object-cover h-[500px] w-full"
          />
        </div>

        <div>
          <p className="uppercase tracking-[0.4em] text-sm text-[#8c6a43] mb-4">
            Our Philosophy
          </p>

          <h2 className="text-5xl leading-tight mb-8 font-light">
            Textures That
            <br />
            Tell A Story
          </h2>

          <p className="text-lg leading-relaxed text-[#5f5246] mb-6">
            VAYRA blends modern minimalism with raw natural inspiration.
            Every piece is designed using organic textures inspired by
            mountains, waves, bark, lava, and earth.
          </p>

          <p className="text-lg leading-relaxed text-[#5f5246]">
            Crafted in 18KT gold with refined diamond accents, our jewellery
            celebrates timeless luxury made for modern lifestyles.
          </p>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-24 px-6 md:px-16 bg-[#efe7dd]">
        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.4em] text-sm text-[#8c6a43] mb-4">
            Signature Collection
          </p>

          <h2 className="text-5xl font-light">
            Elemental Textures
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {products.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-[2rem] overflow-hidden shadow-lg hover:-translate-y-2 transition-all duration-300"
            >
              <img
                src={item.image}
                className="h-[420px] w-full object-cover"
              />

              <div className="p-8">
                <h3 className="text-2xl mb-4">{item.name}</h3>
                <p className="text-[#6d6258] leading-relaxed mb-6">
                  {item.desc}
                </p>

                <button className="border border-[#2b2118] px-5 py-3 uppercase text-xs tracking-[0.3em] hover:bg-[#2b2118] hover:text-white transition-all duration-300">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Brand Values */}
      <section className="py-24 px-6 md:px-16">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-light mb-4">Why VAYRA</h2>
          <p className="text-[#6d6258] text-lg">
            A refined balance between craftsmanship and contemporary luxury.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 text-center">
          {[
            'Inspired by Nature',
            'Premium Craftsmanship',
            'Minimal Luxury',
            'Timeless Design'
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-[2rem] p-10 shadow-md"
            >
              <div className="text-4xl mb-6">✧</div>
              <h3 className="text-xl leading-relaxed">{item}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="bg-[#1d1712] text-white py-24 px-6 md:px-16 text-center">
        <p className="uppercase tracking-[0.4em] text-sm text-[#c9a97b] mb-4">
          Connect With Us
        </p>

        <h2 className="text-5xl font-light mb-8">
          Experience Modern Luxury
        </h2>

        <p className="max-w-2xl mx-auto text-neutral-300 leading-relaxed mb-10 text-lg">
          Discover handcrafted jewellery inspired by the textures of nature.
          Explore timeless pieces designed for modern elegance.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-sm tracking-widest uppercase">
          <span>Instagram: @vayra.jewellery</span>
          <span>Email: hello@vayra.com</span>
          <span>India</span>
        </div>
      </section>
    </div>
  );
}
