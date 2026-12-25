import { Composition } from "remotion";
import { DURATION, Reel } from "./Reel";
import { FPS } from "./kit";

export const RemotionRoot: React.FC = () => (
  <Composition id="KFCReel" component={Reel} durationInFrames={DURATION} fps={FPS} width={1080} height={1920} />
);
