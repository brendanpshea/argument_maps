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
