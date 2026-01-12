import React from "react";
import { MoveRight } from "lucide-react";

const ContactHero = () => {
  return (
    <div className="w-full flex flex-col min-h-screen">
      <nav className="absolute top-0 left-0 right-0 z-20 max-w-[1050px] mx-auto w-full py-8 px-6 lg:px-0 flex justify-between items-center bg-white/80 md:bg-transparent">
        <h3 className="text-2xl font-bold text-[#252B42]">Bandage</h3>

        <ul className="hidden md:flex gap-5 text-sm font-bold text-[#737373]">
          <li className="hover:text-[#252B42] cursor-pointer">Home</li>
          <li className="hover:text-[#252B42] cursor-pointer">Product</li>
          <li className="hover:text-[#252B42] cursor-pointer">Pricing</li>
          <li className="hover:text-[#252B42] cursor-pointer">Contact</li>
        </ul>

        <div className="flex items-center gap-8">
          <button className="hidden sm:block text-sm font-bold text-[#23A6F0]">
            Login
          </button>
          <button className="bg-[#23A6F0] text-white px-8 py-4 rounded-md text-sm font-bold flex items-center gap-4 hover:bg-[#1b88c7] transition-all">
            Become a member <MoveRight size={18} />
          </button>
        </div>
      </nav>

      <section className="relative w-full flex-1 flex items-center min-h-[700px]">
        <div className="absolute inset-0 z-0 pt-4">
          <img
            src="/images/contact-background.png"
            alt="Contact Background"
            className="w-full h-full "
          />
        </div>

        <div className="relative z-10 max-w-[1050px] mx-auto w-full px-6 lg:px-0 flex flex-col items-center lg:items-start text-center lg:text-left gap-8">
          <h5 className="text-[#252B42] font-bold text-base uppercase tracking-wide">
            CONTACT US
          </h5>
          <h1 className="text-[#252B42] font-bold text-5xl md:text-6xl lg:text-7xl leading-tight max-w-[600px]">
            Get in touch today!
          </h1>
          <p className="text-[#737373] text-lg md:text-xl max-w-[450px] leading-relaxed">
            We know how large objects will act, but things on a small scale
          </p>

          <div className="flex flex-col gap-3">
            <h3 className="text-[#252B42] text-2xl md:text-3xl font-bold tracking-tight">
              Phone ; +451 215 215
            </h3>
            <h3 className="text-[#252B42] text-2xl md:text-3xl font-bold tracking-tight">
              Fax : +451 215 215
            </h3>
          </div>

          <div className="flex justify-center lg:justify-start gap-8 mt-4">
            <a
              href="#"
              className="text-[#252B42] hover:text-[#23A6F0] transition-colors"
            >
              <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
              </svg>
            </a>

            <a
              href="#"
              className="text-[#252B42] hover:text-[#23A6F0] transition-colors"
            >
              <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
              </svg>
            </a>

            <a
              href="#"
              className="text-[#252B42] hover:text-[#23A6F0] transition-colors"
            >
              <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>

            <a
              href="#"
              className="text-[#252B42] hover:text-[#23A6F0] transition-colors"
            >
              <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactHero;
