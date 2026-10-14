// packages/barocss-gpu/src/scene-front.ts
var SCENE_PARSE_LIMITS = Object.freeze({ sourceBytes: 65536, tokens: 65536, objects: 32, rules: 128, declarations: 512, astNodes: 4096, nesting: 2 });

// packages/barocss-gpu/src/gpu-data.ts
function ownRecord(value, allowed, required = allowed, path = "input") {
  if (!value || typeof value !== "object" || ![Object.prototype, null].includes(Object.getPrototypeOf(value))) throw new Error(`${path} must be a plain data record`);
  const keys = Reflect.ownKeys(value);
  if (keys.length > allowed.length || keys.some((k) => typeof k !== "string" || !allowed.includes(k))) throw new Error(`${path} has missing or unsupported data fields`);
  const descriptors = Object.getOwnPropertyDescriptors(value);
  if (keys.some((k) => typeof k !== "string" || !allowed.includes(k) || !("value" in descriptors[k]) || !descriptors[k].enumerable) || required.some((k) => !Object.hasOwn(descriptors, k))) throw new Error(`${path} has missing or unsupported data fields`);
  return Object.fromEntries(Object.entries(descriptors).map(([k, d]) => [k, d.value]));
}
function copyGpuData(value) {
  if (Array.isArray(value)) return value.map((v) => copyGpuData(v));
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, copyGpuData(v)]));
  return value;
}
function freezeGpuData(value) {
  if (value && typeof value === "object") {
    for (const child of Object.values(value)) freezeGpuData(child);
    Object.freeze(value);
  }
  return value;
}

// packages/barocss-gpu/src/camera.ts
var DEFAULT_CAMERA = {
  eye: [0, 0, 6],
  target: [0, 0, 0],
  up: [0, 1, 0],
  fovYDegrees: 45,
  near: 0.01,
  far: 100
};
function requireValue(condition, message) {
  if (!condition) throw new RangeError(message);
}
function vector(input, label, limit) {
  requireValue(
    Array.isArray(input) && Object.getPrototypeOf(input) === Array.prototype && input.length === 3,
    `${label} must be a plain XYZ array`
  );
  requireValue(Reflect.ownKeys(input).length === 4, `${label} must be dense JSON data without additional fields`);
  const result = [];
  for (let i = 0; i < 3; i++) {
    const descriptor = Object.getOwnPropertyDescriptor(input, String(i));
    requireValue(descriptor && "value" in descriptor && descriptor.enumerable && typeof descriptor.value === "number" && Number.isFinite(descriptor.value) && Math.abs(descriptor.value) <= limit, `${label} must contain bounded finite JSON numbers`);
    result.push(descriptor.value);
  }
  return result;
}
function dot(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}
function cross(a, b) {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}
function normalized(a) {
  const scale = Math.max(...a.map(Math.abs));
  const scaled = a.map((n) => n / scale), length = Math.hypot(...scaled);
  return scaled.map((n) => n / length);
}
function matrices(camera, aspect) {
  const backward = normalized(camera.eye.map((n, i) => n - camera.target[i]));
  const up = normalized(camera.up), sideCross = cross(up, backward);
  requireValue(Math.hypot(...sideCross) >= 1e-6, "Camera forward and up axes are singular");
  const right = normalized(sideCross), vertical = cross(backward, right);
  const view = Float32Array.from([
    right[0],
    vertical[0],
    backward[0],
    0,
    right[1],
    vertical[1],
    backward[1],
    0,
    right[2],
    vertical[2],
    backward[2],
    0,
    -dot(right, camera.eye),
    -dot(vertical, camera.eye),
    -dot(backward, camera.eye),
    1
  ]);
  requireValue(Math.fround(camera.near) < Math.fround(camera.far), "Camera Float32 clipping planes collapse");
  const focal = 1 / Math.tan(camera.fovYDegrees * Math.PI / 360), range = camera.far - camera.near;
  const projection = Float32Array.from([
    focal / aspect,
    0,
    0,
    0,
    0,
    focal,
    0,
    0,
    0,
    0,
    -(camera.far + camera.near) / range,
    -1,
    0,
    0,
    -2 * camera.far * camera.near / range,
    0
  ]);
  requireValue([...view, ...projection].every(Number.isFinite), "Camera Float32 matrices must be finite");
  requireValue(
    projection[0] > 0 && projection[5] > 0 && projection[10] < -1 && projection[14] < 0,
    "Camera Float32 projection loses axes or clipping depth"
  );
  for (const [depth, expected] of [[camera.near, -1], [camera.far, 1]]) {
    const z2 = -Math.fround(depth);
    const clip = Math.fround(Math.fround(projection[10] * z2) + projection[14]);
    requireValue(Math.abs(clip / -z2 - expected) <= 1e-3, "Camera Float32 clipping endpoints are ill-conditioned");
  }
  const axes = [0, 1, 2].map((row) => [view[row], view[4 + row], view[8 + row]]);
  requireValue(
    axes.every((axis) => Math.abs(dot(axis, axis) - 1) <= 1e-5) && Math.abs(dot(axes[0], axes[1])) <= 1e-5 && Math.abs(dot(axes[1], axes[2])) <= 1e-5 && Math.abs(dot(axes[0], axes[2])) <= 1e-5 && dot(cross(axes[0], axes[1]), axes[2]) > 0.99999,
    "Camera Float32 axes are ill-conditioned"
  );
  const z = (point) => Math.fround(Math.fround(Math.fround(Math.fround(view[2] * Math.fround(point[0])) + Math.fround(view[6] * Math.fround(point[1]))) + Math.fround(view[10] * Math.fround(point[2]))) + view[14]);
  const separation = Math.hypot(...camera.eye.map((n, i) => n - camera.target[i]));
  requireValue(z(camera.eye) - z(camera.target) >= separation * 0.5, "Camera Float32 eye and target collapse");
  return { view, projection };
}
function validateMeshCamera(input) {
  requireValue(
    input !== null && typeof input === "object" && Object.getPrototypeOf(input) === Object.prototype,
    "Camera must be a plain JSON object"
  );
  const keys = ["eye", "target", "up", "fovYDegrees", "near", "far"];
  const actual = Reflect.ownKeys(input);
  requireValue(
    actual.length === keys.length && actual.every((key) => typeof key === "string" && keys.includes(key)),
    "Camera has missing or unsupported fields"
  );
  const data = {};
  for (const key of keys) {
    const descriptor = Object.getOwnPropertyDescriptor(input, key);
    requireValue(descriptor && "value" in descriptor && descriptor.enumerable, `Camera.${key} must be JSON data`);
    data[key] = descriptor.value;
  }
  const eye = vector(data.eye, "Camera.eye", 1e3), target = vector(data.target, "Camera.target", 1e3);
  const up = vector(data.up, "Camera.up", Number.MAX_VALUE);
  requireValue(Math.hypot(...eye.map((n, i) => n - target[i])) >= 1e-4, "Camera eye-target separation must be at least 1e-4");
  requireValue(Math.hypot(...up) >= 1e-6, "Camera up length must be at least 1e-6");
  requireValue(
    typeof data.fovYDegrees === "number" && Number.isFinite(data.fovYDegrees) && data.fovYDegrees >= 10 && data.fovYDegrees <= 100,
    "Camera FOV must be in 10..100 degrees"
  );
  requireValue(
    typeof data.near === "number" && Number.isFinite(data.near) && data.near >= 1e-4 && typeof data.far === "number" && Number.isFinite(data.far) && data.near < data.far && data.far <= 1e4,
    "Camera clipping requires 1e-4 <= near < far <= 10000"
  );
  const result = { eye, target, up, fovYDegrees: data.fovYDegrees, near: data.near, far: data.far };
  matrices(result, 1);
  for (const owned of [eye, target, up, result]) Object.freeze(owned);
  return result;
}
function prepareCamera(camera, aspect) {
  requireValue(typeof aspect === "number" && Number.isFinite(aspect) && aspect > 0, "Camera aspect must be finite and positive");
  return matrices(validateMeshCamera(camera === void 0 ? DEFAULT_CAMERA : camera), aspect);
}

// packages/barocss-gpu/src/mesh-packet.ts
function requireValue2(condition, message) {
  if (!condition) throw new RangeError(message);
}
function validateMeshGeometry(positions, normals, indices, label) {
  for (let t = 0; t < indices.length; t += 3) {
    const a = indices[t] * 3, b = indices[t + 1] * 3, c = indices[t + 2] * 3;
    requireValue2(a !== b && b !== c && a !== c, `${label} triangle repeats an index`);
    const ux = positions[b] - positions[a], uy = positions[b + 1] - positions[a + 1], uz = positions[b + 2] - positions[a + 2];
    const vx = positions[c] - positions[a], vy = positions[c + 1] - positions[a + 1], vz = positions[c + 2] - positions[a + 2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    requireValue2(
      Number.isFinite(nx) && Number.isFinite(ny) && Number.isFinite(nz) && Math.hypot(nx, ny, nz) > 0,
      `${label} triangle has zero area or unsafe geometry`
    );
    for (const vertex2 of [a, b, c]) {
      const dot4 = nx * normals[vertex2] + ny * normals[vertex2 + 1] + nz * normals[vertex2 + 2];
      requireValue2(Number.isFinite(dot4) && dot4 > 0, `${label} triangle winding disagrees with vertex normals`);
    }
  }
}

// packages/barocss-gpu/src/triangle-geometry.ts
var TriangleGeometryDiagnosticCode = Object.freeze({
  INPUT: "INPUT",
  VERSION: "VERSION",
  BUDGET: "BUDGET",
  GEOMETRY: "GEOMETRY",
  REPRESENTATION: "REPRESENTATION"
});
var TriangleGeometryError = class extends Error {
  code;
  constructor(code, detail, cause) {
    super(
      ("Triangle geometry: " + detail).slice(0, 1024),
      cause === void 0 ? void 0 : { cause }
    );
    this.name = "TriangleGeometryError";
    this.code = code;
  }
};
var CODE = TriangleGeometryDiagnosticCode;
var MAX_VERTICES = 131072;
var MAX_TRIANGLES = 131072;
var MAX_NUMERIC_VALUES = 1441792;
var MAX_BUFFER_BYTES = 5767168;
var FIELDS = [
  "format",
  "version",
  "id",
  "coordinateSystem",
  "positionUnit",
  "winding",
  "positions",
  "normals",
  "uvs",
  "indices"
];
function check(condition, code, detail) {
  if (!condition) throw new TriangleGeometryError(code, detail);
}
function guarded(code, detail, action) {
  try {
    return action();
  } catch (cause) {
    if (cause instanceof TriangleGeometryError) throw cause;
    throw new TriangleGeometryError(code, detail, cause);
  }
}
function arrayLength(input, maximum, label) {
  check(
    Array.isArray(input) && Object.getPrototypeOf(input) === Array.prototype,
    CODE.INPUT,
    label + " must be a plain array"
  );
  const descriptor = Object.getOwnPropertyDescriptor(input, "length");
  check(descriptor && "value" in descriptor && Number.isInteger(descriptor.value) && descriptor.value >= 0, CODE.INPUT, label + " requires an own array length");
  const length = descriptor.value;
  check(length <= maximum, CODE.BUDGET, label + " exceeds the source cardinality limit");
  return length;
}
function copyNumbers(input, length, label) {
  const source = input, keys = Reflect.ownKeys(source);
  check(
    keys.length === length + 1,
    CODE.INPUT,
    label + " must be dense without additional fields or symbols"
  );
  for (const key of keys) {
    if (key === "length") continue;
    check(typeof key === "string" && /^(0|[1-9]\d*)$/.test(key) && Number(key) < length, CODE.INPUT, label + " has unsupported array keys");
  }
  const result = new Array(length);
  for (let index = 0; index < length; index++) {
    const descriptor = Object.getOwnPropertyDescriptor(source, String(index));
    check(
      descriptor && "value" in descriptor && descriptor.enumerable && typeof descriptor.value === "number" && Number.isFinite(descriptor.value),
      CODE.INPUT,
      label + "[" + index + "] must be finite own numeric data"
    );
    result[index] = descriptor.value;
  }
  return result;
}
function requireFloat32(values, label) {
  for (let index = 0; index < values.length; index++) {
    const value = values[index], converted = Math.fround(value);
    check(
      Number.isFinite(converted) && (value === 0 || converted !== 0),
      CODE.REPRESENTATION,
      label + "[" + index + "] loses nonzero finite Float32 representation"
    );
  }
}
function prepareTriangleGeometry(input) {
  const data = guarded(
    CODE.INPUT,
    "Exact plain authored data fields are required",
    () => ownRecord(input, FIELDS)
  );
  check(
    data.format === "barocss-gpu-triangle-geometry" && data.version === 0 && data.coordinateSystem === "right-handed-y-up" && data.positionUnit === "scene" && data.winding === "ccw",
    CODE.VERSION,
    "Only triangle geometry0/right-handed-y-up/scene/ccw metadata is supported"
  );
  check(
    typeof data.id === "string" && /^[A-Za-z_][A-Za-z0-9_.:-]{0,63}$/.test(data.id),
    CODE.INPUT,
    "id must be an ASCII identifier of 1..64 characters"
  );
  const lengths = guarded(CODE.INPUT, "Bounded plain attribute arrays are required", () => ({
    positions: arrayLength(data.positions, MAX_VERTICES * 3, "positions"),
    normals: arrayLength(data.normals, MAX_VERTICES * 3, "normals"),
    uvs: arrayLength(data.uvs, MAX_VERTICES * 2, "uvs"),
    indices: arrayLength(data.indices, MAX_TRIANGLES * 3, "indices")
  }));
  const numericValues = lengths.positions + lengths.normals + lengths.uvs + lengths.indices;
  check(numericValues <= MAX_NUMERIC_VALUES, CODE.BUDGET, "Aggregate numeric source limit exceeded");
  check(
    lengths.positions >= 9 && lengths.positions % 3 === 0,
    CODE.GEOMETRY,
    "positions require 3..131072 complete XYZ vertices"
  );
  const vertexCount = lengths.positions / 3;
  check(
    lengths.normals === lengths.positions && lengths.uvs === vertexCount * 2,
    CODE.GEOMETRY,
    "Normals and UV counts must match all positions"
  );
  check(
    lengths.indices >= 3 && lengths.indices % 3 === 0,
    CODE.GEOMETRY,
    "indices require 1..131072 complete triangles"
  );
  const triangleCount = lengths.indices / 3;
  const arrays = guarded(CODE.INPUT, "Dense finite own numerical attributes are required", () => ({
    positions: copyNumbers(data.positions, lengths.positions, "positions"),
    normals: copyNumbers(data.normals, lengths.normals, "normals"),
    uvs: copyNumbers(data.uvs, lengths.uvs, "uvs"),
    indices: copyNumbers(data.indices, lengths.indices, "indices")
  }));
  check(
    arrays.positions.every((n) => Math.abs(n) <= 1e3),
    CODE.GEOMETRY,
    "Original positions must remain within 1000 scene units"
  );
  check(
    arrays.uvs.every((n) => Math.abs(n) <= 1e3),
    CODE.GEOMETRY,
    "Original UV values must remain within 1000"
  );
  for (let index = 0; index < lengths.normals; index += 3) {
    const length = Math.hypot(arrays.normals[index], arrays.normals[index + 1], arrays.normals[index + 2]);
    check(
      Number.isFinite(length) && Math.abs(length - 1) <= 1e-6,
      CODE.GEOMETRY,
      "Original normals must have unit length within 1e-6"
    );
  }
  let maximumIndex = 0;
  for (const index of arrays.indices) {
    check(
      Number.isInteger(index) && index >= 0 && index < vertexCount,
      CODE.GEOMETRY,
      "Original indices must address an existing vertex"
    );
    maximumIndex = Math.max(maximumIndex, index);
  }
  guarded(
    CODE.GEOMETRY,
    "Original triangle geometry refused",
    () => validateMeshGeometry(arrays.positions, arrays.normals, arrays.indices, "Original triangle geometry")
  );
  requireFloat32(arrays.positions, "positions");
  requireFloat32(arrays.normals, "normals");
  requireFloat32(arrays.uvs, "uvs");
  const indexType = maximumIndex <= 65535 ? "uint16" : "uint32";
  const bufferBytes = (lengths.positions + lengths.normals + lengths.uvs) * 4 + lengths.indices * (indexType === "uint16" ? 2 : 4);
  check(bufferBytes <= MAX_BUFFER_BYTES, CODE.BUDGET, "Derived buffer byte limit exceeded");
  const minimum = [Infinity, Infinity, Infinity], maximum = [-Infinity, -Infinity, -Infinity];
  for (let index = 0; index < lengths.positions; index++) {
    const axis = index % 3, value = arrays.positions[index];
    minimum[axis] = Math.min(minimum[axis], value);
    maximum[axis] = Math.max(maximum[axis], value);
  }
  const positions = Float32Array.from(arrays.positions), normals = Float32Array.from(arrays.normals);
  const uvs = Float32Array.from(arrays.uvs);
  const indices = indexType === "uint16" ? Uint16Array.from(arrays.indices) : Uint32Array.from(arrays.indices);
  guarded(
    CODE.REPRESENTATION,
    "Derived Float32 triangle geometry refused",
    () => validateMeshGeometry(positions, normals, indices, "Float32 triangle geometry")
  );
  for (const array2 of Object.values(arrays)) Object.freeze(array2);
  const geometry = Object.freeze({
    format: "barocss-gpu-triangle-geometry",
    version: 0,
    id: data.id,
    coordinateSystem: "right-handed-y-up",
    positionUnit: "scene",
    winding: "ccw",
    ...arrays
  });
  Object.freeze(minimum);
  Object.freeze(maximum);
  const bounds = Object.freeze({ min: minimum, max: maximum });
  return Object.freeze({
    geometry,
    positions,
    normals,
    uvs,
    indices,
    indexType,
    vertexCount,
    triangleCount,
    bounds,
    bufferBytes
  });
}

// packages/barocss-gpu/src/compiler.ts
var GPU_LIMITS = Object.freeze({ maxObjects: 32, maxSteps: 128, maxDistance: 100, epsilon: 1e-3, maxShaderBytes: 65536 });

// packages/barocss-gpu/src/mesh-scene-transform.ts
function sceneRotation(pose) {
  const qLength = Math.hypot(...pose.rotationXYZW), [x, y, z, w] = pose.rotationXYZW.map((n) => n / qLength);
  const rotation = [1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w), 2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w), 2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)];
  return (a, b, c) => [rotation[0] * a + rotation[1] * b + rotation[2] * c, rotation[3] * a + rotation[4] * b + rotation[5] * c, rotation[6] * a + rotation[7] * b + rotation[8] * c];
}

