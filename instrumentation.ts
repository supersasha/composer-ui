export async function register() {
  if (process.env.NEXT_RUNTIME !== 'nodejs') {
    console.error('Next runtime is not Node.js');
    return;
  }
  const { startRuntime } = await import('./app/server/runtime');
  await startRuntime();
}
