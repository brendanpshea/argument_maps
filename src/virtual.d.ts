declare module 'virtual:lesson-sources' {
  /** Lesson file name -> YAML source (see scripts/lessonSourcesPlugin.ts). */
  const sources: Record<string, string>;
  export default sources;
}
