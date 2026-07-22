"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const PinContainer = ({
  children,
  title,
  href,
  className,
  containerClassName,
}: {
  children: React.ReactNode;
  title?: string;
  href?: string;
  className?: string;
  containerClassName?: string;
}) => {
  const [transform, setTransform] = useState("translate(-50%,-50%) rotateX(0deg)");

  const onMouseEnter = () => {
    setTransform("translate(-50%,-50%) rotateX(40deg) scale(0.8)");
  };
  const onMouseLeave = () => {
    setTransform("translate(-50%,-50%) rotateX(0deg) scale(1)");
  };

  return (
    <div
      className={cn("relative group/pin z-50 cursor-pointer", containerClassName)}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={() => {
        if (href) {
          window.open(href, "_blank", "noopener,noreferrer");
        }
      }}
    >
      <div
        style={{
          perspective: "1000px",
          transform: "rotateX(70deg) translateZ(0deg)",
        }}
        className="absolute left-1/2 top-1/2 ml-[-50%] mt-[-50%] h-16 w-16 -translate-x-1/2 -translate-y-1/2"
      >
        <div
          style={{
            transform: transform,
          }}
          className="absolute left-1/2 top-1/2 flex h-auto w-auto items-start justify-start rounded-2xl border border-border bg-card p-4 transition duration-700 group-hover/pin:border-primary/50"
        >
          <div className={cn("relative z-50", className)}>{children}</div>
        </div>
      </div>
      <PinPerspective title={title} href={href} />
    </div>
  );
};

export const PinPerspective = ({ title, href }: { title?: string; href?: string }) => {
  return (
    <motion.div className="pointer-events-none absolute inset-0 z-[60] flex h-full w-full items-center justify-center opacity-0 transition duration-500 group-hover/pin:opacity-100">
      <div className="absolute inset-0 -mt-10 h-full w-full">
        <div className="absolute inset-x-0 top-0 flex justify-center">
          <div className="relative z-10 flex items-center space-x-2 rounded-full bg-slate-950 px-4 py-0.5 ring-1 ring-white/10">
            <span className="relative z-20 text-[11px] font-bold text-white inline-block py-0.5">
              {title}
            </span>
            <span className="absolute -bottom-px left-[1.125rem] h-px w-[calc(100%-2.25rem)] bg-gradient-to-r from-primary/0 via-primary/90 to-primary/0 transition-opacity duration-500" />
          </div>
        </div>

        <div
          style={{
            perspective: "1000px",
            transform: "rotateX(70deg) translateZ(0)",
          }}
          className="absolute left-1/2 top-1/2 ml-[-12px] mt-[-12px] h-6 w-6 -translate-x-1/2 -translate-y-1/2"
        >
          <>
            <motion.div
              initial={{
                opacity: 0,
                scale: 0,
                x: "-50%",
                y: "-50%",
              }}
              animate={{
                opacity: [0, 1, 0.5, 0],
                scale: 1,
                z: 0,
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                delay: 0,
              }}
              className="absolute left-1/2 top-1/2 h-[11.25rem] w-[11.25rem] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-primary/[0.08] shadow-[0_8px_16px_18px_rgba(15,98,254,0.15)]"
            />
            <motion.div
              initial={{
                opacity: 0,
                scale: 0,
                x: "-50%",
                y: "-50%",
              }}
              animate={{
                opacity: [0, 1, 0.5, 0],
                scale: 1,
                z: 0,
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                delay: 2,
              }}
              className="absolute left-1/2 top-1/2 h-[11.25rem] w-[11.25rem] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-primary/[0.08] shadow-[0_8px_16px_18px_rgba(15,98,254,0.15)]"
            />
            <motion.div
              initial={{
                opacity: 0,
                scale: 0,
                x: "-50%",
                y: "-50%",
              }}
              animate={{
                opacity: [0, 1, 0.5, 0],
                scale: 1,
                z: 0,
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                delay: 4,
              }}
              className="absolute left-1/2 top-1/2 h-[11.25rem] w-[11.25rem] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-primary/[0.08] shadow-[0_8px_16px_18px_rgba(15,98,254,0.15)]"
            />
          </>
        </div>

        <>
          <motion.div className="absolute right-1/2 bottom-1/2 h-20 w-px bg-gradient-to-t from-primary/0 to-primary/80 translate-y-[14px]" />
          <motion.div className="absolute right-1/2 bottom-1/2 h-20 w-px bg-gradient-to-t from-primary/0 to-primary/80 translate-y-[14px]" />
          <motion.div className="absolute right-1/2 bottom-1/2 h-2 w-2 translate-x-[3px] translate-y-[14px] rounded-full bg-primary/80 blur-[2px]" />
          <motion.div className="absolute right-1/2 bottom-1/2 h-2 w-2 translate-x-[3px] translate-y-[14px] rounded-full bg-primary" />
        </>
      </div>
    </motion.div>
  );
};
