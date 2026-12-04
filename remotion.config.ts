/**
 * Remotion CLI configuration.
 * Rendering is intentionally not part of the current hand-off.
 */

import { Config } from '@remotion/cli/config';

Config.setRspack(true);
Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);
Config.setCodec('h264');
Config.setCrf(18);
