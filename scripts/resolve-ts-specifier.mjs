// Lets `node --experimental-strip-types` follow the .js specifiers that Vite and
// the Vercel function already resolve to .ts. Used only by the check scripts.
export async function resolve(specifier, context, nextResolve) {
  if (
    (specifier.startsWith('./') || specifier.startsWith('../')) &&
    specifier.endsWith('.js')
  ) {
    try {
      return await nextResolve(`${specifier.slice(0, -3)}.ts`, context);
    } catch {
      // Not a TypeScript source file.
    }
  }
  return nextResolve(specifier, context);
}
