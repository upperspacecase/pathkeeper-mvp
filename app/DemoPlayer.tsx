"use client";

import React from "react";
import { Player } from "@remotion/player";
import { PathKeeperDemo } from "../remotion/PathKeeperDemo";

export default function DemoPlayer() {
  return (
    <Player
      component={PathKeeperDemo}
      durationInFrames={150}
      fps={30}
      compositionWidth={800}
      compositionHeight={600}
      autoPlay
      loop
      controls={false}
      acknowledgeRemotionLicense
      initiallyMuted
      style={{
        width: "100%",
        height: "auto",
        aspectRatio: "4 / 3",
        borderRadius: 16,
        overflow: "hidden",
        backgroundColor: "#F5F4EF",
      }}
    />
  );
}