// packages/barocss-gpu/src/engine-scene.ts
var EngineSceneDiagnosticCode = Object.freeze({
  INPUT: "INPUT",
  VERSION: "VERSION",
  BUDGET: "BUDGET",
  REFERENCE: "REFERENCE",
  TRANSFORM: "TRANSFORM",
  GEOMETRY: "GEOMETRY",
  REPRESENTATION: "REPRESENTATION",
  CAMERA: "CAMERA"
});
var EngineSceneError = class extends Error {
  code;
  constructor(code, detail, cause) {
    super(("Engine scene: " + detail).slice(0, 1024), cause === void 0 ? void 0 : { cause });
    this.name = "EngineSceneError";
    this.code = code;
  }
};
var CODE2 = EngineSceneDiagnosticCode;
var ROOT_FIELDS = [
  "format",
  "version",
  "id",
  "coordinateSystem",
  "positionUnit",
  "background",
  "camera",
  "geometries",
  "materials",
  "nodes"
];
var GEOMETRY_FIELDS = [
  "format",
  "version",
  "id",
  "coordinateSystem",
  "positionUnit",
  "winding",
  "positions",
  "normals",
  "uvs",
  "indices"
];
var NODE_FIELDS = ["id", "type", "parentId", "translation", "rotationXYZW", "scale", "visible"];
function check2(value, code, detail) {
  if (!value) throw new EngineSceneError(code, detail);
}
function guard(code, detail, action) {
  try {
    return action();
  } catch (cause) {
    if (cause instanceof EngineSceneError) throw cause;
    throw new EngineSceneError(code, detail, cause);
  }
}
function record(input, fields, label) {
  return guard(CODE2.INPUT, label + " requires exact own plain data", () => ownRecord(input, fields, fields, label));
}
function identifier(input, label) {
  check2(
    typeof input === "string" && /^[A-Za-z_][A-Za-z0-9_.:-]{0,63}$/.test(input),
    CODE2.INPUT,
    label + " must be an ASCII identifier of 1..64 characters"
  );
  return input;
}
function arrayLength2(input, maximum, label) {
  check2(
    Array.isArray(input) && Object.getPrototypeOf(input) === Array.prototype,
    CODE2.INPUT,
    label + " must be a plain array"
  );
  const descriptor = Object.getOwnPropertyDescriptor(input, "length");
  check2(
    descriptor && "value" in descriptor && Number.isInteger(descriptor.value) && descriptor.value >= 0,
    CODE2.INPUT,
    label + " requires a plain array length"
  );
  check2(descriptor.value <= maximum, CODE2.BUDGET, label + " exceeds its cardinality limit");
  return descriptor.value;
}
function arrayDescriptors(input, length, label) {
  const source = input, keys = Reflect.ownKeys(source);
  check2(keys.length === length + 1, CODE2.INPUT, label + " must be dense without hidden, extra or symbol fields");
  for (const key of keys) if (key !== "length") {
    check2(
      typeof key === "string" && /^(0|[1-9]\d*)$/.test(key) && Number(key) < length,
      CODE2.INPUT,
      label + " has unsupported array keys"
    );
    const descriptor = Object.getOwnPropertyDescriptor(source, key);
    check2(
      descriptor && "value" in descriptor && descriptor.enumerable,
      CODE2.INPUT,
      label + " elements must be own enumerable data"
    );
  }
}
function ownArray(input, maximum, label) {
  const length = arrayLength2(input, maximum, label);
  arrayDescriptors(input, length, label);
  return Array.from({ length }, (_, i) => Object.getOwnPropertyDescriptor(input, String(i)).value);
}
function numbers(input, count, label) {
  const length = arrayLength2(input, Number.MAX_SAFE_INTEGER, label);
  check2(length === count, CODE2.INPUT, label + " has an incorrect fixed attribute count");
  arrayDescriptors(input, count, label);
  const values = Array.from({ length: count }, (_, i) => Object.getOwnPropertyDescriptor(input, String(i)).value);
  check2(
    values.every((n) => typeof n === "number" && Number.isFinite(n)),
    CODE2.INPUT,
    label + " requires " + count + " finite numeric values"
  );
  return values;
}
function rgb(input, label) {
  const value = numbers(input, 3, label);
  check2(value.every((n) => n >= 0 && n <= 1), CODE2.INPUT, label + " requires linear RGB in 0..1");
  Object.freeze(value);
  return value;
}
function material(input) {
  const data = record(input, ["id", "type", "colorSpace", "color"], "material");
  check2(data.type === "unlit" && data.colorSpace === "linear", CODE2.VERSION, "Only unlit/linear material0 is supported");
  return Object.freeze({ id: identifier(data.id, "material.id"), type: "unlit", colorSpace: "linear", color: rgb(data.color, "material.color") });
}
function node(input) {
  const tag = guard(CODE2.INPUT, "Node fields must be own plain data", () => ownRecord(
    input,
    [...NODE_FIELDS, "geometryId", "materialId"],
    ["type"],
    "node"
  ));
  check2(tag.type === "group" || tag.type === "mesh", CODE2.INPUT, "Node type must be group or mesh");
  const data = record(input, tag.type === "group" ? NODE_FIELDS : [...NODE_FIELDS, "geometryId", "materialId"], "node");
  const id = identifier(data.id, "node.id"), parentId = data.parentId === null ? null : identifier(data.parentId, "node.parentId");
  const translation = numbers(data.translation, 3, "node.translation");
  const rotationXYZW = numbers(data.rotationXYZW, 4, "node.rotationXYZW");
  const scale = numbers(data.scale, 3, "node.scale");
  check2(
    translation.every((n) => Math.abs(n) <= 1e3) && scale.every((n) => n >= 0.01 && n <= 100) && rotationXYZW.every((n) => Math.abs(n) <= 1) && Math.abs(Math.hypot(...rotationXYZW) - 1) <= 1e-9,
    CODE2.TRANSFORM,
    "Authored SRT requires bounded translation, positive scale and a unit quaternion within1e-9"
  );
  check2(typeof data.visible === "boolean", CODE2.INPUT, "node.visible must be explicit boolean data");
  for (const array2 of [translation, rotationXYZW, scale]) Object.freeze(array2);
  const common = { id, parentId, translation, rotationXYZW, scale, visible: data.visible };
  return tag.type === "group" ? Object.freeze({ ...common, type: "group" }) : Object.freeze({ ...common, type: "mesh", geometryId: identifier(data.geometryId, "node.geometryId"), materialId: identifier(data.materialId, "node.materialId") });
}
function preflightGeometries(inputs) {
  let values = 0, vertices = 0, triangles = 0;
  const rows = inputs.map((input) => {
    const data = record(input, GEOMETRY_FIELDS, "geometry"), lengths = {
      positions: arrayLength2(data.positions, 393216, "geometry.positions"),
      normals: arrayLength2(data.normals, 393216, "geometry.normals"),
      uvs: arrayLength2(data.uvs, 262144, "geometry.uvs"),
      indices: arrayLength2(data.indices, 393216, "geometry.indices")
    };
    values += lengths.positions + lengths.normals + lengths.uvs + lengths.indices;
    vertices += lengths.positions / 3;
    triangles += lengths.indices / 3;
    check2(
      values <= 2883584 && vertices <= 262144 && triangles <= 262144,
      CODE2.BUDGET,
      "Aggregate geometry source slots, vertices or triangles exceed scene limits"
    );
    return { input, data, lengths, vertexCount: lengths.positions / 3 };
  });
  for (const row of rows) for (const field of ["positions", "normals", "uvs", "indices"])
    arrayDescriptors(row.data[field], row.lengths[field], "geometry." + field);
  return rows;
}
function prepareGeometry(input) {
  try {
    return prepareTriangleGeometry(input);
  } catch (cause) {
    if (cause instanceof TriangleGeometryError) {
      const code = ["INPUT", "VERSION", "BUDGET", "REPRESENTATION"].includes(cause.code) ? cause.code : CODE2.GEOMETRY;
      throw new EngineSceneError(code, "Triangle resource preparation refused", cause);
    }
    throw new EngineSceneError(CODE2.GEOMETRY, "Triangle resource preparation refused", cause);
  }
}
function unique(items, getId, label) {
  const result = /* @__PURE__ */ new Map();
  for (const item of items) {
    const id = getId(item);
    check2(!result.has(id), CODE2.REFERENCE, "Duplicate " + label + " ID: " + id);
    result.set(id, item);
  }
  return result;
}
function localMatrix(source) {
  const rotate = sceneRotation({ translationMm: source.translation, rotationXYZW: source.rotationXYZW, scale: source.scale });
  const x = rotate(source.scale[0], 0, 0), y = rotate(0, source.scale[1], 0), z = rotate(0, 0, source.scale[2]);
  return [...x, 0, ...y, 0, ...z, 0, ...source.translation, 1];
}
function multiply(a, b) {
  const result = new Array(16);
  for (let column = 0; column < 4; column++) for (let row = 0; row < 4; row++) {
    let value = a[row] * b[column * 4];
    for (let i = 1; i < 4; i++) value += a[i * 4 + row] * b[column * 4 + i];
    result[column * 4 + row] = value;
  }
  return result;
}
function normalMatrix(world, code) {
  check2(Array.from(world).every((n) => Number.isFinite(n) && Math.abs(n) <= 1e6), code, "Derived matrix entries must be finite and within1e6");
  check2([world[12], world[13], world[14]].every((n) => Math.abs(n) <= 1e3), code, "World translation exceeds1000 scene units");
  const a = [world[0], world[1], world[2]], b = [world[4], world[5], world[6]], c = [world[8], world[9], world[10]];
  const lengths = [Math.hypot(...a), Math.hypot(...b), Math.hypot(...c)];
  check2(lengths.every((n) => Number.isFinite(n) && n >= 1e-6 && n <= 1e6), code, "World basis lengths must remain in1e-6..1e6");
  const cross4 = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  const bc = cross4(b, c), ca = cross4(c, a), ab = cross4(a, b), determinant = a[0] * bc[0] + a[1] * bc[1] + a[2] * bc[2];
  check2(
    Number.isFinite(determinant) && determinant > 0 && determinant / (lengths[0] * lengths[1] * lengths[2]) >= 1e-8,
    code,
    "World matrix must have a positive normalized determinant of at least1e-8"
  );
  const result = [...bc, ...ca, ...ab].map((n) => n / determinant);
  check2(result.every((n) => Number.isFinite(n) && Math.abs(n) <= 1e6), code, "Inverse-transpose normal matrix exceeds finite1e6 bounds");
  return result;
}
function floatMatrix(matrix) {
  for (const n of matrix) check2(
    Number.isFinite(Math.fround(n)) && (n === 0 || Math.fround(n) !== 0),
    CODE2.REPRESENTATION,
    "A nonzero matrix entry loses finite Float32 representation"
  );
  return Float32Array.from(matrix);
}
function numberVector(matrix, stride, value, translation) {
  return [0, 1, 2].map((row) => matrix[row] * value[0] + matrix[stride + row] * value[1] + matrix[2 * stride + row] * value[2] + (translation ? matrix[3 * stride + row] : 0));
}
function f32Scalar(value) {
  const result = Math.fround(value);
  check2(
    Number.isFinite(result) && (value === 0 || result !== 0),
    CODE2.REPRESENTATION,
    "A transformed component loses nonzero finite Float32 representation"
  );
  return result;
}
function f32Vector(matrix, stride, value, translation) {
  return [0, 1, 2].map((row) => {
    let result = Math.fround(matrix[row] * value[0]);
    result = Math.fround(result + Math.fround(matrix[stride + row] * value[1]));
    result = Math.fround(result + Math.fround(matrix[2 * stride + row] * value[2]));
    if (translation) result = Math.fround(result + matrix[3 * stride + row]);
    return result;
  });
}
function normalize(value, code) {
  const length = Math.hypot(...value);
  check2(Number.isFinite(length) && length > 0, code, "Transformed normal must have finite nonzero length");
  const result = value.map((n) => n / length);
  check2(result.every((n, i) => Number.isFinite(n) && (value[i] === 0 || n !== 0)), code, "Transformed normal normalization loses finite nonzero data");
  return result;
}
function transformedBounds(geometry, world, normal, worldF32, normalF32) {
  const positions = [], normals = [], positionsF32 = new Float32Array(geometry.positions.length), normalsF32 = new Float32Array(geometry.normals.length);
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < geometry.geometry.positions.length; i += 3) {
    const originalPoint = geometry.geometry.positions.slice(i, i + 3);
    const originalNormal = geometry.geometry.normals.slice(i, i + 3);
    const point = numberVector(world, 4, originalPoint, true), direction = normalize(numberVector(normal, 3, originalNormal, false), CODE2.GEOMETRY);
    check2(point.every((n) => Number.isFinite(n) && Math.abs(n) <= 1e3), CODE2.GEOMETRY, "Original transformed points exceed finite1000 scene bounds");
    point.forEach(f32Scalar);
    direction.forEach(f32Scalar);
    const pointF32 = f32Vector(worldF32, 4, Array.from(geometry.positions.slice(i, i + 3)), true);
    const rawNormalF32 = f32Vector(normalF32, 3, Array.from(geometry.normals.slice(i, i + 3)), false);
    const directionF32 = normalize(rawNormalF32, CODE2.REPRESENTATION).map(f32Scalar);
    check2(
      pointF32.every((n) => Number.isFinite(n) && Math.abs(n) <= 1e3),
      CODE2.REPRESENTATION,
      "Float32 transformed points exceed finite scene bounds"
    );
    positions.push(...point);
    normals.push(...direction);
    for (let axis = 0; axis < 3; axis++) {
      min[axis] = Math.min(min[axis], point[axis]);
      max[axis] = Math.max(max[axis], point[axis]);
      positionsF32[i + axis] = pointF32[axis];
      normalsF32[i + axis] = directionF32[axis];
    }
  }
  guard(CODE2.GEOMETRY, "Original transformed triangles refused", () => validateMeshGeometry(positions, normals, geometry.geometry.indices, "Original scene instance"));
  guard(CODE2.REPRESENTATION, "Float32 transformed triangles refused", () => validateMeshGeometry(positionsF32, normalsF32, geometry.indices, "Float32 scene instance"));
  Object.freeze(min);
  Object.freeze(max);
  return Object.freeze({ min, max });
}
function prepareEngineScene(input) {
  return guard(CODE2.INPUT, "Own scene reflection refused", () => {
    const data = record(input, ROOT_FIELDS, "scene");
    check2(data.format === "barocss-gpu-engine-scene" && data.version === 0 && data.coordinateSystem === "right-handed-y-up" && data.positionUnit === "scene", CODE2.VERSION, "Only engine scene0/right-handed-y-up/scene metadata is supported");
    const id = identifier(data.id, "scene.id");
    const counts = { geometries: arrayLength2(data.geometries, 16, "geometries"), materials: arrayLength2(data.materials, 32, "materials"), nodes: arrayLength2(data.nodes, 64, "nodes") };
    for (const field of ["geometries", "materials", "nodes"]) arrayDescriptors(data[field], counts[field], field);
    const geometryInputs = ownArray(data.geometries, 16, "geometries"), materialInputs = ownArray(data.materials, 32, "materials"), nodeInputs = ownArray(data.nodes, 64, "nodes");
    const geometryRows = preflightGeometries(geometryInputs);
    const geometryMap = unique(geometryRows, (row) => identifier(row.data.id, "geometry.id"), "geometry");
    const materials = materialInputs.map(material), materialMap = unique(materials, (value) => value.id, "material");
    const nodes = nodeInputs.map(node), nodeMap = unique(nodes, (value) => value.id, "node");
    const meshes = nodes.filter((value) => value.type === "mesh");
    check2(meshes.length <= 32, CODE2.BUDGET, "At most32 mesh instances including hidden are supported");
    for (const source of nodes) if (source.parentId !== null) {
      const parent = nodeMap.get(source.parentId);
      check2(parent?.type === "group", CODE2.REFERENCE, "Every parent must name a current group");
    }
    let vertexWork = 0;
    for (const source of meshes) {
      const geometry = geometryMap.get(source.geometryId);
      check2(geometry && materialMap.has(source.materialId), CODE2.REFERENCE, "Each mesh requires current geometry and material IDs");
      vertexWork += geometry.vertexCount;
      check2(vertexWork <= 524288, CODE2.BUDGET, "Mesh vertex work including hidden exceeds524288");
    }
    const depths = /* @__PURE__ */ new Map(), visiting = /* @__PURE__ */ new Set();
    function depth(source) {
      const known = depths.get(source.id);
      if (known !== void 0) return known;
      check2(!visiting.has(source.id), CODE2.REFERENCE, "Node parent graph contains a cycle");
      visiting.add(source.id);
      const count = source.parentId === null ? 1 : depth(nodeMap.get(source.parentId)) + 1;
      check2(count <= 16, CODE2.BUDGET, "Node hierarchy exceeds depth16");
      visiting.delete(source.id);
      depths.set(source.id, count);
      return count;
    }
    for (const source of nodes) depth(source);
    const background = rgb(data.background, "background"), camera = guard(CODE2.CAMERA, "Actual camera admission refused", () => validateMeshCamera(data.camera));
    const geometries = geometryRows.map((row) => prepareGeometry(row.input));
    const resources = new Map(geometries.map((value) => [value.geometry.id, value]));
    const bufferBytes = geometries.reduce((sum, value) => sum + value.bufferBytes, 0);
    check2(bufferBytes <= 11534336, CODE2.BUDGET, "Unique geometry execution buffers exceed11534336 bytes");
    const preparedMap = /* @__PURE__ */ new Map();
    function prepareNode(source) {
      const existing = preparedMap.get(source.id);
      if (existing) return existing;
      const parent = source.parentId === null ? null : prepareNode(nodeMap.get(source.parentId));
      const local = localMatrix(source), worldMatrix = parent ? multiply(parent.worldMatrix, local) : local;
      const normal = normalMatrix(worldMatrix, CODE2.TRANSFORM), worldMatrixF32 = floatMatrix(worldMatrix), normalMatrixF32 = floatMatrix(normal);
      normalMatrix(worldMatrixF32, CODE2.REPRESENTATION);
      const bounds = source.type === "mesh" ? transformedBounds(resources.get(source.geometryId), worldMatrix, normal, worldMatrixF32, normalMatrixF32) : null;
      Object.freeze(worldMatrix);
      Object.freeze(normal);
      const prepared = Object.freeze({
        id: source.id,
        type: source.type,
        parentId: source.parentId,
        effectiveVisible: source.visible && (parent === null || parent.effectiveVisible),
        worldMatrix,
        normalMatrix: normal,
        worldMatrixF32,
        normalMatrixF32,
        bounds
      });
      preparedMap.set(source.id, prepared);
      return prepared;
    }
    const preparedNodes = nodes.map(prepareNode);
    const draws = meshes.filter((source) => preparedMap.get(source.id).effectiveVisible).map((source) => Object.freeze({
      id: source.id,
      geometryId: source.geometryId,
      materialId: source.materialId,
      geometry: resources.get(source.geometryId),
      material: materialMap.get(source.materialId),
      node: preparedMap.get(source.id)
    }));
    const sourceGeometries = geometries.map((resource) => resource.geometry);
    for (const array2 of [sourceGeometries, materials, nodes, geometries, preparedNodes, draws]) Object.freeze(array2);
    const scene2 = Object.freeze({
      format: "barocss-gpu-engine-scene",
      version: 0,
      id,
      coordinateSystem: "right-handed-y-up",
      positionUnit: "scene",
      background,
      camera,
      geometries: sourceGeometries,
      materials,
      nodes
    });
    return Object.freeze({ scene: scene2, geometries, nodes: preparedNodes, draws, bufferBytes, vertexWork });
  });
}

// packages/barocss-gpu/src/engine-camera-ray.ts
var EngineCameraRayDiagnosticCode = Object.freeze({
  INPUT: "INPUT",
  VERSION: "VERSION",
  CAMERA: "CAMERA",
  RANGE: "RANGE",
  NUMERICAL: "NUMERICAL"
});
var EngineCameraRayError = class extends Error {
  constructor(code, detail, cause) {
    super(("Engine camera ray: " + detail).slice(0, 1024), cause === void 0 ? void 0 : { cause });
    this.code = code;
    this.name = "EngineCameraRayError";
  }
  code;
};
var CODE3 = EngineCameraRayDiagnosticCode;
function check3(value, code, detail) {
  if (!value) throw new EngineCameraRayError(code, detail);
}
function integer(value, minimum, maximum, label) {
  check3(
    typeof value === "number" && Number.isInteger(value) && value >= minimum && value <= maximum,
    CODE3.RANGE,
    label + " must be an integer within " + minimum + ".." + maximum
  );
  return value;
}
function request(input) {
  let data;
  try {
    data = ownRecord(input, [
      "format",
      "version",
      "pixelOrigin",
      "sampling",
      "viewportWidth",
      "viewportHeight",
      "pixelX",
      "pixelY"
    ]);
  } catch (cause) {
    throw new EngineCameraRayError(CODE3.INPUT, "Request own-data reflection refused", cause);
  }
  check3(
    data.format === "barocss-gpu-engine-camera-ray-request" && data.version === 0 && data.pixelOrigin === "bottom-left" && data.sampling === "pixel-center",
    CODE3.VERSION,
    "Only request0/bottom-left/pixel-center metadata is supported"
  );
  const viewportWidth = integer(data.viewportWidth, 1, 2048, "Viewport width");
  const viewportHeight = integer(data.viewportHeight, 1, 2048, "Viewport height");
  const pixelX = integer(data.pixelX, 0, viewportWidth - 1, "Pixel X");
  const pixelY = integer(data.pixelY, 0, viewportHeight - 1, "Pixel Y");
  return Object.freeze({
    format: "barocss-gpu-engine-camera-ray-request",
    version: 0,
    pixelOrigin: "bottom-left",
    sampling: "pixel-center",
    viewportWidth,
    viewportHeight,
    pixelX,
    pixelY
  });
}
function normalize2(value) {
  const scale = Math.max(...value.map(Math.abs));
  check3(Number.isFinite(scale) && scale > 0, CODE3.NUMERICAL, "Direction scale is nonfinite or zero");
  const scaled = value.map((n) => n / scale), length = Math.hypot(...scaled);
  check3(Number.isFinite(length) && length > 0, CODE3.NUMERICAL, "Direction length is nonfinite or zero");
  return scaled.map((n) => n / length);
}
function cross2(a, b) {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}
function dot2(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}
function prepareEngineCameraRay(cameraInput, requestInput) {
  const originalRequest = request(requestInput);
  let camera;
  try {
    camera = validateMeshCamera(cameraInput);
  } catch (cause) {
    throw new EngineCameraRayError(CODE3.CAMERA, "Actual original camera validation refused", cause);
  }
  const backward = normalize2(camera.eye.map((n, i) => n - camera.target[i]));
  const right = normalize2(cross2(normalize2(camera.up), backward)), vertical = cross2(backward, right);
  const x = 2 * (originalRequest.pixelX + 0.5) / originalRequest.viewportWidth - 1;
  const y = 2 * (originalRequest.pixelY + 0.5) / originalRequest.viewportHeight - 1;
  const tangent = Math.tan(camera.fovYDegrees * Math.PI / 360);
  const horizontal = x * (originalRequest.viewportWidth / originalRequest.viewportHeight) * tangent;
  const direction = normalize2(right.map((n, i) => n * horizontal + vertical[i] * y * tangent - backward[i]));
  const length = Math.hypot(...direction);
  check3(
    direction.every((n) => Number.isFinite(n) && Math.abs(n) <= 1) && Number.isFinite(length) && Math.abs(length - 1) <= 1e-9,
    CODE3.NUMERICAL,
    "Derived direction does not satisfy the existing ray0 unit contract"
  );
  const queryDirection = direction.map((n) => n / length);
  const facing = -dot2(queryDirection, backward);
  check3(Number.isFinite(facing) && facing > 0, CODE3.NUMERICAL, "Derived ray does not face the camera clip planes");
  const near = camera.near / facing, far = camera.far / facing;
  check3(
    Number.isFinite(near) && Number.isFinite(far) && near >= 0 && near <= far && far <= 1e4,
    CODE3.RANGE,
    "Along-ray clips exceed the existing ray0 distance limit; no clamp is applied"
  );
  const origin = [...camera.eye];
  Object.freeze(origin);
  Object.freeze(direction);
  const ray2 = Object.freeze({
    format: "barocss-gpu-engine-ray",
    version: 0,
    coordinateSystem: "right-handed-y-up",
    positionUnit: "scene",
    origin,
    direction,
    near,
    far
  });
  return Object.freeze({ camera, request: originalRequest, ray: ray2 });
}

// packages/barocss-gpu/src/engine-raycast.ts
var EngineRaycastDiagnosticCode = Object.freeze({
  INPUT: "INPUT",
  VERSION: "VERSION",
  BUDGET: "BUDGET",
  SCENE: "SCENE",
  RAY: "RAY",
  NUMERICAL: "NUMERICAL"
});
var EngineRaycastError = class extends Error {
  code;
  constructor(code, detail, cause) {
    super(("Engine raycast: " + detail).slice(0, 1024), cause === void 0 ? void 0 : { cause });
    this.name = "EngineRaycastError";
    this.code = code;
  }
};
var CODE4 = EngineRaycastDiagnosticCode;
function check4(value, code, detail) {
  if (!value) throw new EngineRaycastError(code, detail);
}
function guard2(code, detail, action) {
  try {
    return action();
  } catch (cause) {
    if (cause instanceof EngineRaycastError) throw cause;
    throw new EngineRaycastError(code, detail, cause);
  }
}
function vector2(input, label) {
  check4(
    Array.isArray(input) && Object.getPrototypeOf(input) === Array.prototype,
    CODE4.INPUT,
    label + " must be a plain numeric array"
  );
  const length = Object.getOwnPropertyDescriptor(input, "length");
  check4(length && "value" in length && length.value === 3, CODE4.INPUT, label + " must contain exactly3 components");
  const keys = Reflect.ownKeys(input);
  check4(
    keys.length === 4 && keys.every((key) => key === "length" || key === "0" || key === "1" || key === "2"),
    CODE4.INPUT,
    label + " must be dense without hidden, extra or symbol fields"
  );
  const result = [];
  for (let i = 0; i < 3; i++) {
    const descriptor = Object.getOwnPropertyDescriptor(input, String(i));
    check4(
      descriptor && "value" in descriptor && descriptor.enumerable && typeof descriptor.value === "number",
      CODE4.INPUT,
      label + " requires own enumerable numeric data"
    );
    result.push(descriptor.value);
  }
  return result;
}
function ray(input) {
  return guard2(CODE4.INPUT, "Own ray reflection refused", () => {
    const data = ownRecord(input, ["format", "version", "coordinateSystem", "positionUnit", "origin", "direction", "near", "far"]);
    check4(
      data.format === "barocss-gpu-engine-ray" && data.version === 0 && data.coordinateSystem === "right-handed-y-up" && data.positionUnit === "scene",
      CODE4.VERSION,
      "Only engine ray0/right-handed-y-up/scene metadata is supported"
    );
    const origin = vector2(data.origin, "ray.origin"), originalDirection = vector2(data.direction, "ray.direction");
    check4(typeof data.near === "number" && typeof data.far === "number", CODE4.INPUT, "Ray clips must be numeric data");
    const length = Math.hypot(...originalDirection);
    check4(
      origin.every((n) => Number.isFinite(n) && Math.abs(n) <= 1e3) && originalDirection.every((n) => Number.isFinite(n) && Math.abs(n) <= 1) && Number.isFinite(length) && Math.abs(length - 1) <= 1e-9 && Number.isFinite(data.near) && Number.isFinite(data.far) && data.near >= 0 && data.near <= data.far && data.far <= 1e4,
      CODE4.RAY,
      "Ray requires a bounded origin, a unit direction within1e-9 and clips0<=near<=far<=10000"
    );
    const direction = originalDirection.map((n) => n / length);
    Object.freeze(origin);
    Object.freeze(originalDirection);
    Object.freeze(direction);
    const original = Object.freeze({
      format: "barocss-gpu-engine-ray",
      version: 0,
      coordinateSystem: "right-handed-y-up",
      positionUnit: "scene",
      origin,
      direction: originalDirection,
      near: data.near,
      far: data.far
    });
    return { original, direction };
  });
}
function scene(input) {
  try {
    return prepareEngineScene(input);
  } catch (cause) {
    throw new EngineRaycastError(
      cause instanceof EngineSceneError && cause.code === "BUDGET" ? CODE4.BUDGET : CODE4.SCENE,
      "Original engine scene preparation refused",
      cause
    );
  }
}
function finite(values, detail) {
  check4(values.every(Number.isFinite), CODE4.NUMERICAL, detail);
}
function subtract(a, b) {
  const result = a.map((n, axis) => n - b[axis]);
  finite(result, "Triangle/ray subtraction is nonfinite");
  return result;
}
function cross3(a, b) {
  const result = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  finite(result, "Triangle/ray cross product is nonfinite");
  return result;
}
function dot3(a, b) {
  const result = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  finite([result], "Triangle/ray dot product is nonfinite");
  return result;
}
function transformed(matrix, stride, input, translation) {
  const result = [0, 1, 2].map((row) => matrix[row] * input[0] + matrix[stride + row] * input[1] + matrix[2 * stride + row] * input[2] + (translation ? matrix[3 * stride + row] : 0));
  finite(result, "Original world triangle/normal transformation is nonfinite");
  return result;
}
function normalized2(input) {
  const length = Math.hypot(...input);
  check4(
    Number.isFinite(length) && length > 0,
    CODE4.NUMERICAL,
    "Interpolated world normal requires finite nonzero length"
  );
  const result = input.map((n) => n / length);
  finite(result, "World normal normalization is nonfinite");
  return result;
}
function vertex(array2, index) {
  return [array2[index * 3], array2[index * 3 + 1], array2[index * 3 + 2]];
}
function raycastEngineScene(sceneInput, rayInput) {
  const prepared = scene(sceneInput), admitted = ray(rayInput), { origin, near, far } = admitted.original;
  const direction = admitted.direction;
  const triangleWork = prepared.draws.reduce((sum, draw) => sum + draw.geometry.triangleCount, 0);
  check4(triangleWork <= 262144, CODE4.BUDGET, "Visible mesh-instance triangle work exceeds262144");
  let nearest = null;
  for (const draw of prepared.draws) {
    const geometry = draw.geometry.geometry;
    for (let offset = 0; offset < geometry.indices.length; offset += 3) {
      const indices = [geometry.indices[offset], geometry.indices[offset + 1], geometry.indices[offset + 2]];
      const points = indices.map((index) => transformed(draw.node.worldMatrix, 4, vertex(geometry.positions, index), true));
      const [a, b, c] = points, edge1 = subtract(b, a), edge2 = subtract(c, a);
      const areaLength = Math.hypot(...cross3(edge1, edge2));
      check4(Number.isFinite(areaLength) && areaLength > 0, CODE4.NUMERICAL, "Original world triangle area is nonfinite or zero");
      const p = cross3(direction, edge2), determinant = dot3(edge1, p), facing = determinant / areaLength;
      finite([facing], "Front triangle angular ratio is nonfinite");
      if (facing <= 1e-8) continue;
      const inverse = 1 / determinant;
      finite([inverse], "Triangle determinant reciprocal is nonfinite");
      const fromA = subtract(origin, a), u = dot3(fromA, p) * inverse;
      const q = cross3(fromA, edge1), v = dot3(direction, q) * inverse, distance = dot3(edge2, q) * inverse;
      finite([u, v, distance, u + v], "Computed triangle barycentrics or distance are nonfinite");
      if (u < 0 || v < 0 || u + v > 1 || distance < near || distance > far) continue;
      if (nearest !== null && distance >= nearest.distance) continue;
      const barycentric = [1 - u - v, u, v];
      const point = origin.map((n, axis) => n + distance * direction[axis]);
      finite([...barycentric, ...point], "World hit point or barycentrics are nonfinite");
      check4(point.every((n) => Math.abs(n) <= 1e3), CODE4.NUMERICAL, "World hit point exceeds1000 scene bounds");
      const reconstructed = [0, 1, 2].map((axis) => barycentric[0] * a[axis] + barycentric[1] * b[axis] + barycentric[2] * c[axis]);
      finite(reconstructed, "Barycentric world reconstruction is nonfinite");
      check4(
        point.every((n, axis) => Math.abs(n - reconstructed[axis]) <= 1e-7),
        CODE4.NUMERICAL,
        "Ray/world barycentric reconstruction differs by more than1e-7 per component"
      );
      const uv = [0, 1].map((axis) => indices.reduce((sum, index, corner) => sum + barycentric[corner] * geometry.uvs[index * 2 + axis], 0));
      finite(uv, "Original UV interpolation is nonfinite");
      const vertexNormals = indices.map((index) => normalized2(transformed(draw.node.normalMatrix, 3, vertex(geometry.normals, index), false)));
      const blended = [0, 1, 2].map((axis) => barycentric[0] * vertexNormals[0][axis] + barycentric[1] * vertexNormals[1][axis] + barycentric[2] * vertexNormals[2][axis]);
      finite(blended, "World vertex normal interpolation is nonfinite");
      const normal = normalized2(blended);
      for (const array2 of [point, barycentric, uv, normal]) Object.freeze(array2);
      nearest = Object.freeze({
        format: "barocss-gpu-engine-ray-hit",
        version: 0,
        nodeId: draw.id,
        geometryId: draw.geometryId,
        materialId: draw.materialId,
        triangleIndex: offset / 3,
        distance,
        point,
        barycentric,
        uv,
        normal,
        coordinateSystem: "right-handed-y-up",
        positionUnit: "scene"
      });
    }
  }
  return nearest;
}

