import type { NextConfig } from 'next';
import { withBotId } from 'botid/next/config';
import { withWorkflow } from 'workflow/next';

const nextConfig: NextConfig = {
  // Required for the slim standalone Docker image (see Dockerfile).
  output: 'standalone',
  serverExternalPackages: ['@slack/bolt']
};

export default withWorkflow(withBotId(nextConfig));
