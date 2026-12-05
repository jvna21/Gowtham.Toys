import React from 'react';
import { Instagram, Mail, MessageCircle, Phone, Youtube } from 'lucide-react';

interface StoryAndFooterProps {
  onOpenToyBox: () => void;
}

export const StoryAndFooter: React.FC<StoryAndFooterProps> = ({
  onOpenToyBox,
}) => {
  return (
    <>
      {/* Play Story & Curated Gifting Split Section matching Photo 1 */}
      <section id="story" className="py-12 sm:py-16 bg-[#FDF6E9]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 overflow-hidden rounded-[28px] border border-[#E7DBC3] shadow-xs">
            {/* Mustard Gold Left Story Tile */}
            <div className="bg-[#D7B059] p-7 sm:p-10 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#433224]/75">
                  Play Story
                </p>
                <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#433224] leading-tight">
                  Made for Real, Open-Ended Play
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-6 rounded-2xl bg-[#FFFDF8] p-5 shadow-sm border border-[#E7DBC3]">
                  <h3 className="font-display text-lg font-bold text-[#433224]">
                    The Magic of Play.
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#6E5A49]">
                    From kawaii hardcover diaries to singing bird cages and pull-back racers, every pick at Gowtham Toys is chosen for cheerful curiosity.
                  </p>
                </div>

                <div className="sm:col-span-6 grid grid-cols-2 gap-2.5">
                  <div className="aspect-square rounded-xl bg-white p-2 shadow-2xs">
                    <img
                      src="/products/image_f8189bb4.png"
                      alt="Sea Salt Bear Diary"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="aspect-square rounded-xl bg-white p-2 shadow-2xs">
                    <img
                      src="/products/image_fdb9c753.png"
                      alt="Flip and Match Game"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Sky Blue Right Gifting Tile */}
            <div className="bg-[#C1DFEE] p-7 sm:p-10 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#433224]/75">
                  Gifting
                </p>
                <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#433224] leading-tight">
                  Curated Gifting Made Easy
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-5 aspect-square rounded-2xl bg-white p-3 shadow-2xs flex items-center justify-center">
                  <img
                    src="/products/image_eaa3c9f8.png"
                    alt="Dinosaur Gift Backpack Set"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="sm:col-span-7 space-y-3">
                  <h3 className="font-display text-lg font-bold text-[#433224]">
                    Build Your Gift Toy Box
                  </h3>
                  <p className="text-sm leading-relaxed text-[#433224]/85">
                    Mix and match notebooks, bubble wands, silicone bags, or racing sets—then send your Toy Box list directly on WhatsApp in one tap.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenToyBox}
                    className="inline-flex items-center gap-2 rounded-full bg-[#433224] px-6 py-2.5 text-sm font-semibold text-[#FDF6E9] hover:bg-[#332419] transition-colors"
                  >
                    Open Toy Box
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Customer Support Footer */}
      <footer
        id="contact"
        className="border-t border-[#E7DBC3] bg-[#FAF0DC] py-12"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5">
              <div className="inline-flex items-baseline gap-1.5">
                <span className="font-script text-3xl font-bold text-[#433224] px-0.5">
                  Gowtham
                </span>
                <span className="font-display text-lg font-semibold text-[#433224]">
                  toys
                </span>
              </div>
              <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-[#6E5A49]">
                Playful notebooks, diaries, vehicles, musical companions, and cheerful gifts for kids. Tap anywhere for a little doodle magic!
              </p>
            </div>

            <div className="md:col-span-4 space-y-2.5">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#433224]">
                Customer Support
              </h3>
              <ul className="space-y-2 text-sm text-[#6E5A49]">
                <li>
                  <a
                    href="tel:+917981854272"
                    className="inline-flex items-center gap-2 hover:text-[#433224] transition-colors tabular-nums"
                  >
                    <Phone className="h-4 w-4 text-[#433224]" />
                    <span>+91 7981854272</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/917981854272"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#433224] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-[#433224]" />
                    <span>WhatsApp Order Desk (7981854272)</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:gowthamgummadichannel@gmail.com"
                    className="inline-flex items-center gap-2 hover:text-[#433224] transition-colors break-all"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#433224]" />
                    <span>gowthamgummadichannel@gmail.com</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-2.5">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#433224]">
                Follow Us
              </h3>
              <ul className="space-y-2 text-sm text-[#6E5A49]">
                <li>
                  <a
                    href="https://www.instagram.com/gowtham_kids_products?fqnt=cDQ5eWJpYmVwd2Vk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#433224] transition-colors"
                  >
                    <Instagram className="h-4 w-4 text-[#433224]" />
                    <span>@gowtham_kids_products</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://youtube.com/@gowthamkidsproducts?si=ZTvneTEec6qTTQUu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#433224] transition-colors"
                  >
                    <Youtube className="h-4 w-4 text-[#433224]" />
                    <span>@gowthamkidsproducts</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 border-t border-[#E7DBC3] pt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E5A49]">
            <span>© {new Date().getFullYear()} Gowtham Toys. All rights reserved.</span>
            <span>Prices in Indian Rupees (₹) · Direct WhatsApp Checkout</span>
          </div>
        </div>
      </footer>
    </>
  );
};
