import { useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { STORE_CONFIG } from "@/config/store.config";

type SplashStage = "hidden" | "appear" | "laser" | "split";

function VivazWordmark({ visible, storeName }: { visible: boolean; storeName: string }) {
  const upperName = storeName.trim().toUpperCase() || "VIVAZ";
  const isVivazBrand = upperName === "VIVAZ";
  const sizeClasses =
    upperName.length > 12
      ? "text-3xl sm:text-5xl md:text-6xl"
      : upperName.length > 8
        ? "text-4xl sm:text-6xl md:text-7xl"
        : "text-6xl sm:text-8xl";

  return (
    <div
      className={`inline-flex origin-center items-baseline pl-[0.14em] font-serif-brand ${sizeClasses} leading-none font-medium tracking-[0.14em] whitespace-nowrap transition-all duration-500 ease-out ${
        visible ? "scale-100 opacity-100" : "scale-95 opacity-0"
      }`}
    >
      {isVivazBrand ? (
        <>
          <span className="text-[#FFFFFF]">VIV</span>
          <svg
            viewBox="0 0 86 100"
            aria-hidden="true"
            className="mr-[0.12em] ml-[-0.03em] inline-block h-[0.71em] w-auto shrink-0 self-baseline overflow-visible text-primary"
          >
            <path
              fill="currentColor"
              d="M42.5 0 L45.5 0 L74.24 90 Q76.1 95.8 83.5 95.8 L83.5 100 L53 100 L53 95.8 Q61.6 95.8 59.77 90 L39.7 26.2 L19.0 90 Q17.1 95.8 25.5 95.8 L25.5 100 L2.5 100 L2.5 95.8 Q10.9 95.8 12.81 90 Z"
            />
          </svg>
          <span className="text-[#FFFFFF]">Z</span>
        </>
      ) : (
        <span className="px-4 text-[#FFFFFF]">{upperName}</span>
      )}
    </div>
  );
}

export function VivazSplashScreen() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const isExcludedRoute =
    pathname === "/admin" ||
    pathname.startsWith("/admin/") ||
    pathname === "/login" ||
    pathname.startsWith("/login/") ||
    pathname === "/pedido" ||
    pathname.startsWith("/pedido/") ||

    (typeof window !== "undefined" &&
      (window.location.pathname.startsWith("/admin") ||
        window.location.pathname.startsWith("/login") ||
        window.location.pathname.startsWith("/pedido")));

  const [visible, setVisible] = useState<boolean>(() => !isExcludedRoute);
  const [stage, setStage] = useState<SplashStage>("hidden");

  const storeName = String(STORE_CONFIG?.name ?? "VIVAZ").trim().toUpperCase() || "VIVAZ";
  const wordmarkSizeWrapper =
    storeName.length > 12
      ? "text-3xl sm:text-5xl md:text-6xl"
      : storeName.length > 8
        ? "text-4xl sm:text-6xl md:text-7xl"
        : "text-6xl sm:text-8xl";

  useEffect(() => {
    if (isExcludedRoute) {
      setVisible(false);
      return;
    }

    setVisible(true);

    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let scrollRestored = false;

    const restoreBodyScroll = () => {
      if (!scrollRestored) {
        document.body.style.overflow = previousBodyOverflow;
        scrollRestored = true;
      }
    };

    let innerRafId = 0;
    const outerRafId = window.requestAnimationFrame(() => {
      innerRafId = window.requestAnimationFrame(() => {
        setStage("appear");
      });
    });

    const laserTimer = window.setTimeout(() => {
      setStage("laser");
    }, 500);

    const splitTimer = window.setTimeout(() => {
      setStage("split");
    }, 950);

    const unlockScrollTimer = window.setTimeout(() => {
      restoreBodyScroll();
    }, 1750);

    const finishTimer = window.setTimeout(() => {
      restoreBodyScroll();
      setVisible(false);
    }, 1800);

    return () => {
      window.cancelAnimationFrame(outerRafId);
      window.cancelAnimationFrame(innerRafId);
      window.clearTimeout(laserTimer);
      window.clearTimeout(splitTimer);
      window.clearTimeout(unlockScrollTimer);
      window.clearTimeout(finishTimer);
      restoreBodyScroll();
    };
  }, [isExcludedRoute]);

  if (isExcludedRoute || !visible) {
    return null;
  }

  const isWordmarkVisible = stage !== "hidden";
  const isLaserStage = stage === "laser";
  const isSplitStage = stage === "split";

  const laserMaskStyle = {
    WebkitMaskImage: "linear-gradient(90deg, transparent 0%, black 12%, black 88%, transparent 100%)",
    maskImage: "linear-gradient(90deg, transparent 0%, black 12%, black 88%, transparent 100%)",
  };

  return (
    <div
      data-vivaz-splash=""
      aria-hidden="true"
      className={`fixed inset-0 z-9999 overflow-hidden select-none ${
        isSplitStage ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Fundo preto sólido antes da abertura para evitar fresta subpixel em 50vh */}
      {!isSplitStage && <div className="absolute inset-0 bg-[#050505]" />}

      {/* Painel Superior (metade de cima da escrita) */}
      <div
        className="absolute top-0 right-0 left-0 h-1/2 overflow-hidden bg-[#050505] will-change-transform"
        style={{
          transform: isSplitStage ? "translateY(-100%)" : "translateY(0%)",
          transition: isSplitStage ? "transform 800ms cubic-bezier(0.76, 0, 0.24, 1)" : undefined,
        }}
      >
        <div className="absolute inset-x-0 bottom-0 flex translate-y-1/2 items-center justify-center">
          <div className={`translate-y-[-0.1em] leading-none ${wordmarkSizeWrapper}`}>
            <VivazWordmark visible={isWordmarkVisible} storeName={storeName} />
          </div>
        </div>

        {/* Linha fina de brasa na cor primária presa à borda inferior do painel superior */}
        <div
          className="absolute inset-x-0 bottom-0 h-[1.5px] bg-primary"
          style={{
            ...laserMaskStyle,
            opacity: isSplitStage ? 1 : 0,
            boxShadow: "0 0 14px 3px color-mix(in oklab, var(--primary) 90%, transparent)",
          }}
        >
          <div className="mx-auto h-full w-3/4 bg-linear-to-r from-transparent via-white/80 to-transparent" />
        </div>
      </div>

      {/* Painel Inferior (metade de baixo da escrita) */}
      <div
        className="absolute right-0 bottom-0 left-0 h-1/2 overflow-hidden bg-[#050505] will-change-transform"
        style={{
          transform: isSplitStage ? "translateY(100%)" : "translateY(0%)",
          transition: isSplitStage ? "transform 800ms cubic-bezier(0.76, 0, 0.24, 1)" : undefined,
        }}
      >
        <div className="absolute inset-x-0 top-0 flex -translate-y-1/2 items-center justify-center">
          <div className={`translate-y-[-0.1em] leading-none ${wordmarkSizeWrapper}`}>
            <VivazWordmark visible={isWordmarkVisible} storeName={storeName} />
          </div>
        </div>

        {/* Linha fina de brasa na cor primária presa à borda superior do painel inferior */}
        <div
          className="absolute inset-x-0 top-0 h-[1.5px] bg-primary"
          style={{
            ...laserMaskStyle,
            opacity: isSplitStage ? 1 : 0,
            boxShadow: "0 0 14px 3px color-mix(in oklab, var(--primary) 90%, transparent)",
          }}
        >
          <div className="mx-auto h-full w-3/4 bg-linear-to-r from-transparent via-white/80 to-transparent" />
        </div>
      </div>

      {/* 500ms → 950ms: Feixe Laser na cor principal atravessando em 50vh */}
      <div
        className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 origin-left bg-primary will-change-transform"
        style={{
          ...laserMaskStyle,
          boxShadow: "0 0 18px 4px color-mix(in oklab, var(--primary) 95%, transparent)",
          transform: isLaserStage || isSplitStage ? "scaleX(1)" : "scaleX(0)",
          opacity: isLaserStage ? 1 : 0,
          transition: isLaserStage
            ? "transform 450ms cubic-bezier(0.22, 1, 0.36, 1), opacity 60ms linear"
            : "none",
        }}
      >
        <div className="mx-auto h-full w-3/4 bg-linear-to-r from-transparent via-white/85 to-transparent" />
      </div>
    </div>
  );
}

export default VivazSplashScreen;
