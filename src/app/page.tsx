import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { FeaturedCategories } from "@/components/home/FeaturedCategories";
import { SummerCarousel } from "@/components/home/SummerCarousel";
import { BestSellers } from "@/components/home/BestSellers";
import { ReviewsCarousel } from "@/components/home/ReviewsCarousel";
import { DecorationVideo } from "@/components/home/DecorationVideo";
import { SignatureExperience } from "@/components/home/SignatureExperience";
import { MomentsGallery } from "@/components/home/MomentsGallery";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-primary-bg overflow-x-hidden">
      <Navbar />
      
      <Hero />
      
      <div className="relative">
        <FeaturedCategories />
        
        {/* Special Edition Section */}
        <div className="pt-8 pb-32 bg-white overflow-hidden relative">
          <div className="container-wide">
            <div className="flex flex-col md:flex-row items-center justify-between glass-morphism p-12 md:p-24 rounded-[3rem] border-soft-cream/50 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-soft-cream/30 opacity-50 blur-[100px] -z-10" />
              
              <div className="space-y-8 max-w-xl text-center md:text-left relative z-10">
                <div className="flex items-center space-x-4 mb-4 justify-center md:justify-start">
                  <span className="text-[#B89B72] font-black tracking-[0.5em] uppercase text-[9px] lg:text-[10px]">Special Edition</span>
                  <div className="h-[1px] w-12 bg-[#B89B72]/30" />
                </div>
                
                <h3 className="text-5xl md:text-7xl font-bold text-[#4A3728] leading-[0.85] tracking-tighter">
                  The <br />
                  <span className="italic font-serif font-light text-[#B89B72] opacity-90 drop-shadow-sm">Summer</span> <br />
                  <span className="relative">
                    Collection
                    <div className="absolute -bottom-2 left-0 w-24 h-1 bg-[#B89B72]/10 rounded-full" />
                  </span>
                </h3>
                
                <p className="text-base md:text-lg text-[#4A3728]/60 font-light leading-relaxed max-w-md">
                  Inspired by the soft hues of a Nordic summer, featuring organic lavender and rare white honey.
                </p>
                
                <div className="pt-8">
                  <Link href="/products">
                    <Button variant="premium" size="lg" className="shadow-2xl">
                      Explore Series
                      <ArrowRight className="ml-4 w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>

              <SummerCarousel />
            </div>
          </div>
        </div>

        {/* Cinematic Masterclass Section */}
        <DecorationVideo />

        {/* Collection Favorites */}
        <BestSellers />

        <SignatureExperience />

        <MomentsGallery />

        {/* Customer Experience */}
        <ReviewsCarousel />
        
        {/* Final Luxury Call to Action */}
        <section className="py-24 bg-white relative overflow-hidden">
          {/* Subtle Background Silhouette */}
          <div className="absolute -bottom-20 -right-20 w-[600px] h-[600px] opacity-[0.05] grayscale pointer-events-none select-none">
            <img src="/assets/hero_chocolate_final.png" alt="" className="w-full h-full object-contain" />
          </div>

          <div className="max-w-5xl mx-auto px-6 text-center space-y-10 relative z-10">
            <h2 className="text-5xl md:text-7xl font-bold text-luxury-charcoal leading-none tracking-tighter">
              Ready To <br />
              <span className="italic font-serif font-light text-[#B89B72]">Celebrate?</span>
            </h2>
            <p className="text-xl text-dark-gray/50 font-light leading-relaxed max-w-xl mx-auto italic font-serif">
              "Allow us to elevate your special moments into an unforgettable minimalist luxury experience."
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-6 sm:space-y-0 sm:space-x-12 pt-6">
              <Link href="/custom-cake">
                <Button variant="premium" size="lg" className="shadow-2xl px-12 py-7 text-sm">
                  Inquire Now
                </Button>
              </Link>
              <Link href="/contact" className="text-[10px] font-black uppercase tracking-[0.4em] text-luxury-charcoal hover:text-[#B89B72] transition-colors">
                Speak With A Designer
              </Link>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
