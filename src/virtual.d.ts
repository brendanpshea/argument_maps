declare module 'virtual:lesson-sources' {
  /** Lesson file name -> YAML source (see scripts/lessonSourcesPlugin.ts). */
  const sources: Record<string, string>;
  export default sources;
}

declare module 'virtual:lesson-images' {
  /** Picture file name (in lessons/images/) -> URL, for the pictures the bundled lessons use (see scripts/lessonSourcesPlugin.ts). */
  const urls: Record<string, string>;
  export default urls;
}

declare module 'virtual:course' {
  /** The checked course manifest and every deck's title (see scripts/courseManifestPlugin.ts). */
  const data: { course: import('./course/schema').Course; deckTitles: Record<string, string> };
  export default data;
}
