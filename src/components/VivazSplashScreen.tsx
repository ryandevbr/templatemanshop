import { useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";

type SplashStage = "hidden" | "appear" | "laser" | "split";

function VivazWordmark({ visible }: { visible: boolean }) {
  return (
    <div
      className={`inline-flex origin-center items-baseline pl-[0.14em] font-serif-brand text-6xl leading-none font-medium tracking-[0.14em] whitespace-nowrap transition-all duration-500 ease-out sm:text-8xl ${
        visible ? "scale-100 opacity-100" : "scale-95 opacity-0"
      }`}
    >
      <span className="text-[#FFFFFF]">VIV</span>
      <svg
        viewBox="0 0 86 100"
        aria-hidden="true"
        className="mr-[0.12em] -ml-[0.03em] inline-block h-[0.71em] w-auto shrink-0 self-baseline overflow-visible"
      >
        <path
          fill="#E61919"
          d="M42.5 0 L45.5 0 L74.24 90 Q76.1 95.8 83.5 95.8 L83.5 100 L53 100 L53 95.8 Q61.6 95.8 59.77 90 L39.7 26.2 L19.0 90 Q17.1 95.8 25.5 95.8 L25.5 100 L2.5 100 L2.5 95.8 Q10.9 95.8 12.81 90 Z"
        />
      </svg>
      <span className="text-[#FFFFFF]">Z</span>
    </div>
  );
}

export function VivazSplashScreen() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const isAdminRoute =
    pathname === "/admin" ||
    pathname.startsWith("/admin/") ||
    (typeof window !== "undefined" && window.location.pathname.startsWith("/admin"));

  const [visible, setVisible] = useState<boolean>(() => !isAdminRoute);
  const [stage, setStage] = useState<SplashStage>("hidden");

  useEffect(() => {
    if (isAdminRoute) {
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
  }, [isAdminRoute]);

  if (isAdminRoute || !visible) {
    return null;
  }

  const isWordmarkVisible = stage !== "hidden";
  const isLaserStage = stage === "laser";
  const isSplitStage = stage === "split";

  return (
    <div
      data-vivaz-splash=""
      aria-hidden="true"
      className={`fixed inset-0 z-[9999] overflow-hidden select-none ${
        isSplitStage ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Fundo preto sólido antes da abertura para evitar fresta subpixel em 50vh */}
      {!isSplitStage && <div className="absolute inset-0 bg-[#050505]" />}

      {/* Painel Superior (metade de cima da escrita VIVAZ) */}
      <div
        className="absolute top-0 right-0 left-0 h-1/2 overflow-hidden bg-[#050505] will-change-transform"
        style={{
          transform: isSplitStage ? "translateY(-100%)" : "translateY(0%)",
          transition: isSplitStage ? "transform 800ms cubic-bezier(0.76, 0, 0.24, 1)" : undefined,
        }}
      >
        <div className="absolute inset-x-0 bottom-0 flex translate-y-1/2 items-center justify-center">
          <div className="-translate-y-[0.10em] text-6xl leading-none sm:text-8xl">
            <VivazWordmark visible={isWordmarkVisible} />
          </div>
        </div>

        {/* Linha fina de brasa vermelha na borda inferior do painel superior */}
        <div
          className="absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-transparent via-red-500 to-transparent"
          style={{
            opacity: isSplitStage ? 1 : 0,
            boxShadow: "0 0 14px 3px rgba(239, 68, 68, 0.9)",
          }}
        >
          <div className="mx-auto h-full w-3/4 bg-gradient-to-r from-transparent via-red-200/85 to-transparent" />
        </div>
      </div>

      {/* Painel Inferior (metade de baixo da escrita VIVAZ) */}
      <div
        className="absolute right-0 bottom-0 left-0 h-1/2 overflow-hidden bg-[#050505] will-change-transform"
        style={{
          transform: isSplitStage ? "translateY(100%)" : "translateY(0%)",
          transition: isSplitStage ? "transform 800ms cubic-bezier(0.76, 0, 0.24, 1)" : undefined,
        }}
      >
        <div className="absolute inset-x-0 top-0 flex -translate-y-1/2 items-center justify-center">
          <div className="-translate-y-[0.10em] text-6xl leading-none sm:text-8xl">
            <VivazWordmark visible={isWordmarkVisible} />
          </div>
        </div>

        {/* Linha fina de brasa vermelha na borda superior do painel inferior */}
        <div
          className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-red-500 to-transparent"
          style={{
            opacity: isSplitStage ? 1 : 0,
            boxShadow: "0 0 14px 3px rgba(239, 68, 68, 0.9)",
          }}
        >
          <div className="mx-auto h-full w-3/4 bg-gradient-to-r from-transparent via-red-200/85 to-transparent" />
        </div>
      </div>

      {/* 500ms → 950ms: Feixe Laser Vermelho Central atravessando em 50vh */}
      <div
        className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 origin-left bg-gradient-to-r from-transparent via-red-500 to-transparent will-change-transform"
        style={{
          boxShadow: "0 0 18px 4px rgba(239, 68, 68, 0.95)",
          transform: isLaserStage || isSplitStage ? "scaleX(1)" : "scaleX(0)",
          opacity: isLaserStage ? 1 : 0,
          transition: isLaserStage
            ? "transform 450ms cubic-bezier(0.22, 1, 0.36, 1), opacity 60ms linear"
            : "none",
        }}
      >
        <div className="mx-auto h-full w-3/4 bg-gradient-to-r from-transparent via-red-200/90 to-transparent" />
      </div>
    </div>
  );
}

export default VivazSplashScreen;
