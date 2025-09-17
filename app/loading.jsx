import React from "react";
import plane from "./aStyle/animation.gif";
import Image from "next/image";

export default function Loading() {
  return <Image className="loading" width={150} height={150} src={plane} alt="Loading image"/>;
}