// packages/barocss-gpu/src/renderer.ts
var GPUError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "GPUError";
  }
};

// packages/barocss-gpu/src/engine-scene-edges.ts
function check5(condition, code, detail) {
  if (!condition) throw new EngineSceneError(code, "Edge overlay: " + detail);
}
function array(input, maximum, label) {
  check5(Array.isArray(input) && Object.getPrototypeOf(input) === Array.prototype, "INPUT", label + " must be a plain array");
  const length = Object.getOwnPropertyDescriptor(input, "length")?.value;
  check5(Number.isInteger(length) && length >= 0 && length <= maximum, "BUDGET", label + " exceeds its cardinality limit");
  const keys = Reflect.ownKeys(input);
  check5(keys.length === length + 1, "INPUT", label + " must be dense without additional fields");
  const result = [];
  for (const key of keys) if (key !== "length") {
    check5(typeof key === "string" && /^(0|[1-9]\d*)$/.test(key) && Number(key) < length, "INPUT", label + " has unsupported array fields");
  }
  for (let i = 0; i < length; i++) {
    const descriptor = Object.getOwnPropertyDescriptor(input, String(i));
    check5(descriptor && "value" in descriptor && descriptor.enumerable, "INPUT", label + " requires enumerable own data");
    result.push(descriptor.value);
  }
  return result;
}
function identifier2(input, label) {
  check5(typeof input === "string" && /^[A-Za-z_][A-Za-z0-9_.:-]{0,63}$/.test(input), "INPUT", label + " must be an ASCII identifier of 1..64 characters");
  return input;
}
function worldPoint(positions, index, matrix) {
  return [0, 1, 2].map((axis) => {
    let value = Math.fround(matrix[axis] * positions[index * 3]);
    value = Math.fround(value + Math.fround(matrix[4 + axis] * positions[index * 3 + 1]));
    value = Math.fround(value + Math.fround(matrix[8 + axis] * positions[index * 3 + 2]));
    return Math.fround(value + matrix[12 + axis]);
  });
}
function prepareEngineSceneEdges(input, source) {
  if (input === void 0 || input === null) return null;
  try {
    const data = ownRecord(input, ["format", "version", "sceneId", "color", "owners"]);
    check5(data.format === "barocss-gpu-engine-scene-edges" && data.version === 0, "VERSION", "Only edge overlay0 metadata is supported");
    const sceneId = identifier2(data.sceneId, "sceneId");
    check5(sceneId === source.scene.id, "REFERENCE", "sceneId must match the accompanying scene");
    const color = array(data.color, 3, "color");
    check5(
      color.length === 3 && color.every((value) => typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 1),
      "INPUT",
      "color requires three finite linear RGB values in0..1"
    );
    const rows = array(data.owners, 16, "owners").map((input2) => {
      const row = ownRecord(input2, ["nodeId", "geometryId", "indices"]);
      return {
        nodeId: identifier2(row.nodeId, "nodeId"),
        geometryId: identifier2(row.geometryId, "geometryId"),
        indices: array(row.indices, 64, "indices")
      };
    });
    check5(rows.reduce((sum, row) => sum + row.indices.length, 0) <= 512, "BUDGET", "At most256 aggregate segments are supported");
    const nodes = new Map(source.scene.nodes.map((node2) => [node2.id, node2]));
    const preparedNodes = new Map(source.nodes.map((node2) => [node2.id, node2]));
    const geometries = new Map(source.geometries.map((geometry) => [geometry.geometry.id, geometry]));
    const seen = /* @__PURE__ */ new Set();
    const owners = rows.map((row) => {
      check5(!seen.has(row.nodeId), "REFERENCE", "Each owner node must occur once");
      seen.add(row.nodeId);
      const sourceNode = nodes.get(row.nodeId), node2 = preparedNodes.get(row.nodeId);
      check5(sourceNode?.type === "mesh" && node2, "REFERENCE", "Every owner must name a current mesh node");
      check5(sourceNode.geometryId === row.geometryId, "REFERENCE", "Owner geometry must match its mesh");
      const geometry = geometries.get(row.geometryId);
      check5(row.indices.length % 2 === 0, "GEOMETRY", "Indices require complete endpoint pairs");
      const indices = [];
      for (const index of row.indices) {
        check5(
          typeof index === "number" && Number.isInteger(index) && index >= 0 && index < geometry.vertexCount,
          "GEOMETRY",
          "Every endpoint must address a current vertex"
        );
        indices.push(index);
      }
      const pairs = /* @__PURE__ */ new Set();
      for (let i = 0; i < indices.length; i += 2) {
        const a = indices[i], b = indices[i + 1], key = Math.min(a, b) + ":" + Math.max(a, b);
        check5(a !== b && !pairs.has(key), "GEOMETRY", "Self segments and duplicate undirected pairs are refused");
        pairs.add(key);
        check5(
          [0, 1, 2].some((axis) => geometry.positions[a * 3 + axis] !== geometry.positions[b * 3 + axis]),
          "REPRESENTATION",
          "Endpoint positions collapse in Float32"
        );
        const start = worldPoint(geometry.positions, a, node2.worldMatrixF32), end = worldPoint(geometry.positions, b, node2.worldMatrixF32);
        check5(
          start.every(Number.isFinite) && end.every(Number.isFinite) && start.some((value, axis) => value !== end[axis]),
          "REPRESENTATION",
          "Transformed endpoints collapse in Float32"
        );
      }
      const indexType = indices.some((index) => index > 65535) ? "uint32" : "uint16";
      return Object.freeze({
        nodeId: row.nodeId,
        geometryId: row.geometryId,
        node: node2,
        indices: indexType === "uint16" ? Uint16Array.from(indices) : Uint32Array.from(indices),
        indexType
      });
    });
    const overlay = freezeGpuData({
      format: "barocss-gpu-engine-scene-edges",
      version: 0,
      sceneId,
      color,
      owners: rows.map((row) => ({ ...row, indices: row.indices }))
    });
    return Object.freeze({ overlay, owners: Object.freeze(owners) });
  } catch (cause) {
    if (cause instanceof EngineSceneError) throw cause;
    throw new EngineSceneError("INPUT", "Edge overlay requires exact own plain data", cause);
  }
}

// packages/barocss-gpu/src/engine-scene-shaders.ts
var engineSceneShaders = Object.freeze({
  vertex: `#version 300 es
precision highp float;
layout(location=0) in vec3 position;
uniform mat4 world;
uniform mat4 view;
uniform mat4 projection;
void main() {
  gl_Position = projection * view * world * vec4(position, 1.0);
}`,
  fragment: `#version 300 es
precision highp float;
uniform vec3 color;
out vec4 fragmentColor;
vec3 encodeSRGB(vec3 linearColor) {
  vec3 low = 12.92 * linearColor;
  vec3 high = 1.055 * pow(linearColor, vec3(1.0 / 2.4)) - 0.055;
  return mix(high, low, lessThanEqual(linearColor, vec3(0.0031308)));
}
void main() { fragmentColor = vec4(encodeSRGB(color), 1.0); }
`
});
function encodeEngineSRGB(value) {
  return value <= 31308e-7 ? 12.92 * value : 1.055 * Math.pow(value, 1 / 2.4) - 0.055;
}

// packages/barocss-gpu/src/engine-scene-renderer.ts
var activeCanvases = /* @__PURE__ */ new WeakSet();
function requireValue3(value, message) {
  if (!value) throw new GPUError(message);
}
function errorWithCause(message, cause) {
  const error = new GPUError(message);
  Object.defineProperty(error, "cause", { value: cause, configurable: true });
  return error;
}
function dimensions(width, height) {
  requireValue3(
    typeof width === "number" && typeof height === "number" && Number.isInteger(width) && Number.isInteger(height) && width >= 1 && height >= 1 && width <= 2048 && height <= 2048,
    "Engine renderer dimensions must be integers in1..2048"
  );
  return { width, height };
}
function options(input) {
  let data;
  try {
    data = ownRecord(input, ["width", "height"]);
  } catch (cause) {
    throw errorWithCause("Engine renderer options require exact own width/height data", cause);
  }
  return dimensions(data.width, data.height);
}
function asError(value) {
  return value instanceof Error ? value : errorWithCause("Engine renderer operation failed", value);
}
var EngineSceneRenderer = class {
  constructor(canvas2, sceneInput, optionsInput, edgesInput) {
    this.canvas = canvas2;
    const source = prepareEngineScene(sceneInput), edges = prepareEngineSceneEdges(edgesInput, source), size = options(optionsInput);
    const camera = prepareCamera(source.scene.camera, size.width / size.height);
    requireValue3(
      typeof HTMLCanvasElement !== "undefined" && canvas2 instanceof HTMLCanvasElement,
      "Engine renderer requires an HTMLCanvasElement"
    );
    requireValue3(!activeCanvases.has(canvas2), "Engine renderer canvas is already claimed");
    const previousWidth = canvas2.width, previousHeight = canvas2.height;
    const gl = canvas2.getContext("webgl2", {
      alpha: false,
      antialias: false,
      depth: true,
      stencil: false,
      premultipliedAlpha: false,
      preserveDrawingBuffer: true
    });
    requireValue3(gl && !gl.isContextLost(), "Engine renderer WebGL2 is unavailable");
    const attributes = gl.getContextAttributes();
    requireValue3(
      attributes && !attributes.alpha && !attributes.antialias && attributes.depth && !attributes.stencil && !attributes.premultipliedAlpha && attributes.preserveDrawingBuffer,
      "Engine renderer requires its exclusive opaque WebGL2 context attributes"
    );
    this.gl = gl;
    activeCanvases.add(canvas2);
    let candidate = null;
    try {
      canvas2.addEventListener("webglcontextlost", this.onLoss);
      candidate = this.create(source, edges, camera, size.width, size.height);
      this.setBacking(size.width, size.height);
      this.present(candidate);
      this.accepted = candidate;
    } catch (error) {
      if (candidate) this.release(candidate);
      canvas2.removeEventListener("webglcontextlost", this.onLoss);
      activeCanvases.delete(canvas2);
      this.disposed = true;
      try {
        if (canvas2.width !== previousWidth) canvas2.width = previousWidth;
        if (canvas2.height !== previousHeight) canvas2.height = previousHeight;
      } catch (restore) {
        throw new AggregateError([asError(error), asError(restore)], "Engine renderer mount and backing restoration failed");
      }
      throw error;
    }
  }
  canvas;
  gl;
  accepted = null;
  disposed = false;
  lost = false;
  unavailable = false;
  onLoss = (event) => {
    event.preventDefault();
    this.lost = true;
  };
  getScene() {
    requireValue3(!this.disposed && this.accepted, "Engine renderer is disposed");
    return freezeGpuData(copyGpuData(this.accepted.source.scene));
  }
  live(allowExternalBacking = false) {
    requireValue3(!this.disposed, "Engine renderer is disposed");
    requireValue3(!this.lost && !this.gl.isContextLost(), "Engine renderer context is lost; dispose and mount a fresh context");
    requireValue3(!this.unavailable, "Engine renderer graphics are unavailable after rollback failure");
    if (this.accepted && !allowExternalBacking) {
      requireValue3(
        this.canvas.width === this.accepted.width && this.canvas.height === this.accepted.height,
        "Engine renderer backing changed externally; explicit resize is required"
      );
    }
  }
  check() {
    requireValue3(!this.gl.isContextLost(), "Engine renderer WebGL2 context is lost");
    const code = this.gl.getError();
    requireValue3(code === this.gl.NO_ERROR, "Engine renderer WebGL2 error0x" + code.toString(16));
  }
  setBacking(width, height) {
    if (this.canvas.width !== width) this.canvas.width = width;
    if (this.canvas.height !== height) this.canvas.height = height;
    requireValue3(
      this.gl.drawingBufferWidth === width && this.gl.drawingBufferHeight === height,
      "Engine renderer backing allocation did not match requested dimensions"
    );
  }
  uniform(program, name) {
    const result = this.gl.getUniformLocation(program, name);
    requireValue3(result !== null, "Engine renderer active uniform is missing: " + name);
    return result;
  }
  create(source, edges, camera, width, height) {
    this.live(true);
    this.check();
    const gl = this.gl;
    const frame = {
      source,
      edges,
      edgeResources: /* @__PURE__ */ new Map(),
      camera,
      width,
      height,
      geometries: /* @__PURE__ */ new Map(),
      program: null,
      uniforms: null,
      framebuffer: null,
      color: null,
      depth: null
    };
    const shaders = [];
    try {
      for (const [kind, text] of [
        [gl.VERTEX_SHADER, engineSceneShaders.vertex],
        [gl.FRAGMENT_SHADER, engineSceneShaders.fragment]
      ]) {
        const shader = gl.createShader(kind);
        requireValue3(shader, "Engine renderer cannot allocate shader");
        shaders.push(shader);
        gl.shaderSource(shader, text);
        gl.compileShader(shader);
        requireValue3(
          gl.getShaderParameter(shader, gl.COMPILE_STATUS),
          "Engine renderer shader compile failed: " + (gl.getShaderInfoLog(shader) ?? "unknown")
        );
      }
      frame.program = gl.createProgram();
      requireValue3(frame.program, "Engine renderer cannot allocate program");
      for (const shader of shaders) gl.attachShader(frame.program, shader);
      gl.linkProgram(frame.program);
      requireValue3(
        gl.getProgramParameter(frame.program, gl.LINK_STATUS),
        "Engine renderer program link failed: " + (gl.getProgramInfoLog(frame.program) ?? "unknown")
      );
      frame.uniforms = {
        world: this.uniform(frame.program, "world"),
        view: this.uniform(frame.program, "view"),
        projection: this.uniform(frame.program, "projection"),
        color: this.uniform(frame.program, "color")
      };
      for (const shader of shaders) gl.detachShader(frame.program, shader);
      for (const draw of source.draws) {
        if (frame.geometries.has(draw.geometryId)) continue;
        const resource = { geometry: draw.geometry, vao: null, buffers: [], position: null };
        frame.geometries.set(draw.geometryId, resource);
        resource.vao = gl.createVertexArray();
        requireValue3(resource.vao, "Engine renderer cannot allocate vertex array");
        gl.bindVertexArray(resource.vao);
        for (const [location, data, components] of [
          [0, draw.geometry.positions, 3],
          [1, draw.geometry.normals, 3],
          [2, draw.geometry.uvs, 2]
        ]) {
          const buffer = gl.createBuffer();
          requireValue3(buffer, "Engine renderer cannot allocate vertex buffer");
          resource.buffers.push(buffer);
          if (location === 0) resource.position = buffer;
          gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
          gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
          gl.enableVertexAttribArray(location);
          gl.vertexAttribPointer(location, components, gl.FLOAT, false, 0, 0);
        }
        const index = gl.createBuffer();
        requireValue3(index, "Engine renderer cannot allocate index buffer");
        resource.buffers.push(index);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, index);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, draw.geometry.indices, gl.STATIC_DRAW);
      }
      for (const owner of edges?.owners ?? []) {
        if (!owner.node.effectiveVisible || owner.indices.length === 0) continue;
        const resource = { owner, vao: null, index: null };
        frame.edgeResources.set(owner.nodeId, resource);
        resource.vao = gl.createVertexArray();
        requireValue3(resource.vao, "Engine renderer cannot allocate edge vertex array");
        gl.bindVertexArray(resource.vao);
        gl.bindBuffer(gl.ARRAY_BUFFER, frame.geometries.get(owner.geometryId).position);
        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
        resource.index = gl.createBuffer();
        requireValue3(resource.index, "Engine renderer cannot allocate edge index buffer");
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, resource.index);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, owner.indices, gl.STATIC_DRAW);
      }
      gl.bindVertexArray(null);
      gl.bindBuffer(gl.ARRAY_BUFFER, null);
      frame.framebuffer = gl.createFramebuffer();
      requireValue3(frame.framebuffer, "Engine renderer cannot allocate framebuffer");
      frame.color = gl.createTexture();
      requireValue3(frame.color, "Engine renderer cannot allocate color target");
      frame.depth = gl.createRenderbuffer();
      requireValue3(frame.depth, "Engine renderer cannot allocate depth target");
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, frame.color);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, width, height);
      gl.bindRenderbuffer(gl.RENDERBUFFER, frame.depth);
      gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, width, height);
      gl.bindFramebuffer(gl.FRAMEBUFFER, frame.framebuffer);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, frame.color, 0);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, frame.depth);
      gl.drawBuffers([gl.COLOR_ATTACHMENT0]);
      gl.readBuffer(gl.COLOR_ATTACHMENT0);
      requireValue3(
        gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE,
        "Engine renderer framebuffer is incomplete"
      );
      this.draw(frame);
      this.check();
      this.pixels(frame.framebuffer, width, height);
      return frame;
    } catch (error) {
      this.release(frame);
      throw error;
    } finally {
      for (const shader of shaders) this.cleanup(() => gl.deleteShader(shader));
    }
  }
  draw(frame) {
    const gl = this.gl;
    try {
      gl.bindFramebuffer(gl.FRAMEBUFFER, frame.framebuffer);
      gl.drawBuffers([gl.COLOR_ATTACHMENT0]);
      gl.viewport(0, 0, frame.width, frame.height);
      gl.disable(gl.BLEND);
      gl.disable(gl.SCISSOR_TEST);
      gl.disable(gl.STENCIL_TEST);
      gl.disable(gl.POLYGON_OFFSET_FILL);
      gl.disable(gl.RASTERIZER_DISCARD);
      gl.disable(gl.DITHER);
      gl.disable(gl.SAMPLE_COVERAGE);
      gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
      gl.enable(gl.CULL_FACE);
      gl.cullFace(gl.BACK);
      gl.frontFace(gl.CCW);
      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LESS);
      gl.depthMask(true);
      gl.depthRange(0, 1);
      gl.colorMask(true, true, true, true);
      const background = frame.source.scene.background.map(encodeEngineSRGB);
      gl.clearColor(background[0], background[1], background[2], 1);
      gl.clearDepth(1);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.useProgram(frame.program);
      const uniforms = frame.uniforms;
      gl.uniformMatrix4fv(uniforms.view, false, frame.camera.view);
      gl.uniformMatrix4fv(uniforms.projection, false, frame.camera.projection);
      const owners = new Set(frame.edges?.owners.map((owner) => owner.nodeId));
      for (const draw of frame.source.draws) {
        if (owners.has(draw.id)) {
          gl.enable(gl.POLYGON_OFFSET_FILL);
          gl.polygonOffset(1, 1);
        } else gl.disable(gl.POLYGON_OFFSET_FILL);
        const resource = frame.geometries.get(draw.geometryId);
        gl.bindVertexArray(resource.vao);
        gl.uniformMatrix4fv(uniforms.world, false, draw.node.worldMatrixF32);
        gl.uniform3fv(uniforms.color, draw.material.color);
        gl.drawElements(
          gl.TRIANGLES,
          resource.geometry.indices.length,
          resource.geometry.indexType === "uint16" ? gl.UNSIGNED_SHORT : gl.UNSIGNED_INT,
          0
        );
      }
      gl.disable(gl.POLYGON_OFFSET_FILL);
      if (frame.edgeResources.size > 0) {
        gl.depthFunc(gl.LEQUAL);
        gl.depthMask(false);
        gl.lineWidth(1);
        gl.uniform3fv(uniforms.color, frame.edges.overlay.color);
        for (const { owner, vao } of frame.edgeResources.values()) {
          gl.bindVertexArray(vao);
          gl.uniformMatrix4fv(uniforms.world, false, owner.node.worldMatrixF32);
          gl.drawElements(
            gl.LINES,
            owner.indices.length,
            owner.indexType === "uint16" ? gl.UNSIGNED_SHORT : gl.UNSIGNED_INT,
            0
          );
        }
      }
    } finally {
      gl.disable(gl.POLYGON_OFFSET_FILL);
      gl.polygonOffset(0, 0);
      gl.depthFunc(gl.LESS);
      gl.depthMask(true);
      gl.lineWidth(1);
      gl.bindVertexArray(null);
    }
  }
  present(frame) {
    this.live(true);
    requireValue3(
      this.canvas.width === frame.width && this.canvas.height === frame.height,
      "Engine renderer presentation dimensions differ"
    );
    const gl = this.gl;
    gl.disable(gl.SCISSOR_TEST);
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, frame.framebuffer);
    gl.readBuffer(gl.COLOR_ATTACHMENT0);
    gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, null);
    gl.drawBuffers([gl.BACK]);
    gl.blitFramebuffer(0, 0, frame.width, frame.height, 0, 0, frame.width, frame.height, gl.COLOR_BUFFER_BIT, gl.NEAREST);
    this.check();
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  pixels(framebuffer, width, height) {
    const gl = this.gl, pixels = new Uint8Array(width * height * 4);
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, framebuffer);
    gl.readBuffer(framebuffer ? gl.COLOR_ATTACHMENT0 : gl.BACK);
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
    gl.pixelStorei(gl.PACK_ALIGNMENT, 1);
    gl.pixelStorei(gl.PACK_ROW_LENGTH, 0);
    gl.pixelStorei(gl.PACK_SKIP_ROWS, 0);
    gl.pixelStorei(gl.PACK_SKIP_PIXELS, 0);
    gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
    this.check();
    return pixels;
  }
  rollback(primary, prior, touchedBacking) {
    const error = asError(primary);
    if (this.disposed || this.lost || this.gl.isContextLost()) return error;
    try {
      if (touchedBacking) this.setBacking(prior.width, prior.height);
      this.present(prior);
      return error;
    } catch (restore) {
      this.unavailable = true;
      return new AggregateError([error, asError(restore)], "Engine renderer operation and rollback failed");
    }
  }
  update(sceneInput, edgesInput) {
    let candidate = null;
    let source, edges, camera;
    try {
      this.live();
      source = prepareEngineScene(sceneInput);
      edges = prepareEngineSceneEdges(edgesInput, source);
      camera = prepareCamera(source.scene.camera, this.accepted.width / this.accepted.height);
    } catch (error) {
      return { ok: false, error: asError(error) };
    }
    const prior = this.accepted;
    try {
      candidate = this.create(source, edges, camera, prior.width, prior.height);
      this.present(candidate);
    } catch (error) {
      if (candidate) this.release(candidate);
      return { ok: false, error: this.rollback(error, prior, false) };
    }
    this.accepted = candidate;
    this.release(prior);
    return { ok: true };
  }
  resize(width, height) {
    this.live(true);
    const size = dimensions(width, height), prior = this.accepted;
    const source = prepareEngineScene(prior.source.scene), edges = prepareEngineSceneEdges(prior.edges?.overlay, source);
    const camera = prepareCamera(source.scene.camera, size.width / size.height);
    let candidate = null, touchedBacking = false;
    try {
      candidate = this.create(source, edges, camera, size.width, size.height);
      touchedBacking = true;
      this.setBacking(size.width, size.height);
      this.present(candidate);
    } catch (error) {
      if (candidate) this.release(candidate);
      if (!touchedBacking && (this.canvas.width !== prior.width || this.canvas.height !== prior.height)) throw error;
      throw this.rollback(error, prior, touchedBacking);
    }
    this.accepted = candidate;
    this.release(prior);
  }
  render() {
    this.live();
    this.present(this.accepted);
  }
  readPixels() {
    this.live();
    return this.pixels(null, this.accepted.width, this.accepted.height);
  }
  // Cleanup consumes ownership first and attempts each handle once. A driver
  // cleanup exception must not suppress rollback or undo an already accepted swap.
  cleanup(action) {
    try {
      action();
    } catch {
    }
  }
  release(frame) {
    const gl = this.gl, geometries = [...frame.geometries.values()], edges = [...frame.edgeResources.values()];
    const { program, framebuffer, color, depth } = frame;
    frame.geometries.clear();
    frame.edgeResources.clear();
    frame.program = null;
    frame.framebuffer = null;
    frame.color = null;
    frame.depth = null;
    this.cleanup(() => {
      if (program && gl.getParameter(gl.CURRENT_PROGRAM) === program) gl.useProgram(null);
    });
    this.cleanup(() => {
      const vao = gl.getParameter(gl.VERTEX_ARRAY_BINDING);
      if ([...geometries, ...edges].some((resource) => resource.vao === vao)) gl.bindVertexArray(null);
    });
    this.cleanup(() => {
      if (framebuffer && gl.getParameter(gl.READ_FRAMEBUFFER_BINDING) === framebuffer) gl.bindFramebuffer(gl.READ_FRAMEBUFFER, null);
    });
    this.cleanup(() => {
      if (framebuffer && gl.getParameter(gl.DRAW_FRAMEBUFFER_BINDING) === framebuffer) gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, null);
    });
    this.cleanup(() => {
      if (color && gl.getParameter(gl.TEXTURE_BINDING_2D) === color) gl.bindTexture(gl.TEXTURE_2D, null);
    });
    this.cleanup(() => {
      if (depth && gl.getParameter(gl.RENDERBUFFER_BINDING) === depth) gl.bindRenderbuffer(gl.RENDERBUFFER, null);
    });
    for (const resource of geometries) {
      for (const buffer of resource.buffers) this.cleanup(() => gl.deleteBuffer(buffer));
      if (resource.vao) this.cleanup(() => gl.deleteVertexArray(resource.vao));
    }
    for (const resource of edges) {
      if (resource.index) this.cleanup(() => gl.deleteBuffer(resource.index));
      if (resource.vao) this.cleanup(() => gl.deleteVertexArray(resource.vao));
    }
    if (program) this.cleanup(() => gl.deleteProgram(program));
    if (framebuffer) this.cleanup(() => gl.deleteFramebuffer(framebuffer));
    if (color) this.cleanup(() => gl.deleteTexture(color));
    if (depth) this.cleanup(() => gl.deleteRenderbuffer(depth));
  }
  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.canvas.removeEventListener("webglcontextlost", this.onLoss);
    try {
      if (this.accepted) this.release(this.accepted);
    } finally {
      this.accepted = null;
      activeCanvases.delete(this.canvas);
    }
  }
};
function mountEngineScene(canvas2, sceneInput, optionsInput, edgesInput) {
  return new EngineSceneRenderer(canvas2, sceneInput, optionsInput, edgesInput);
}

