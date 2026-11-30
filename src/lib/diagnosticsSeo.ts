/** Metadata for both internal diagnostics aliases; never index the console. */
export const diagnosticsHead = () => ({
  meta: [
    { title: "Diagnóstico SEO | Schemas & Open Graph" },
    { name: "robots", content: "noindex, nofollow" },
  ],
});
