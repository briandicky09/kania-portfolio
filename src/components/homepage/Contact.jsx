import { Icon } from "@iconify/react";
import { useEffect, useState, useRef } from "react";
import { ScrollTrigger } from "gsap/all";
import { gsap } from "gsap";
import Heading from "../ui/Heading";
import { siteConfig } from "../../data";

export default function Contact() {
  const [time, setTime] = useState("");
  const [buttonText, setButtonText] = useState("Send Message");

  const heading = useRef(null);
  const body = useRef(null);
  const contactSection = useRef(null);
  const formRef = useRef(null);
  const sidebarRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: contactSection.current,
        start: "top 75%",
        animation: gsap
          .timeline()
          .to(heading.current, { opacity: 1, y: 0, ease: "power4.out", duration: 1.1 }, 0)
          .to(body.current, { opacity: 1, y: 0, ease: "power4.out", duration: 1.1 }, 0.15)
          .fromTo(
            formRef.current,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, ease: "power4.out", duration: 1.0 },
            0.3
          )
          .fromTo(
            sidebarRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, ease: "power4.out", duration: 0.95 },
            0.45
          ),
        toggleActions: "play none none none",
      });
      ScrollTrigger.refresh();
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const updateTime = () => {
      // Surabaya Time (Asia/Jakarta, GMT+7)
      const options = {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      const surabayaTime = new Intl.DateTimeFormat("en-US", options).format(new Date());
      setTime(`${surabayaTime} WIB (GMT+7)`);
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setButtonText("Opening Email Client...");

    const formData = new FormData(e.target);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const bodyText = encodeURIComponent(`Hi Kanianata,\n\n${message}\n\nFrom: ${name} (${email})`);

    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${bodyText}`;

    setTimeout(() => {
      setButtonText("Message Prepared!");
      e.target.reset();
    }, 1500);

    setTimeout(() => {
      setButtonText("Send Message");
    }, 5000);
  };

  return (
    <section
      id="contact"
      className="my-[10%] overflow-hidden"
      aria-label="contact me"
    >
      <Heading title="contact" />
      <div
        ref={contactSection}
        className="mt-16 md:mt-20 flex flex-col gap-16 md:grid md:grid-cols-6 md:px-6 lg:px-12"
      >
        <div className="col-span-4">
          <h3
            ref={heading}
            className="max-w-lg 2xl:max-w-3xl text-2xl sm:text-4xl 2xl:text-5xl font-bold leading-tight translate-y-10 opacity-0 text-primary-200"
          >
            Have an engineering project or opportunity? Let's get in touch.
          </h3>

          <form
            ref={formRef}
            name="contact"
            autoComplete="off"
            onSubmit={handleSubmit}
            style={{ opacity: 0 }}
            className="mt-10 font-grotesk"
          >
            <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2">
              <div className="relative z-0">
                <input
                  required
                  type="text"
                  id="name"
                  name="name"
                  className="peer block w-full appearance-none border-0 border-b border-slate-300 bg-transparent px-0 py-2.5 text-primary-200 focus:outline-none focus:border-secondary-500 focus:ring-0 text-lg transition-colors"
                  placeholder=" "
                />
                <label
                  htmlFor="name"
                  className="absolute top-3 -z-10 origin-[0] -translate-y-6 scale-75 transform text-body-3 text-secondary-400 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:left-0 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-secondary-500"
                >
                  Your Name
                </label>
              </div>

              <div className="relative z-0">
                <input
                  required
                  type="email"
                  name="email"
                  id="email"
                  className="peer block w-full appearance-none border-0 border-b border-slate-300 bg-transparent px-0 py-2.5 text-primary-200 focus:outline-none focus:border-secondary-500 focus:ring-0 text-lg transition-colors"
                  placeholder=" "
                />
                <label
                  htmlFor="email"
                  className="absolute top-3 -z-10 origin-[0] -translate-y-6 scale-75 transform text-body-3 text-secondary-400 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:left-0 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-secondary-500"
                >
                  Your Email Address
                </label>
              </div>

              <div className="relative z-0 sm:col-span-2">
                <textarea
                  required
                  id="message"
                  name="message"
                  rows="4"
                  className="peer block w-full appearance-none border-0 border-b border-slate-300 bg-transparent px-0 py-2.5 text-primary-200 focus:outline-none focus:border-secondary-500 focus:ring-0 resize-none text-lg transition-colors"
                  placeholder=" "
                ></textarea>
                <label
                  htmlFor="message"
                  className="absolute top-3 -z-10 origin-[0] -translate-y-6 scale-75 transform text-body-3 text-secondary-400 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:left-0 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-secondary-500"
                >
                  Your Message or Project Details
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="button mt-10 shadow-lg text-body-3 font-semibold"
            >
              <span>{buttonText}</span>
            </button>
          </form>
        </div>

        {/* Contact Information & Digital Spaces (Phone removed) */}
        <div ref={sidebarRef} style={{ opacity: 0 }} className="col-span-2 space-y-10">
          <div className="space-y-3">
            <h4 className="text-body-1 2xl:text-2xl font-semibold text-primary-200">
              Direct Contact
            </h4>
            <div className="flex flex-col space-y-2 text-base 2xl:text-lg font-grotesk text-secondary-300">
              <a
                href={`mailto:${siteConfig.email}`}
                className="group relative w-fit text-primary-200 hover:text-secondary-500 transition-colors duration-200"
              >
                <span>{siteConfig.email}</span>
                <span className="absolute bottom-0 left-0 h-[0.12em] w-0 rounded-full bg-secondary-500 duration-300 ease-in-out group-hover:w-full"></span>
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-body-1 2xl:text-2xl font-semibold text-primary-200">
              Digital Spaces
            </h4>
            <div className="space-y-3 text-base 2xl:text-lg font-grotesk text-secondary-300">
              <a
                href={siteConfig.social.github}
                className="group flex items-center space-x-2.5 text-primary-200 hover:text-secondary-500 transition-colors duration-200"
                target="_blank"
                rel="noreferrer"
              >
                <Icon icon="ph:github-logo" width={22} />
                <div className="relative">
                  <span>GitHub</span>
                  <span className="absolute bottom-0 left-0 h-[0.10em] w-0 rounded-full bg-secondary-500 duration-300 ease-in-out group-hover:w-full"></span>
                </div>
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-body-1 font-semibold 2xl:text-2xl text-primary-200">
              Location
            </h4>
            <div className="space-y-1 text-base 2xl:text-lg font-grotesk text-secondary-300">
              <p>{siteConfig.location}</p>
              <p className="text-secondary-400 text-sm font-mono">{time}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
