import type { MetadataRoute } from 'next';

import { manifest as manifestData } from '-/lib/manifest';

export default function manifest(): MetadataRoute.Manifest {
  return manifestData;
}
