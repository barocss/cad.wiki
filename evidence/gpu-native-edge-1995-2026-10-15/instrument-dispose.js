async (page) => {
  await page.addInitScript(() => {
    const proto = WebGL2RenderingContext.prototype;
    const kinds = [['Buffer','createBuffer','deleteBuffer'], ['VertexArray','createVertexArray','deleteVertexArray'], ['Program','createProgram','deleteProgram'], ['Shader','createShader','deleteShader']];
    const counters = {};
    for (const [kind, makeName, dropName] of kinds) {
      const live = new Set();
      const make = proto[makeName];
      const drop = proto[dropName];
      counters[kind] = { created: 0, deleted: 0, unknownDeletes: 0, live };
      proto[makeName] = function (...args) {
        const handle = make.apply(this, args);
        if (handle) { live.add(handle); counters[kind].created++; }
        return handle;
      };
      proto[dropName] = function (handle) {
        if (handle) {
          counters[kind].deleted++;
          if (!live.delete(handle)) counters[kind].unknownDeletes++;
        }
        return drop.call(this, handle);
      };
    }
    window.__gpuHandleCounts = () => Object.fromEntries(Object.entries(counters).map(([name, c]) => [name, { created: c.created, deleted: c.deleted, unknownDeletes: c.unknownDeletes, live: c.live.size }]));
  });
  await page.reload();
  return await page.evaluate(() => ({ counts: window.__gpuHandleCounts(), dpr: devicePixelRatio, disposed: window.__nativeEdgeProbes.snapshot().disposed, glError: document.querySelector('canvas').getContext('webgl2').getError() }));
}