// packages/barocss-cad-editor/src/prism-feature-lineage.ts
function check6(condition, detail) {
  if (!condition) throw new Error(`Serial display: ${detail}`);
}
function checkSerialLineage(component, source) {
  const l = component.lineage;
  const sameFields = (a, b, fields) => !!a && !!b && fields.every((k) => a[k] === b[k]);
  const F = ["sourceId", "faceId", "surfaceId", "loopId"];
  const U = [...F, "useId", "curveId", "pcurveId"];
  const faceKey = (f) => JSON.stringify(F.map((k) => f[k]));
  const one = (values, reason) => {
    check6(values.length === 1, reason);
    return values[0];
  };
  const bounded = (values, lo, hi, reason) => {
    check6(Array.isArray(values) && values.length >= lo && values.length <= hi, reason);
  };
  const sourceUse = (ref) => source.boundaries.filter((b) => sameFields(b, ref, ["sourceId", "faceId", "loopId", "useId", "curveId", "pcurveId"]) && source.mesh.faces[b.faceIndex].surfaceId === ref.surfaceId);
  const { original, subtraction: sub, split, chamfer: ch, resolution: r } = l;
  check6(JSON.stringify(original) === JSON.stringify(source.lineage), "serial source lineage differs");
  bounded(original.caps, 2, 2, "original caps");
  bounded(original.segments, 3, 8, "original segments");
  const originalFaces = [...original.caps.map((c) => c.target), ...original.segments.map((s) => s.wall)];
  check6(originalFaces.length === source.mesh.faces.length && originalFaces.every((f) => source.mesh.faces.filter((m) => sameFields(m, f, ["sourceId", "faceId", "surfaceId"])).length === 1), "complete original face inventory");
  bounded(sub.nodes, 4, 32, "subtraction node budget");
  bounded(sub.faces, 4, 12, "subtraction face budget");
  check6(new Set(sub.nodes.map((n) => n.key)).size === sub.nodes.length && new Set(sub.faces.map((f) => faceKey(f.output))).size === sub.faces.length, "unique subtraction inventory");
  const subNodeKeys = new Set(sub.nodes.map((n) => n.key));
  for (const sf of sub.faces) {
    bounded(sf.sources, 1, 24, "subtraction source inventory");
    bounded(sf.edges, 3, 8, "subtraction edge inventory");
    check6(new Set(sf.edges.map((e) => e.useId)).size === sf.edges.length, "unique subtraction uses");
    for (const s of sf.sources) if (s.operand === "parent")
      one(source.mesh.faces.filter((f) => sameFields(f, s, F)), "original face source missing");
    for (const e of sf.edges) {
      check6(e.nodeKeys.length === 2 && e.nodeKeys.every((k) => subNodeKeys.has(k)), "subtraction edge node link");
      for (const o of e.originalEdges) if (o.operand === "parent") {
        const b = one(sourceUse(o), "original complete use missing");
        check6(b.edgeId === o.edgeId, "original native edge differs");
      }
    }
  }
  for (const d of [r.a, r.b]) {
    check6(d.origin.operand === "parent", "resolution original operand");
    const b = one(sourceUse(d.origin), "resolution original complete use missing");
    check6(b.edgeId === d.origin.edgeId && b.solidEdgeId === r.originalTopEdgeId, "resolution original edge differs");
    const sf = one(sub.faces.filter((f) => sameFields(f.output, d.reference, F)), "resolution component face missing");
    check6(sf.sources.some((s) => s.operand === "parent" && sameFields(s, d.origin, F)), "resolution owner source differs");
    const se = one(sf.edges.filter((e) => e.useId === d.reference.useId), "resolution component use missing");
    check6(se.originalEdges.filter((o) => JSON.stringify(o) === JSON.stringify(d.origin)).length === 1, "resolution origin differs");
  }
  check6(!sameFields(r.a.reference, r.b.reference, U), "distinct derived uses required");
  check6(ch.parentEdgeId === r.componentEdgeId && ch.retainedSide === "negative" && ch.removedSide === "positive", "chamfer edge/side mismatch");
  bounded(split.nodes, 4, 64, "split node budget");
  bounded(split.faces, 10, 26, "split face budget");
  check6(new Set(split.nodes.map((n) => n.key)).size === split.nodes.length, "unique split nodes");
  const splitNodes = new Map(split.nodes.map((n) => [n.key, n]));
  for (const side of ["negative", "positive"]) {
    const fs = split.faces.filter((f) => f.side === side);
    check6(fs.length === sub.faces.length + 1, "complete split parent inventory");
    one(fs.filter((f) => f.role === "cap" && f.parent === null && f.output !== null), "one split cap required");
    for (const sf of sub.faces) one(fs.filter((f) => sameFields(f.parent, sf.output, F)), "split parent missing/duplicated");
    const outputs = fs.filter((f) => f.output !== null);
    check6(new Set(outputs.map((f) => faceKey(f.output))).size === outputs.length, "unique split output faces");
    for (const f of fs) {
      check6(["retained", "clipped", "deleted", "cap"].includes(f.role), "split role");
      if (f.role === "deleted") {
        check6(f.output === null && f.edges.length === 0, "deleted split face output");
        continue;
      }
      check6(f.output !== null, "split output required");
      bounded(f.edges, 3, 8, "split edge budget");
      check6(new Set(f.edges.map((e) => e.useId)).size === f.edges.length, "unique split uses");
      const sf = f.role === "cap" ? null : one(sub.faces.filter((s) => sameFields(s.output, f.parent, F)), "split parent link");
      for (const [i, e] of f.edges.entries()) {
        check6(e.nodeKeys.length === 2 && e.nodeKeys.every((k) => splitNodes.has(k)) && e.nodeKeys[1] === f.edges[(i + 1) % f.edges.length].nodeKeys[0], "split node loop");
        if (e.origin.kind === "parent-edge") {
          check6(sf !== null && sameFields(sf.output, e.origin, ["sourceId", "faceId"]), "split edge parent face");
          const origin = e.origin;
          one(sf.edges.filter((se) => se.useId === origin.useId), "split edge parent use");
        } else check6(e.origin.kind === "section", "split origin kind");
      }
    }
  }
  const negative = split.faces.filter((f) => f.side === "negative" && f.output !== null);
  check6(negative.length === component.mesh.faces.length, "complete final face inventory");
  for (const [faceIndex, mf] of component.mesh.faces.entries()) {
    const f = one(negative.filter((f2) => sameFields(f2.output, mf, F)), "final face not in split lineage");
    const bs = component.boundaries.filter((b) => b.faceIndex === faceIndex);
    check6(bs.length === f.edges.length, "final boundary inventory differs");
    for (const b of bs) {
      const e = one(f.edges.filter((e2) => sameFields(e2, b, ["useId", "edgeId", "curveId", "pcurveId"])), "final boundary not in split lineage");
      for (const [j, vertexIndex] of b.vertexIndices.entries()) {
        const point = splitNodes.get(e.nodeKeys[j]).pointMM;
        check6(point.every((x, k) => x === component.mesh.positionsMM[vertexIndex * 3 + k]), "split endpoint geometry differs");
      }
    }
  }
  for (const d of [r.a, r.b]) {
    const origins = split.faces.flatMap((f) => f.edges.filter((e) => e.origin.kind === "parent-edge" && sameFields(e.origin, d.reference, ["sourceId", "faceId", "useId", "curveId", "pcurveId"])).map((e) => e.origin));
    check6(origins.length > 0 && origins.every((o) => o.kind === "parent-edge" && o.parentEdgeId === r.componentEdgeId), "derived selected global edge differs");
  }
  check6(negative.every((f) => f.edges.every((e) => e.origin.kind !== "parent-edge" || e.origin.parentEdgeId !== r.componentEdgeId)), "selected edge retained unexpectedly");
  const caps = ["negative", "positive"].map((side) => one(split.faces.filter((f) => f.side === side && f.role === "cap"), "cap inventory"));
  check6(caps[0].key === ch.chamferFaceKey && caps.every((f) => f.edges.length === 4), "chamfer cap mismatch");
  bounded(split.capUses, 4, 4, "cap correspondence count");
  check6(new Set(split.capUses.map((c) => c.sectionKey)).size === 4, "unique cap correspondences");
  for (const c of split.capUses) {
    const edges = ["negative", "positive"].map((side, i) => {
      const cap = caps[i];
      check6(c[side].sourceId === cap.output.sourceId, "cap use source differs");
      return one(cap.edges.filter((e) => e.useId === c[side].useId && e.origin.kind === "section" && e.origin.sectionKey === c.sectionKey), "cap use differs");
    });
    check6(edges[0].nodeKeys[0] === edges[1].nodeKeys[1] && edges[0].nodeKeys[1] === edges[1].nodeKeys[0], "cap uses not opposite");
  }
  check6(ch.setbackBoundaryKeys.length === 2 && ch.setbackBoundaryKeys[0] !== ch.setbackBoundaryKeys[1] && ch.setbackBoundaryKeys.every((k) => split.capUses.some((c) => c.sectionKey === k)), "setback cap correspondence");
}

// packages/barocss-cad-editor/src/prism-feature-scene.ts
var convexDraws = /* @__PURE__ */ new WeakMap();
var MAX_CONVEX_DRAWS = 16;
function check7(condition, detail) {
  if (!condition) throw new Error(`Prism display: ${detail}`);
}
function exact(value, keys) {
  check7(Object.keys(value).length === keys.length && keys.every((k) => Object.hasOwn(value, k)), "exact copied DTO fields required");
}
function sameSnapshot(current, snapshot) {
  if (Array.isArray(snapshot)) return Array.isArray(current) && current.length === snapshot.length && snapshot.every((value, index) => sameSnapshot(current[index], value));
  if (snapshot !== null && typeof snapshot === "object") {
    if (current === null || typeof current !== "object" || Array.isArray(current)) return false;
    const keys = Object.keys(snapshot);
    return Object.keys(current).length === keys.length && keys.every((key) => Object.hasOwn(current, key) && sameSnapshot(current[key], snapshot[key]));
  }
  return Object.is(current, snapshot);
}
var xyz = (values) => values.flatMap((value, i) => i % 3 ? [] : [value, values[i + 2], -values[i + 1]]);
function preparePrismFeatureScene(packet2, view, aspect = 1, orientation2 = "isometric") {
  check7(orientation2 === "isometric" || orientation2 === "top", "unknown camera orientation");
  check7(packet2 && typeof packet2.documentId === "string" && Number.isSafeInteger(packet2.revision) && packet2.revision >= 0, "document qualification required");
  const model = packet2.profile === "model-outputs";
  exact(packet2, [...model ? ["profile"] : [], "documentId", "revision", "components", "outcomes"]);
  check7(view === "source" || view === "result", "unknown view");
  check7(Number.isFinite(aspect) && aspect >= 1 / 2048 && aspect <= 2048, "invalid viewport aspect");
  check7(Array.isArray(packet2.components) && packet2.components.length >= 1 && packet2.components.length <= (model ? 8 : 3), "component budget");
  check7(new Set(packet2.components.map((c) => c.role)).size === packet2.components.length, "unique output roles required");
  if (model) {
    check7(view === "result" && packet2.components.every((c) => /^[A-Za-z_][A-Za-z0-9_-]{0,47}$/.test(c.role) && !["__proto__", "prototype", "constructor"].includes(c.role)), "named model outputs required");
    check7(Array.isArray(packet2.outcomes) && packet2.outcomes.length === packet2.components.length && packet2.outcomes.every((o, i) => o.status === "solid" && o.role === packet2.components[i].role), "complete named output inventory required");
  } else {
    check7(packet2.components.some((c) => c.role === "source") && packet2.components.every((c) => ["source", "first", "second"].includes(c.role)), "fixed role inventory required");
    check7(Array.isArray(packet2.outcomes) && packet2.outcomes.length === 2 && packet2.outcomes[0].role === "first" && packet2.outcomes[1].role === "second", "ordered result roles required");
  }
  for (const outcome of packet2.outcomes) {
    const component = packet2.components.find((c) => c.role === outcome.role);
    check7(outcome.status === "empty" ? !component : outcome.status === "solid" && component?.report.solidId === outcome.solidId, "result inventory mismatch");
  }
  check7(JSON.stringify(packet2).length <= 2 * 1024 * 1024, "copied packet exceeds 2 MiB");
  for (const component of packet2.components) {
    exact(component, ["role", "mesh", "boundaries", "internalDiagonals", "report", "lineage"]);
    const { mesh, report, boundaries, internalDiagonals } = component;
    if (model) check7("kind" in component.lineage && component.lineage.kind === "model-output", "named output lineage required");
    else check7(!("kind" in component.lineage) || component.lineage.kind !== "model-output", "model output in a legacy packet");
    if ("kind" in component.lineage && component.lineage.kind === "serial-part-v2") {
      const lineage = component.lineage;
      exact(lineage, ["kind", "parentSolidId", "finalSolidId", "original", "subtraction", "chamfer", "split", "resolution"]);
      check7(component.role === "second" && lineage.finalSolidId === report.solidId && lineage.parentSolidId === lineage.resolution.parent.solidId && lineage.parentSolidId !== lineage.finalSolidId && lineage.resolution.parent.componentRole === "second" && lineage.resolution.policy === "original-face-and-complete-use-lineage-to-one-opposite-pair" && lineage.resolution.persistentNamingCertified === false, "serial final/parent identity mismatch");
    }
    exact(mesh, ["positionsMM", "normals", "parametersUV", "indices", "vertices", "faces"]);
    check7(report.schema === "barocss-convex-planar-solid-mesh" && report.version === 0 && report.lengthUnit === "mm" && report.sourceFrame === "authored-xyz-no-axis-conversion", "mesh profile mismatch");
    check7(mesh.faces.length >= 4 && mesh.faces.length <= 12 && mesh.vertices.length <= 64 && mesh.indices.length <= 120 && mesh.faces.length === report.faceCount && mesh.vertices.length === report.vertexCount && mesh.indices.length === report.triangleCount * 3, "mesh inventory budget");
    check7(mesh.positionsMM.length === mesh.vertices.length * 3 && mesh.normals.length === mesh.positionsMM.length && mesh.parametersUV.length === mesh.vertices.length * 2 && mesh.indices.length % 3 === 0, "attribute cardinality");
    check7([...mesh.positionsMM, ...mesh.normals, ...mesh.parametersUV].every(Number.isFinite), "finite attributes required");
    check7(mesh.indices.every((i) => Number.isInteger(i) && i >= 0 && i < mesh.vertices.length), "index outside mesh");
    check7(boundaries.every((b) => Number.isInteger(b.faceIndex) && b.faceIndex >= 0 && b.faceIndex < mesh.faces.length) && internalDiagonals.every((d) => Number.isInteger(d.faceIndex) && d.faceIndex >= 0 && d.faceIndex < mesh.faces.length), "provenance face index");
    let vertexOffset = 0, indexOffset = 0;
    for (const [faceIndex, face] of mesh.faces.entries()) {
      check7(face.vertexOffset === vertexOffset && face.indexOffset === indexOffset && face.vertexCount >= 3 && face.vertexCount <= 8 && face.indexCount === (face.vertexCount - 2) * 3, "complete ordered face ranges required");
      check7(["forward", "reverse"].includes(face.orientation), "face orientation");
      for (let i = 0; i < face.vertexCount; i++) {
        const vertex2 = mesh.vertices[vertexOffset + i], normal = mesh.normals.slice((vertexOffset + i) * 3, (vertexOffset + i + 1) * 3);
        check7(vertex2 && vertex2.sourceId === face.sourceId && vertex2.faceId === face.faceId && vertex2.surfaceId === face.surfaceId && vertex2.loopId === face.loopId, "vertex face/source mismatch");
        check7(Math.abs(Math.hypot(...normal) - 1) <= 1e-6, "unit normals required");
      }
      for (let k = 1; k + 1 < face.vertexCount; k++) {
        const indices = mesh.indices.slice(indexOffset + (k - 1) * 3, indexOffset + k * 3);
        check7(indices[0] === vertexOffset && indices[1] === vertexOffset + k && indices[2] === vertexOffset + k + 1, "exact native fan mapping required");
        const [a, b, c] = indices.map((i) => mesh.positionsMM.slice(i * 3, i * 3 + 3));
        const u = b.map((v2, i) => v2 - a[i]), v = c.map((x, i) => x - a[i]);
        const cross4 = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
        check7(cross4.reduce((sum, value, i) => sum + value * mesh.normals[vertexOffset * 3 + i], 0) > 0, "outward triangle required");
      }
      const edges2 = boundaries.filter((b) => b.faceIndex === faceIndex), diagonals = internalDiagonals.filter((d) => d.faceIndex === faceIndex);
      check7(edges2.length === face.vertexCount && diagonals.length === face.vertexCount - 3, "boundary/diagonal inventory");
      edges2.forEach((edge, i) => check7(edge.vertexIndices.length === 2 && edge.nativeVertexIds.length === 2 && edge.solidVertexIds.length === 2 && edge.role === "native-boundary" && edge.sourceId === face.sourceId && edge.faceId === face.faceId && edge.loopId === face.loopId && edge.useId === mesh.vertices[vertexOffset + i].useId && edge.vertexIndices[0] === vertexOffset + i && edge.vertexIndices[1] === vertexOffset + (i + 1) % face.vertexCount && edge.nativeVertexIds.every((id, j) => id === mesh.vertices[edge.vertexIndices[j]].nativeVertexId) && edge.solidVertexIds.every((id, j) => id === mesh.vertices[edge.vertexIndices[j]].solidVertexId), "true boundary mapping required"));
      diagonals.forEach((diagonal, i) => check7(diagonal.vertexIndices.length === 2 && diagonal.role === "display-internal-not-brep-edge" && diagonal.vertexIndices[0] === vertexOffset && diagonal.vertexIndices[1] === vertexOffset + i + 2, "internal fan diagonal mapping required"));
      vertexOffset += face.vertexCount;
      indexOffset += face.indexCount;
    }
    check7(vertexOffset === mesh.vertices.length && indexOffset === mesh.indices.length && boundaries.length === report.boundaryUseCount && internalDiagonals.length === report.internalDiagonalCount, "complete mesh ranges required");
    if ("kind" in component.lineage && component.lineage.kind === "model-output") {
      const lineage = component.lineage, graph = lineage.graph;
      exact(lineage, ["kind", "name", "solidId", "graph"]);
      exact(graph, ["vertices", "edges", "faces"]);
      check7(lineage.name === component.role && lineage.solidId === report.solidId, "named body identity mismatch");
      check7(Array.isArray(graph.faces) && Array.isArray(graph.vertices) && Array.isArray(graph.edges) && graph.faces.length === mesh.faces.length && graph.vertices.length >= 4 && graph.vertices.length <= 32 && graph.edges.length >= 6 && graph.edges.length <= 32, "native output graph inventory");
      check7(new Set(graph.vertices.map((v) => v.id)).size === graph.vertices.length && new Set(graph.edges.map((e) => e.id)).size === graph.edges.length && new Set(graph.faces.map((f) => `${f.sourceId}/${f.faceId}`)).size === graph.faces.length, "unique native output inventories required");
      for (const vertex2 of graph.vertices) {
        exact(vertex2, ["id", "pointMM", "members"]);
        check7(typeof vertex2.id === "string" && vertex2.id.length > 0 && Array.isArray(vertex2.pointMM) && vertex2.pointMM.length === 3 && vertex2.pointMM.every(Number.isFinite) && Array.isArray(vertex2.members) && vertex2.members.length >= 3 && vertex2.members.length <= 12, "complete native vertex tuple required");
        for (const member of vertex2.members) exact(member, ["sourceId", "faceId", "vertexId"]);
        const keys = vertex2.members.map((m) => `${m.sourceId}/${m.faceId}/${m.vertexId}`).sort();
        const meshKeys = mesh.vertices.filter((v) => v.solidVertexId === vertex2.id).map((v) => `${v.sourceId}/${v.faceId}/${v.nativeVertexId}`).sort();
        check7(new Set(keys).size === keys.length && JSON.stringify(keys) === JSON.stringify(meshKeys), "complete native vertex members required");
      }
      for (const edge of graph.edges) {
        exact(edge, ["id", "vertexIds", "uses"]);
        check7(typeof edge.id === "string" && edge.id.length > 0 && Array.isArray(edge.vertexIds) && edge.vertexIds.length === 2 && edge.vertexIds[0] !== edge.vertexIds[1] && edge.vertexIds.every((id) => graph.vertices.some((v) => v.id === id)) && Array.isArray(edge.uses) && edge.uses.length === 2, "complete native edge tuple required");
        const paired = boundaries.filter((b) => b.solidEdgeId === edge.id);
        check7(paired.length === 2 && paired[0].solidVertexIds[0] === paired[1].solidVertexIds[1] && paired[0].solidVertexIds[1] === paired[1].solidVertexIds[0], "complete opposite native edge uses required");
        for (const own of edge.uses) {
          exact(own, ["sourceId", "faceId", "surfaceId", "loopId", "use"]);
          exact(own.use, ["id", "edgeId", "curveId", "pcurveId", "sense", "interval", "vertexIds"]);
          check7(Array.isArray(own.use.interval) && own.use.interval.length === 2 && own.use.interval.every(Number.isFinite) && Array.isArray(own.use.vertexIds) && own.use.vertexIds.length === 2 && own.use.vertexIds[0] !== own.use.vertexIds[1] && ["forward", "reverse"].includes(own.use.sense), "complete directed-use tuples required");
          check7(
            paired.filter((b) => b.sourceId === own.sourceId && b.faceId === own.faceId && b.loopId === own.loopId && b.useId === own.use.id).length === 1,
            "each native edge use must own one boundary"
          );
        }
        check7(edge.uses[0].sourceId !== edge.uses[1].sourceId || edge.uses[0].faceId !== edge.uses[1].faceId, "distinct incident faces required");
      }
      for (const [i, face] of mesh.faces.entries()) {
        const native = graph.faces[i], uses = boundaries.filter((b) => b.faceIndex === i);
        exact(native, ["sourceId", "faceId", "surfaceId", "loopId", "vertexIds", "edgeIds"]);
        check7(native.sourceId === face.sourceId && native.faceId === face.faceId && native.surfaceId === face.surfaceId && native.loopId === face.loopId && Array.isArray(native.vertexIds) && Array.isArray(native.edgeIds) && native.vertexIds.length === face.vertexCount && native.edgeIds.length === uses.length && new Set(native.vertexIds).size === native.vertexIds.length && new Set(native.edgeIds).size === native.edgeIds.length, "output face lineage mismatch");
        for (const [j, boundary] of uses.entries()) {
          const vertex2 = mesh.vertices[face.vertexOffset + j], edge = graph.edges.find((e) => e.id === boundary.solidEdgeId);
          const own = edge?.uses.filter((u) => u.sourceId === face.sourceId && u.faceId === face.faceId && u.surfaceId === face.surfaceId && u.loopId === face.loopId && u.use.id === boundary.useId);
          check7(native.edgeIds[j] === boundary.solidEdgeId && native.vertexIds[j] === vertex2.solidVertexId && edge && own?.length === 1, "output directed-use lineage mismatch");
          const use = own[0].use;
          check7(use.edgeId === boundary.edgeId && use.curveId === boundary.curveId && use.pcurveId === boundary.pcurveId && use.sense === boundary.sense && use.interval.every((value, k) => value === boundary.interval[k]) && use.vertexIds.every((id, k) => id === boundary.nativeVertexIds[k]) && boundary.solidVertexIds.every((id) => edge.vertexIds.includes(id)), "output edge lineage mismatch");
          const point = graph.vertices.find((v) => v.id === vertex2.solidVertexId);
          check7(point && point.members.some((m) => m.sourceId === face.sourceId && m.faceId === face.faceId && m.vertexId === vertex2.nativeVertexId) && point.pointMM.every((value, k) => value === mesh.positionsMM[(face.vertexOffset + j) * 3 + k]), "output vertex lineage mismatch");
        }
      }
    }
  }
  const visible = model ? packet2.components : packet2.components.filter((c) => view === "source" ? c.role === "source" : c.role !== "source");
  for (const component of packet2.components) if ("kind" in component.lineage && component.lineage.kind === "serial-part-v2")
    checkSerialLineage(component, packet2.components.find((c) => c.role === "source"));
  const splitFaces = visible.reduce((count, component) => count + component.mesh.faces.length, 0) <= MAX_CONVEX_DRAWS;
  const geometries = [], materials = [], nodes = [];
  const draws = /* @__PURE__ */ new Map();
  const edgeOwners = [];
  for (const [componentIndex, component] of visible.entries()) {
    const ownerRows = /* @__PURE__ */ new Map();
    const positions = xyz(component.mesh.positionsMM), normals = xyz(component.mesh.normals);
    const uvs = [...component.mesh.parametersUV];
    const faces = splitFaces ? [...component.mesh.faces.entries()] : [[-1, null]];
    for (const [faceIndex, face] of faces) {
      const suffix = faceIndex === -1 ? "all" : faceIndex;
      const id = `prism_geometry_${componentIndex}_${suffix}`;
      const materialId = `prism_material_${componentIndex}_${suffix}`;
      const originalTriangles = face ? Array.from({ length: face.indexCount / 3 }, (_, i) => face.indexOffset / 3 + i) : Array.from({ length: component.mesh.indices.length / 3 }, (_, i) => i);
      check7(
        !draws.has(id) && originalTriangles.length > 0 && originalTriangles.every(Number.isSafeInteger),
        "unique complete convex draw mapping required"
      );
      const geometry = {
        format: "barocss-gpu-triangle-geometry",
        version: 0,
        id,
        coordinateSystem: "right-handed-y-up",
        positionUnit: "scene",
        winding: "ccw",
        positions,
        normals,
        uvs,
        indices: face ? component.mesh.indices.slice(face.indexOffset, face.indexOffset + face.indexCount) : [...component.mesh.indices]
      };
      const normal = face ? component.mesh.normals.slice(face.vertexOffset * 3, face.vertexOffset * 3 + 3) : [];
      const axis = normal.findIndex((value) => Math.abs(value) > 1 - 1e-6);
      const shade = !face ? [0.3, 0.58, 0.8] : axis === -1 ? [0.9, 0.57 + faceIndex % 2 * 0.08, 0.27] : axis === 2 ? [0.28, 0.53, 0.77] : axis === 1 ? [0.39, 0.65, 0.87] : [0.25, 0.47, 0.69];
      const material2 = { id: materialId, type: "unlit", colorSpace: "linear", color: shade };
      const node2 = {
        id: `prism_node_${componentIndex}_${suffix}`,
        parentId: null,
        type: "mesh",
        geometryId: id,
        materialId,
        translation: [0, 0, 0],
        rotationXYZW: [0, 0, 0, 1],
        scale: [1, 1, 1],
        visible: true
      };
      geometries.push(geometry);
      materials.push(material2);
      nodes.push(node2);
      if (model) {
        const owner = { nodeId: node2.id, geometryId: geometry.id, indices: [] };
        edgeOwners.push(owner);
        ownerRows.set(faceIndex, owner);
      }
      draws.set(id, {
        componentIndex,
        faceIndex,
        originalTriangles,
        geometry,
        geometrySnapshot: structuredClone(geometry),
        node: node2,
        nodeSnapshot: structuredClone(node2),
        material: material2,
        materialSnapshot: structuredClone(material2)
      });
    }
    if (model) {
      const lineage = component.lineage;
      check7("kind" in lineage && lineage.kind === "model-output", "native model edge lineage required");
      for (const edge of lineage.graph.edges) {
        const boundary = component.boundaries.find((use) => use.solidEdgeId === edge.id);
        check7(boundary, "native edge boundary missing");
        const owner = ownerRows.get(splitFaces ? boundary.faceIndex : -1);
        check7(owner, "native edge fill owner missing");
        owner.indices.push(...boundary.vertexIndices);
      }
    }
  }
  const points = geometries.flatMap((g) => g.positions);
  const min = [0, 1, 2].map((axis) => points.length ? Math.min(...points.filter((_, i) => i % 3 === axis)) : -1);
  const max = [0, 1, 2].map((axis) => points.length ? Math.max(...points.filter((_, i) => i % 3 === axis)) : 1);
  const target = min.map((v, i) => (v + max[i]) / 2);
  const radius = Math.max(1e-3, Math.hypot(...max.map((v, i) => (v - min[i]) / 2)));
  const halfAngle = Math.min(Math.PI / 7.2, Math.atan(Math.tan(Math.PI / 7.2) * aspect));
  const distance = radius * 1.2 / Math.sin(halfAngle), direction = orientation2 === "top" ? [0, 1, 0] : [1, 0.75, 1], length = Math.hypot(...direction);
  const scene2 = {
    format: "barocss-gpu-engine-scene",
    version: 0,
    id: "prism_feature_scene",
    coordinateSystem: "right-handed-y-up",
    positionUnit: "scene",
    background: [0.025, 0.035, 0.05],
    camera: {
      eye: direction.map((v, i) => target[i] + v * distance / length),
      target,
      up: orientation2 === "top" ? [0, 0, -1] : [0, 1, 0],
      fovYDegrees: 50,
      near: Math.max(1e-4, distance - radius * 1.1),
      far: distance + radius * 1.1
    },
    geometries,
    materials,
    nodes
  };
  prepareEngineScene(scene2);
  const edges = model ? {
    format: "barocss-gpu-engine-scene-edges",
    version: 0,
    sceneId: scene2.id,
    color: [0.015, 0.02, 0.025],
    owners: edgeOwners
  } : void 0;
  const display2 = { packet: structuredClone(packet2), view, scene: scene2, ...edges ? { edges } : {} };
  convexDraws.set(display2, { scene: scene2, draws });
  return display2;
}
function pickPrismFeatureScene(display2, width, height, x, y) {
  const authority = convexDraws.get(display2);
  check7(
    authority && authority.scene === display2.scene && authority.draws.size === display2.scene.geometries.length && new Set(display2.scene.geometries.map((geometry) => geometry.id)).size === authority.draws.size && display2.scene.geometries.every((geometry, index) => {
      const draw2 = authority.draws.get(geometry.id);
      return draw2?.geometry === geometry && sameSnapshot(geometry, draw2.geometrySnapshot) && draw2.node === display2.scene.nodes[index] && sameSnapshot(draw2.node, draw2.nodeSnapshot) && draw2.material === display2.scene.materials[index] && sameSnapshot(draw2.material, draw2.materialSnapshot);
    }) && display2.scene.nodes.length === authority.draws.size && display2.scene.materials.length === authority.draws.size,
    "original convex draw authority required"
  );
  if (!display2.scene.geometries.length) return null;
  const { ray: ray2 } = prepareEngineCameraRay(display2.scene.camera, {
    format: "barocss-gpu-engine-camera-ray-request",
    version: 0,
    pixelOrigin: "bottom-left",
    sampling: "pixel-center",
    viewportWidth: width,
    viewportHeight: height,
    pixelX: x,
    pixelY: y
  });
  const hit = raycastEngineScene(display2.scene, ray2);
  if (!hit) return null;
  const draw = authority.draws.get(hit.geometryId);
  check7(
    draw && display2.scene.geometries.includes(draw.geometry) && hit.nodeId === `prism_node_${draw.componentIndex}_${draw.faceIndex === -1 ? "all" : draw.faceIndex}` && Number.isSafeInteger(hit.triangleIndex) && hit.triangleIndex >= 0 && hit.triangleIndex < draw.originalTriangles.length,
    "picked convex draw mapping missing or local triangle invalid"
  );
  const visible = display2.packet.profile === "model-outputs" ? display2.packet.components : display2.packet.components.filter((candidate) => display2.view === "source" ? candidate.role === "source" : candidate.role !== "source");
  const component = visible[draw.componentIndex];
  check7(
    component && draw.componentIndex >= 0 && draw.componentIndex < visible.length,
    "picked component missing"
  );
  const originalTriangle = draw.originalTriangles[hit.triangleIndex];
  const face = draw.faceIndex === -1 ? component.mesh.faces.find((candidate) => originalTriangle * 3 >= candidate.indexOffset && originalTriangle * 3 < candidate.indexOffset + candidate.indexCount) : component.mesh.faces[draw.faceIndex];
  check7(
    face && Number.isSafeInteger(originalTriangle) && originalTriangle >= face.indexOffset / 3 && originalTriangle < (face.indexOffset + face.indexCount) / 3 && draw.geometry.indices.slice(hit.triangleIndex * 3, hit.triangleIndex * 3 + 3).every((index, corner) => index === component.mesh.indices[originalTriangle * 3 + corner]),
    "picked original convex triangle mapping invalid"
  );
  return structuredClone({
    documentId: display2.packet.documentId,
    revision: display2.packet.revision,
    role: component.role,
    solidId: component.report.solidId,
    face,
    vertices: component.mesh.indices.slice(originalTriangle * 3, originalTriangle * 3 + 3).map((i) => component.mesh.vertices[i]),
    boundaries: component.boundaries.filter((b) => b.sourceId === face.sourceId && b.faceId === face.faceId),
    lineage: component.lineage,
    triangleIndex: originalTriangle,
    approximate: true
  });
}

