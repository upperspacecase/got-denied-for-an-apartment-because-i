import React from "react";
import { Composition } from "remotion";
import { DemoComposition } from "./Demo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Demo"
        component={DemoComposition}
        durationInFrames={180}
        fps={30}
        width={1280}
        height={800}
      />
    </>
  );
};
