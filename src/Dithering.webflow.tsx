import { props } from "@webflow/data-types";
import { declareComponent } from "@webflow/react";
import { DitheringShader } from "./Dithering";

export default declareComponent(DitheringShader, {
  name: "Dithering Shader",
  props: {
    width: props.String({
      name: "Width",
      defaultValue: "100%",
    }),
    height: props.String({
      name: "Height",
      defaultValue: "100%",
    }),
    colorBack: props.String({
      name: "Background Color",
      defaultValue: "#1e22a9",
    }),
    colorFront: props.String({
      name: "Foreground Color",
      defaultValue: "#d1d1fa2e",
    }),
    shape: props.Variant({
      name: "Shape",
      options: ["simplex", "warp", "dots", "wave", "ripple", "swirl", "sphere"],
      defaultValue: "swirl",
    }),
    type: props.Variant({
      name: "Dither Type",
      options: ["random", "2x2", "4x4", "8x8"],
      defaultValue: "8x8",
    }),
    size: props.Number({
      name: "Size",
      defaultValue: 2,
      min: 1,
      max: 20,
    }),
    speed: props.Number({
      name: "Speed",
      defaultValue: 0.18,
      min: 0,
      max: 5,
    }),
    scale: props.Number({
      name: "Scale",
      defaultValue: 1,
      min: 0.01,
      max: 4,
    }),
    opacity: props.Number({
      name: "Opacity",
      defaultValue: 1,
      min: 0,
      max: 1,
    }),
  },
});