// <stdin>
var packet = JSON.parse('{"id":1,"ok":true,"text":"{\\"format\\":\\"barocss-cad-model\\",\\"nodes\\":[{\\"kind\\":\\"sketch\\",\\"max\\":[32,24],\\"min\\":[0,0],\\"profile\\":\\"rectangle\\"},{\\"height\\":8,\\"kind\\":\\"extrude\\",\\"sketch\\":0},{\\"distance\\":{\\"parameter\\":\\"frontDistance\\"},\\"edge\\":{\\"at\\":{\\"y\\":0,\\"z\\":\\"max\\"},\\"parallelTo\\":\\"x\\"},\\"kind\\":\\"chamfer\\",\\"parent\\":{\\"node\\":1,\\"side\\":\\"solid\\"}},{\\"distance\\":{\\"parameter\\":\\"backDistance\\"},\\"edge\\":{\\"at\\":{\\"y\\":{\\"parameter\\":\\"backY\\"},\\"z\\":\\"max\\"},\\"parallelTo\\":\\"x\\"},\\"kind\\":\\"chamfer\\",\\"parent\\":{\\"node\\":2,\\"side\\":\\"solid\\"}}],\\"outputs\\":{\\"part\\":{\\"node\\":3,\\"side\\":\\"solid\\"}},\\"parameters\\":{\\"backDistance\\":2,\\"backY\\":24,\\"frontDistance\\":1},\\"schema\\":1,\\"units\\":\\"mm\\"}\\n","summary":{"documentId":"cad_model","revision":0,"source":"model","parameters":{"frontDistance":1,"backDistance":2,"backY":24},"features":[{"kind":"sketch","index":0,"dependencies":[]},{"kind":"extrude","index":1,"dependencies":[0]},{"kind":"chamfer","index":2,"dependencies":[1]},{"kind":"chamfer","index":3,"dependencies":[2]}],"outputs":[{"name":"part","solidId":"m3_kept","volumeMM3":{"numerator":"6064","denominator":"1"}}]},"display":{"profile":"model-outputs","documentId":"cad_model","revision":0,"components":[{"role":"part","mesh":{"positionsMM":[0,0,0,0,24,0,32,24,0,32,0,0,32,1,8,32,22,8,0,22,8,0,1,8,0,0,0,32,0,0,32,0,7,0,0,7,32,0,0,32,24,0,32,24,6,32,22,8,32,1,8,32,0,7,32,24,0,0,24,0,0,24,6,32,24,6,0,24,0,0,0,0,0,0,7,0,1,8,0,22,8,0,24,6,0,0,7,32,0,7,32,1,8,0,1,8,32,24,6,0,24,6,0,22,8,32,22,8],"normals":[0,0,-1,0,0,-1,0,0,-1,0,0,-1,0,0,1,0,0,1,0,0,1,0,0,1,0,-1,0,0,-1,0,0,-1,0,0,-1,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0,1,0,0,1,0,-1,0,0,-1,0,0,-1,0,0,-1,0,0,-1,0,0,-1,0,0,0,-0.7071067811865475,0.7071067811865475,0,-0.7071067811865475,0.7071067811865475,0,-0.7071067811865475,0.7071067811865475,0,-0.7071067811865475,0.7071067811865475,0,0.7071067811865475,0.7071067811865475,0,0.7071067811865475,0.7071067811865475,0,0.7071067811865475,0.7071067811865475,0,0.7071067811865475,0.7071067811865475],"parametersUV":[0,0,0,24,32,24,32,0,32,1,32,22,0,22,0,1,0,0,32,0,32,7,0,7,0,0,24,0,24,6,22,8,1,8,0,7,0,0,32,0,32,6,0,6,0,0,24,0,24,7,23,8,2,8,0,6,0,0,1,0,1,1,0,1,0,0,1,0,1,1,0,1],"indices":[0,1,2,0,2,3,4,5,6,4,6,7,8,9,10,8,10,11,12,13,14,12,14,15,12,15,16,12,16,17,18,19,20,18,20,21,22,23,24,22,24,25,22,25,26,22,26,27,28,29,30,28,30,31,32,33,34,32,34,35],"vertices":[{"sourceId":"m1_b","faceId":"m1_b_f","surfaceId":"m1_b_s","loopId":"m1_b_l","useId":"m3_n_f0_use_0","nativeVertexId":"m3_n_f0_v_0","solidVertexId":"m3_n_v_0"},{"sourceId":"m1_b","faceId":"m1_b_f","surfaceId":"m1_b_s","loopId":"m1_b_l","useId":"m3_n_f0_use_1","nativeVertexId":"m3_n_f0_v_1","solidVertexId":"m3_n_v_1"},{"sourceId":"m1_b","faceId":"m1_b_f","surfaceId":"m1_b_s","loopId":"m1_b_l","useId":"m3_n_f0_use_2","nativeVertexId":"m3_n_f0_v_2","solidVertexId":"m3_n_v_2"},{"sourceId":"m1_b","faceId":"m1_b_f","surfaceId":"m1_b_s","loopId":"m1_b_l","useId":"m3_n_f0_use_3","nativeVertexId":"m3_n_f0_v_3","solidVertexId":"m3_n_v_3"},{"sourceId":"m1_t","faceId":"m1_t_f","surfaceId":"m1_t_s","loopId":"m1_t_l","useId":"m3_n_f1_use_0","nativeVertexId":"m3_n_f1_v_0","solidVertexId":"m3_n_v_4"},{"sourceId":"m1_t","faceId":"m1_t_f","surfaceId":"m1_t_s","loopId":"m1_t_l","useId":"m3_n_f1_use_1","nativeVertexId":"m3_n_f1_v_1","solidVertexId":"m3_n_v_5"},{"sourceId":"m1_t","faceId":"m1_t_f","surfaceId":"m1_t_s","loopId":"m1_t_l","useId":"m3_n_f1_use_2","nativeVertexId":"m3_n_f1_v_2","solidVertexId":"m3_n_v_6"},{"sourceId":"m1_t","faceId":"m1_t_f","surfaceId":"m1_t_s","loopId":"m1_t_l","useId":"m3_n_f1_use_3","nativeVertexId":"m3_n_f1_v_3","solidVertexId":"m3_n_v_7"},{"sourceId":"m1_w_0","faceId":"m1_w_0_f","surfaceId":"m1_w_0_s","loopId":"m1_w_0_l","useId":"m3_n_f2_use_0","nativeVertexId":"m3_n_f2_v_0","solidVertexId":"m3_n_v_0"},{"sourceId":"m1_w_0","faceId":"m1_w_0_f","surfaceId":"m1_w_0_s","loopId":"m1_w_0_l","useId":"m3_n_f2_use_1","nativeVertexId":"m3_n_f2_v_1","solidVertexId":"m3_n_v_3"},{"sourceId":"m1_w_0","faceId":"m1_w_0_f","surfaceId":"m1_w_0_s","loopId":"m1_w_0_l","useId":"m3_n_f2_use_2","nativeVertexId":"m3_n_f2_v_2","solidVertexId":"m3_n_v_8"},{"sourceId":"m1_w_0","faceId":"m1_w_0_f","surfaceId":"m1_w_0_s","loopId":"m1_w_0_l","useId":"m3_n_f2_use_3","nativeVertexId":"m3_n_f2_v_3","solidVertexId":"m3_n_v_9"},{"sourceId":"m1_w_1","faceId":"m1_w_1_f","surfaceId":"m1_w_1_s","loopId":"m1_w_1_l","useId":"m3_n_f3_use_0","nativeVertexId":"m3_n_f3_v_0","solidVertexId":"m3_n_v_3"},{"sourceId":"m1_w_1","faceId":"m1_w_1_f","surfaceId":"m1_w_1_s","loopId":"m1_w_1_l","useId":"m3_n_f3_use_1","nativeVertexId":"m3_n_f3_v_1","solidVertexId":"m3_n_v_2"},{"sourceId":"m1_w_1","faceId":"m1_w_1_f","surfaceId":"m1_w_1_s","loopId":"m1_w_1_l","useId":"m3_n_f3_use_2","nativeVertexId":"m3_n_f3_v_2","solidVertexId":"m3_n_v_10"},{"sourceId":"m1_w_1","faceId":"m1_w_1_f","surfaceId":"m1_w_1_s","loopId":"m1_w_1_l","useId":"m3_n_f3_use_3","nativeVertexId":"m3_n_f3_v_3","solidVertexId":"m3_n_v_5"},{"sourceId":"m1_w_1","faceId":"m1_w_1_f","surfaceId":"m1_w_1_s","loopId":"m1_w_1_l","useId":"m3_n_f3_use_4","nativeVertexId":"m3_n_f3_v_4","solidVertexId":"m3_n_v_4"},{"sourceId":"m1_w_1","faceId":"m1_w_1_f","surfaceId":"m1_w_1_s","loopId":"m1_w_1_l","useId":"m3_n_f3_use_5","nativeVertexId":"m3_n_f3_v_5","solidVertexId":"m3_n_v_8"},{"sourceId":"m1_w_2","faceId":"m1_w_2_f","surfaceId":"m1_w_2_s","loopId":"m1_w_2_l","useId":"m3_n_f4_use_0","nativeVertexId":"m3_n_f4_v_0","solidVertexId":"m3_n_v_2"},{"sourceId":"m1_w_2","faceId":"m1_w_2_f","surfaceId":"m1_w_2_s","loopId":"m1_w_2_l","useId":"m3_n_f4_use_1","nativeVertexId":"m3_n_f4_v_1","solidVertexId":"m3_n_v_1"},{"sourceId":"m1_w_2","faceId":"m1_w_2_f","surfaceId":"m1_w_2_s","loopId":"m1_w_2_l","useId":"m3_n_f4_use_2","nativeVertexId":"m3_n_f4_v_2","solidVertexId":"m3_n_v_11"},{"sourceId":"m1_w_2","faceId":"m1_w_2_f","surfaceId":"m1_w_2_s","loopId":"m1_w_2_l","useId":"m3_n_f4_use_3","nativeVertexId":"m3_n_f4_v_3","solidVertexId":"m3_n_v_10"},{"sourceId":"m1_w_3","faceId":"m1_w_3_f","surfaceId":"m1_w_3_s","loopId":"m1_w_3_l","useId":"m3_n_f5_use_0","nativeVertexId":"m3_n_f5_v_0","solidVertexId":"m3_n_v_1"},{"sourceId":"m1_w_3","faceId":"m1_w_3_f","surfaceId":"m1_w_3_s","loopId":"m1_w_3_l","useId":"m3_n_f5_use_1","nativeVertexId":"m3_n_f5_v_1","solidVertexId":"m3_n_v_0"},{"sourceId":"m1_w_3","faceId":"m1_w_3_f","surfaceId":"m1_w_3_s","loopId":"m1_w_3_l","useId":"m3_n_f5_use_2","nativeVertexId":"m3_n_f5_v_2","solidVertexId":"m3_n_v_9"},{"sourceId":"m1_w_3","faceId":"m1_w_3_f","surfaceId":"m1_w_3_s","loopId":"m1_w_3_l","useId":"m3_n_f5_use_3","nativeVertexId":"m3_n_f5_v_3","solidVertexId":"m3_n_v_7"},{"sourceId":"m1_w_3","faceId":"m1_w_3_f","surfaceId":"m1_w_3_s","loopId":"m1_w_3_l","useId":"m3_n_f5_use_4","nativeVertexId":"m3_n_f5_v_4","solidVertexId":"m3_n_v_6"},{"sourceId":"m1_w_3","faceId":"m1_w_3_f","surfaceId":"m1_w_3_s","loopId":"m1_w_3_l","useId":"m3_n_f5_use_5","nativeVertexId":"m3_n_f5_v_5","solidVertexId":"m3_n_v_11"},{"sourceId":"m2_cap_n","faceId":"m2_n_f6_face","surfaceId":"m2_ch_s","loopId":"m2_n_f6_loop","useId":"m3_n_f6_use_0","nativeVertexId":"m3_n_f6_v_0","solidVertexId":"m3_n_v_9"},{"sourceId":"m2_cap_n","faceId":"m2_n_f6_face","surfaceId":"m2_ch_s","loopId":"m2_n_f6_loop","useId":"m3_n_f6_use_1","nativeVertexId":"m3_n_f6_v_1","solidVertexId":"m3_n_v_8"},{"sourceId":"m2_cap_n","faceId":"m2_n_f6_face","surfaceId":"m2_ch_s","loopId":"m2_n_f6_loop","useId":"m3_n_f6_use_2","nativeVertexId":"m3_n_f6_v_2","solidVertexId":"m3_n_v_4"},{"sourceId":"m2_cap_n","faceId":"m2_n_f6_face","surfaceId":"m2_ch_s","loopId":"m2_n_f6_loop","useId":"m3_n_f6_use_3","nativeVertexId":"m3_n_f6_v_3","solidVertexId":"m3_n_v_7"},{"sourceId":"m3_cap_n","faceId":"m3_n_f7_face","surfaceId":"m3_ch_s","loopId":"m3_n_f7_loop","useId":"m3_n_f7_use_0","nativeVertexId":"m3_n_f7_v_0","solidVertexId":"m3_n_v_10"},{"sourceId":"m3_cap_n","faceId":"m3_n_f7_face","surfaceId":"m3_ch_s","loopId":"m3_n_f7_loop","useId":"m3_n_f7_use_1","nativeVertexId":"m3_n_f7_v_1","solidVertexId":"m3_n_v_11"},{"sourceId":"m3_cap_n","faceId":"m3_n_f7_face","surfaceId":"m3_ch_s","loopId":"m3_n_f7_loop","useId":"m3_n_f7_use_2","nativeVertexId":"m3_n_f7_v_2","solidVertexId":"m3_n_v_6"},{"sourceId":"m3_cap_n","faceId":"m3_n_f7_face","surfaceId":"m3_ch_s","loopId":"m3_n_f7_loop","useId":"m3_n_f7_use_3","nativeVertexId":"m3_n_f7_v_3","solidVertexId":"m3_n_v_5"}],"faces":[{"sourceId":"m1_b","faceId":"m1_b_f","surfaceId":"m1_b_s","loopId":"m1_b_l","orientation":"reverse","vertexOffset":0,"vertexCount":4,"indexOffset":0,"indexCount":6,"triangleAreaMM2":768,"signedAreaUV":-768},{"sourceId":"m1_t","faceId":"m1_t_f","surfaceId":"m1_t_s","loopId":"m1_t_l","orientation":"forward","vertexOffset":4,"vertexCount":4,"indexOffset":6,"indexCount":6,"triangleAreaMM2":672,"signedAreaUV":672},{"sourceId":"m1_w_0","faceId":"m1_w_0_f","surfaceId":"m1_w_0_s","loopId":"m1_w_0_l","orientation":"forward","vertexOffset":8,"vertexCount":4,"indexOffset":12,"indexCount":6,"triangleAreaMM2":224,"signedAreaUV":224},{"sourceId":"m1_w_1","faceId":"m1_w_1_f","surfaceId":"m1_w_1_s","loopId":"m1_w_1_l","orientation":"forward","vertexOffset":12,"vertexCount":6,"indexOffset":18,"indexCount":12,"triangleAreaMM2":189.5,"signedAreaUV":189.5},{"sourceId":"m1_w_2","faceId":"m1_w_2_f","surfaceId":"m1_w_2_s","loopId":"m1_w_2_l","orientation":"forward","vertexOffset":18,"vertexCount":4,"indexOffset":30,"indexCount":6,"triangleAreaMM2":192,"signedAreaUV":192},{"sourceId":"m1_w_3","faceId":"m1_w_3_f","surfaceId":"m1_w_3_s","loopId":"m1_w_3_l","orientation":"forward","vertexOffset":22,"vertexCount":6,"indexOffset":36,"indexCount":12,"triangleAreaMM2":189.5,"signedAreaUV":189.5},{"sourceId":"m2_cap_n","faceId":"m2_n_f6_face","surfaceId":"m2_ch_s","loopId":"m2_n_f6_loop","orientation":"forward","vertexOffset":28,"vertexCount":4,"indexOffset":48,"indexCount":6,"triangleAreaMM2":45.254833995939045,"signedAreaUV":1},{"sourceId":"m3_cap_n","faceId":"m3_n_f7_face","surfaceId":"m3_ch_s","loopId":"m3_n_f7_loop","orientation":"forward","vertexOffset":32,"vertexCount":4,"indexOffset":54,"indexCount":6,"triangleAreaMM2":90.50966799187809,"signedAreaUV":1}]},"boundaries":[{"faceIndex":0,"sourceId":"m1_b","faceId":"m1_b_f","loopId":"m1_b_l","useId":"m3_n_f0_use_0","edgeId":"m3_n_f0_e_0","solidEdgeId":"m3_n_e_0","curveId":"m3_n_f0_c0","pcurveId":"m3_n_f0_uv_0","sense":"forward","interval":[0,1],"vertexIndices":[0,1],"nativeVertexIds":["m3_n_f0_v_0","m3_n_f0_v_1"],"solidVertexIds":["m3_n_v_0","m3_n_v_1"],"role":"native-boundary"},{"faceIndex":0,"sourceId":"m1_b","faceId":"m1_b_f","loopId":"m1_b_l","useId":"m3_n_f0_use_1","edgeId":"m3_n_f0_e_1","solidEdgeId":"m3_n_e_1","curveId":"m3_n_f0_c1","pcurveId":"m3_n_f0_uv_1","sense":"forward","interval":[0,1],"vertexIndices":[1,2],"nativeVertexIds":["m3_n_f0_v_1","m3_n_f0_v_2"],"solidVertexIds":["m3_n_v_1","m3_n_v_2"],"role":"native-boundary"},{"faceIndex":0,"sourceId":"m1_b","faceId":"m1_b_f","loopId":"m1_b_l","useId":"m3_n_f0_use_2","edgeId":"m3_n_f0_e_2","solidEdgeId":"m3_n_e_2","curveId":"m3_n_f0_c2","pcurveId":"m3_n_f0_uv_2","sense":"forward","interval":[0,1],"vertexIndices":[2,3],"nativeVertexIds":["m3_n_f0_v_2","m3_n_f0_v_3"],"solidVertexIds":["m3_n_v_2","m3_n_v_3"],"role":"native-boundary"},{"faceIndex":0,"sourceId":"m1_b","faceId":"m1_b_f","loopId":"m1_b_l","useId":"m3_n_f0_use_3","edgeId":"m3_n_f0_e_3","solidEdgeId":"m3_n_e_3","curveId":"m3_n_f0_c3","pcurveId":"m3_n_f0_uv_3","sense":"forward","interval":[0,1],"vertexIndices":[3,0],"nativeVertexIds":["m3_n_f0_v_3","m3_n_f0_v_0"],"solidVertexIds":["m3_n_v_3","m3_n_v_0"],"role":"native-boundary"},{"faceIndex":1,"sourceId":"m1_t","faceId":"m1_t_f","loopId":"m1_t_l","useId":"m3_n_f1_use_0","edgeId":"m3_n_f1_e_0","solidEdgeId":"m3_n_e_4","curveId":"m3_n_f1_c0","pcurveId":"m3_n_f1_uv_0","sense":"forward","interval":[0,1],"vertexIndices":[4,5],"nativeVertexIds":["m3_n_f1_v_0","m3_n_f1_v_1"],"solidVertexIds":["m3_n_v_4","m3_n_v_5"],"role":"native-boundary"},{"faceIndex":1,"sourceId":"m1_t","faceId":"m1_t_f","loopId":"m1_t_l","useId":"m3_n_f1_use_1","edgeId":"m3_n_f1_e_1","solidEdgeId":"m3_n_e_5","curveId":"m3_n_f1_c1","pcurveId":"m3_n_f1_uv_1","sense":"forward","interval":[0,1],"vertexIndices":[5,6],"nativeVertexIds":["m3_n_f1_v_1","m3_n_f1_v_2"],"solidVertexIds":["m3_n_v_5","m3_n_v_6"],"role":"native-boundary"},{"faceIndex":1,"sourceId":"m1_t","faceId":"m1_t_f","loopId":"m1_t_l","useId":"m3_n_f1_use_2","edgeId":"m3_n_f1_e_2","solidEdgeId":"m3_n_e_6","curveId":"m3_n_f1_c2","pcurveId":"m3_n_f1_uv_2","sense":"forward","interval":[0,1],"vertexIndices":[6,7],"nativeVertexIds":["m3_n_f1_v_2","m3_n_f1_v_3"],"solidVertexIds":["m3_n_v_6","m3_n_v_7"],"role":"native-boundary"},{"faceIndex":1,"sourceId":"m1_t","faceId":"m1_t_f","loopId":"m1_t_l","useId":"m3_n_f1_use_3","edgeId":"m3_n_f1_e_3","solidEdgeId":"m3_n_e_7","curveId":"m3_n_f1_c3","pcurveId":"m3_n_f1_uv_3","sense":"forward","interval":[0,1],"vertexIndices":[7,4],"nativeVertexIds":["m3_n_f1_v_3","m3_n_f1_v_0"],"solidVertexIds":["m3_n_v_7","m3_n_v_4"],"role":"native-boundary"},{"faceIndex":2,"sourceId":"m1_w_0","faceId":"m1_w_0_f","loopId":"m1_w_0_l","useId":"m3_n_f2_use_0","edgeId":"m3_n_f2_e_0","solidEdgeId":"m3_n_e_3","curveId":"m3_n_f2_c0","pcurveId":"m3_n_f2_uv_0","sense":"forward","interval":[0,1],"vertexIndices":[8,9],"nativeVertexIds":["m3_n_f2_v_0","m3_n_f2_v_1"],"solidVertexIds":["m3_n_v_0","m3_n_v_3"],"role":"native-boundary"},{"faceIndex":2,"sourceId":"m1_w_0","faceId":"m1_w_0_f","loopId":"m1_w_0_l","useId":"m3_n_f2_use_1","edgeId":"m3_n_f2_e_1","solidEdgeId":"m3_n_e_8","curveId":"m3_n_f2_c1","pcurveId":"m3_n_f2_uv_1","sense":"forward","interval":[0,1],"vertexIndices":[9,10],"nativeVertexIds":["m3_n_f2_v_1","m3_n_f2_v_2"],"solidVertexIds":["m3_n_v_3","m3_n_v_8"],"role":"native-boundary"},{"faceIndex":2,"sourceId":"m1_w_0","faceId":"m1_w_0_f","loopId":"m1_w_0_l","useId":"m3_n_f2_use_2","edgeId":"m3_n_f2_e_2","solidEdgeId":"m3_n_e_9","curveId":"m3_n_f2_c2","pcurveId":"m3_n_f2_uv_2","sense":"forward","interval":[0,1],"vertexIndices":[10,11],"nativeVertexIds":["m3_n_f2_v_2","m3_n_f2_v_3"],"solidVertexIds":["m3_n_v_8","m3_n_v_9"],"role":"native-boundary"},{"faceIndex":2,"sourceId":"m1_w_0","faceId":"m1_w_0_f","loopId":"m1_w_0_l","useId":"m3_n_f2_use_3","edgeId":"m3_n_f2_e_3","solidEdgeId":"m3_n_e_10","curveId":"m3_n_f2_c3","pcurveId":"m3_n_f2_uv_3","sense":"forward","interval":[0,1],"vertexIndices":[11,8],"nativeVertexIds":["m3_n_f2_v_3","m3_n_f2_v_0"],"solidVertexIds":["m3_n_v_9","m3_n_v_0"],"role":"native-boundary"},{"faceIndex":3,"sourceId":"m1_w_1","faceId":"m1_w_1_f","loopId":"m1_w_1_l","useId":"m3_n_f3_use_0","edgeId":"m3_n_f3_e_0","solidEdgeId":"m3_n_e_2","curveId":"m3_n_f3_c0","pcurveId":"m3_n_f3_uv_0","sense":"forward","interval":[0,1],"vertexIndices":[12,13],"nativeVertexIds":["m3_n_f3_v_0","m3_n_f3_v_1"],"solidVertexIds":["m3_n_v_3","m3_n_v_2"],"role":"native-boundary"},{"faceIndex":3,"sourceId":"m1_w_1","faceId":"m1_w_1_f","loopId":"m1_w_1_l","useId":"m3_n_f3_use_1","edgeId":"m3_n_f3_e_1","solidEdgeId":"m3_n_e_11","curveId":"m3_n_f3_c1","pcurveId":"m3_n_f3_uv_1","sense":"forward","interval":[0,1],"vertexIndices":[13,14],"nativeVertexIds":["m3_n_f3_v_1","m3_n_f3_v_2"],"solidVertexIds":["m3_n_v_2","m3_n_v_10"],"role":"native-boundary"},{"faceIndex":3,"sourceId":"m1_w_1","faceId":"m1_w_1_f","loopId":"m1_w_1_l","useId":"m3_n_f3_use_2","edgeId":"m3_n_f3_e_2","solidEdgeId":"m3_n_e_12","curveId":"m3_n_f3_c2","pcurveId":"m3_n_f3_uv_2","sense":"forward","interval":[0,1],"vertexIndices":[14,15],"nativeVertexIds":["m3_n_f3_v_2","m3_n_f3_v_3"],"solidVertexIds":["m3_n_v_10","m3_n_v_5"],"role":"native-boundary"},{"faceIndex":3,"sourceId":"m1_w_1","faceId":"m1_w_1_f","loopId":"m1_w_1_l","useId":"m3_n_f3_use_3","edgeId":"m3_n_f3_e_3","solidEdgeId":"m3_n_e_4","curveId":"m3_n_f3_c3","pcurveId":"m3_n_f3_uv_3","sense":"forward","interval":[0,1],"vertexIndices":[15,16],"nativeVertexIds":["m3_n_f3_v_3","m3_n_f3_v_4"],"solidVertexIds":["m3_n_v_5","m3_n_v_4"],"role":"native-boundary"},{"faceIndex":3,"sourceId":"m1_w_1","faceId":"m1_w_1_f","loopId":"m1_w_1_l","useId":"m3_n_f3_use_4","edgeId":"m3_n_f3_e_4","solidEdgeId":"m3_n_e_13","curveId":"m3_n_f3_c4","pcurveId":"m3_n_f3_uv_4","sense":"forward","interval":[0,1],"vertexIndices":[16,17],"nativeVertexIds":["m3_n_f3_v_4","m3_n_f3_v_5"],"solidVertexIds":["m3_n_v_4","m3_n_v_8"],"role":"native-boundary"},{"faceIndex":3,"sourceId":"m1_w_1","faceId":"m1_w_1_f","loopId":"m1_w_1_l","useId":"m3_n_f3_use_5","edgeId":"m3_n_f3_e_5","solidEdgeId":"m3_n_e_8","curveId":"m3_n_f3_c5","pcurveId":"m3_n_f3_uv_5","sense":"forward","interval":[0,1],"vertexIndices":[17,12],"nativeVertexIds":["m3_n_f3_v_5","m3_n_f3_v_0"],"solidVertexIds":["m3_n_v_8","m3_n_v_3"],"role":"native-boundary"},{"faceIndex":4,"sourceId":"m1_w_2","faceId":"m1_w_2_f","loopId":"m1_w_2_l","useId":"m3_n_f4_use_0","edgeId":"m3_n_f4_e_0","solidEdgeId":"m3_n_e_1","curveId":"m3_n_f4_c0","pcurveId":"m3_n_f4_uv_0","sense":"forward","interval":[0,1],"vertexIndices":[18,19],"nativeVertexIds":["m3_n_f4_v_0","m3_n_f4_v_1"],"solidVertexIds":["m3_n_v_2","m3_n_v_1"],"role":"native-boundary"},{"faceIndex":4,"sourceId":"m1_w_2","faceId":"m1_w_2_f","loopId":"m1_w_2_l","useId":"m3_n_f4_use_1","edgeId":"m3_n_f4_e_1","solidEdgeId":"m3_n_e_14","curveId":"m3_n_f4_c1","pcurveId":"m3_n_f4_uv_1","sense":"forward","interval":[0,1],"vertexIndices":[19,20],"nativeVertexIds":["m3_n_f4_v_1","m3_n_f4_v_2"],"solidVertexIds":["m3_n_v_1","m3_n_v_11"],"role":"native-boundary"},{"faceIndex":4,"sourceId":"m1_w_2","faceId":"m1_w_2_f","loopId":"m1_w_2_l","useId":"m3_n_f4_use_2","edgeId":"m3_n_f4_e_2","solidEdgeId":"m3_n_e_15","curveId":"m3_n_f4_c2","pcurveId":"m3_n_f4_uv_2","sense":"forward","interval":[0,1],"vertexIndices":[20,21],"nativeVertexIds":["m3_n_f4_v_2","m3_n_f4_v_3"],"solidVertexIds":["m3_n_v_11","m3_n_v_10"],"role":"native-boundary"},{"faceIndex":4,"sourceId":"m1_w_2","faceId":"m1_w_2_f","loopId":"m1_w_2_l","useId":"m3_n_f4_use_3","edgeId":"m3_n_f4_e_3","solidEdgeId":"m3_n_e_11","curveId":"m3_n_f4_c3","pcurveId":"m3_n_f4_uv_3","sense":"forward","interval":[0,1],"vertexIndices":[21,18],"nativeVertexIds":["m3_n_f4_v_3","m3_n_f4_v_0"],"solidVertexIds":["m3_n_v_10","m3_n_v_2"],"role":"native-boundary"},{"faceIndex":5,"sourceId":"m1_w_3","faceId":"m1_w_3_f","loopId":"m1_w_3_l","useId":"m3_n_f5_use_0","edgeId":"m3_n_f5_e_0","solidEdgeId":"m3_n_e_0","curveId":"m3_n_f5_c0","pcurveId":"m3_n_f5_uv_0","sense":"forward","interval":[0,1],"vertexIndices":[22,23],"nativeVertexIds":["m3_n_f5_v_0","m3_n_f5_v_1"],"solidVertexIds":["m3_n_v_1","m3_n_v_0"],"role":"native-boundary"},{"faceIndex":5,"sourceId":"m1_w_3","faceId":"m1_w_3_f","loopId":"m1_w_3_l","useId":"m3_n_f5_use_1","edgeId":"m3_n_f5_e_1","solidEdgeId":"m3_n_e_10","curveId":"m3_n_f5_c1","pcurveId":"m3_n_f5_uv_1","sense":"forward","interval":[0,1],"vertexIndices":[23,24],"nativeVertexIds":["m3_n_f5_v_1","m3_n_f5_v_2"],"solidVertexIds":["m3_n_v_0","m3_n_v_9"],"role":"native-boundary"},{"faceIndex":5,"sourceId":"m1_w_3","faceId":"m1_w_3_f","loopId":"m1_w_3_l","useId":"m3_n_f5_use_2","edgeId":"m3_n_f5_e_2","solidEdgeId":"m3_n_e_16","curveId":"m3_n_f5_c2","pcurveId":"m3_n_f5_uv_2","sense":"forward","interval":[0,1],"vertexIndices":[24,25],"nativeVertexIds":["m3_n_f5_v_2","m3_n_f5_v_3"],"solidVertexIds":["m3_n_v_9","m3_n_v_7"],"role":"native-boundary"},{"faceIndex":5,"sourceId":"m1_w_3","faceId":"m1_w_3_f","loopId":"m1_w_3_l","useId":"m3_n_f5_use_3","edgeId":"m3_n_f5_e_3","solidEdgeId":"m3_n_e_6","curveId":"m3_n_f5_c3","pcurveId":"m3_n_f5_uv_3","sense":"forward","interval":[0,1],"vertexIndices":[25,26],"nativeVertexIds":["m3_n_f5_v_3","m3_n_f5_v_4"],"solidVertexIds":["m3_n_v_7","m3_n_v_6"],"role":"native-boundary"},{"faceIndex":5,"sourceId":"m1_w_3","faceId":"m1_w_3_f","loopId":"m1_w_3_l","useId":"m3_n_f5_use_4","edgeId":"m3_n_f5_e_4","solidEdgeId":"m3_n_e_17","curveId":"m3_n_f5_c4","pcurveId":"m3_n_f5_uv_4","sense":"forward","interval":[0,1],"vertexIndices":[26,27],"nativeVertexIds":["m3_n_f5_v_4","m3_n_f5_v_5"],"solidVertexIds":["m3_n_v_6","m3_n_v_11"],"role":"native-boundary"},{"faceIndex":5,"sourceId":"m1_w_3","faceId":"m1_w_3_f","loopId":"m1_w_3_l","useId":"m3_n_f5_use_5","edgeId":"m3_n_f5_e_5","solidEdgeId":"m3_n_e_14","curveId":"m3_n_f5_c5","pcurveId":"m3_n_f5_uv_5","sense":"forward","interval":[0,1],"vertexIndices":[27,22],"nativeVertexIds":["m3_n_f5_v_5","m3_n_f5_v_0"],"solidVertexIds":["m3_n_v_11","m3_n_v_1"],"role":"native-boundary"},{"faceIndex":6,"sourceId":"m2_cap_n","faceId":"m2_n_f6_face","loopId":"m2_n_f6_loop","useId":"m3_n_f6_use_0","edgeId":"m3_n_f6_e_0","solidEdgeId":"m3_n_e_9","curveId":"m3_n_f6_c0","pcurveId":"m3_n_f6_uv_0","sense":"forward","interval":[0,1],"vertexIndices":[28,29],"nativeVertexIds":["m3_n_f6_v_0","m3_n_f6_v_1"],"solidVertexIds":["m3_n_v_9","m3_n_v_8"],"role":"native-boundary"},{"faceIndex":6,"sourceId":"m2_cap_n","faceId":"m2_n_f6_face","loopId":"m2_n_f6_loop","useId":"m3_n_f6_use_1","edgeId":"m3_n_f6_e_1","solidEdgeId":"m3_n_e_13","curveId":"m3_n_f6_c1","pcurveId":"m3_n_f6_uv_1","sense":"forward","interval":[0,1],"vertexIndices":[29,30],"nativeVertexIds":["m3_n_f6_v_1","m3_n_f6_v_2"],"solidVertexIds":["m3_n_v_8","m3_n_v_4"],"role":"native-boundary"},{"faceIndex":6,"sourceId":"m2_cap_n","faceId":"m2_n_f6_face","loopId":"m2_n_f6_loop","useId":"m3_n_f6_use_2","edgeId":"m3_n_f6_e_2","solidEdgeId":"m3_n_e_7","curveId":"m3_n_f6_c2","pcurveId":"m3_n_f6_uv_2","sense":"forward","interval":[0,1],"vertexIndices":[30,31],"nativeVertexIds":["m3_n_f6_v_2","m3_n_f6_v_3"],"solidVertexIds":["m3_n_v_4","m3_n_v_7"],"role":"native-boundary"},{"faceIndex":6,"sourceId":"m2_cap_n","faceId":"m2_n_f6_face","loopId":"m2_n_f6_loop","useId":"m3_n_f6_use_3","edgeId":"m3_n_f6_e_3","solidEdgeId":"m3_n_e_16","curveId":"m3_n_f6_c3","pcurveId":"m3_n_f6_uv_3","sense":"forward","interval":[0,1],"vertexIndices":[31,28],"nativeVertexIds":["m3_n_f6_v_3","m3_n_f6_v_0"],"solidVertexIds":["m3_n_v_7","m3_n_v_9"],"role":"native-boundary"},{"faceIndex":7,"sourceId":"m3_cap_n","faceId":"m3_n_f7_face","loopId":"m3_n_f7_loop","useId":"m3_n_f7_use_0","edgeId":"m3_n_f7_e_0","solidEdgeId":"m3_n_e_15","curveId":"m3_n_f7_c0","pcurveId":"m3_n_f7_uv_0","sense":"forward","interval":[0,1],"vertexIndices":[32,33],"nativeVertexIds":["m3_n_f7_v_0","m3_n_f7_v_1"],"solidVertexIds":["m3_n_v_10","m3_n_v_11"],"role":"native-boundary"},{"faceIndex":7,"sourceId":"m3_cap_n","faceId":"m3_n_f7_face","loopId":"m3_n_f7_loop","useId":"m3_n_f7_use_1","edgeId":"m3_n_f7_e_1","solidEdgeId":"m3_n_e_17","curveId":"m3_n_f7_c1","pcurveId":"m3_n_f7_uv_1","sense":"forward","interval":[0,1],"vertexIndices":[33,34],"nativeVertexIds":["m3_n_f7_v_1","m3_n_f7_v_2"],"solidVertexIds":["m3_n_v_11","m3_n_v_6"],"role":"native-boundary"},{"faceIndex":7,"sourceId":"m3_cap_n","faceId":"m3_n_f7_face","loopId":"m3_n_f7_loop","useId":"m3_n_f7_use_2","edgeId":"m3_n_f7_e_2","solidEdgeId":"m3_n_e_5","curveId":"m3_n_f7_c2","pcurveId":"m3_n_f7_uv_2","sense":"forward","interval":[0,1],"vertexIndices":[34,35],"nativeVertexIds":["m3_n_f7_v_2","m3_n_f7_v_3"],"solidVertexIds":["m3_n_v_6","m3_n_v_5"],"role":"native-boundary"},{"faceIndex":7,"sourceId":"m3_cap_n","faceId":"m3_n_f7_face","loopId":"m3_n_f7_loop","useId":"m3_n_f7_use_3","edgeId":"m3_n_f7_e_3","solidEdgeId":"m3_n_e_12","curveId":"m3_n_f7_c3","pcurveId":"m3_n_f7_uv_3","sense":"forward","interval":[0,1],"vertexIndices":[35,32],"nativeVertexIds":["m3_n_f7_v_3","m3_n_f7_v_0"],"solidVertexIds":["m3_n_v_5","m3_n_v_10"],"role":"native-boundary"}],"internalDiagonals":[{"faceIndex":0,"vertexIndices":[0,2],"role":"display-internal-not-brep-edge"},{"faceIndex":1,"vertexIndices":[4,6],"role":"display-internal-not-brep-edge"},{"faceIndex":2,"vertexIndices":[8,10],"role":"display-internal-not-brep-edge"},{"faceIndex":3,"vertexIndices":[12,14],"role":"display-internal-not-brep-edge"},{"faceIndex":3,"vertexIndices":[12,15],"role":"display-internal-not-brep-edge"},{"faceIndex":3,"vertexIndices":[12,16],"role":"display-internal-not-brep-edge"},{"faceIndex":4,"vertexIndices":[18,20],"role":"display-internal-not-brep-edge"},{"faceIndex":5,"vertexIndices":[22,24],"role":"display-internal-not-brep-edge"},{"faceIndex":5,"vertexIndices":[22,25],"role":"display-internal-not-brep-edge"},{"faceIndex":5,"vertexIndices":[22,26],"role":"display-internal-not-brep-edge"},{"faceIndex":6,"vertexIndices":[28,30],"role":"display-internal-not-brep-edge"},{"faceIndex":7,"vertexIndices":[32,34],"role":"display-internal-not-brep-edge"}],"report":{"schema":"barocss-convex-planar-solid-mesh","version":0,"solidId":"m3_kept","lengthUnit":"mm","sourceFrame":"authored-xyz-no-axis-conversion","faceCount":8,"vertexCount":36,"triangleCount":20,"boundaryUseCount":36,"internalDiagonalCount":12,"directCounts":{"parentValidationCount":1,"newGeometryEvaluationCount":0,"retries":0},"parentNativeWork":{"completeFaceReconstructionCount":8,"sourceCompilationCount":8,"bindingObservationCount":108,"curveD1Count":108,"pcurveD1Count":108,"surfaceD1Count":108,"totalD1Count":324,"retries":0,"scope":"direct-calls-and-known-parent-loop-work-not-hidden-provider-internals"},"limits":{"faces":12,"directedUses":64,"nativeVertices":32,"nativeEdges":32,"faceVertices":8,"meshVertices":64,"triangles":40,"indices":120,"positionValues":192,"normalValues":192,"uvValues":128,"faceReconstructions":12,"nativeD1Calls":576,"snapshotBytes":16777216,"wrapperSnapshotBytes":67108864,"parentSnapshotReserveBytes":50331648,"aggregateSnapshotBytes":117440512},"validationScope":"whole-result-self-consistency-not-authenticity","positionPolicy":"original-stored-native-vertices","uvPolicy":"original-directed-pcurve-endpoint-coefficients","normalPolicy":"validated-original-face-binding","ownership":"independent-copied-cpu-data-gc","nativeAuthority":false,"float32ProjectionCertified":false,"manufacturingToleranceCertified":false},"lineage":{"kind":"model-output","name":"part","solidId":"m3_kept","graph":{"vertices":[{"id":"m3_n_v_0","pointMM":[0,0,0],"members":[{"sourceId":"m1_b","faceId":"m1_b_f","vertexId":"m3_n_f0_v_0"},{"sourceId":"m1_w_0","faceId":"m1_w_0_f","vertexId":"m3_n_f2_v_0"},{"sourceId":"m1_w_3","faceId":"m1_w_3_f","vertexId":"m3_n_f5_v_1"}]},{"id":"m3_n_v_1","pointMM":[0,24,0],"members":[{"sourceId":"m1_b","faceId":"m1_b_f","vertexId":"m3_n_f0_v_1"},{"sourceId":"m1_w_2","faceId":"m1_w_2_f","vertexId":"m3_n_f4_v_1"},{"sourceId":"m1_w_3","faceId":"m1_w_3_f","vertexId":"m3_n_f5_v_0"}]},{"id":"m3_n_v_2","pointMM":[32,24,0],"members":[{"sourceId":"m1_b","faceId":"m1_b_f","vertexId":"m3_n_f0_v_2"},{"sourceId":"m1_w_1","faceId":"m1_w_1_f","vertexId":"m3_n_f3_v_1"},{"sourceId":"m1_w_2","faceId":"m1_w_2_f","vertexId":"m3_n_f4_v_0"}]},{"id":"m3_n_v_3","pointMM":[32,0,0],"members":[{"sourceId":"m1_b","faceId":"m1_b_f","vertexId":"m3_n_f0_v_3"},{"sourceId":"m1_w_0","faceId":"m1_w_0_f","vertexId":"m3_n_f2_v_1"},{"sourceId":"m1_w_1","faceId":"m1_w_1_f","vertexId":"m3_n_f3_v_0"}]},{"id":"m3_n_v_4","pointMM":[32,1,8],"members":[{"sourceId":"m1_t","faceId":"m1_t_f","vertexId":"m3_n_f1_v_0"},{"sourceId":"m1_w_1","faceId":"m1_w_1_f","vertexId":"m3_n_f3_v_4"},{"sourceId":"m2_cap_n","faceId":"m2_n_f6_face","vertexId":"m3_n_f6_v_2"}]},{"id":"m3_n_v_5","pointMM":[32,22,8],"members":[{"sourceId":"m1_t","faceId":"m1_t_f","vertexId":"m3_n_f1_v_1"},{"sourceId":"m1_w_1","faceId":"m1_w_1_f","vertexId":"m3_n_f3_v_3"},{"sourceId":"m3_cap_n","faceId":"m3_n_f7_face","vertexId":"m3_n_f7_v_3"}]},{"id":"m3_n_v_6","pointMM":[0,22,8],"members":[{"sourceId":"m1_t","faceId":"m1_t_f","vertexId":"m3_n_f1_v_2"},{"sourceId":"m1_w_3","faceId":"m1_w_3_f","vertexId":"m3_n_f5_v_4"},{"sourceId":"m3_cap_n","faceId":"m3_n_f7_face","vertexId":"m3_n_f7_v_2"}]},{"id":"m3_n_v_7","pointMM":[0,1,8],"members":[{"sourceId":"m1_t","faceId":"m1_t_f","vertexId":"m3_n_f1_v_3"},{"sourceId":"m1_w_3","faceId":"m1_w_3_f","vertexId":"m3_n_f5_v_3"},{"sourceId":"m2_cap_n","faceId":"m2_n_f6_face","vertexId":"m3_n_f6_v_3"}]},{"id":"m3_n_v_8","pointMM":[32,0,7],"members":[{"sourceId":"m1_w_0","faceId":"m1_w_0_f","vertexId":"m3_n_f2_v_2"},{"sourceId":"m1_w_1","faceId":"m1_w_1_f","vertexId":"m3_n_f3_v_5"},{"sourceId":"m2_cap_n","faceId":"m2_n_f6_face","vertexId":"m3_n_f6_v_1"}]},{"id":"m3_n_v_9","pointMM":[0,0,7],"members":[{"sourceId":"m1_w_0","faceId":"m1_w_0_f","vertexId":"m3_n_f2_v_3"},{"sourceId":"m1_w_3","faceId":"m1_w_3_f","vertexId":"m3_n_f5_v_2"},{"sourceId":"m2_cap_n","faceId":"m2_n_f6_face","vertexId":"m3_n_f6_v_0"}]},{"id":"m3_n_v_10","pointMM":[32,24,6],"members":[{"sourceId":"m1_w_1","faceId":"m1_w_1_f","vertexId":"m3_n_f3_v_2"},{"sourceId":"m1_w_2","faceId":"m1_w_2_f","vertexId":"m3_n_f4_v_3"},{"sourceId":"m3_cap_n","faceId":"m3_n_f7_face","vertexId":"m3_n_f7_v_0"}]},{"id":"m3_n_v_11","pointMM":[0,24,6],"members":[{"sourceId":"m1_w_2","faceId":"m1_w_2_f","vertexId":"m3_n_f4_v_2"},{"sourceId":"m1_w_3","faceId":"m1_w_3_f","vertexId":"m3_n_f5_v_5"},{"sourceId":"m3_cap_n","faceId":"m3_n_f7_face","vertexId":"m3_n_f7_v_1"}]}],"faces":[{"sourceId":"m1_b","faceId":"m1_b_f","surfaceId":"m1_b_s","loopId":"m1_b_l","vertexIds":["m3_n_v_0","m3_n_v_1","m3_n_v_2","m3_n_v_3"],"edgeIds":["m3_n_e_0","m3_n_e_1","m3_n_e_2","m3_n_e_3"]},{"sourceId":"m1_t","faceId":"m1_t_f","surfaceId":"m1_t_s","loopId":"m1_t_l","vertexIds":["m3_n_v_4","m3_n_v_5","m3_n_v_6","m3_n_v_7"],"edgeIds":["m3_n_e_4","m3_n_e_5","m3_n_e_6","m3_n_e_7"]},{"sourceId":"m1_w_0","faceId":"m1_w_0_f","surfaceId":"m1_w_0_s","loopId":"m1_w_0_l","vertexIds":["m3_n_v_0","m3_n_v_3","m3_n_v_8","m3_n_v_9"],"edgeIds":["m3_n_e_3","m3_n_e_8","m3_n_e_9","m3_n_e_10"]},{"sourceId":"m1_w_1","faceId":"m1_w_1_f","surfaceId":"m1_w_1_s","loopId":"m1_w_1_l","vertexIds":["m3_n_v_3","m3_n_v_2","m3_n_v_10","m3_n_v_5","m3_n_v_4","m3_n_v_8"],"edgeIds":["m3_n_e_2","m3_n_e_11","m3_n_e_12","m3_n_e_4","m3_n_e_13","m3_n_e_8"]},{"sourceId":"m1_w_2","faceId":"m1_w_2_f","surfaceId":"m1_w_2_s","loopId":"m1_w_2_l","vertexIds":["m3_n_v_2","m3_n_v_1","m3_n_v_11","m3_n_v_10"],"edgeIds":["m3_n_e_1","m3_n_e_14","m3_n_e_15","m3_n_e_11"]},{"sourceId":"m1_w_3","faceId":"m1_w_3_f","surfaceId":"m1_w_3_s","loopId":"m1_w_3_l","vertexIds":["m3_n_v_1","m3_n_v_0","m3_n_v_9","m3_n_v_7","m3_n_v_6","m3_n_v_11"],"edgeIds":["m3_n_e_0","m3_n_e_10","m3_n_e_16","m3_n_e_6","m3_n_e_17","m3_n_e_14"]},{"sourceId":"m2_cap_n","faceId":"m2_n_f6_face","surfaceId":"m2_ch_s","loopId":"m2_n_f6_loop","vertexIds":["m3_n_v_9","m3_n_v_8","m3_n_v_4","m3_n_v_7"],"edgeIds":["m3_n_e_9","m3_n_e_13","m3_n_e_7","m3_n_e_16"]},{"sourceId":"m3_cap_n","faceId":"m3_n_f7_face","surfaceId":"m3_ch_s","loopId":"m3_n_f7_loop","vertexIds":["m3_n_v_10","m3_n_v_11","m3_n_v_6","m3_n_v_5"],"edgeIds":["m3_n_e_15","m3_n_e_17","m3_n_e_5","m3_n_e_12"]}],"edges":[{"id":"m3_n_e_0","vertexIds":["m3_n_v_0","m3_n_v_1"],"uses":[{"sourceId":"m1_b","faceId":"m1_b_f","surfaceId":"m1_b_s","loopId":"m1_b_l","use":{"id":"m3_n_f0_use_0","edgeId":"m3_n_f0_e_0","curveId":"m3_n_f0_c0","vertexIds":["m3_n_f0_v_0","m3_n_f0_v_1"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f0_uv_0"}},{"sourceId":"m1_w_3","faceId":"m1_w_3_f","surfaceId":"m1_w_3_s","loopId":"m1_w_3_l","use":{"id":"m3_n_f5_use_0","edgeId":"m3_n_f5_e_0","curveId":"m3_n_f5_c0","vertexIds":["m3_n_f5_v_0","m3_n_f5_v_1"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f5_uv_0"}}]},{"id":"m3_n_e_1","vertexIds":["m3_n_v_1","m3_n_v_2"],"uses":[{"sourceId":"m1_b","faceId":"m1_b_f","surfaceId":"m1_b_s","loopId":"m1_b_l","use":{"id":"m3_n_f0_use_1","edgeId":"m3_n_f0_e_1","curveId":"m3_n_f0_c1","vertexIds":["m3_n_f0_v_1","m3_n_f0_v_2"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f0_uv_1"}},{"sourceId":"m1_w_2","faceId":"m1_w_2_f","surfaceId":"m1_w_2_s","loopId":"m1_w_2_l","use":{"id":"m3_n_f4_use_0","edgeId":"m3_n_f4_e_0","curveId":"m3_n_f4_c0","vertexIds":["m3_n_f4_v_0","m3_n_f4_v_1"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f4_uv_0"}}]},{"id":"m3_n_e_2","vertexIds":["m3_n_v_2","m3_n_v_3"],"uses":[{"sourceId":"m1_b","faceId":"m1_b_f","surfaceId":"m1_b_s","loopId":"m1_b_l","use":{"id":"m3_n_f0_use_2","edgeId":"m3_n_f0_e_2","curveId":"m3_n_f0_c2","vertexIds":["m3_n_f0_v_2","m3_n_f0_v_3"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f0_uv_2"}},{"sourceId":"m1_w_1","faceId":"m1_w_1_f","surfaceId":"m1_w_1_s","loopId":"m1_w_1_l","use":{"id":"m3_n_f3_use_0","edgeId":"m3_n_f3_e_0","curveId":"m3_n_f3_c0","vertexIds":["m3_n_f3_v_0","m3_n_f3_v_1"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f3_uv_0"}}]},{"id":"m3_n_e_3","vertexIds":["m3_n_v_3","m3_n_v_0"],"uses":[{"sourceId":"m1_b","faceId":"m1_b_f","surfaceId":"m1_b_s","loopId":"m1_b_l","use":{"id":"m3_n_f0_use_3","edgeId":"m3_n_f0_e_3","curveId":"m3_n_f0_c3","vertexIds":["m3_n_f0_v_3","m3_n_f0_v_0"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f0_uv_3"}},{"sourceId":"m1_w_0","faceId":"m1_w_0_f","surfaceId":"m1_w_0_s","loopId":"m1_w_0_l","use":{"id":"m3_n_f2_use_0","edgeId":"m3_n_f2_e_0","curveId":"m3_n_f2_c0","vertexIds":["m3_n_f2_v_0","m3_n_f2_v_1"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f2_uv_0"}}]},{"id":"m3_n_e_4","vertexIds":["m3_n_v_4","m3_n_v_5"],"uses":[{"sourceId":"m1_t","faceId":"m1_t_f","surfaceId":"m1_t_s","loopId":"m1_t_l","use":{"id":"m3_n_f1_use_0","edgeId":"m3_n_f1_e_0","curveId":"m3_n_f1_c0","vertexIds":["m3_n_f1_v_0","m3_n_f1_v_1"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f1_uv_0"}},{"sourceId":"m1_w_1","faceId":"m1_w_1_f","surfaceId":"m1_w_1_s","loopId":"m1_w_1_l","use":{"id":"m3_n_f3_use_3","edgeId":"m3_n_f3_e_3","curveId":"m3_n_f3_c3","vertexIds":["m3_n_f3_v_3","m3_n_f3_v_4"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f3_uv_3"}}]},{"id":"m3_n_e_5","vertexIds":["m3_n_v_5","m3_n_v_6"],"uses":[{"sourceId":"m1_t","faceId":"m1_t_f","surfaceId":"m1_t_s","loopId":"m1_t_l","use":{"id":"m3_n_f1_use_1","edgeId":"m3_n_f1_e_1","curveId":"m3_n_f1_c1","vertexIds":["m3_n_f1_v_1","m3_n_f1_v_2"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f1_uv_1"}},{"sourceId":"m3_cap_n","faceId":"m3_n_f7_face","surfaceId":"m3_ch_s","loopId":"m3_n_f7_loop","use":{"id":"m3_n_f7_use_2","edgeId":"m3_n_f7_e_2","curveId":"m3_n_f7_c2","vertexIds":["m3_n_f7_v_2","m3_n_f7_v_3"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f7_uv_2"}}]},{"id":"m3_n_e_6","vertexIds":["m3_n_v_6","m3_n_v_7"],"uses":[{"sourceId":"m1_t","faceId":"m1_t_f","surfaceId":"m1_t_s","loopId":"m1_t_l","use":{"id":"m3_n_f1_use_2","edgeId":"m3_n_f1_e_2","curveId":"m3_n_f1_c2","vertexIds":["m3_n_f1_v_2","m3_n_f1_v_3"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f1_uv_2"}},{"sourceId":"m1_w_3","faceId":"m1_w_3_f","surfaceId":"m1_w_3_s","loopId":"m1_w_3_l","use":{"id":"m3_n_f5_use_3","edgeId":"m3_n_f5_e_3","curveId":"m3_n_f5_c3","vertexIds":["m3_n_f5_v_3","m3_n_f5_v_4"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f5_uv_3"}}]},{"id":"m3_n_e_7","vertexIds":["m3_n_v_7","m3_n_v_4"],"uses":[{"sourceId":"m1_t","faceId":"m1_t_f","surfaceId":"m1_t_s","loopId":"m1_t_l","use":{"id":"m3_n_f1_use_3","edgeId":"m3_n_f1_e_3","curveId":"m3_n_f1_c3","vertexIds":["m3_n_f1_v_3","m3_n_f1_v_0"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f1_uv_3"}},{"sourceId":"m2_cap_n","faceId":"m2_n_f6_face","surfaceId":"m2_ch_s","loopId":"m2_n_f6_loop","use":{"id":"m3_n_f6_use_2","edgeId":"m3_n_f6_e_2","curveId":"m3_n_f6_c2","vertexIds":["m3_n_f6_v_2","m3_n_f6_v_3"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f6_uv_2"}}]},{"id":"m3_n_e_8","vertexIds":["m3_n_v_3","m3_n_v_8"],"uses":[{"sourceId":"m1_w_0","faceId":"m1_w_0_f","surfaceId":"m1_w_0_s","loopId":"m1_w_0_l","use":{"id":"m3_n_f2_use_1","edgeId":"m3_n_f2_e_1","curveId":"m3_n_f2_c1","vertexIds":["m3_n_f2_v_1","m3_n_f2_v_2"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f2_uv_1"}},{"sourceId":"m1_w_1","faceId":"m1_w_1_f","surfaceId":"m1_w_1_s","loopId":"m1_w_1_l","use":{"id":"m3_n_f3_use_5","edgeId":"m3_n_f3_e_5","curveId":"m3_n_f3_c5","vertexIds":["m3_n_f3_v_5","m3_n_f3_v_0"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f3_uv_5"}}]},{"id":"m3_n_e_9","vertexIds":["m3_n_v_8","m3_n_v_9"],"uses":[{"sourceId":"m1_w_0","faceId":"m1_w_0_f","surfaceId":"m1_w_0_s","loopId":"m1_w_0_l","use":{"id":"m3_n_f2_use_2","edgeId":"m3_n_f2_e_2","curveId":"m3_n_f2_c2","vertexIds":["m3_n_f2_v_2","m3_n_f2_v_3"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f2_uv_2"}},{"sourceId":"m2_cap_n","faceId":"m2_n_f6_face","surfaceId":"m2_ch_s","loopId":"m2_n_f6_loop","use":{"id":"m3_n_f6_use_0","edgeId":"m3_n_f6_e_0","curveId":"m3_n_f6_c0","vertexIds":["m3_n_f6_v_0","m3_n_f6_v_1"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f6_uv_0"}}]},{"id":"m3_n_e_10","vertexIds":["m3_n_v_9","m3_n_v_0"],"uses":[{"sourceId":"m1_w_0","faceId":"m1_w_0_f","surfaceId":"m1_w_0_s","loopId":"m1_w_0_l","use":{"id":"m3_n_f2_use_3","edgeId":"m3_n_f2_e_3","curveId":"m3_n_f2_c3","vertexIds":["m3_n_f2_v_3","m3_n_f2_v_0"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f2_uv_3"}},{"sourceId":"m1_w_3","faceId":"m1_w_3_f","surfaceId":"m1_w_3_s","loopId":"m1_w_3_l","use":{"id":"m3_n_f5_use_1","edgeId":"m3_n_f5_e_1","curveId":"m3_n_f5_c1","vertexIds":["m3_n_f5_v_1","m3_n_f5_v_2"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f5_uv_1"}}]},{"id":"m3_n_e_11","vertexIds":["m3_n_v_2","m3_n_v_10"],"uses":[{"sourceId":"m1_w_1","faceId":"m1_w_1_f","surfaceId":"m1_w_1_s","loopId":"m1_w_1_l","use":{"id":"m3_n_f3_use_1","edgeId":"m3_n_f3_e_1","curveId":"m3_n_f3_c1","vertexIds":["m3_n_f3_v_1","m3_n_f3_v_2"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f3_uv_1"}},{"sourceId":"m1_w_2","faceId":"m1_w_2_f","surfaceId":"m1_w_2_s","loopId":"m1_w_2_l","use":{"id":"m3_n_f4_use_3","edgeId":"m3_n_f4_e_3","curveId":"m3_n_f4_c3","vertexIds":["m3_n_f4_v_3","m3_n_f4_v_0"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f4_uv_3"}}]},{"id":"m3_n_e_12","vertexIds":["m3_n_v_10","m3_n_v_5"],"uses":[{"sourceId":"m1_w_1","faceId":"m1_w_1_f","surfaceId":"m1_w_1_s","loopId":"m1_w_1_l","use":{"id":"m3_n_f3_use_2","edgeId":"m3_n_f3_e_2","curveId":"m3_n_f3_c2","vertexIds":["m3_n_f3_v_2","m3_n_f3_v_3"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f3_uv_2"}},{"sourceId":"m3_cap_n","faceId":"m3_n_f7_face","surfaceId":"m3_ch_s","loopId":"m3_n_f7_loop","use":{"id":"m3_n_f7_use_3","edgeId":"m3_n_f7_e_3","curveId":"m3_n_f7_c3","vertexIds":["m3_n_f7_v_3","m3_n_f7_v_0"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f7_uv_3"}}]},{"id":"m3_n_e_13","vertexIds":["m3_n_v_4","m3_n_v_8"],"uses":[{"sourceId":"m1_w_1","faceId":"m1_w_1_f","surfaceId":"m1_w_1_s","loopId":"m1_w_1_l","use":{"id":"m3_n_f3_use_4","edgeId":"m3_n_f3_e_4","curveId":"m3_n_f3_c4","vertexIds":["m3_n_f3_v_4","m3_n_f3_v_5"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f3_uv_4"}},{"sourceId":"m2_cap_n","faceId":"m2_n_f6_face","surfaceId":"m2_ch_s","loopId":"m2_n_f6_loop","use":{"id":"m3_n_f6_use_1","edgeId":"m3_n_f6_e_1","curveId":"m3_n_f6_c1","vertexIds":["m3_n_f6_v_1","m3_n_f6_v_2"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f6_uv_1"}}]},{"id":"m3_n_e_14","vertexIds":["m3_n_v_1","m3_n_v_11"],"uses":[{"sourceId":"m1_w_2","faceId":"m1_w_2_f","surfaceId":"m1_w_2_s","loopId":"m1_w_2_l","use":{"id":"m3_n_f4_use_1","edgeId":"m3_n_f4_e_1","curveId":"m3_n_f4_c1","vertexIds":["m3_n_f4_v_1","m3_n_f4_v_2"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f4_uv_1"}},{"sourceId":"m1_w_3","faceId":"m1_w_3_f","surfaceId":"m1_w_3_s","loopId":"m1_w_3_l","use":{"id":"m3_n_f5_use_5","edgeId":"m3_n_f5_e_5","curveId":"m3_n_f5_c5","vertexIds":["m3_n_f5_v_5","m3_n_f5_v_0"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f5_uv_5"}}]},{"id":"m3_n_e_15","vertexIds":["m3_n_v_11","m3_n_v_10"],"uses":[{"sourceId":"m1_w_2","faceId":"m1_w_2_f","surfaceId":"m1_w_2_s","loopId":"m1_w_2_l","use":{"id":"m3_n_f4_use_2","edgeId":"m3_n_f4_e_2","curveId":"m3_n_f4_c2","vertexIds":["m3_n_f4_v_2","m3_n_f4_v_3"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f4_uv_2"}},{"sourceId":"m3_cap_n","faceId":"m3_n_f7_face","surfaceId":"m3_ch_s","loopId":"m3_n_f7_loop","use":{"id":"m3_n_f7_use_0","edgeId":"m3_n_f7_e_0","curveId":"m3_n_f7_c0","vertexIds":["m3_n_f7_v_0","m3_n_f7_v_1"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f7_uv_0"}}]},{"id":"m3_n_e_16","vertexIds":["m3_n_v_9","m3_n_v_7"],"uses":[{"sourceId":"m1_w_3","faceId":"m1_w_3_f","surfaceId":"m1_w_3_s","loopId":"m1_w_3_l","use":{"id":"m3_n_f5_use_2","edgeId":"m3_n_f5_e_2","curveId":"m3_n_f5_c2","vertexIds":["m3_n_f5_v_2","m3_n_f5_v_3"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f5_uv_2"}},{"sourceId":"m2_cap_n","faceId":"m2_n_f6_face","surfaceId":"m2_ch_s","loopId":"m2_n_f6_loop","use":{"id":"m3_n_f6_use_3","edgeId":"m3_n_f6_e_3","curveId":"m3_n_f6_c3","vertexIds":["m3_n_f6_v_3","m3_n_f6_v_0"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f6_uv_3"}}]},{"id":"m3_n_e_17","vertexIds":["m3_n_v_6","m3_n_v_11"],"uses":[{"sourceId":"m1_w_3","faceId":"m1_w_3_f","surfaceId":"m1_w_3_s","loopId":"m1_w_3_l","use":{"id":"m3_n_f5_use_4","edgeId":"m3_n_f5_e_4","curveId":"m3_n_f5_c4","vertexIds":["m3_n_f5_v_4","m3_n_f5_v_5"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f5_uv_4"}},{"sourceId":"m3_cap_n","faceId":"m3_n_f7_face","surfaceId":"m3_ch_s","loopId":"m3_n_f7_loop","use":{"id":"m3_n_f7_use_1","edgeId":"m3_n_f7_e_1","curveId":"m3_n_f7_c1","vertexIds":["m3_n_f7_v_1","m3_n_f7_v_2"],"sense":"forward","interval":[0,1],"pcurveId":"m3_n_f7_uv_1"}}]}]}}}],"outcomes":[{"role":"part","solidId":"m3_kept","status":"solid"}]}}\n').display;
var canvas = document.querySelector("canvas");
var renderer;
var display;
var enabled = true;
var orientation = "isometric";
var status = document.querySelector("pre");
function present() {
  const rect = canvas.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
  const width = Math.max(1, Math.min(2048, Math.round(rect.width * dpr)));
  const height = Math.max(1, Math.min(2048, Math.round(rect.height * dpr)));
  const next = preparePrismFeatureScene(packet, "result", width / height, orientation);
  if (renderer) {
    const result = renderer.update(next.scene, enabled ? next.edges : void 0);
    if (!result.ok) throw result.error;
    renderer.resize(width, height);
  } else renderer = mountEngineScene(canvas, next.scene, { width, height }, enabled ? next.edges : void 0);
  display = next;
  status.textContent = JSON.stringify({ nativeCalls: 0, retainedTransportSHA256: "74e9a472c54aaa5d228a23d79b083c9a7c4c539bf5de6a5f274597e5fbfba4af", orientation, enabled, width, height, dpr, owners: next.edges.owners.length, segments: next.edges.owners.reduce((n, o) => n + o.indices.length / 2, 0) }, null, 2);
}
document.querySelector("#edges").onchange = (event) => {
  enabled = event.target.checked;
  present();
};
document.querySelector("#view").onchange = (event) => {
  orientation = event.target.value;
  present();
};
document.querySelector("#resize").onclick = () => {
  const host = document.querySelector("#host");
  host.style.width = host.style.width === "480px" ? "640px" : "480px";
  present();
};
canvas.onclick = (event) => {
  const rect = canvas.getBoundingClientRect();
  const x = Math.floor((event.clientX - rect.left) * canvas.width / rect.width);
  const y = canvas.height - 1 - Math.floor((event.clientY - rect.top) * canvas.height / rect.height);
  const pick = pickPrismFeatureScene(display, canvas.width, canvas.height, x, y);
  document.querySelector("#pick").textContent = JSON.stringify(pick ? { role: pick.role, solidId: pick.solidId, sourceId: pick.face.sourceId, faceId: pick.face.faceId, triangleIndex: pick.triangleIndex, approximate: pick.approximate } : null, null, 2);
};
document.querySelector("#dispose").onclick = () => {
  renderer?.dispose();
  renderer = null;
  status.textContent = "Disposed";
};
window.addEventListener("pagehide", () => renderer?.dispose());
present();

