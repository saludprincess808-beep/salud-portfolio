function Footer() {
  return (
    <footer
      id="contact"
      className="max-w-5xl mx-auto px-6 py-20 border-t border-[#E6DFD5] dark:border-[#2A2725]"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#B87D6B] font-medium">
            Contact
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#1C1B1A] dark:text-[#F3EFEA]">
            Let's build something meaningful together.
          </h2>
          <p className="mt-2 text-sm text-[#5C5752] dark:text-[#B5AEA6]">
            Open for collaborations, frontend projects, and creative tech roles.
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          <a
            href="mailto:saludprincess808@gmail.com"
            className="px-6 py-3 rounded-full bg-[#B87D6B] text-white text-sm font-medium hover:bg-[#A36A58] transition-colors"
          >
            Email Me
          </a>
          <a
            href="https://github.com/saludprincess808-beep"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded-full border border-[#D8CFC4] dark:border-[#33302D] text-sm font-medium hover:border-[#B87D6B] transition-colors"
          >
            GitHub Profile
          </a>
        </div>
      </div>

      <div className="mt-16 pt-6 border-t border-[#E6DFD5] dark:border-[#2A2725] flex flex-col sm:flex-row items-center justify-between text-xs text-[#7D7770]">
        <p>© {new Date().getFullYear()} Princess Mae Salud. All rights reserved.</p>
        <p className="mt-2 sm:mt-0">saludprincess808@gmail.com</p>
      </div>
    </footer>
  );
}

export default Footer;