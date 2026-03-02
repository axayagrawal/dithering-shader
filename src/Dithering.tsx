import React from "react";
import { Dithering as PaperDithering } from "@paper-design/shaders-react";

interface DitheringShaderProps {
  width: number | string;
  height: number | string;
  colorBack: string;
  colorFront: string;
  shape: "simplex" | "warp" | "dots" | "wave" | "ripple" | "swirl" | "sphere";
  type: "random" | "2x2" | "4x4" | "8x8";
  size: number;
  speed: number;
  scale: number;
  opacity: number;
}

export const DitheringShader = ({
  width = "100%",
  height = "100%",
  colorBack = "#1e22a9",
  colorFront = "#d1d1fa2e",
  shape = "swirl",
  type = "8x8",
  size = 2,
  speed = 0.18,
  scale = 1,
  opacity = 1,
}: DitheringShaderProps) => {
  return (
    <PaperDithering
      style={{ opacity }}
      width={width}
      height={height}
      colorBack={colorBack}
      colorFront={colorFront}
      shape={shape}
      type={type}
      size={size}
      speed={speed}
      scale={scale}
    />
  );
};