// APPEND-ONLY #1995 LOCAL PROBE SUPPLEMENT; ORIGINAL BUNDLE ENDS ABOVE
// PREPARATION ONLY: appended verbatim to the pinned, unmodified browser bundle.
// Opening index.html later executes WebGL2 and requires the parent's approval.
// Synthetic cameras/instances are presentation probes, never native/model proof.
;(function retainedEdgeProbeSupplement() {
  'use strict';
  const input = Object.freeze({
    adoptedCommit: 'f4cfed65db7272fa006e8bcd5f84479d83eb39a2',
    identicalProductSourceCommit: 'fe153f754f236558d1beca2925ed77242401cb7d',
    originalBundleSHA256: 'c01d12303ee683d43f1c8028f4573862412a0b118f867c51784ed7c839466c89',
    retainedTransportSHA256: '74e9a472c54aaa5d228a23d79b083c9a7c4c539bf5de6a5f274597e5fbfba4af',
  });
  const modes = ['ordinary', 'near-plane', 'side-plane', 'behind-eye', 'foreground-occluder'];
  const probe = { mode: 'ordinary', backingDPR: Math.min(2, devicePixelRatio || 1), disposed: false,
    frames: [], clicks: [], errors: [], current: null, keys: new Set(), clickDPRs: new Set() };
  const assert = (condition, message) => { if (!condition) throw new Error('Retained probe: ' + message); };
  const add = (a, b) => a.map((value, i) => value + b[i]);
  const sub = (a, b) => a.map((value, i) => value - b[i]);
  const mul = (a, scalar) => a.map(value => value * scalar);
  const dot = (a, b) => a.reduce((sum, value, i) => sum + value * b[i], 0);
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const unit = a => mul(a, 1 / Math.hypot(...a));
  const point = (positions, index) => positions.slice(index * 3, index * 3 + 3);
  const serialize = value => JSON.stringify(value, (_key, item) => Object.is(item, -0) ? '__NEGATIVE_ZERO__' : item);
  const component = packet.components[0];
  assert(packet.components.length === 1 && component.lineage.graph.edges.length === 18, 'pinned one-body/eighteen-edge inventory');
  assert(typeof renderer?.update === 'function' && typeof present === 'function', 'verified original renderer and presentation bindings');
  const originalGeometry = serialize(display.scene.geometries);
  const originalEdges = serialize(display.edges);
  const originalTransport = serialize(packet);
  const host = document.querySelector('#host');
  const originalClick = canvas.onclick;
  const panel = document.createElement('section');
  panel.innerHTML = '<p><strong>Supplemental controls, awaiting graphics review</strong><br>Camera clipping and transformed fill instances are synthetic presentation probes. Ordinary face picking uses the unchanged genuine CAD display.</p>'
    + '<label>Case <select id="probe-mode"><option value="ordinary">Ordinary retained CAD</option><option value="near-plane">Synthetic near-plane cut</option><option value="side-plane">Synthetic right-side cut</option><option value="behind-eye">Entire body behind eye</option><option value="foreground-occluder">Synthetic foreground fill copy</option></select></label> '
    + '<label>Backing scale <select id="probe-dpr"><option value="1">1×</option><option value="2">2×</option></select></label> '
    + '<button id="probe-record">Record current frame metadata once</button> '
    + '<span id="probe-count">0 / 14 evidentiary frames</span>'
    + '<p>The scale control does not change devicePixelRatio. Record native DPR separately; actual-DPR2 acceptance requires a real or explicitly emulated DPR2 browser context. No automatic screenshots or visual PASS.</p>'
    + '<details><summary>Source-bound metadata and CPU witnesses (no visual verdict)</summary><pre id="probe-details"></pre></details><pre id="probe-errors"></pre>';
  host.before(panel);
  const details = document.querySelector('#probe-details'), errors = document.querySelector('#probe-errors');
  const modeControl = document.querySelector('#probe-mode'), dprControl = document.querySelector('#probe-dpr');
  // Initial original render is not repeated by this supplement. Choose a frozen
  // scale before recording if the native ratio was not exactly one or two.
  dprControl.value = [1, 2].includes(probe.backingDPR) ? String(probe.backingDPR) : '';

  function basis(camera) {
    const backward = unit(sub(camera.eye, camera.target)), right = unit(cross(camera.up, backward));
    return { backward, forward: mul(backward, -1), right, up: cross(backward, right) };
  }
  function size() {
    const rect = canvas.getBoundingClientRect();
    return { cssWidth: rect.width, cssHeight: rect.height,
      width: Math.max(1, Math.min(2048, Math.round(rect.width * probe.backingDPR))),
      height: Math.max(1, Math.min(2048, Math.round(rect.height * probe.backingDPR))) };
  }
  function dimensionsOf(scene) {
    const positions = scene.geometries[0].positions;
    const min = [0, 1, 2].map(axis => Math.min(...positions.filter((_value, i) => i % 3 === axis)));
    const max = [0, 1, 2].map(axis => Math.max(...positions.filter((_value, i) => i % 3 === axis)));
    const center = min.map((value, i) => (value + max[i]) / 2);
    return { center, radius: Math.hypot(...max.map((value, i) => (value - min[i]) / 2)) };
  }
  function segments(scene) {
    const positions = scene.geometries[0].positions;
    return component.lineage.graph.edges.map(edge => {
      const boundary = component.boundaries.find(value => value.solidEdgeId === edge.id);
      return { nativeEdgeId: edge.id, endpoints: boundary.vertexIndices.map(index => point(positions, index)) };
    });
  }
  function classify(scene, signedDistance) {
    const groups = { whollyInside: [], crossing: [], whollyOutside: [], touching: [] };
    for (const edge of segments(scene)) {
      const d = edge.endpoints.map(signedDistance);
      const key = d.every(value => value > 1e-8) ? 'whollyInside' : d.every(value => value < -1e-8) ? 'whollyOutside'
        : d.some(value => value > 1e-8) && d.some(value => value < -1e-8) ? 'crossing' : 'touching';
      groups[key].push({ nativeEdgeId: edge.nativeEdgeId, signedDistances: d });
    }
    return groups;
  }
  function project(scene, world, viewport) {
    const b = basis(scene.camera), relative = sub(world, scene.camera.eye), depth = dot(relative, b.forward);
    if (depth <= scene.camera.near || depth >= scene.camera.far) return null;
    const tangent = Math.tan(scene.camera.fovYDegrees * Math.PI / 360);
    const x = Math.round((dot(relative, b.right) / (depth * tangent * viewport.width / viewport.height) + 1) * viewport.width / 2 - .5);
    const y = Math.round((dot(relative, b.up) / (depth * tangent) + 1) * viewport.height / 2 - .5);
    return x >= 0 && x < viewport.width && y >= 0 && y < viewport.height ? [x, y] : null;
  }
  function ray(scene, viewport, pixel) {
    return prepareEngineCameraRay(scene.camera, { format: 'barocss-gpu-engine-camera-ray-request', version: 0,
      pixelOrigin: 'bottom-left', sampling: 'pixel-center', viewportWidth: viewport.width, viewportHeight: viewport.height,
      pixelX: pixel[0], pixelY: pixel[1] }).ray;
  }
  function hints(ordinary, viewport) {
    const result = [];
    for (const face of component.mesh.faces) {
      const normal = component.mesh.normals.slice(face.vertexOffset * 3, face.vertexOffset * 3 + 3);
      if (normal.some(value => Math.abs(value) > 1 - 1e-6)) continue;
      for (let offset = face.indexOffset; offset < face.indexOffset + face.indexCount; offset += 3) {
        const world = [0, 1, 2].map(axis => component.mesh.indices.slice(offset, offset + 3)
          .reduce((sum, index) => sum + ordinary.scene.geometries[0].positions[index * 3 + axis], 0) / 3);
        const pixel = project(ordinary.scene, world, viewport); if (!pixel) continue;
        const hit = raycastEngineScene(ordinary.scene, ray(ordinary.scene, viewport, pixel));
        const pick = pickPrismFeatureScene(ordinary, viewport.width, viewport.height, ...pixel);
        if (!hit || !pick || pick.face.faceId !== face.faceId || Math.min(...hit.barycentric) <= .05) continue;
        result.push({ sourceId: face.sourceId, faceId: face.faceId, originalTriangle: pick.triangleIndex,
          backingPixelBottomLeft: pixel, cssPixelTopLeft: [(pixel[0] + .5) / probe.backingDPR, (viewport.height - pixel[1] - .5) / probe.backingDPR],
          barycentric: hit.barycentric, label: 'CPU hint only; click the visible interior once to establish device interaction' });
      }
    }
    assert(result.length <= 4, 'only the four retained bevel triangles may supply hints'); return result;
  }
  function foregroundWitnesses(baseScene, foregroundScene, viewport, radius) {
    const result = { occludedOriginalEdgeMidpoints: [], exposedOriginalEdgeMidpoints: [], skipped: [] };
    for (const edge of segments(baseScene)) {
      const midpoint = mul(add(...edge.endpoints), .5), pixel = project(baseScene, midpoint, viewport);
      if (!pixel) { result.skipped.push(edge.nativeEdgeId); continue; }
      const query = ray(baseScene, viewport, pixel), originalHit = raycastEngineScene(baseScene, query);
      // A pixel-centre sample is only an approximate midpoint witness. Skip
      // ordinary rear/occluded edges rather than relabeling them as visible.
      if (!originalHit || Math.hypot(...sub(originalHit.point, midpoint)) > radius * .03) { result.skipped.push(edge.nativeEdgeId); continue; }
      const firstHit = raycastEngineScene(foregroundScene, query);
      const record = { nativeEdgeId: edge.nativeEdgeId, backingPixelBottomLeft: pixel,
        originalNodeId: originalHit.nodeId, firstNodeId: firstHit?.nodeId ?? null,
        originalDistance: originalHit.distance, firstDistance: firstHit?.distance ?? null };
      if (firstHit?.nodeId.startsWith('probe_occluder_')) result.occludedOriginalEdgeMidpoints.push(record);
      else if (firstHit) result.exposedOriginalEdgeMidpoints.push(record);
      else result.skipped.push(edge.nativeEdgeId);
    }
    return result;
  }
  function candidate(ordinary, viewport) {
    const scene = structuredClone(ordinary.scene), edges = structuredClone(ordinary.edges);
    const bounds = dimensionsOf(scene), b = basis(scene.camera), distance = dot(sub(bounds.center, scene.camera.eye), b.forward);
    const diagnostic = { kind: probe.mode, synthetic: probe.mode !== 'ordinary', transformations: [] };
    if (probe.mode === 'near-plane') {
      const depths = scene.geometries[0].positions.filter((_value, i) => i % 3 === 0)
        .map((_value, i) => dot(sub(point(scene.geometries[0].positions, i), scene.camera.eye), b.forward));
      scene.camera.near = (Math.min(...depths) + Math.max(...depths)) / 2;
      diagnostic.transformations.push({ cameraNear: scene.camera.near, rule: 'midpoint of retained endpoint depth range' });
      diagnostic.clip = classify(scene, p => dot(sub(p, scene.camera.eye), b.forward) - scene.camera.near);
      assert(diagnostic.clip.crossing.length > 0 && diagnostic.clip.whollyInside.length > 0 && diagnostic.clip.whollyOutside.length > 0, 'near-plane must cut genuine edges with surviving and excluded controls');
      diagnostic.expected = 'Original segments terminate at the near plane; excluded portions vanish. Do not invent a new line along the open clipping contour, a cap, wraparound or spikes.';
    } else if (probe.mode === 'side-plane') {
      const shift = mul(b.right, -distance * Math.tan(scene.camera.fovYDegrees * Math.PI / 360) * viewport.width / viewport.height);
      scene.camera.eye = add(scene.camera.eye, shift); scene.camera.target = add(scene.camera.target, shift);
      diagnostic.transformations.push({ cameraEyeAndTargetTranslation: shift, rule: 'place original bounds centre on right frustum plane' });
      diagnostic.clip = classify(scene, p => {
        const relative = sub(p, scene.camera.eye);
        return dot(relative, b.forward) * Math.tan(scene.camera.fovYDegrees * Math.PI / 360) * viewport.width / viewport.height - dot(relative, b.right);
      });
      assert(diagnostic.clip.crossing.length > 0 && diagnostic.clip.whollyInside.length > 0 && diagnostic.clip.whollyOutside.length > 0, 'right plane must cut genuine edges with surviving and excluded controls');
      diagnostic.expected = 'Body and native segments cross the right viewport edge cleanly. No wrapped edge at the left side or clipping-generated outline.';
    } else if (probe.mode === 'behind-eye') {
      scene.camera.eye = add(bounds.center, mul(b.forward, 2 * bounds.radius));
      scene.camera.target = add(scene.camera.eye, b.forward);
      scene.camera.near = Math.max(.01, bounds.radius * .02); scene.camera.far = bounds.radius * 6;
      diagnostic.transformations.push({ eye: scene.camera.eye, target: scene.camera.target, near: scene.camera.near, far: scene.camera.far,
        rule: 'move eye two bounding radii past the body and keep looking forward' });
      diagnostic.clip = classify(scene, p => dot(sub(p, scene.camera.eye), b.forward));
      assert(diagnostic.clip.whollyOutside.length === 18, 'all eighteen native edges must be wholly behind the eye');
      diagnostic.expected = 'Only the unchanged background remains with edges on and off; no mirrored geometry, stray edge or error. This control does not claim an eye-plane-straddling case.';
    } else if (probe.mode === 'foreground-occluder') {
      const translation = add(mul(b.backward, bounds.radius * 1.1), mul(b.right, bounds.radius * .75));
      scene.camera.near = Math.max(.01, scene.camera.near - bounds.radius * 1.2);
      const materialId = 'probe_occluder_material';
      scene.materials.push({ id: materialId, type: 'unlit', colorSpace: 'linear', color: [.55, .58, .62] });
      scene.nodes.push(...ordinary.scene.nodes.map((node, i) => ({ ...structuredClone(node), id: 'probe_occluder_' + i,
        translation: add(node.translation, translation), materialId })));
      diagnostic.transformations.push({ duplicatedFillNodes: ordinary.scene.nodes.length, geometryCopies: 0, translation,
        loweredNear: scene.camera.near, addedEdgeOwners: 0, purpose: 'synthetic foreground occlusion only, not a native/model result' });
      const baseScene = structuredClone(ordinary.scene); baseScene.camera = structuredClone(scene.camera);
      diagnostic.witnesses = foregroundWitnesses(baseScene, scene, viewport, bounds.radius);
      assert(diagnostic.witnesses.occludedOriginalEdgeMidpoints.length > 0, 'foreground copy must cover an otherwise visible native-edge midpoint');
      assert(diagnostic.witnesses.exposedOriginalEdgeMidpoints.length > 0, 'foreground copy must leave an original native-edge midpoint exposed');
      diagnostic.expected = 'Gray fill copy occludes original edge portions; remaining exposed original edges survive. No dark outline is added to the synthetic copy. Edge-on/off delta inside covered copy interiors should vanish.';
    } else diagnostic.expected = 'Readable original eighteen-edge boundary, with no twelve fan diagonals; original face picking remains authoritative.';
    assert(serialize(scene.geometries) === originalGeometry, 'no geometry position/normal/UV/index mutation');
    assert(serialize(edges) === originalEdges, 'all probes keep the original eight-row/eighteen-edge mapping');
    assert(serialize(packet) === originalTransport, 'retained packet cannot be mutated');
    assert(scene.nodes.length <= 16 && scene.geometries.length === 8 && edges.owners.length === 8, 'finite scene/owner bounds');
    return { scene, edges, diagnostic };
  }
  function describe(scene, diagnostic, ordinary, viewport) {
    return { input, mode: probe.mode, synthetic: probe.mode !== 'ordinary', nativeCalls: 0, orientation, enabled,
      ...viewport, requestedBackingDPR: probe.backingDPR, nativeDevicePixelRatio: devicePixelRatio,
      visualViewportScale: globalThis.visualViewport?.scale ?? null,
      effectiveBackingDPR: [canvas.width / viewport.cssWidth, canvas.height / viewport.cssHeight],
      actualDPR2Context: Math.abs(devicePixelRatio - 2) < .01,
      camera: structuredClone(scene.camera), geometries: scene.geometries.length, fillNodes: scene.nodes.length,
      ownerRows: ordinary.edges.owners.length, nativeSegments: 18, excludedFanDiagonals: 12,
      diagnostic, bevelInteriorHints: probe.mode === 'ordinary' && orientation === 'isometric' ? hints(ordinary, viewport) : [],
      evidence: 'Scene/pair metadata and CPU witnesses only. Tester must separately attach actual screenshots and visual/readability observations.' };
  }
  function refreshText() { details.textContent = JSON.stringify(probe.current, null, 2); }
  function reportError(error) { probe.errors.push({ mode: probe.mode, message: String(error?.message ?? error) }); errors.textContent = JSON.stringify(probe.errors, null, 2); }
  function render() {
    probe.current = null; // A refused candidate cannot be recorded as a new frame.
    assert(!probe.disposed, 'disposed is terminal; no remount or repeat pass');
    assert([1, 2].includes(probe.backingDPR), 'choose the frozen backing scale of one or two');
    assert(probe.mode === 'ordinary' || probe.backingDPR === 2, 'synthetic clipping and occlusion run only in the DPR2 phase');
    const viewport = size(), ordinary = preparePrismFeatureScene(packet, 'result', viewport.width / viewport.height, orientation);
    const next = candidate(ordinary, viewport);
    assert(renderer, 'existing original renderer must remain owned');
    const result = renderer.update(next.scene, enabled ? next.edges : undefined); if (!result.ok) throw result.error;
    renderer.resize(viewport.width, viewport.height);
    display = ordinary; // Original WeakMap authority, used only in ordinary mode.
    probe.current = describe(next.scene, next.diagnostic, ordinary, viewport);
    status.textContent = JSON.stringify({ mode: probe.mode, enabled, nativeCalls: 0, width: canvas.width, height: canvas.height,
      ordinaryCADPickEnabled: probe.mode === 'ordinary', syntheticPresentationOnly: probe.mode !== 'ordinary' }, null, 2);
    refreshText();
  }
  // Original edge/view/resize handlers resolve this lexical function binding.
  // Only the local probe harness changes; no original bundle byte is edited.
  present = function probePresent() { try { render(); } catch (error) { reportError(error); throw error; } };
  modeControl.onchange = () => {
    probe.mode = modeControl.value; assert(modes.includes(probe.mode), 'frozen probe mode');
    const synthetic = probe.mode !== 'ordinary';
    document.querySelector('#view').disabled = synthetic; document.querySelector('#resize').disabled = synthetic;
    if (synthetic) { orientation = 'isometric'; document.querySelector('#view').value = orientation; host.style.width = '640px'; }
    document.querySelector('#pick').textContent = synthetic ? 'Synthetic presentation: native CAD picking is intentionally unavailable here' : 'Click an ordinary bevel interior once';
    present();
  };
  dprControl.onchange = () => { probe.backingDPR = Number(dprControl.value); present(); };
  canvas.onclick = event => {
    try {
      assert(!probe.disposed && probe.current && probe.mode === 'ordinary' && orientation === 'isometric' && enabled, 'face-click gate requires an accepted ordinary Isometric frame with edges on');
      assert(Math.abs(size().cssWidth - 640) < .01 && Math.abs(size().cssHeight - 480) < .01, 'face-click gate uses ordinary 640 by 480 CSS pixels');
      assert(!probe.clickDPRs.has(probe.backingDPR), 'one actual bevel-interior click attempt per backing scale; report failure rather than silently retry');
      probe.clickDPRs.add(probe.backingDPR); originalClick(event);
      const rect = canvas.getBoundingClientRect(), x = Math.floor((event.clientX - rect.left) * canvas.width / rect.width);
      const y = canvas.height - 1 - Math.floor((event.clientY - rect.top) * canvas.height / rect.height);
      const picked = pickPrismFeatureScene(display, canvas.width, canvas.height, x, y);
      const hit = raycastEngineScene(display.scene, ray(display.scene, { width: canvas.width, height: canvas.height }, [x, y]));
      const normal = picked ? component.mesh.normals.slice(picked.face.vertexOffset * 3, picked.face.vertexOffset * 3 + 3) : [];
      const bevelInterior = Boolean(picked && hit && normal.length === 3 && normal.every(value => Math.abs(value) < 1 - 1e-6) && Math.min(...hit.barycentric) > .05);
      const result = { trustedBrowserEvent: event.isTrusted, backingDPR: probe.backingDPR, nativeDevicePixelRatio: devicePixelRatio,
        pixelBottomLeft: [x, y], role: picked?.role ?? null, solidId: picked?.solidId ?? null,
        sourceId: picked?.face.sourceId ?? null, faceId: picked?.face.faceId ?? null, triangleIndex: picked?.triangleIndex ?? null,
        barycentric: hit?.barycentric ?? null, bevelInterior, approximate: picked?.approximate ?? null };
      probe.clicks.push(result); document.querySelector('#pick').textContent = JSON.stringify(result, null, 2);
    } catch (error) { reportError(error); }
  };
  document.querySelector('#probe-record').onclick = () => {
    try {
      assert(!probe.disposed && probe.current, 'current rendered frame required');
      const v = probe.current, css640 = Math.abs(v.cssWidth - 640) < .01 && Math.abs(v.cssHeight - 480) < .01;
      assert(v.nativeDevicePixelRatio === devicePixelRatio, 'native DPR changed after render; do not relabel an old frame');
      const css480 = Math.abs(v.cssWidth - 480) < .01 && Math.abs(v.cssHeight - 480) < .01;
      const dpr2State = probe.mode !== 'ordinary' ? css640 && orientation === 'isometric'
        : css640 && orientation === 'isometric' || enabled && (css640 && orientation === 'top' || css480 && orientation === 'isometric');
      const allowed = probe.backingDPR === 1 ? probe.mode === 'ordinary' && css640 && orientation === 'isometric'
        : probe.backingDPR === 2 && dpr2State;
      assert(allowed, 'frozen ledger is two DPR1 comparison states plus twelve DPR2 states');
      assert(probe.backingDPR !== 2 || v.actualDPR2Context, 'DPR2 evidence requires the page to report actual devicePixelRatio 2; doubling only the backing buffer is insufficient');
      const key = [probe.backingDPR, probe.mode, orientation, Math.round(v.cssWidth), enabled ? 'edges-on' : 'edges-off'].join('/');
      assert(!probe.keys.has(key), 'this evidence state was already recorded; no automatic reruns');
      assert(probe.frames.length < 14, 'fourteen-frame evidentiary ceiling');
      probe.keys.add(key); probe.frames.push({ frame: probe.frames.length + 1, key, metadata: structuredClone(v),
        screenshot: 'Must be captured externally at this state; metadata alone is not a screenshot or visibility PASS' });
      document.querySelector('#probe-count').textContent = probe.frames.length + ' / 14 evidentiary frames; last: ' + key;
    } catch (error) { reportError(error); }
  };
  document.querySelector('#dispose').onclick = () => {
    if (probe.disposed) return;
    renderer.dispose(); renderer = null; probe.disposed = true;
    status.textContent = 'Disposed; probe session is terminal';
    document.querySelectorAll('button,select,input').forEach(control => { control.disabled = true; });
  };
  window.__nativeEdgeProbes = Object.freeze({ snapshot: () => structuredClone({ input, current: probe.current,
    frames: probe.frames, clicks: probe.clicks, errors: probe.errors, disposed: probe.disposed,
    nativeCalls: 0, policy: 'One finite pass: two DPR1 comparison frames, twelve DPR2 frames, and two ordinary click attempts maximum. DPR2 page ratio must be 2. No native, Save/Open, automatic retries or geometry modifications.' }) });
  probe.current = describe(display.scene, { kind: 'ordinary', synthetic: false, transformations: [],
    expected: 'Initial unchanged original harness render; no synthetic probe has run yet' }, display, size());
  refreshText();
})();
