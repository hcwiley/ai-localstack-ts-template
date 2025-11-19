/**
 * Primary entry point that demonstrates how to expose small, pure utilities.
 * The helpers defined here are intentionally simple to verify the toolchain
 * while keeping the codebase type-safe from day one.
 */
export interface BootstrapMetadata {
  readonly project: string;
  readonly nodeVersion: string;
  readonly workspaceGlobs: readonly string[];
}

export const describeBootstrap = (metadata: BootstrapMetadata): string => {
  const workspaceSummary = metadata.workspaceGlobs.join(', ');
  return `${metadata.project} targets Node ${metadata.nodeVersion} with workspaces: ${workspaceSummary}`;
};

/**
 * Emits a human-readable summary that can be reused by simple smoke tests
 * without duplicating logging logic.
 */
export const logBootstrapSummary = (metadata: BootstrapMetadata): void => {
  // eslint-disable-next-line no-console -- emitted intentionally for CLI parity.
  console.log(describeBootstrap(metadata));
};
