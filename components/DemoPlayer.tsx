"use client";

import { Player } from "@remotion/player";
import { DemoComposition } from "@/remotion/Demo";

export default function DemoPlayer() {
  return (
    <Player
      component={DemoComposition}
      durationInFrames={180}
      fps={30}
      compositionWidth={1280}
      compositionHeight={800}
      autoPlay
      loop
      controls={false}
      clickToPlay={false}
      doubleClickToFullscreen={false}
      style={{
        width: "100%",
        height: "auto",
        aspectRatio: "1280 / 800",
        borderRadius: 18,
        overflow: "hidden",
        boxShadow:
          "0 40px 80px -20px rgba(11,13,18,0.18), 0 10px 30px -10px rgba(11,13,18,0.12)",
      }}
    />
  );
}
