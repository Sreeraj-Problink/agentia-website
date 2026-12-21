"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 120, damping: 20, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4.5, 4.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5]);

  // Independent parallax depths for each of the 6 layers
  const mainX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const mainY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  const item1X = useTransform(smoothX, [-0.5, 0.5], [-22, 22]);
  const item1Y = useTransform(smoothY, [-0.5, 0.5], [-16, 16]);

  const item2X = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const item2Y = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);

  const item3X = useTransform(smoothX, [-0.5, 0.5], [-26, 26]);
  const item3Y = useTransform(smoothY, [-0.5, 0.5], [-18, 18]);

  const item4X = useTransform(smoothX, [-0.5, 0.5], [-24, 24]);
  const item4Y = useTransform(smoothY, [-0.5, 0.5], [-16, 16]);

  const item5X = useTransform(smoothX, [-0.5, 0.5], [-20, 20]);
  const item5Y = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion || typeof window === "undefined" || window.innerWidth < 1024) {
      return;
    }
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-gradient-to-b from-blue-50/60 via-white to-white pt-14 sm:pt-20 pb-16 sm:pb-24"
    >
      {/* Premium Cyan Radial Background Glow */}
      <div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 z-0 opacity-100 backdrop-blur-[10px] rounded-[295.8px] w-[720px] h-[560px] -top-[380px] sm:w-[1200px] sm:h-[940px] sm:-top-[660px] lg:w-[1920px] lg:h-[1504px] lg:-top-[1080px] bg-[radial-gradient(61.45%_86.02%_at_50%_50%,rgba(16,200,224,0.13)_0%,rgba(16,200,224,0)_70%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Trust / Feature Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border-t border-t-[#E3E8F3] bg-white px-3.5 py-1.5 text-xs font-medium text-blue-700 shadow-[0px_4px_14px_0px_#0B13300D,0px_1px_2px_0px_#0B13300D]"
        >
          <svg width="37" height="22" viewBox="0 0 37 22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M0 10.9188C0 4.88852 4.88852 0 10.9188 0H26.0812C32.1115 0 37 4.88852 37 10.9188C37 16.9491 32.1115 21.8376 26.0812 21.8376H10.9188C4.88852 21.8376 0 16.9491 0 10.9188Z" fill="url(#paint0_linear_4277_1978)" />
            <rect x="10.4521" y="4" width="16.0957" height="13.8376" fill="url(#pattern0_4277_1978)" />
            <defs>
              <pattern id="pattern0_4277_1978" patternContentUnits="objectBoundingBox" width="1" height="1">
                <use xlinkHref="#image0_4277_1978" transform="matrix(0.00859711 0 0 0.01 0.0701447 0)" />
              </pattern>
              <linearGradient id="paint0_linear_4277_1978" x1="4.27968e-07" y1="4.61484" x2="25.2098" y2="29.2755" gradientUnits="userSpaceOnUse">
                <stop stopColor="#10C8E0" />
                <stop offset="1" stopColor="#2D60FF" />
              </linearGradient>
              <image id="image0_4277_1978" width="100" height="100" preserveAspectRatio="none" xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABkCAYAAABw4pVUAAAMjElEQVR4Aexca8xcRRl+3jm73wcoKKBcglhAgkARRPBKNYiCMdIqIBGDQIzxBxAsXhLiD0PrD1P/KBBvP4wR8IfKTSgJkDZgtE2IEUNUmmqFYtXSCy2GNqXtnp3XZ87u+b7d/XbPnj07Z/ZQ92TeM+cyM+8773PmOTNzZtdgulXKA1NAKgUHMAVkCkjFPFAxc4K1EFU9SvXgBRWrf+XMCQYIYK+Blesq54GKGRQOENVrIPqZitW/cuYEAcTRFSAXQWURaet8TLeBHggCCND8NC2YoZC55Ooknu76eiAMIGo6QJDP9bVkejHxQDmAJEW3dqSrIwG9tHXm9nralLacH/pL6YCQrtyL/LAu9XZKW13+6DgpH5Auuko1T2kr9URvXCogC+kqVT+lrdQTvXGpgPSlq9SCKW2lnuiKywWkL12l+qe0lXqiMy4NkMF0laqf0lbqic64NEBIV24w2N276tTsjqe05bzQJeUBkklXqQ1T2ko9kcalANKmq8tSJYPjKW31+qYUQHLRVWpJftpKc3iN+fCU5INiZno1hpXjR6j4Ws7q3jaCOV/U5sEbmff4EfJ4TGpv8ljY2EWNDQgdeYRqvFSbzXugdivB+AWtOoeSN5wAyI9g460aN9YRnOUs80QE2KinDtXPq752agB1uVQUAoQV6QRhB0F4BAL3NfANubT2T2RYxkWA3EFw/h0GnPij1Pcm2MjNt6EKm8lrREkgDFJvgoBjzZWciZ7lA8V4kClhr5ssdYFBGGSKKQMc1s2Vu4xKZ1n+h3gehCapLzOY3rs0zNHRVWrtfVD7Mp8eH3TUq6bouaHzfNEay4EDYZbGGNiGG8jycLLBLFTfOANWlxCMCyiHU9iqrR8RAYQqRxZR5mtSYspByv5EjDkFMO9hN/vdGHWzNqUpBwggkp5jkpvpVS4y86xE9a9KVDsNxrre0kqm+RtlgkGEyiNKjbIHivsgbhWLOYV23iBSe4zXRwuCtEW0AFFcTHY4ZrRC/Kc2WUWKzD4nUX0F5UwYdYvcVgHyPMJvu6C4lyAsg5gTJIquJwirRSQuYgodfyHzpV3dFiBAHc3mUl6faDB5tYvM/InAfFOi2ukI03K8gtBVz3m6AgDX+pBsRidOW7kBSQxu76Sr5XiltfJAaNueRIIrkrh3p/gEW8+RvZdDnhcCpNPAbnBSWsP2zjRDjveSjn4MsZdAzPHj0tEQXaDDFzPNmZR+YZa09cl+N0JdGxuQTkOlTWuAfrvzeuax4m6CcJNI/SkRaWam9XLTZtOSDLnvxYbBhXgFZE6NqT/A43zONeY+pg0XFNmAQD7FVpT9Ya1Ea0sBhE/6dgh+n8PubUyzjhIk0NEct2DYmOWNpK2OhX0IupUCSFID1eFPvuIBgpevJSWFjruzn81VggxrRblKKZSoPEDy0FZwutIhdJX6UJexNblBaHohWFwaIHzyt7P3lEVHoenKfXd5f07PHoM4vjhnWq/JSgMksVIyaCs8XV1Fm/LX10j/sQoLKTPkN7CIFaZ+P7P1f0cEp6tRJw/1StJWUf+w2sVCqQpFpJe2tG1maLo6lmOjj7R1541IcfEH8yb2la5UQBIju2irPfALTlfJL7hGf0lbBKet8gHpoi3lhxXCFJyuTM7eFW3rCnIVaWt+8rHrXjknpQPSTVviAAlNV5ws1I8Vc59yINkI+iPV0gFJHDFPW5Zd4cCDwebltKH4VIiVoLQVBhAzN7dlEYCuSDOHqcbLtNn8OVR+SEDGCd9Q23hQ4/gLLPfN4xSUJ28QQERkGxQcJOpuGsWYe8+BznKLM9IFe+zdycMQ3EA1R1PGCYdBcQVE74WNXy57vVgQQBJvONpSrBFp97SSi+PtCMLRbAnXq7W/htodUElXyBw1XskDc0cQXISuxXyN21T3nw5PWzhAHG0Z/dW4dhOEt7RBWE0Q2PLkbo4x3O/gx1k1WcQs0wIHq2CjTdpsPEdZoXrgrCKFpXlMelB2LKQtfoRaU0QPQVik2lzOlrCGILzEluBAcC/rmSLllZTnbJZ7O6zZQGAcOKtUG0to+0jd5kxAMMGNFTmtBUK8jiBshuIOtoSPAxh9gMdMgYMD5zZYfhOyzRcI0J15wTGBDc1URxAWs2e0Qm3zOYLwfAsEIWeTHDJzVvmmciyDryABJ96izfgubTTcGrCon9UTBYQAGMoF2mw6EDYRhL/S9bfTUPeEMTrkwtsAvQUGT7HHtkObB+9hd3opfZCuDeOtida5cSFs80sQ+2XAsqfiBvKhhQ4Q0rx/iSFygLKP8irlFcpOyjbKfyh7INF5EFwGxG7hHg3BZAERmfmDRLWbxNRPIijnQLGSspGCYJK4Qbj3LnzXCZ98OQIQdsPlaMZvpdSg8iQEt0DMe1n/W9jZWY/2NlHKatuQRDK/+O4sGHsuL66g/JlyKIQtUNzFh+5SgnCizC+FPdhbucoA0mkYwfmLRPWVlPNg4lPZXG5lhdxTpJ3pKn78Am0mCObDBOEUgrCcLWGtSPZ6ZO+A8AV1NsW1fy/+Ejn8RYlm7pRafQlM7Xio3MDm/igLb1CqFjbA0a6YxWKid7RAkHUEIfeD5B0QvqRv5kvqA2V4ihXbKbXaPXznLCU4J2AenANl6MtRpmWaZ9AC4Z0EYTFBWEE7N/B6oeAVkKRliF7CPrebyihkUN5MrPTuDnCOgcoyUtu9zL+HUmZoUs96ttJbIeZkgnBhG4S/+1DqFRAaxJYhxzG+OgGHBwuD/ysiso/grCa1Xc+Wc1wHOP/1pG0/IGvbIJwkprZEJLqTerfC8+YXEGtdy6jTRg6AYoLDo8CBTtrfAY77M4LvjmeCPAQxx4kxl7ZB2D5eedm5vQGStAiB+3btAEEI2squGiAiB9lL+wmA3C9Vpu0OYn/GcsqmwTmd3gBhia5FLGLcAgQISlvU2ze4XhpvPEspEvYC0doiGYvm8QdIi66cHemk2cRoyxnRIw/1nOc7VTzK1sH3R77kPlJ5AaSDrrptsnDvlO5rkzgz1v1eZXTNRh8cPdN4ObwAQhNSuuJhV6gIbc26ccHGLsuGn7BlRI8PT+Y3hR9A5umq17oq0daIT7s8QboK9jJPHTc2IAPpKtVQGdoakX7EjghgWuHx4rEBofpBdMVbSagIbc08A8hm5Nsa7F25+bJ8qT2mGh+QwXSVmhmEtlJl2bH+Jvt+elfcL4LdGrL0QrC4MCCkqmNVY37tw7VDrVV8h9+R3Y/y0zHK0CylJDDI1/0VzZeuBCNHAoQgpAvT3Joo93d+P6VNbu6KUUZQXAyDx2Hj7R3fkSewhKe2HsBLlKzAGVzzcFaCMu8NBaQHhHRh2uU0qohD3WfM6yD6CMHZFhoc9probBnibF0vIsNAY/XLCX0B8QzCIMsnA44dQkciE6Mr56g5QFogNG9UG/8OrXWyd3NOrmhLcGWPIuHAqdWeomEZL2yT88XPUkoIZr7M+GxYPQeqp0JtjUI82MJ1RIECwmLzizJ9k9KgHKDMQqJ3kdbeB8D9BR8jf0FEGqzY6v4l6h95f3P/e2Gu0nMtRSL19RLVbpaofjLm/g9L/tG6W+peWLqbkNxELFdBzLliovNpx7dE5J+85z+o6U9LE6YrV9E5QNxJKtJekgMTnQGj7peo3+NTtSW97zFOFwWcThDS79Hl/2NdFD3BOvSZFjETGZ3TlrnQF5D0roioyMzTfFq/zs+ji+Cn5UwGhLRSjFmv/RB2w3ncETbw+qgTkB3Z/RxmAtKrQvq2HPAjTm/KBecb6YCvQczbg7aEBWZ0XLCStoZmclXRZ4o+uRN0NxIgqWXS0XIA+SWGbWKXi0TfZ75/DUsa7H4Uubmq/dT3GgUwA94ryc1wu0KAdJlnM/7PpJXwFaD229ZhdfZ8OPZCsJYW7aO8SCn6mZdZ/QUzdlG12pMsYyelfyAVsPIL1rD2Txz4qlVHW/vYu7ufNmpg7X3VjQ0IKxIDMng6wtjhf2SGCW1R/RFA9lSFrsBtbEBYBjigHOT0XUAyMk6SVW0nIrug6v6K8Omq2Ga8GDKIthQPsdIcGXvRUk4hJlpJGzkdUU7xo5bqBRBWqD9tVZmu2p6i7Tvah5WIvACS1GRhb6vSdJXYXMGdP0B6aev1QFeHMiBs+t209Tqgq0nhkaXXXwtxWuZp61VUuHflTK2qGK+GtWhrN7uSj7HFVLt35bXi/grzCghBiAnGGhjwa6M/I/+fSvIKSOI4Iz9A4CX8id5DZOcdEJH6OraUKV0VfEC8A1LQjmm2tgemgLQdUZVoCkhVkGjb8T8AAAD//1u1FWMAAAAGSURBVAMACI8xFEU4zPMAAAAASUVORK5CYII=" />
            </defs>
          </svg>
          <span className="font-sans text-[13px] font-normal not-italic leading-[20.8px] tracking-[0px] text-center lg:text-[#4B5675]">
            The all-in-one business management platform
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mx-auto max-w-5xl text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12] lg:font-[family-name:var(--font-plus-jakarta)] lg:font-extrabold lg:not-italic lg:text-[78px] lg:leading-[79.56px] lg:tracking-[-3.12px]"
        >
          Everything your <br />business needs.
          <span className="block mt-1 bg-[linear-gradient(120deg,#10C8E0_7.74%,#2D60FF_92.26%)] bg-clip-text text-transparent [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]">
            All in one place.
          </span>
        </motion.h1>

        {/* Supporting Description */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-slate-500 leading-relaxed lg:font-sans lg:font-normal lg:text-[20px] lg:leading-[32px] lg:text-[#4B5675]"
        >
          Manage your operations, customers, bookings, finances, and workflows effortlessly with
          one powerful business management platform.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5"
        >
          <a href="https://staging.agantia.com/login" className="w-full sm:w-auto">
            <Button variant="primary" size="lg" className="w-full sm:w-auto" title="Get Started">
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Button>
          </a>
          <a href="#why-agentia" className="w-full sm:w-auto">
            <Button variant="secondary" size="lg" className="w-full sm:w-auto">
              Explore Features
              <ArrowRight className="h-4 w-4" />
            </Button>
          </a>
        </motion.div>

        {/* 6-Layer Interactive 3D Parallax Dashboard */}
        <div
          className="relative mx-auto mt-14 sm:mt-20 max-w-5xl px-4 sm:px-8 lg:px-10"
          style={{ perspective: 1200 }}
        >
          {/* Soft blue ambient glow */}
          <div
            className="pointer-events-none absolute -inset-x-10 -top-10 bottom-0 -z-10 rounded-full bg-gradient-to-b from-blue-200/50 via-blue-100/35 to-transparent blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto w-full">
            {/* 1. Main Central Dashboard */}
            <motion.div
              style={
                shouldReduceMotion
                  ? undefined
                  : {
                      rotateX,
                      rotateY,
                      x: mainX,
                      y: mainY,
                      transformStyle: "preserve-3d",
                    }
              }
              className="relative z-10 will-change-transform"
            >
              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <Image
                  src="/images/main-item.webp"
                  alt="Agentia Main Dashboard"
                  width={1200}
                  height={720}
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 768px) 86vw, 900px"
                  className="mx-auto h-auto w-[86%] sm:w-[82%] object-contain drop-shadow-[0_24px_48px_rgba(15,23,42,0.12)] select-none"
                />
              </motion.div>
            </motion.div>

            {/* 2. New Enquiry Notification (Top Center-Left) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              style={shouldReduceMotion ? undefined : { x: item1X, y: item1Y }}
              className="pointer-events-none absolute -top-[7%] left-[25%] z-20 w-[22%] sm:w-[19%] will-change-transform"
            >
              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
                transition={{ duration: 4.8, delay: 0.4, repeat: Infinity, ease: "easeInOut" }}
              >
                <Image
                  src="/images/1-item.webp"
                  alt="New Enquiry Notification"
                  width={260}
                  height={90}
                  sizes="(max-width: 768px) 22vw, 220px"
                  className="h-auto w-full object-contain drop-shadow-[0_14px_28px_rgba(15,23,42,0.12)] select-none"
                />
              </motion.div>
            </motion.div>

            {/* 3. Payments by Month Chart (Upper Left) */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              style={shouldReduceMotion ? undefined : { x: item2X, y: item2Y }}
              className="pointer-events-none absolute top-[5%] -left-[2%] sm:-left-[4%] z-20 w-[28%] sm:w-[25%] will-change-transform"
            >
              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 5.2, delay: 0.2, repeat: Infinity, ease: "easeInOut" }}
              >
                <Image
                  src="/images/2-item.webp"
                  alt="Payments by Month Chart"
                  width={340}
                  height={240}
                  sizes="(max-width: 768px) 28vw, 280px"
                  className="h-auto w-full object-contain drop-shadow-[0_18px_36px_rgba(15,23,42,0.12)] select-none"
                />
              </motion.div>
            </motion.div>

            {/* 4. Bookings Panel (Lower Left) */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.35 }}
              style={shouldReduceMotion ? undefined : { x: item3X, y: item3Y }}
              className="pointer-events-none absolute bottom-[3%] -left-[3%] sm:-left-[5%] z-20 w-[36%] sm:w-[34%] will-change-transform"
            >
              <motion.div
                animate={shouldReduceMotion ? undefined : { x: [0, 5, 0], y: [0, -5, 0] }}
                transition={{ duration: 5.8, delay: 0.6, repeat: Infinity, ease: "easeInOut" }}
              >
                <Image
                  src="/images/3-item.webp"
                  alt="Bookings Panel"
                  width={440}
                  height={320}
                  sizes="(max-width: 768px) 36vw, 380px"
                  className="h-auto w-full object-contain drop-shadow-[0_20px_40px_rgba(15,23,42,0.14)] select-none"
                />
              </motion.div>
            </motion.div>

            {/* 5. Invoices & Proformas Panel (Upper Right) */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.4 }}
              style={shouldReduceMotion ? undefined : { x: item4X, y: item4Y }}
              className="pointer-events-none absolute top-[10%] -right-[2%] sm:-right-[4%] z-20 w-[38%] sm:w-[36%] will-change-transform"
            >
              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, 7, 0] }}
                transition={{ duration: 5.4, delay: 0.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <Image
                  src="/images/4-item.webp"
                  alt="Invoices and Proformas Panel"
                  width={460}
                  height={340}
                  sizes="(max-width: 768px) 38vw, 400px"
                  className="h-auto w-full object-contain drop-shadow-[0_20px_40px_rgba(15,23,42,0.14)] select-none"
                />
              </motion.div>
            </motion.div>

            {/* 6. Booking Confirmed Notification (Bottom) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.45 }}
              style={shouldReduceMotion ? undefined : { x: item5X, y: item5Y }}
              className="pointer-events-none absolute -bottom-[7%] left-[15%] z-20 w-[24%] sm:w-[21%] will-change-transform"
            >
              <motion.div
                animate={shouldReduceMotion ? undefined : { x: [0, -5, 0], y: [0, 5, 0] }}
                transition={{ duration: 4.6, delay: 0.3, repeat: Infinity, ease: "easeInOut" }}
              >
                <Image
                  src="/images/5-item.webp"
                  alt="Booking Confirmed Notification"
                  width={280}
                  height={90}
                  sizes="(max-width: 768px) 24vw, 240px"
                  className="h-auto w-full object-contain drop-shadow-[0_14px_28px_rgba(15,23,42,0.12)] select-none"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
