export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy("src/admin");
  eleventyConfig.addPassthroughCopy({ "src/_headers": "_headers" });

  eleventyConfig.addCollection("guides", (api) =>
    api.getFilteredByGlob("src/guides/*.md").sort((a, b) => b.date - a.date)
  );

  eleventyConfig.addFilter("dateFmt", (d) =>
    new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" })
  );

  // Puts the ad before the 3rd section heading, or at the end of short guides.
  eleventyConfig.addFilter("injectAd", (html, ad) => {
    if (!ad) return html;
    const parts = html.split(/(?=<h2)/);
    if (parts.length < 4) return html + ad;
    parts.splice(3, 0, ad);
    return parts.join("");
  });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
