// node_modules/ses/src/commons.js
var universalThis = globalThis;
var {
  Array: Array2,
  ArrayBuffer: ArrayBuffer2,
  Date: Date2,
  FinalizationRegistry,
  // Renamed to FERAL_* because it enables the NaN side-channel
  Float64Array: FERAL_FLOAT64_ARRAY,
  DataView: DataView2,
  JSON: JSON2,
  Map: Map2,
  Math: Math2,
  Number: Number2,
  BigInt: BigInt2,
  Object: Object2,
  Promise: Promise2,
  Proxy: Proxy2,
  Reflect: Reflect2,
  RegExp: FERAL_REG_EXP,
  Set: Set2,
  String: String2,
  Symbol: Symbol2,
  Uint8Array: Uint8Array2,
  WeakMap: WeakMap2,
  WeakSet: WeakSet2,
  Temporal
  // may be undefined on old JS engines
} = globalThis;
var {
  // The feral Error constructor is safe for internal use, but must not be
  // revealed to post-lockdown code in any compartment including the start
  // compartment since in V8 at least it bears stack inspection capabilities.
  Error: FERAL_ERROR,
  RangeError: RangeError2,
  ReferenceError: ReferenceError2,
  SyntaxError: SyntaxError2,
  TypeError: TypeError2,
  AggregateError: AggregateError2
} = globalThis;
var {
  assign,
  create,
  defineProperties,
  entries,
  getOwnPropertyDescriptor,
  getOwnPropertyDescriptors,
  getOwnPropertyNames,
  getPrototypeOf,
  is,
  isFrozen,
  isSealed,
  isExtensible,
  keys,
  prototype: objectPrototype,
  seal,
  preventExtensions,
  setPrototypeOf,
  values,
  fromEntries
} = Object2;
var freeze = (
  /** @type {any} */
  Object2.freeze
);
var {
  species: speciesSymbol,
  toStringTag: toStringTagSymbol,
  iterator: iteratorSymbol,
  matchAll: matchAllSymbol,
  replace: replaceSymbol,
  search: searchSymbol,
  unscopables: unscopablesSymbol,
  keyFor: symbolKeyFor,
  for: symbolFor
} = Symbol2;
var { max, min, trunc } = Math2;
var { MAX_SAFE_INTEGER, isInteger } = Number2;
var { stringify: stringifyJson } = JSON2;
var { defineProperty: originalDefineProperty } = Object2;
var defineProperty = (object, prop, descriptor) => {
  const result = originalDefineProperty(object, prop, descriptor);
  if (result !== object) {
    throw TypeError2(
      `Please report that the original defineProperty silently failed to set ${stringifyJson(
        String2(prop)
      )}. (SES_DEFINE_PROPERTY_FAILED_SILENTLY)`
    );
  }
  return result;
};
var {
  apply,
  construct,
  get: reflectGet,
  getOwnPropertyDescriptor: reflectGetOwnPropertyDescriptor,
  has: reflectHas,
  isExtensible: reflectIsExtensible,
  ownKeys,
  preventExtensions: reflectPreventExtensions,
  set: reflectSet
} = Reflect2;
var { isArray, prototype: arrayPrototype } = Array2;
var { prototype: arrayBufferPrototype } = ArrayBuffer2;
var { prototype: dataViewPrototype } = DataView2;
var { prototype: mapPrototype } = Map2;
var { revocable: proxyRevocable } = Proxy2;
var { prototype: regexpPrototype } = RegExp;
var { prototype: setPrototype } = Set2;
var { prototype: stringPrototype } = String2;
var { prototype: weakmapPrototype } = WeakMap2;
var { prototype: weaksetPrototype } = WeakSet2;
var { prototype: functionPrototype } = Function;
var { prototype: promisePrototype } = Promise2;
var { prototype: generatorPrototype } = getPrototypeOf(
  // eslint-disable-next-line no-empty-function, func-names
  function* () {
  }
);
var iteratorPrototype = getPrototypeOf(
  // eslint-disable-next-line @endo/no-polymorphic-call
  getPrototypeOf(arrayPrototype.values())
);
var typedArrayPrototype = getPrototypeOf(Uint8Array2.prototype);
var { bind } = functionPrototype;
var uncurryThis = bind.bind(bind.call);
if (!("hasOwn" in Object2)) {
  const ObjectPrototypeHasOwnProperty = objectPrototype.hasOwnProperty;
  const hasOwnShim = (obj, key) => {
    if (obj === void 0 || obj === null) {
      throw TypeError2("Cannot convert undefined or null to object");
    }
    return apply(ObjectPrototypeHasOwnProperty, obj, [key]);
  };
  defineProperty(Object2, "hasOwn", {
    value: hasOwnShim,
    writable: true,
    enumerable: false,
    configurable: true
  });
}
var { hasOwn } = Object2;
var arrayFilter = uncurryThis(arrayPrototype.filter);
var arrayForEach = uncurryThis(arrayPrototype.forEach);
var arrayIncludes = uncurryThis(arrayPrototype.includes);
var arrayJoin = uncurryThis(arrayPrototype.join);
var arrayMap = (
  /** @type {any} */
  uncurryThis(arrayPrototype.map)
);
var arrayFlatMap = (
  /** @type {any} */
  uncurryThis(arrayPrototype.flatMap)
);
var arrayPop = uncurryThis(arrayPrototype.pop);
var arrayPush = uncurryThis(arrayPrototype.push);
var arraySlice = uncurryThis(arrayPrototype.slice);
var arraySome = uncurryThis(arrayPrototype.some);
var arraySort = uncurryThis(arrayPrototype.sort);
var iterateArray = uncurryThis(arrayPrototype[iteratorSymbol]);
var arrayBufferSlice = uncurryThis(arrayBufferPrototype.slice);
var arrayBufferGetByteLength = uncurryThis(
  // @ts-expect-error we know it is there on all conforming platforms
  getOwnPropertyDescriptor(arrayBufferPrototype, "byteLength").get
);
var typedArraySet = uncurryThis(typedArrayPrototype.set);
var mapSet = uncurryThis(mapPrototype.set);
var mapGet = uncurryThis(mapPrototype.get);
var mapHas = uncurryThis(mapPrototype.has);
var mapDelete = uncurryThis(mapPrototype.delete);
var mapEntries = uncurryThis(mapPrototype.entries);
var iterateMap = uncurryThis(mapPrototype[iteratorSymbol]);
var setAdd = uncurryThis(setPrototype.add);
var setDelete = uncurryThis(setPrototype.delete);
var setForEach = uncurryThis(setPrototype.forEach);
var setHas = uncurryThis(setPrototype.has);
var iterateSet = uncurryThis(setPrototype[iteratorSymbol]);
var regexpExec = uncurryThis(regexpPrototype.exec);
var regexpReplace = (
  /** @type {any} */
  uncurryThis(regexpPrototype[replaceSymbol])
);
var regexpSearch = uncurryThis(regexpPrototype[searchSymbol]);
var matchAllRegExp = uncurryThis(regexpPrototype[matchAllSymbol]);
var regexpDescriptors = getOwnPropertyDescriptors(regexpPrototype);
arrayForEach(ownKeys(regexpDescriptors), (key) => {
  const desc = regexpDescriptors[
    /** @type {any} */
    key
  ];
  desc.configurable = false;
  if (desc.writable) desc.writable = false;
});
defineProperty(regexpDescriptors, "constructor", {
  value: void 0,
  enumerable: false,
  configurable: false,
  writable: false
});
var sealRegexp = (regexp) => seal(defineProperties(regexp, regexpDescriptors));
var freezeRegexp = (regexp) => freeze(
  /** @type {any} */
  defineProperties(regexp, regexpDescriptors)
);
var stringEndsWith = uncurryThis(stringPrototype.endsWith);
var stringIncludes = uncurryThis(stringPrototype.includes);
var stringIndexOf = uncurryThis(stringPrototype.indexOf);
var stringMatch = uncurryThis(stringPrototype.match);
var stringSearch = uncurryThis(stringPrototype.search);
var stringSlice = uncurryThis(stringPrototype.slice);
var stringSplit = (
  /** @type {any} */
  uncurryThis(stringPrototype.split)
);
var stringStartsWith = uncurryThis(stringPrototype.startsWith);
var iterateString = uncurryThis(stringPrototype[iteratorSymbol]);
var weakmapDelete = uncurryThis(weakmapPrototype.delete);
var weakmapGet = uncurryThis(weakmapPrototype.get);
var weakmapHas = uncurryThis(weakmapPrototype.has);
var weakmapSet = uncurryThis(weakmapPrototype.set);
var weaksetAdd = uncurryThis(weaksetPrototype.add);
var weaksetHas = uncurryThis(weaksetPrototype.has);
var functionToString = uncurryThis(functionPrototype.toString);
var functionBind = uncurryThis(bind);
var generatorNext = uncurryThis(generatorPrototype.next);
var generatorThrow = uncurryThis(generatorPrototype.throw);
var { all } = Promise2;
var promiseCatch = uncurryThis(promisePrototype.catch);
var promiseThen = (
  /** @type {any} */
  uncurryThis(promisePrototype.then)
);
var finalizationRegistryRegister = FinalizationRegistry && uncurryThis(FinalizationRegistry.prototype.register);
var finalizationRegistryUnregister = FinalizationRegistry && uncurryThis(FinalizationRegistry.prototype.unregister);
var isPrimitive = (val) => !val || typeof val !== "object" && typeof val !== "function";
var isError = (value) => value instanceof FERAL_ERROR;
var identity = (x) => x;
var FERAL_EVAL = eval;
var FERAL_FUNCTION = Function;
var noEvalEvaluate = () => {
  throw TypeError2('Cannot eval with evalTaming set to "no-eval" (SES_NO_EVAL)');
};
var makeTypeError = () => {
  try {
    null.null;
    throw TypeError2("obligatory");
  } catch (error) {
    return (
      /** @type {TypeError} */
      error
    );
  }
};
var errorStackDesc = getOwnPropertyDescriptor(Error("obligatory"), "stack");
var typeErrorStackDesc = getOwnPropertyDescriptor(makeTypeError(), "stack");
var feralStackGetter;
var feralStackSetter;
if (typeErrorStackDesc && typeErrorStackDesc.get) {
  if (
    // In the v8 case as we understand it, all errors have an own stack
    // accessor property, but within the same realm, all these accessor
    // properties have the same getter and have the same setter.
    // This is therefore the case that we repair.
    errorStackDesc && typeof typeErrorStackDesc.get === "function" && typeErrorStackDesc.get === errorStackDesc.get && typeof typeErrorStackDesc.set === "function" && typeErrorStackDesc.set === errorStackDesc.set
  ) {
    feralStackGetter = freeze(typeErrorStackDesc.get);
    feralStackSetter = freeze(typeErrorStackDesc.set);
  } else {
    throw TypeError2(
      "Unexpected Error own stack accessor functions (SES_UNEXPECTED_ERROR_OWN_STACK_ACCESSOR)"
    );
  }
}
var FERAL_STACK_GETTER = feralStackGetter;
var FERAL_STACK_SETTER = feralStackSetter;
var getAsyncGeneratorFunctionInstance = () => {
  try {
    return new FERAL_FUNCTION(
      "return (async function* AsyncGeneratorFunctionInstance() {})"
    )();
  } catch (error) {
    const err = (
      /** @type {Error} */
      error
    );
    if (err.name === "SyntaxError") {
      return void 0;
    } else if (err.name === "EvalError") {
      return async function* AsyncGeneratorFunctionInstance2() {
      };
    } else {
      throw err;
    }
  }
};
var AsyncGeneratorFunctionInstance = getAsyncGeneratorFunctionInstance();

// node_modules/ses/src/assert-sloppy-mode.js
function getThis() {
  return this;
}
if (getThis()) {
  throw TypeError2(`SES failed to initialize, sloppy mode (SES_NO_SLOPPY)`);
}

// node_modules/@endo/env-options/src/env-options.js
var localThis = globalThis;
var { Object: Object3, Reflect: Reflect3, Array: Array3, String: String3, JSON: JSON3, Error: Error2 } = localThis;
var { freeze: freeze2 } = Object3;
var { apply: apply2 } = Reflect3;
var uncurryThis2 = (fn2) => (receiver, ...args) => apply2(fn2, receiver, args);
var arrayPush2 = uncurryThis2(Array3.prototype.push);
var arrayIncludes2 = uncurryThis2(Array3.prototype.includes);
var stringSplit2 = uncurryThis2(String3.prototype.split);
var q = JSON3.stringify;
var Fail = (literals, ...args) => {
  let msg = literals[0];
  for (let i = 0; i < args.length; i += 1) {
    msg = `${msg}${args[i]}${literals[i + 1]}`;
  }
  throw Error2(msg);
};
var makeEnvironmentCaptor = (aGlobal, dropNames = false) => {
  const capturedEnvironmentOptionNames = [];
  const getEnvironmentOption2 = (optionName, defaultSetting, optOtherValues = void 0) => {
    typeof optionName === "string" || Fail`Environment option name ${q(optionName)} must be a string.`;
    typeof defaultSetting === "string" || Fail`Environment option default setting ${q(
      defaultSetting
    )} must be a string.`;
    let setting = defaultSetting;
    const globalProcess = aGlobal.process || void 0;
    const globalEnv = typeof globalProcess === "object" && globalProcess.env || void 0;
    if (typeof globalEnv === "object") {
      if (optionName in globalEnv) {
        if (!dropNames) {
          arrayPush2(capturedEnvironmentOptionNames, optionName);
        }
        const optionValue = globalEnv[optionName];
        typeof optionValue === "string" || Fail`Environment option named ${q(
          optionName
        )}, if present, must have a corresponding string value, got ${q(
          optionValue
        )}`;
        setting = optionValue;
      }
    }
    optOtherValues === void 0 || setting === defaultSetting || arrayIncludes2(optOtherValues, setting) || Fail`Unrecognized ${q(optionName)} value ${q(
      setting
    )}. Expected one of ${q([defaultSetting, ...optOtherValues])}`;
    return setting;
  };
  freeze2(getEnvironmentOption2);
  const getEnvironmentOptionsList2 = (optionName) => {
    const option = getEnvironmentOption2(optionName, "");
    return freeze2(option === "" ? [] : stringSplit2(option, ","));
  };
  freeze2(getEnvironmentOptionsList2);
  const environmentOptionsListHas2 = (optionName, element) => arrayIncludes2(getEnvironmentOptionsList2(optionName), element);
  const getCapturedEnvironmentOptionNames = () => {
    return freeze2([...capturedEnvironmentOptionNames]);
  };
  freeze2(getCapturedEnvironmentOptionNames);
  return freeze2({
    getEnvironmentOption: getEnvironmentOption2,
    getEnvironmentOptionsList: getEnvironmentOptionsList2,
    environmentOptionsListHas: environmentOptionsListHas2,
    getCapturedEnvironmentOptionNames
  });
};
freeze2(makeEnvironmentCaptor);
var {
  getEnvironmentOption,
  getEnvironmentOptionsList,
  environmentOptionsListHas
} = makeEnvironmentCaptor(localThis, true);

// node_modules/@endo/immutable-arraybuffer/src/lib.js
var {
  ArrayBuffer: ArrayBuffer3,
  Object: Object4,
  Reflect: Reflect4,
  Symbol: Symbol3,
  TypeError: TypeError3,
  Uint8Array: Uint8Array3,
  WeakMap: WeakMap3,
  // Capture structuredClone before it can be scuttled.
  structuredClone: optStructuredClone
  // eslint-disable-next-line no-restricted-globals
} = globalThis;
var {
  freeze: freeze3,
  defineProperty: defineProperty2,
  entries: entries2,
  getOwnPropertyDescriptor: getOwnPropertyDescriptor2,
  getPrototypeOf: getPrototypeOf2
} = Object4;
var { apply: apply3, ownKeys: ownKeys2 } = Reflect4;
var { get: weakmapGet2, set: weakmapSet2, has: weakmapHas2 } = WeakMap3.prototype;
var { prototype: arrayBufferPrototype2 } = ArrayBuffer3;
var {
  slice,
  transfer: optTransfer,
  resize: optResize,
  transferToFixedLength: optTransferToFixedLength
} = arrayBufferPrototype2;
var { get: arrayBufferByteLength } = getOwnPropertyDescriptor2(
  arrayBufferPrototype2,
  "byteLength"
);
var optArrayBufferDetached = getOwnPropertyDescriptor2(
  arrayBufferPrototype2,
  "detached"
)?.get;
var optArrayBufferResizable = getOwnPropertyDescriptor2(
  arrayBufferPrototype2,
  "resizable"
)?.get;
var optArrayBufferMaxByteLength = getOwnPropertyDescriptor2(
  arrayBufferPrototype2,
  "maxByteLength"
)?.get;
var typedArrayPrototype2 = getPrototypeOf2(Uint8Array3.prototype);
var { set: uint8ArraySet } = typedArrayPrototype2;
var { get: uint8ArrayBuffer } = getOwnPropertyDescriptor2(
  typedArrayPrototype2,
  "buffer"
);
var insistArrayBuffer = (arrayBuffer) => {
  apply3(arrayBufferByteLength, arrayBuffer, []);
};
var arrayBufferSlice2 = (realBuffer, start = void 0, end = void 0) => apply3(slice, realBuffer, [start, end]);
var optArrayBufferTransfer;
if (optTransfer) {
  optArrayBufferTransfer = (arrayBuffer) => apply3(optTransfer, arrayBuffer, []);
} else if (optStructuredClone) {
  optArrayBufferTransfer = (arrayBuffer) => {
    insistArrayBuffer(arrayBuffer);
    return optStructuredClone(arrayBuffer, {
      transfer: [arrayBuffer]
    });
  };
} else {
  optArrayBufferTransfer = void 0;
}
var buffers = new WeakMap3();
var isEmulatedImmutable = (buf) => apply3(weakmapHas2, buffers, [buf]);
var amplifyArrayBuffer = (arrayBuffer) => {
  const result = apply3(weakmapGet2, buffers, [arrayBuffer]);
  if (result !== void 0) {
    return result;
  }
  return arrayBuffer;
};
var immutableArrayBufferLibProperties = {
  __proto__: null,
  /**
   * @this {ArrayBuffer}
   */
  get byteLength() {
    return apply3(arrayBufferByteLength, amplifyArrayBuffer(this), []);
  },
  /**
   * @this {ArrayBuffer}
   */
  get detached() {
    if (isEmulatedImmutable(this)) {
      return false;
    }
    return apply3(optArrayBufferDetached, this, []);
  },
  /**
   * @this {ArrayBuffer}
   */
  get maxByteLength() {
    if (isEmulatedImmutable(this)) {
      return apply3(arrayBufferByteLength, amplifyArrayBuffer(this), []);
    }
    return apply3(optArrayBufferMaxByteLength, this, []);
  },
  /**
   * @this {ArrayBuffer}
   */
  get resizable() {
    if (isEmulatedImmutable(this)) {
      return false;
    }
    return apply3(optArrayBufferResizable, this, []);
  },
  /**
   * @this {ArrayBuffer}
   */
  get immutable() {
    if (isEmulatedImmutable(this)) {
      return true;
    }
    insistArrayBuffer(this);
    return false;
  },
  /**
   * @this {ArrayBuffer}
   * @param {number} [start]
   * @param {number} [end]
   */
  slice(start = void 0, end = void 0) {
    return arrayBufferSlice2(amplifyArrayBuffer(this), start, end);
  },
  /**
   * @this {ArrayBuffer}
   * @param {number} [start]
   * @param {number} [end]
   */
  sliceToImmutable(start = void 0, end = void 0) {
    return sliceBufferToImmutable(amplifyArrayBuffer(this), start, end);
  },
  /**
   * @this {ArrayBuffer}
   * @param {number} [newByteLength]
   */
  resize(newByteLength = void 0) {
    if (isEmulatedImmutable(this)) {
      throw TypeError3("Cannot resize an immutable ArrayBuffer");
    }
    return apply3(optResize, this, [newByteLength]);
  },
  /**
   * @this {ArrayBuffer}
   * @param {number} [newLength]
   */
  transfer(newLength = void 0) {
    if (isEmulatedImmutable(this)) {
      throw TypeError3("Cannot detach an immutable ArrayBuffer");
    }
    return apply3(optTransfer, this, [newLength]);
  },
  /**
   * @this {ArrayBuffer}
   * @param {number} [newLength]
   */
  transferToFixedLength(newLength = void 0) {
    if (isEmulatedImmutable(this)) {
      throw TypeError3("Cannot detach an immutable ArrayBuffer");
    }
    return apply3(optTransferToFixedLength, this, [newLength]);
  },
  /**
   * @this {ArrayBuffer}
   * @param {number} [newLength]
   */
  transferToImmutable(newLength = void 0) {
    if (isEmulatedImmutable(this)) {
      throw TypeError3("Cannot detach an immutable ArrayBuffer");
    }
    if (optTransferBufferToImmutable === void 0) {
      throw TypeError3(
        "Cannot transfer to immutable: underlying platform lacks transfer or structuredClone"
      );
    }
    return optTransferBufferToImmutable(this, newLength);
  }
};
var optionalProperties = {
  detached: optArrayBufferDetached,
  maxByteLength: optArrayBufferMaxByteLength,
  resizable: optArrayBufferResizable,
  resize: optResize,
  transfer: optTransfer,
  transferToFixedLength: optTransferToFixedLength
};
for (const [name, optMethod] of entries2(optionalProperties)) {
  if (!optMethod) {
    delete immutableArrayBufferLibProperties[name];
  }
}
for (const key of ownKeys2(immutableArrayBufferLibProperties)) {
  defineProperty2(immutableArrayBufferLibProperties, key, {
    enumerable: false
  });
}
freeze3(immutableArrayBufferLibProperties);
var makeImmutableArrayBufferInternal = (realBuffer) => {
  const result = (
    /** @type {ArrayBuffer} */
    /** @type {unknown} */
    {
      __proto__: arrayBufferPrototype2
    }
  );
  defineProperty2(result, Symbol3.toStringTag, {
    value: "ImmutableArrayBuffer",
    writable: false,
    enumerable: false,
    configurable: false
  });
  apply3(weakmapSet2, buffers, [result, realBuffer]);
  return result;
};
freeze3(makeImmutableArrayBufferInternal);
var sliceBufferToImmutable = (buffer, start = void 0, end = void 0) => {
  let realBuffer = apply3(weakmapGet2, buffers, [buffer]);
  if (realBuffer === void 0) {
    realBuffer = buffer;
  }
  return makeImmutableArrayBufferInternal(
    arrayBufferSlice2(realBuffer, start, end)
  );
};
var transferBufferToImmutable;
if (optArrayBufferTransfer) {
  transferBufferToImmutable = (buffer, newLength = void 0) => {
    if (newLength === void 0) {
      buffer = optArrayBufferTransfer(buffer);
    } else if (optTransfer) {
      buffer = apply3(optTransfer, buffer, [newLength]);
    } else {
      buffer = optArrayBufferTransfer(buffer);
      const oldLength = buffer.byteLength;
      if (newLength <= oldLength) {
        buffer = arrayBufferSlice2(buffer, 0, newLength);
      } else {
        const oldTA = new Uint8Array3(buffer);
        const newTA = new Uint8Array3(newLength);
        apply3(uint8ArraySet, newTA, [oldTA]);
        buffer = apply3(uint8ArrayBuffer, newTA, []);
      }
    }
    const result = makeImmutableArrayBufferInternal(buffer);
    return (
      /** @type {ArrayBuffer} */
      /** @type {unknown} */
      result
    );
  };
} else {
  transferBufferToImmutable = void 0;
}
var optTransferBufferToImmutable = transferBufferToImmutable;

// node_modules/@endo/immutable-arraybuffer/src/shim.js
var { ArrayBuffer: ArrayBuffer4, Object: Object5 } = globalThis;
var { getOwnPropertyDescriptors: getOwnPropertyDescriptors2, defineProperties: defineProperties2 } = Object5;
var { prototype: arrayBufferPrototype3 } = ArrayBuffer4;
if (!("sliceToImmutable" in arrayBufferPrototype3)) {
  defineProperties2(
    arrayBufferPrototype3,
    getOwnPropertyDescriptors2(immutableArrayBufferLibProperties)
  );
}

// node_modules/ses/src/error/stringify-utils.js
var an = (str) => {
  str = `${str}`;
  if (str.length >= 1 && stringIncludes("aeiouAEIOU", str[0])) {
    return `an ${str}`;
  }
  return `a ${str}`;
};
freeze(an);
var bestEffortStringify = (payload, spaces = void 0) => {
  const seenSet = new Set2();
  const replacer = (_, val) => {
    switch (typeof val) {
      case "object": {
        if (val === null) {
          return null;
        }
        if (setHas(seenSet, val)) {
          return "[Seen]";
        }
        setAdd(seenSet, val);
        if (isError(val)) {
          return `[${val.name}: ${val.message}]`;
        }
        if (toStringTagSymbol in val) {
          return `[${val[toStringTagSymbol]}]`;
        }
        if (isArray(val)) {
          return val;
        }
        const names = keys(val);
        if (names.length < 2) {
          return val;
        }
        let sorted = true;
        for (let i = 1; i < names.length; i += 1) {
          if (names[i - 1] >= names[i]) {
            sorted = false;
            break;
          }
        }
        if (sorted) {
          return val;
        }
        arraySort(names);
        const entries10 = arrayMap(names, (name) => [name, val[name]]);
        return fromEntries(entries10);
      }
      case "function": {
        return `[Function ${val.name || "<anon>"}]`;
      }
      case "string": {
        if (stringStartsWith(val, "[")) {
          return `[${val}]`;
        }
        return val;
      }
      case "undefined":
      case "symbol": {
        return `[${String2(val)}]`;
      }
      case "bigint": {
        return `[${val}n]`;
      }
      case "number": {
        if (is(val, NaN)) {
          return "[NaN]";
        } else if (val === Infinity) {
          return "[Infinity]";
        } else if (val === -Infinity) {
          return "[-Infinity]";
        }
        return val;
      }
      default: {
        return val;
      }
    }
  };
  try {
    return stringifyJson(payload, replacer, spaces);
  } catch (_err) {
    return "[Something that failed to stringify]";
  }
};
freeze(bestEffortStringify);

// node_modules/@endo/cache-map/src/cachemap.js
var { Error: Error3, TypeError: TypeError4, WeakMap: WeakMap4 } = globalThis;
var { parse, stringify } = JSON;
var { isSafeInteger } = Number;
var { freeze: freeze4 } = Object;
var { toStringTag: toStringTagSymbol2 } = Symbol;
var UNKNOWN_KEY = /* @__PURE__ */ Symbol("UNKNOWN_KEY");
var deepCopyJsonable = (value, reviver) => {
  const encoded = stringify(value);
  const decoded = parse(encoded, reviver);
  return decoded;
};
var freezingReviver = (_name, value) => freeze4(value);
var deepCopyAndFreezeJsonable = (value) => deepCopyJsonable(value, freezingReviver);
var appendNewCell = (prev, id, data) => {
  const next = prev?.next;
  const cell = { id, next, prev, data };
  prev.next = cell;
  next.prev = cell;
  return cell;
};
var moveCellAfter = (cell, prev, next = prev.next) => {
  if (cell === prev || cell === next) return;
  const { prev: oldPrev, next: oldNext } = cell;
  oldPrev.next = oldNext;
  oldNext.prev = oldPrev;
  cell.prev = prev;
  cell.next = next;
  prev.next = cell;
  next.prev = cell;
};
var resetCell = (cell, oldKey, makeMap) => {
  if (oldKey !== UNKNOWN_KEY) {
    cell.data.delete(oldKey);
    return;
  }
  if (cell.data.clear) {
    cell.data.clear();
    return;
  }
  if (!makeMap) {
    throw Error3("internal: makeMap is required with UNKNOWN_KEY");
  }
  cell.data = makeMap();
};
var zeroMetrics = freeze4({
  totalQueryCount: 0,
  totalHitCount: 0
  // TODO?
  // * method-specific counts
  // * liveTouchStats/evictedTouchStats { count, sum, mean, min, max }
  //   * p50/p90/p95/p99 via Ben-Haim/Tom-Tov streaming histograms
});
var makeCacheMapKit = (capacity, options = {}) => {
  if (!isSafeInteger(capacity) || capacity < 0) {
    throw TypeError4(
      "capacity must be a non-negative safe integer number <= 2**53 - 1"
    );
  }
  const makeMap = ((MaybeCtor) => {
    try {
      MaybeCtor();
      return (
        /** @type {any} */
        MaybeCtor
      );
    } catch (err) {
      const constructNewMap = () => new MaybeCtor();
      return constructNewMap;
    }
  })(options.makeMap ?? WeakMap4);
  const tag = (
    /** @type {any} */
    makeMap().clear === void 0 ? "WeakCacheMap" : "CacheMap"
  );
  const keyToCell = makeMap();
  const head = (
    /** @type {CacheMapCell<K, V>} */
    {
      id: 0,
      // next and prev are established below as self-referential.
      next: void 0,
      prev: void 0,
      data: {
        has: () => {
          throw Error3("internal: sentinel head cell has no data");
        }
      }
    }
  );
  head.next = head;
  head.prev = head;
  let cellCount = 0;
  const metrics = deepCopyJsonable(zeroMetrics);
  const getMetrics = () => deepCopyAndFreezeJsonable(metrics);
  const touchKey = (key) => {
    metrics.totalQueryCount += 1;
    const cell = keyToCell.get(key);
    if (!cell?.data.has(key)) return void 0;
    metrics.totalHitCount += 1;
    moveCellAfter(cell, head);
    return cell;
  };
  const has = (key) => {
    const cell = touchKey(key);
    return cell !== void 0;
  };
  freeze4(has);
  const get = (key) => {
    const cell = touchKey(key);
    return cell?.data.get(key);
  };
  freeze4(get);
  const set = (key, value) => {
    let cell = touchKey(key);
    if (cell) {
      cell.data.set(key, value);
      return implementation;
    }
    if (cellCount < capacity) {
      cell = appendNewCell(head, cellCount + 1, makeMap());
      cellCount += 1;
      cell.data.set(key, value);
    } else if (capacity > 0) {
      cell = head.prev;
      resetCell(
        /** @type {any} */
        cell,
        UNKNOWN_KEY,
        makeMap
      );
      cell.data.set(key, value);
      moveCellAfter(cell, head);
    }
    if (cell) keyToCell.set(key, cell);
    return implementation;
  };
  freeze4(set);
  const { delete: deleteEntry } = {
    /** @type {WeakMapAPI<K, V>['delete']} */
    delete: (key) => {
      const cell = keyToCell.get(key);
      if (!cell?.data.has(key)) {
        keyToCell.delete(key);
        return false;
      }
      moveCellAfter(cell, head.prev);
      resetCell(cell, key);
      keyToCell.delete(key);
      return true;
    }
  };
  freeze4(deleteEntry);
  const implementation = (
    /** @type {WeakMapAPI<K, V>} */
    {
      has,
      get,
      set,
      delete: deleteEntry,
      // eslint-disable-next-line jsdoc/check-types
      [
        /** @type {typeof Symbol.toStringTag} */
        toStringTagSymbol2
      ]: tag
    }
  );
  freeze4(implementation);
  const kit = { cache: implementation, getMetrics };
  return freeze4(kit);
};
freeze4(makeCacheMapKit);

// node_modules/ses/src/error/note-log-args.js
var { freeze: freeze5 } = Object;
var { isSafeInteger: isSafeInteger2 } = Number;
var defaultLoggedErrorsBudget = 1e3;
var defaultArgsPerErrorBudget = 100;
var makeNoteLogArgsArrayKit = (errorsBudget = defaultLoggedErrorsBudget, argsPerErrorBudget = defaultArgsPerErrorBudget) => {
  if (!isSafeInteger2(argsPerErrorBudget) || argsPerErrorBudget < 1) {
    throw TypeError(
      "argsPerErrorBudget must be a safe positive integer number"
    );
  }
  const { cache: noteLogArgsArrayMap } = makeCacheMapKit(errorsBudget);
  const addLogArgs = (error, logArgs) => {
    const logArgsArray = noteLogArgsArrayMap.get(error);
    if (logArgsArray !== void 0) {
      if (logArgsArray.length >= argsPerErrorBudget) {
        logArgsArray.shift();
      }
      logArgsArray.push(logArgs);
    } else {
      noteLogArgsArrayMap.set(error, [logArgs]);
    }
  };
  freeze5(addLogArgs);
  const takeLogArgsArray = (error) => {
    const result = noteLogArgsArrayMap.get(error);
    noteLogArgsArrayMap.delete(error);
    return result;
  };
  freeze5(takeLogArgsArray);
  return freeze5({
    addLogArgs,
    takeLogArgsArray
  });
};
freeze5(makeNoteLogArgsArrayKit);

// node_modules/ses/src/error/assert.js
var declassifiers = new WeakMap2();
var quote = (value, spaces = void 0) => {
  const result = freeze({
    toString: freeze(() => bestEffortStringify(value, spaces))
  });
  weakmapSet(declassifiers, result, value);
  return result;
};
freeze(quote);
var canBeBare = freezeRegexp(/^[\w:-]( ?[\w:-])*$/);
var bare = (text, spaces = void 0) => {
  if (typeof text !== "string" || regexpSearch(canBeBare, text) === -1) {
    return quote(text, spaces);
  }
  const result = freeze({
    toString: freeze(() => text)
  });
  weakmapSet(declassifiers, result, text);
  return result;
};
freeze(bare);
var hiddenDetailsMap = new WeakMap2();
var getMessageString = ({ template, args }) => {
  const parts = [template[0]];
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    let argStr;
    if (weakmapHas(declassifiers, arg)) {
      argStr = `${arg}`;
    } else if (isError(arg)) {
      argStr = `(${an(arg.name)})`;
    } else {
      argStr = `(${an(typeof arg)})`;
    }
    arrayPush(parts, argStr, template[i + 1]);
  }
  return arrayJoin(parts, "");
};
var DetailsTokenProto = freeze({
  toString() {
    const hiddenDetails = weakmapGet(hiddenDetailsMap, this);
    if (hiddenDetails === void 0) {
      return "[Not a DetailsToken]";
    }
    return getMessageString(hiddenDetails);
  }
});
freeze(DetailsTokenProto.toString);
var redactedDetails = (template, ...args) => {
  const detailsToken = freeze({ __proto__: DetailsTokenProto });
  weakmapSet(hiddenDetailsMap, detailsToken, { template, args });
  return (
    /** @type {DetailsToken} */
    /** @type {unknown} */
    detailsToken
  );
};
freeze(redactedDetails);
var unredactedDetails = (template, ...args) => {
  args = arrayMap(
    args,
    (arg) => weakmapHas(declassifiers, arg) ? arg : quote(arg)
  );
  return redactedDetails(template, ...args);
};
freeze(unredactedDetails);
var getLogArgs = ({ template, args }) => {
  const logArgs = [template[0]];
  for (let i = 0; i < args.length; i += 1) {
    let arg = args[i];
    if (weakmapHas(declassifiers, arg)) {
      arg = weakmapGet(declassifiers, arg);
    }
    const prevLiteralPart = arrayPop(logArgs) || "";
    const trimmedPrev = stringEndsWith(prevLiteralPart, " ") ? stringSlice(prevLiteralPart, 0, -1) : prevLiteralPart;
    if (trimmedPrev !== "") {
      arrayPush(logArgs, trimmedPrev);
    }
    const nextLiteralPart = template[i + 1];
    const trimmedNext = stringStartsWith(nextLiteralPart, " ") ? stringSlice(nextLiteralPart, 1) : nextLiteralPart;
    arrayPush(logArgs, arg, trimmedNext);
  }
  if (logArgs[logArgs.length - 1] === "") {
    arrayPop(logArgs);
  }
  return logArgs;
};
var hiddenMessageLogArgs = new WeakMap2();
var errorTagNum = 0;
var errorTags = new WeakMap2();
var tagError = (err, optErrorName = err.name) => {
  let errorTag = weakmapGet(errorTags, err);
  if (errorTag !== void 0) {
    return errorTag;
  }
  errorTagNum += 1;
  errorTag = `${optErrorName}#${errorTagNum}`;
  weakmapSet(errorTags, err, errorTag);
  return errorTag;
};
var sanitizeError = (error) => {
  const descs = getOwnPropertyDescriptors(error);
  const {
    name: _nameDesc,
    message: _messageDesc,
    errors: _errorsDesc = void 0,
    cause: _causeDesc = void 0,
    stack: _stackDesc = void 0,
    code: codeDesc = void 0,
    ...restDescs
  } = descs;
  const restNames = ownKeys(restDescs);
  if (codeDesc?.value !== void 0 && typeof codeDesc.value !== "string") {
    arrayPush(restNames, "code");
  }
  if (restNames.length >= 1) {
    for (const name of restNames) {
      delete error[name];
    }
    const dropped = create(objectPrototype, restDescs);
    const droppedDetails = redactedDetails`originally with properties ${quote(dropped)}`;
    note(error, droppedDetails);
  }
  for (const name of ownKeys(error)) {
    const desc = descs[name];
    if (desc && hasOwn(desc, "get")) {
      const value = error[name];
      defineProperty(error, name, { value });
    }
  }
  freeze(error);
};
var makeError = (optDetails, errConstructor, {
  errorName = void 0,
  cause = void 0,
  errors = void 0,
  sanitize = true,
  code = void 0
} = {}) => {
  let details2 = (
    /** @type {Details} */
    optDetails ?? redactedDetails`Assert failed`
  );
  const errCtor = (
    /** @type {GenericErrorConstructor} */
    errConstructor ?? universalThis.Error
  );
  if (typeof details2 === "string") {
    details2 = redactedDetails([details2]);
  }
  const hiddenDetails = weakmapGet(hiddenDetailsMap, details2);
  if (hiddenDetails === void 0) {
    throw TypeError2(`unrecognized details ${quote(details2)}`);
  }
  const messageString = getMessageString(hiddenDetails);
  const opts = cause && { cause };
  let error;
  if (typeof AggregateError2 !== "undefined" && errCtor === AggregateError2) {
    error = AggregateError2(errors || [], messageString, opts);
  } else {
    const ErrorCtor = (
      /** @type {ErrorConstructor} */
      errCtor
    );
    error = ErrorCtor(messageString, opts);
    if (errors !== void 0) {
      defineProperty(error, "errors", {
        value: errors,
        writable: true,
        enumerable: false,
        configurable: true
      });
    }
  }
  if (code !== void 0) {
    defineProperty(error, "code", {
      value: code,
      writable: true,
      enumerable: false,
      configurable: true
    });
  }
  weakmapSet(hiddenMessageLogArgs, error, getLogArgs(hiddenDetails));
  if (errorName !== void 0) {
    tagError(error, errorName);
  }
  if (sanitize) {
    sanitizeError(error);
  }
  return error;
};
freeze(makeError);
var { addLogArgs: addNoteLogArgs, takeLogArgsArray: takeAllNoteLogArgs } = makeNoteLogArgsArrayKit();
var hiddenNoteCallbacks = new WeakMap2();
var note = (error, detailsNote) => {
  if (typeof detailsNote === "string") {
    detailsNote = redactedDetails([detailsNote]);
  }
  const hiddenDetails = weakmapGet(hiddenDetailsMap, detailsNote);
  if (hiddenDetails === void 0) {
    throw TypeError2(`unrecognized details ${quote(detailsNote)}`);
  }
  const logArgs = getLogArgs(hiddenDetails);
  const callbacks = weakmapGet(hiddenNoteCallbacks, error);
  if (callbacks !== void 0) {
    for (const callback of callbacks) {
      callback(error, logArgs);
    }
  } else {
    addNoteLogArgs(error, logArgs);
  }
};
freeze(note);
var defaultGetStackString = (error) => {
  if (!("stack" in error)) {
    return "";
  }
  const stackString = `${error.stack}`;
  const pos = stringIndexOf(stackString, "\n");
  if (stringStartsWith(stackString, " ") || pos === -1) {
    return stackString;
  }
  return stringSlice(stackString, pos + 1);
};
var loggedErrorHandler = {
  getStackString: universalThis.getStackString || defaultGetStackString,
  tagError: (error) => tagError(error),
  resetErrorTagNum: () => {
    errorTagNum = 0;
  },
  getMessageLogArgs: (error) => weakmapGet(hiddenMessageLogArgs, error),
  takeMessageLogArgs: (error) => {
    const logArgs = weakmapGet(hiddenMessageLogArgs, error);
    weakmapDelete(hiddenMessageLogArgs, error);
    return logArgs;
  },
  takeNoteLogArgsArray: (error, callback) => {
    const logArgsArray = takeAllNoteLogArgs(error);
    if (callback !== void 0) {
      const callbacks = weakmapGet(hiddenNoteCallbacks, error);
      if (callbacks) {
        arrayPush(callbacks, callback);
      } else {
        weakmapSet(hiddenNoteCallbacks, error, [callback]);
      }
    }
    return logArgsArray || [];
  }
};
freeze(loggedErrorHandler);
var makeAssert = (optRaise = void 0, unredacted = false) => {
  const details2 = unredacted ? unredactedDetails : redactedDetails;
  const assertFailedDetails = details2`Check failed`;
  const fail = (optDetails = assertFailedDetails, errConstructor = void 0, options = void 0) => {
    const reason = makeError(optDetails, errConstructor, options);
    if (optRaise !== void 0) {
      optRaise(reason);
    }
    throw reason;
  };
  freeze(fail);
  const Fail14 = (template, ...args) => fail(details2(template, ...args));
  const assert5 = (condition, optDetails = void 0, errConstructor = void 0, options = void 0) => {
    condition || fail(optDetails, errConstructor, options);
  };
  const equal = (actual, expected, optDetails = void 0, errConstructor = void 0, options = void 0) => {
    is(actual, expected) || fail(
      optDetails || details2`Expected ${actual} is same as ${expected}`,
      errConstructor || RangeError2,
      options
    );
  };
  freeze(equal);
  const assertTypeof = (specimen, typename, optDetails) => {
    if (typeof specimen === typename) {
      return;
    }
    typeof typename === "string" || Fail14`${quote(typename)} must be a string`;
    if (optDetails === void 0) {
      const typeWithDeterminer = an(typename);
      optDetails = details2`${specimen} must be ${bare(typeWithDeterminer)}`;
    }
    fail(optDetails, TypeError2);
  };
  freeze(assertTypeof);
  const assertString = (specimen, optDetails = void 0) => assertTypeof(specimen, "string", optDetails);
  const assertionFunctions = {
    equal,
    typeof: assertTypeof,
    string: assertString,
    fail
  };
  const assertionUtilities = {
    makeError,
    note,
    details: details2,
    Fail: Fail14,
    quote,
    bare
  };
  const deprecated = { error: makeError, makeAssert };
  const finishedAssert = assign(assert5, {
    ...assertionFunctions,
    ...assertionUtilities,
    ...deprecated
  });
  return freeze(finishedAssert);
};
freeze(makeAssert);
var assert2 = makeAssert();
var assertEqual = assert2.equal;

// node_modules/ses/src/make-hardener.js
var typedArrayToStringTag = getOwnPropertyDescriptor(
  typedArrayPrototype,
  toStringTagSymbol
);
assert2(typedArrayToStringTag);
var getTypedArrayToStringTag = typedArrayToStringTag.get;
assert2(getTypedArrayToStringTag);
var isTypedArray = (object) => {
  const tag = apply(getTypedArrayToStringTag, object, []);
  return tag !== void 0;
};
var isCanonicalIntegerIndexString = (propertyKey) => {
  const n = +String2(propertyKey);
  return isInteger(n) && String2(n) === propertyKey;
};
var freezeTypedArray = (array) => {
  preventExtensions(array);
  arrayForEach(ownKeys(array), (name) => {
    const desc = getOwnPropertyDescriptor(array, name);
    assert2(desc);
    if (!isCanonicalIntegerIndexString(name)) {
      defineProperty(array, name, {
        ...desc,
        writable: false,
        configurable: false
      });
    }
  });
};
var makeHardener = () => {
  if (typeof universalThis.harden === "function") {
    const safeHarden2 = universalThis.harden;
    return safeHarden2;
  }
  const hardened = new WeakSet2();
  const { harden: harden3 } = {
    /**
     * @template T
     * @param {T} root
     * @returns {T}
     */
    harden(root) {
      const toFreeze = new Set2();
      function enqueue(val) {
        if (isPrimitive(val)) {
          return;
        }
        const type = typeof val;
        if (type !== "object" && type !== "function") {
          throw TypeError2(`Unexpected typeof: ${type}`);
        }
        if (weaksetHas(hardened, val) || setHas(toFreeze, val)) {
          return;
        }
        setAdd(toFreeze, val);
      }
      const baseFreezeAndTraverse = (obj) => {
        if (isTypedArray(obj)) {
          freezeTypedArray(obj);
        } else {
          freeze(obj);
        }
        const descs = getOwnPropertyDescriptors(obj);
        const proto = getPrototypeOf(obj);
        enqueue(proto);
        arrayForEach(ownKeys(descs), (name) => {
          const desc = descs[
            /** @type {string} */
            name
          ];
          if (hasOwn(desc, "value")) {
            enqueue(desc.value);
          } else {
            enqueue(desc.get);
            enqueue(desc.set);
          }
        });
      };
      const freezeAndTraverse = FERAL_STACK_GETTER === void 0 && FERAL_STACK_SETTER === void 0 ? (
        // On platforms without v8's error own stack accessor problem,
        // don't pay for any extra overhead.
        baseFreezeAndTraverse
      ) : (obj) => {
        if (isError(obj)) {
          const stackDesc2 = getOwnPropertyDescriptor(obj, "stack");
          if (stackDesc2 && stackDesc2.get === FERAL_STACK_GETTER && stackDesc2.configurable) {
            defineProperty(obj, "stack", {
              // NOTE: Calls getter during harden, which seems dangerous.
              // But we're only calling the problematic getter whose
              // hazards we think we understand.
              // @ts-expect-error TS should know FERAL_STACK_GETTER
              // cannot be `undefined` here.
              // See https://github.com/endojs/endo/pull/2232#discussion_r1575179471
              value: apply(FERAL_STACK_GETTER, obj, [])
            });
          }
        }
        return baseFreezeAndTraverse(obj);
      };
      const dequeue = () => {
        setForEach(toFreeze, freezeAndTraverse);
      };
      const markHardened = (value) => {
        weaksetAdd(hardened, value);
      };
      const commit = () => {
        setForEach(toFreeze, markHardened);
      };
      enqueue(root);
      dequeue();
      commit();
      return root;
    }
  };
  return harden3;
};

// node_modules/ses/src/cauterize-property.js
var cauterizeProperty = (obj, prop, known, subPath, { warn: warn2, error }) => {
  if (!known) {
    warn2(`Removing ${subPath}`);
  }
  try {
    delete obj[prop];
  } catch (err) {
    const reason = (
      /** @type {string | object} */
      err
    );
    if (hasOwn(obj, prop)) {
      if (typeof obj === "function" && prop === "prototype") {
        obj.prototype = void 0;
        if (obj.prototype === void 0) {
          warn2(`Tolerating undeletable ${subPath} === undefined`);
          return;
        }
      }
      if (typeof obj === "function" && (prop === "arguments" || prop === "caller")) {
        const descriptor = getOwnPropertyDescriptor(obj, prop);
        if (descriptor !== void 0 && descriptor.value === null && descriptor.writable === false && descriptor.configurable === false) {
          warn2(`Tolerating undeletable ${subPath} === null`);
          return;
        }
      }
      error(`failed to delete ${subPath}`, reason);
    } else {
      error(`deleting ${subPath} threw`, reason);
    }
    throw err;
  }
};

// node_modules/ses/src/permits.js
var constantProperties = {
  // *** Value Properties of the Global Object
  Infinity: Infinity,
  NaN: NaN,
  undefined: void 0
};
var universalPropertyNames = {
  // *** Function Properties of the Global Object
  isFinite: "isFinite",
  isNaN: "isNaN",
  parseFloat: "parseFloat",
  parseInt: "parseInt",
  decodeURI: "decodeURI",
  decodeURIComponent: "decodeURIComponent",
  encodeURI: "encodeURI",
  encodeURIComponent: "encodeURIComponent",
  // *** Constructor Properties of the Global Object
  Array: "Array",
  ArrayBuffer: "ArrayBuffer",
  BigInt: "BigInt",
  BigInt64Array: "BigInt64Array",
  BigUint64Array: "BigUint64Array",
  Boolean: "Boolean",
  DataView: "DataView",
  EvalError: "EvalError",
  Int8Array: "Int8Array",
  Int16Array: "Int16Array",
  Int32Array: "Int32Array",
  Map: "Map",
  Number: "Number",
  Object: "Object",
  Promise: "Promise",
  Proxy: "Proxy",
  RangeError: "RangeError",
  ReferenceError: "ReferenceError",
  Set: "Set",
  String: "String",
  SyntaxError: "SyntaxError",
  TypeError: "TypeError",
  Uint8Array: "Uint8Array",
  Uint8ClampedArray: "Uint8ClampedArray",
  Uint16Array: "Uint16Array",
  Uint32Array: "Uint32Array",
  URIError: "URIError",
  WeakMap: "WeakMap",
  WeakSet: "WeakSet",
  // https://github.com/tc39/proposal-iterator-helpers
  Iterator: "Iterator",
  // https://github.com/tc39/proposal-async-iterator-helpers
  AsyncIterator: "AsyncIterator",
  // https://github.com/endojs/endo/issues/550
  AggregateError: "AggregateError",
  // https://github.com/tc39/proposal-explicit-resource-management
  // TODO DisposableStack, AsyncDisposableStack
  // DisposableStack: 'DisposableStack',
  // AsyncDisposableStack: 'AsyncDisposableStack',
  // https://tc39.es/proposal-shadowrealm/
  // TODO ShadowRealm
  // ShadowRealm: 'ShadowRealm',
  // *** Other Properties of the Global Object
  JSON: "JSON",
  Reflect: "Reflect",
  // WHATWG Encoding Standard
  // https://encoding.spec.whatwg.org/
  // TextEncoder and TextDecoder are pure transformations between string and
  // Uint8Array with no static side channels and no exposed iterator
  // prototype. They are permitted universally; on hosts that do not provide
  // them (XS), the sampling pass tolerates the absence.
  TextEncoder: "TextEncoder",
  TextDecoder: "TextDecoder",
  // WHATWG URL Standard
  // https://url.spec.whatwg.org/
  // `URLSearchParams` is a pure, powerless data structure with no static
  // side channels. It is permitted universally; its hidden iterator
  // prototype is tamed separately (see `%URLSearchParamsIteratorPrototype%`).
  // `URL` is *not* universal: it carries the createObjectURL` /
  // `revokeObjectURL` authority, so it takes the `Date`-style split across
  // `initialGlobalPropertyNames` (`%InitialURL%`) and `sharedGlobalPropertyNames`
  // (`%SharedURL%`). On hosts that do not provide either (XS), the sampling
  // pass tolerates the absence.
  URLSearchParams: "URLSearchParams",
  // *** Annex B
  escape: "escape",
  unescape: "unescape",
  // ESNext
  // https://github.com/tc39/proposal-source-phase-imports?tab=readme-ov-file#js-module-source
  ModuleSource: "ModuleSource",
  lockdown: "lockdown",
  harden: "harden",
  HandledPromise: "HandledPromise"
  // TODO: Until Promise.delegate (see below).
};
var initialGlobalPropertyNames = {
  // *** Constructor Properties of the Global Object
  Date: "%InitialDate%",
  Error: "%InitialError%",
  RegExp: "%InitialRegExp%",
  // WHATWG URL Standard
  // https://url.spec.whatwg.org/
  // The start compartment keeps the host's full `URL`, including the ambient
  // `createObjectURL` / `revokeObjectURL` blob-registry methods, which a host
  // application may legitimately need. Shared compartments receive the tamed
  // `%SharedURL%` instead. `lockdown({ urlBlobTaming: 'remove' })` collapses
  // the split by binding `%InitialURL%` to `%SharedURL%` as well.
  URL: "%InitialURL%",
  // Omit `Symbol`, because we want the original to appear on the
  // start compartment without passing through the permits mechanism, since
  // we want to preserve all its properties, even if we never heard of them.
  // Symbol: '%InitialSymbol%',
  // *** Other Properties of the Global Object
  Math: "%InitialMath%",
  Temporal: "%InitialTemporal%",
  // We move these from universalPropertyNames because the NaN side channel
  // means that they are not quite harmless.
  // We move them to initialGlobalPropertyNames so that they'll still be
  // included in the primordials, repaired, and hardened. Thus, they
  // can be endowed into compartments without hazard beyond the
  // NaN side channel.
  //
  // // https://github.com/tc39/proposal-float16array
  Float16Array: "Float16Array",
  Float32Array: "Float32Array",
  Float64Array: "Float64Array",
  // ESNext
  // From Error-stack proposal
  // Only on initial global. No corresponding
  // powerless form for other globals.
  getStackString: "%InitialGetStackString%"
  // TODO https://github.com/Agoric/SES-shim/issues/551
  // Need initial WeakRef and FinalizationGroup in
  // start compartment only.
  // TODO Temporal
  // https://github.com/tc39/proposal-temporal
  // Temporal: '%InitialTemporal%' // with Temporal.Now
};
var sharedGlobalPropertyNames = {
  // *** Constructor Properties of the Global Object
  Date: "%SharedDate%",
  Error: "%SharedError%",
  RegExp: "%SharedRegExp%",
  Symbol: "%SharedSymbol%",
  // WHATWG URL Standard
  // https://url.spec.whatwg.org/
  // The tamed `URL`: same prototype as `%InitialURL%` (so `instanceof URL` holds
  // across the boundary), but `createObjectURL` / `revokeObjectURL` are
  // omitted.
  URL: "%SharedURL%",
  // *** Other Properties of the Global Object
  Math: "%SharedMath%",
  Temporal: "%SharedTemporal%"
  // TODO Temporal
  // https://github.com/tc39/proposal-temporal
  // Temporal: '%SharedTemporal%' // without Temporal.Now
};
var NativeErrors = [
  EvalError,
  RangeError,
  ReferenceError,
  SyntaxError,
  TypeError,
  URIError
  // https://github.com/endojs/endo/issues/550
  // Commented out to accommodate platforms prior to AggregateError.
  // Instead, conditional push below.
  // AggregateError,
];
if (typeof AggregateError !== "undefined") {
  arrayPush(NativeErrors, AggregateError);
}
var FunctionInstance = {
  "[[Proto]]": "%FunctionPrototype%",
  length: "number",
  name: "string"
  // Do not specify "prototype" here, since only Function instances that can
  // be used as a constructor have a prototype property. For constructors,
  // since prototype properties are instance-specific, we define it there.
};
var AsyncFunctionInstance = {
  // This property is not mentioned in ECMA 262, but is present in V8 and
  // necessary for lockdown to succeed.
  "[[Proto]]": "%AsyncFunctionPrototype%"
};
var fn = FunctionInstance;
var asyncFn = AsyncFunctionInstance;
var getter = {
  get: fn,
  set: "undefined"
};
var accessor = {
  get: fn,
  set: fn
};
var strict = function() {
  "use strict";
};
arrayForEach(["caller", "arguments"], (prop) => {
  try {
    strict[prop];
  } catch (e) {
    if (
      /** @type {Error} */
      e.message === "Restricted in strict mode"
    ) {
      FunctionInstance[prop] = accessor;
    }
  }
});
var isAccessorPermit = (permit) => {
  return permit === getter || permit === accessor;
};
function NativeError(prototype) {
  return {
    // Properties of the NativeError Constructors
    "[[Proto]]": "%SharedError%",
    // NativeError.prototype
    prototype
  };
}
function NativeErrorPrototype(constructor) {
  return {
    // Properties of the NativeError Prototype Objects
    "[[Proto]]": "%ErrorPrototype%",
    constructor,
    message: "string",
    name: "string",
    // Redundantly present only on v8. Safe to remove.
    toString: false,
    // Superfluously present in some versions of V8.
    // https://github.com/tc39/notes/blob/master/meetings/2021-10/oct-26.md#:~:text=However%2C%20Chrome%2093,and%20node%2016.11.
    cause: false
  };
}
function TypedArray(prototype) {
  return {
    // Properties of the TypedArray Constructors
    "[[Proto]]": "%TypedArray%",
    BYTES_PER_ELEMENT: "number",
    prototype
  };
}
function TypedArrayPrototype(constructor) {
  return {
    // Properties of the TypedArray Prototype Objects
    "[[Proto]]": "%TypedArrayPrototype%",
    BYTES_PER_ELEMENT: "number",
    constructor
  };
}
var CommonMath = {
  E: "number",
  LN10: "number",
  LN2: "number",
  LOG10E: "number",
  LOG2E: "number",
  PI: "number",
  SQRT1_2: "number",
  SQRT2: "number",
  "@@toStringTag": "string",
  abs: fn,
  acos: fn,
  acosh: fn,
  asin: fn,
  asinh: fn,
  atan: fn,
  atanh: fn,
  atan2: fn,
  cbrt: fn,
  ceil: fn,
  clz32: fn,
  cos: fn,
  cosh: fn,
  exp: fn,
  expm1: fn,
  floor: fn,
  fround: fn,
  hypot: fn,
  imul: fn,
  log: fn,
  log1p: fn,
  log10: fn,
  log2: fn,
  max: fn,
  min: fn,
  pow: fn,
  round: fn,
  sign: fn,
  sin: fn,
  sinh: fn,
  sqrt: fn,
  tan: fn,
  tanh: fn,
  trunc: fn,
  // https://github.com/tc39/proposal-float16array
  f16round: fn,
  // https://github.com/tc39/proposal-math-sum
  sumPrecise: fn,
  // See https://github.com/Moddable-OpenSource/moddable/issues/523
  idiv: false,
  // See https://github.com/Moddable-OpenSource/moddable/issues/523
  idivmod: false,
  // See https://github.com/Moddable-OpenSource/moddable/issues/523
  imod: false,
  // See https://github.com/Moddable-OpenSource/moddable/issues/523
  imuldiv: false,
  // See https://github.com/Moddable-OpenSource/moddable/issues/523
  irem: false,
  // See https://github.com/Moddable-OpenSource/moddable/issues/523
  mod: false,
  // See https://github.com/Moddable-OpenSource/moddable/issues/523#issuecomment-1942904505
  irandom: false
};
var permitted = {
  // ECMA https://tc39.es/ecma262
  // The intrinsics object has no prototype to avoid conflicts.
  "[[Proto]]": null,
  // %ThrowTypeError%
  "%ThrowTypeError%": fn,
  // *** The Global Object
  // *** Value Properties of the Global Object
  Infinity: "number",
  NaN: "number",
  undefined: "undefined",
  // *** Function Properties of the Global Object
  // eval
  "%UniqueEval%": fn,
  isFinite: fn,
  isNaN: fn,
  parseFloat: fn,
  parseInt: fn,
  decodeURI: fn,
  decodeURIComponent: fn,
  encodeURI: fn,
  encodeURIComponent: fn,
  // *** Fundamental Objects
  Object: {
    // Properties of the Object Constructor
    "[[Proto]]": "%FunctionPrototype%",
    assign: fn,
    create: fn,
    defineProperties: fn,
    defineProperty: fn,
    entries: fn,
    freeze: fn,
    fromEntries: fn,
    getOwnPropertyDescriptor: fn,
    getOwnPropertyDescriptors: fn,
    getOwnPropertyNames: fn,
    getOwnPropertySymbols: fn,
    getPrototypeOf: fn,
    is: fn,
    isExtensible: fn,
    isFrozen: fn,
    isSealed: fn,
    keys: fn,
    preventExtensions: fn,
    prototype: "%ObjectPrototype%",
    seal: fn,
    setPrototypeOf: fn,
    values: fn,
    "RegisteredSymbol(harden)": {
      ...fn,
      // Installed with hardenTaming: 'unsafe'
      isFake: "boolean"
    },
    // https://github.com/tc39/proposal-accessible-object-hasownproperty
    hasOwn: fn,
    // https://github.com/tc39/proposal-array-grouping
    groupBy: fn,
    // Seen on QuickJS
    __getClass: false
  },
  "%ObjectPrototype%": {
    // Properties of the Object Prototype Object
    "[[Proto]]": null,
    constructor: "Object",
    hasOwnProperty: fn,
    isPrototypeOf: fn,
    propertyIsEnumerable: fn,
    toLocaleString: fn,
    toString: fn,
    valueOf: fn,
    // Annex B: Additional Properties of the Object.prototype Object
    // See note in header about the difference between [[Proto]] and --proto--
    // special notations.
    "--proto--": accessor,
    __defineGetter__: fn,
    __defineSetter__: fn,
    __lookupGetter__: fn,
    __lookupSetter__: fn
  },
  "%UniqueFunction%": {
    // Properties of the Function Constructor
    "[[Proto]]": "%FunctionPrototype%",
    prototype: "%FunctionPrototype%"
  },
  "%InertFunction%": {
    "[[Proto]]": "%FunctionPrototype%",
    prototype: "%FunctionPrototype%"
  },
  "%FunctionPrototype%": {
    apply: fn,
    bind: fn,
    call: fn,
    constructor: "%InertFunction%",
    toString: fn,
    "@@hasInstance": fn,
    // proposed but not yet std. To be removed if there
    caller: false,
    // proposed but not yet std. To be removed if there
    arguments: false,
    // Seen on QuickJS. TODO grab getter for use by console
    fileName: false,
    // Seen on QuickJS. TODO grab getter for use by console
    lineNumber: false
  },
  Boolean: {
    // Properties of the Boolean Constructor
    "[[Proto]]": "%FunctionPrototype%",
    prototype: "%BooleanPrototype%"
  },
  "%BooleanPrototype%": {
    constructor: "Boolean",
    toString: fn,
    valueOf: fn
  },
  "%SharedSymbol%": {
    // Properties of the Symbol Constructor
    "[[Proto]]": "%FunctionPrototype%",
    asyncIterator: "symbol",
    for: fn,
    hasInstance: "symbol",
    isConcatSpreadable: "symbol",
    iterator: "symbol",
    keyFor: fn,
    match: "symbol",
    matchAll: "symbol",
    prototype: "%SymbolPrototype%",
    replace: "symbol",
    search: "symbol",
    species: "symbol",
    split: "symbol",
    toPrimitive: "symbol",
    toStringTag: "symbol",
    unscopables: "symbol",
    // https://github.com/tc39/proposal-explicit-resource-management
    asyncDispose: "symbol",
    // https://github.com/tc39/proposal-explicit-resource-management
    dispose: "symbol",
    // Seen at core-js https://github.com/zloirock/core-js#ecmascript-symbol
    useSimple: false,
    // Seen at core-js https://github.com/zloirock/core-js#ecmascript-symbol
    useSetter: false,
    // Seen on QuickJS
    operatorSet: false
  },
  "%SymbolPrototype%": {
    // Properties of the Symbol Prototype Object
    constructor: "%SharedSymbol%",
    description: getter,
    toString: fn,
    valueOf: fn,
    "@@toPrimitive": fn,
    "@@toStringTag": "string"
  },
  "%InitialError%": {
    // Properties of the Error Constructor
    "[[Proto]]": "%FunctionPrototype%",
    prototype: "%ErrorPrototype%",
    // Non standard, v8 only, used by tap
    captureStackTrace: fn,
    // Non standard, v8 only, used by tap, tamed to accessor
    stackTraceLimit: accessor,
    // Non standard, v8 only, used by several, tamed to accessor
    prepareStackTrace: accessor,
    // https://github.com/tc39/proposal-is-error
    isError: fn
  },
  "%SharedError%": {
    // Properties of the Error Constructor
    "[[Proto]]": "%FunctionPrototype%",
    prototype: "%ErrorPrototype%",
    // Non standard, v8 only, used by tap
    captureStackTrace: fn,
    // Non standard, v8 only, used by tap, tamed to accessor
    stackTraceLimit: accessor,
    // Non standard, v8 only, used by several, tamed to accessor
    prepareStackTrace: accessor,
    // https://github.com/tc39/proposal-is-error
    isError: fn
  },
  "%ErrorPrototype%": {
    constructor: "%SharedError%",
    message: "string",
    name: "string",
    toString: fn,
    // proposed de-facto, assumed TODO
    // Seen on FF Nightly 88.0a1
    at: false,
    // Seen on FF and XS
    stack: accessor,
    // Superfluously present in some versions of V8.
    // https://github.com/tc39/notes/blob/master/meetings/2021-10/oct-26.md#:~:text=However%2C%20Chrome%2093,and%20node%2016.11.
    cause: false
  },
  // NativeError
  EvalError: NativeError("%EvalErrorPrototype%"),
  RangeError: NativeError("%RangeErrorPrototype%"),
  ReferenceError: NativeError("%ReferenceErrorPrototype%"),
  SyntaxError: NativeError("%SyntaxErrorPrototype%"),
  TypeError: NativeError("%TypeErrorPrototype%"),
  URIError: NativeError("%URIErrorPrototype%"),
  // https://github.com/endojs/endo/issues/550
  AggregateError: NativeError("%AggregateErrorPrototype%"),
  // TODO SuppressedError
  // https://github.com/tc39/proposal-explicit-resource-management
  // SuppressedError: NativeError('%SuppressedErrorPrototype%'),
  "%EvalErrorPrototype%": NativeErrorPrototype("EvalError"),
  "%RangeErrorPrototype%": NativeErrorPrototype("RangeError"),
  "%ReferenceErrorPrototype%": NativeErrorPrototype("ReferenceError"),
  "%SyntaxErrorPrototype%": NativeErrorPrototype("SyntaxError"),
  "%TypeErrorPrototype%": NativeErrorPrototype("TypeError"),
  "%URIErrorPrototype%": NativeErrorPrototype("URIError"),
  // https://github.com/endojs/endo/issues/550
  "%AggregateErrorPrototype%": NativeErrorPrototype("AggregateError"),
  // TODO AggregateError .errors
  // TODO SuppressedError
  // https://github.com/tc39/proposal-explicit-resource-management
  // '%SuppressedErrorPrototype%': NativeErrorPrototype('SuppressedError'),
  // TODO SuppressedError .error
  // TODO SuppressedError .suppressed
  // *** Numbers and Dates
  Number: {
    // Properties of the Number Constructor
    "[[Proto]]": "%FunctionPrototype%",
    EPSILON: "number",
    isFinite: fn,
    isInteger: fn,
    isNaN: fn,
    isSafeInteger: fn,
    MAX_SAFE_INTEGER: "number",
    MAX_VALUE: "number",
    MIN_SAFE_INTEGER: "number",
    MIN_VALUE: "number",
    NaN: "number",
    NEGATIVE_INFINITY: "number",
    parseFloat: fn,
    parseInt: fn,
    POSITIVE_INFINITY: "number",
    prototype: "%NumberPrototype%"
  },
  "%NumberPrototype%": {
    // Properties of the Number Prototype Object
    constructor: "Number",
    toExponential: fn,
    toFixed: fn,
    toLocaleString: fn,
    toPrecision: fn,
    toString: fn,
    valueOf: fn
  },
  BigInt: {
    // Properties of the BigInt Constructor
    "[[Proto]]": "%FunctionPrototype%",
    asIntN: fn,
    asUintN: fn,
    prototype: "%BigIntPrototype%",
    // See https://github.com/Moddable-OpenSource/moddable/issues/523
    bitLength: false,
    // See https://github.com/Moddable-OpenSource/moddable/issues/523
    fromArrayBuffer: false,
    // Seen on QuickJS
    tdiv: false,
    // Seen on QuickJS
    fdiv: false,
    // Seen on QuickJS
    cdiv: false,
    // Seen on QuickJS
    ediv: false,
    // Seen on QuickJS
    tdivrem: false,
    // Seen on QuickJS
    fdivrem: false,
    // Seen on QuickJS
    cdivrem: false,
    // Seen on QuickJS
    edivrem: false,
    // Seen on QuickJS
    sqrt: false,
    // Seen on QuickJS
    sqrtrem: false,
    // Seen on QuickJS
    floorLog2: false,
    // Seen on QuickJS
    ctz: false
  },
  "%BigIntPrototype%": {
    constructor: "BigInt",
    toLocaleString: fn,
    toString: fn,
    valueOf: fn,
    "@@toStringTag": "string"
  },
  "%InitialMath%": {
    ...CommonMath,
    // `%InitialMath%.random()` has the standard unsafe behavior
    random: fn
  },
  "%SharedMath%": {
    ...CommonMath,
    // `%SharedMath%.random()` is tamed to always throw
    random: fn
  },
  "%InitialDate%": {
    // Properties of the Date Constructor
    "[[Proto]]": "%FunctionPrototype%",
    now: fn,
    parse: fn,
    prototype: "%DatePrototype%",
    UTC: fn
  },
  "%SharedDate%": {
    // Properties of the Date Constructor
    "[[Proto]]": "%FunctionPrototype%",
    // `%SharedDate%.now()` is tamed to always throw
    now: fn,
    parse: fn,
    prototype: "%DatePrototype%",
    UTC: fn
  },
  "%DatePrototype%": {
    constructor: "%SharedDate%",
    getDate: fn,
    getDay: fn,
    getFullYear: fn,
    getHours: fn,
    getMilliseconds: fn,
    getMinutes: fn,
    getMonth: fn,
    getSeconds: fn,
    getTime: fn,
    getTimezoneOffset: fn,
    getUTCDate: fn,
    getUTCDay: fn,
    getUTCFullYear: fn,
    getUTCHours: fn,
    getUTCMilliseconds: fn,
    getUTCMinutes: fn,
    getUTCMonth: fn,
    getUTCSeconds: fn,
    setDate: fn,
    setFullYear: fn,
    setHours: fn,
    setMilliseconds: fn,
    setMinutes: fn,
    setMonth: fn,
    setSeconds: fn,
    setTime: fn,
    setUTCDate: fn,
    setUTCFullYear: fn,
    setUTCHours: fn,
    setUTCMilliseconds: fn,
    setUTCMinutes: fn,
    setUTCMonth: fn,
    setUTCSeconds: fn,
    toDateString: fn,
    toISOString: fn,
    toJSON: fn,
    toLocaleDateString: fn,
    toLocaleString: fn,
    toLocaleTimeString: fn,
    toString: fn,
    toTimeString: fn,
    toUTCString: fn,
    valueOf: fn,
    "@@toPrimitive": fn,
    // Annex B: Additional Properties of the Date.prototype Object
    getYear: fn,
    setYear: fn,
    toGMTString: fn,
    toTemporalInstant: fn
  },
  // WHATWG URL Standard
  // https://url.spec.whatwg.org/
  // `%InitialURL%` is the powered start-compartment binding. It keeps the
  // ambient blob-registry statics; on hosts that lack them (or under
  // `urlBlobTaming: 'remove'`, where `%InitialURL%` is bound to `%SharedURL%`)
  // they are simply absent, which the whitelist pass tolerates.
  "%InitialURL%": {
    // Properties of the URL Constructor
    "[[Proto]]": "%FunctionPrototype%",
    parse: fn,
    canParse: fn,
    // Ambient blob-registry authority the start compartment may keep.
    createObjectURL: fn,
    revokeObjectURL: fn,
    prototype: "%URLPrototype%"
  },
  // `%SharedURL%` is the tamed binding installed on every compartment created
  // after lockdown. It omits `createObjectURL` and `revokeObjectURL` so a
  // shared compartment cannot mint or revoke blob URLs.
  "%SharedURL%": {
    // Properties of the URL Constructor
    "[[Proto]]": "%FunctionPrototype%",
    parse: fn,
    canParse: fn,
    prototype: "%URLPrototype%"
  },
  "%URLPrototype%": {
    // `constructor` points at the tamed `%SharedURL%` so no compartment
    // reaches the powered `%InitialURL%` via `URL.prototype.constructor`, mirroring
    // how `%DatePrototype%.constructor` points at `%SharedDate%`.
    constructor: "%SharedURL%",
    hash: accessor,
    host: accessor,
    hostname: accessor,
    href: accessor,
    // `origin` and `searchParams` are read-only in the WHATWG standard.
    origin: getter,
    password: accessor,
    pathname: accessor,
    port: accessor,
    protocol: accessor,
    search: accessor,
    searchParams: getter,
    username: accessor,
    toJSON: fn,
    toString: fn,
    "@@toStringTag": "string"
  },
  URLSearchParams: {
    // Properties of the URLSearchParams Constructor
    "[[Proto]]": "%FunctionPrototype%",
    prototype: "%URLSearchParamsPrototype%"
  },
  "%URLSearchParamsPrototype%": {
    constructor: "URLSearchParams",
    append: fn,
    delete: fn,
    get: fn,
    getAll: fn,
    has: fn,
    set: fn,
    sort: fn,
    size: getter,
    toString: fn,
    // Each returns an instance of `%URLSearchParamsIteratorPrototype%`, tamed
    // below.
    entries: fn,
    forEach: fn,
    keys: fn,
    values: fn,
    "@@iterator": fn,
    "@@toStringTag": "string"
  },
  // The URLSearchParams iterator prototype has no name on the global; it is
  // reachable only by walking an instance (see `get-anonymous-intrinsics.js`,
  // which samples it). Taming it here keeps a compartment holding a single
  // `URLSearchParams` from mutating every other compartment's iteration.
  "%URLSearchParamsIteratorPrototype%": {
    "[[Proto]]": "%IteratorPrototype%",
    next: fn,
    // `return` is absent on some hosts (e.g. Node); permitted when present.
    return: fn,
    "@@toStringTag": "string"
  },
  // Text Processing
  String: {
    // Properties of the String Constructor
    "[[Proto]]": "%FunctionPrototype%",
    fromCharCode: fn,
    fromCodePoint: fn,
    prototype: "%StringPrototype%",
    raw: fn,
    // See https://github.com/Moddable-OpenSource/moddable/issues/523
    fromArrayBuffer: false
  },
  "%StringPrototype%": {
    // Properties of the String Prototype Object
    length: "number",
    charAt: fn,
    charCodeAt: fn,
    codePointAt: fn,
    concat: fn,
    constructor: "String",
    endsWith: fn,
    includes: fn,
    indexOf: fn,
    lastIndexOf: fn,
    localeCompare: fn,
    match: fn,
    matchAll: fn,
    normalize: fn,
    padEnd: fn,
    padStart: fn,
    repeat: fn,
    replace: fn,
    replaceAll: fn,
    // ES2021
    search: fn,
    slice: fn,
    split: fn,
    startsWith: fn,
    substring: fn,
    toLocaleLowerCase: fn,
    toLocaleUpperCase: fn,
    toLowerCase: fn,
    toString: fn,
    toUpperCase: fn,
    trim: fn,
    trimEnd: fn,
    trimStart: fn,
    valueOf: fn,
    "@@iterator": fn,
    // Failed tc39 proposal
    // https://github.com/tc39/proposal-relative-indexing-method
    at: fn,
    // https://github.com/tc39/proposal-is-usv-string
    isWellFormed: fn,
    toWellFormed: fn,
    unicodeSets: fn,
    // Annex B: Additional Properties of the String.prototype Object
    substr: fn,
    anchor: fn,
    big: fn,
    blink: fn,
    bold: fn,
    fixed: fn,
    fontcolor: fn,
    fontsize: fn,
    italics: fn,
    link: fn,
    small: fn,
    strike: fn,
    sub: fn,
    sup: fn,
    trimLeft: fn,
    trimRight: fn,
    // See https://github.com/Moddable-OpenSource/moddable/issues/523
    compare: false,
    // Seen on QuickJS
    __quote: false
  },
  "%StringIteratorPrototype%": {
    "[[Proto]]": "%IteratorPrototype%",
    next: fn,
    "@@toStringTag": "string"
  },
  "%InitialRegExp%": {
    // Properties of the RegExp Constructor
    "[[Proto]]": "%FunctionPrototype%",
    prototype: "%RegExpPrototype%",
    "@@species": getter,
    // https://github.com/tc39/proposal-regex-escaping
    escape: fn,
    // The https://github.com/tc39/proposal-regexp-legacy-features
    // are all optional, unsafe, and omitted
    input: false,
    $_: false,
    lastMatch: false,
    "$&": false,
    lastParen: false,
    "$+": false,
    leftContext: false,
    "$`": false,
    rightContext: false,
    "$'": false,
    $1: false,
    $2: false,
    $3: false,
    $4: false,
    $5: false,
    $6: false,
    $7: false,
    $8: false,
    $9: false
  },
  "%SharedRegExp%": {
    // Properties of the RegExp Constructor
    "[[Proto]]": "%FunctionPrototype%",
    prototype: "%RegExpPrototype%",
    "@@species": getter,
    // https://github.com/tc39/proposal-regex-escaping
    escape: fn
  },
  "%RegExpPrototype%": {
    // Properties of the RegExp Prototype Object
    constructor: "%SharedRegExp%",
    exec: fn,
    dotAll: getter,
    flags: getter,
    global: getter,
    hasIndices: getter,
    ignoreCase: getter,
    "@@match": fn,
    "@@matchAll": fn,
    multiline: getter,
    "@@replace": fn,
    "@@search": fn,
    source: getter,
    "@@split": fn,
    sticky: getter,
    test: fn,
    toString: fn,
    unicode: getter,
    unicodeSets: getter,
    // Annex B: Additional Properties of the RegExp.prototype Object
    compile: false
    // UNSAFE and suppressed.
  },
  "%RegExpStringIteratorPrototype%": {
    // The %RegExpStringIteratorPrototype% Object
    "[[Proto]]": "%IteratorPrototype%",
    next: fn,
    "@@toStringTag": "string"
  },
  // Indexed Collections
  Array: {
    // Properties of the Array Constructor
    "[[Proto]]": "%FunctionPrototype%",
    from: fn,
    isArray: fn,
    of: fn,
    prototype: "%ArrayPrototype%",
    "@@species": getter,
    // Failed tc39 proposal
    // https://tc39.es/proposal-relative-indexing-method/
    at: fn,
    // https://tc39.es/proposal-array-from-async/
    fromAsync: fn
  },
  "%ArrayPrototype%": {
    // Properties of the Array Prototype Object
    length: "number",
    concat: fn,
    constructor: "Array",
    copyWithin: fn,
    entries: fn,
    every: fn,
    fill: fn,
    filter: fn,
    find: fn,
    findIndex: fn,
    flat: fn,
    flatMap: fn,
    forEach: fn,
    includes: fn,
    indexOf: fn,
    join: fn,
    keys: fn,
    lastIndexOf: fn,
    map: fn,
    pop: fn,
    push: fn,
    reduce: fn,
    reduceRight: fn,
    reverse: fn,
    shift: fn,
    slice: fn,
    some: fn,
    sort: fn,
    splice: fn,
    toLocaleString: fn,
    toString: fn,
    unshift: fn,
    values: fn,
    "@@iterator": fn,
    "@@unscopables": {
      "[[Proto]]": null,
      copyWithin: "boolean",
      entries: "boolean",
      fill: "boolean",
      find: "boolean",
      findIndex: "boolean",
      flat: "boolean",
      flatMap: "boolean",
      includes: "boolean",
      keys: "boolean",
      values: "boolean",
      // Failed tc39 proposal
      // https://tc39.es/proposal-relative-indexing-method/
      // Seen on FF Nightly 88.0a1
      at: "boolean",
      // See https://github.com/tc39/proposal-array-find-from-last
      findLast: "boolean",
      findLastIndex: "boolean",
      // https://github.com/tc39/proposal-change-array-by-copy
      toReversed: "boolean",
      toSorted: "boolean",
      toSpliced: "boolean",
      with: "boolean",
      // https://github.com/tc39/proposal-array-grouping
      group: "boolean",
      groupToMap: "boolean",
      groupBy: "boolean"
    },
    // See https://github.com/tc39/proposal-array-find-from-last
    findLast: fn,
    findLastIndex: fn,
    // https://github.com/tc39/proposal-change-array-by-copy
    toReversed: fn,
    toSorted: fn,
    toSpliced: fn,
    with: fn,
    // https://github.com/tc39/proposal-array-grouping
    group: fn,
    // Not in proposal? Where?
    groupToMap: fn,
    // Not in proposal? Where?
    groupBy: fn,
    // Failed tc39 proposal
    // https://tc39.es/proposal-relative-indexing-method/
    at: fn
  },
  "%ArrayIteratorPrototype%": {
    // The %ArrayIteratorPrototype% Object
    "[[Proto]]": "%IteratorPrototype%",
    next: fn,
    "@@toStringTag": "string"
  },
  // *** TypedArray Objects
  "%TypedArray%": {
    // Properties of the %TypedArray% Intrinsic Object
    "[[Proto]]": "%FunctionPrototype%",
    from: fn,
    of: fn,
    prototype: "%TypedArrayPrototype%",
    "@@species": getter
  },
  "%TypedArrayPrototype%": {
    buffer: getter,
    byteLength: getter,
    byteOffset: getter,
    constructor: "%TypedArray%",
    copyWithin: fn,
    entries: fn,
    every: fn,
    fill: fn,
    filter: fn,
    find: fn,
    findIndex: fn,
    forEach: fn,
    includes: fn,
    indexOf: fn,
    join: fn,
    keys: fn,
    lastIndexOf: fn,
    length: getter,
    map: fn,
    reduce: fn,
    reduceRight: fn,
    reverse: fn,
    set: fn,
    slice: fn,
    some: fn,
    sort: fn,
    subarray: fn,
    toLocaleString: fn,
    toString: fn,
    values: fn,
    "@@iterator": fn,
    "@@toStringTag": getter,
    // Failed tc39 proposal
    // https://tc39.es/proposal-relative-indexing-method/
    at: fn,
    // See https://github.com/tc39/proposal-array-find-from-last
    findLast: fn,
    findLastIndex: fn,
    // https://github.com/tc39/proposal-change-array-by-copy
    toReversed: fn,
    toSorted: fn,
    with: fn
  },
  // The TypedArray Constructors
  BigInt64Array: TypedArray("%BigInt64ArrayPrototype%"),
  BigUint64Array: TypedArray("%BigUint64ArrayPrototype%"),
  // https://github.com/tc39/proposal-float16array
  Float16Array: TypedArray("%Float16ArrayPrototype%"),
  Float32Array: TypedArray("%Float32ArrayPrototype%"),
  Float64Array: TypedArray("%Float64ArrayPrototype%"),
  Int16Array: TypedArray("%Int16ArrayPrototype%"),
  Int32Array: TypedArray("%Int32ArrayPrototype%"),
  Int8Array: TypedArray("%Int8ArrayPrototype%"),
  Uint16Array: TypedArray("%Uint16ArrayPrototype%"),
  Uint32Array: TypedArray("%Uint32ArrayPrototype%"),
  Uint8ClampedArray: TypedArray("%Uint8ClampedArrayPrototype%"),
  Uint8Array: {
    ...TypedArray("%Uint8ArrayPrototype%"),
    // https://github.com/tc39/proposal-arraybuffer-base64
    fromBase64: fn,
    // https://github.com/tc39/proposal-arraybuffer-base64
    fromHex: fn
  },
  "%BigInt64ArrayPrototype%": TypedArrayPrototype("BigInt64Array"),
  "%BigUint64ArrayPrototype%": TypedArrayPrototype("BigUint64Array"),
  // https://github.com/tc39/proposal-float16array
  "%Float16ArrayPrototype%": TypedArrayPrototype("Float16Array"),
  "%Float32ArrayPrototype%": TypedArrayPrototype("Float32Array"),
  "%Float64ArrayPrototype%": TypedArrayPrototype("Float64Array"),
  "%Int16ArrayPrototype%": TypedArrayPrototype("Int16Array"),
  "%Int32ArrayPrototype%": TypedArrayPrototype("Int32Array"),
  "%Int8ArrayPrototype%": TypedArrayPrototype("Int8Array"),
  "%Uint16ArrayPrototype%": TypedArrayPrototype("Uint16Array"),
  "%Uint32ArrayPrototype%": TypedArrayPrototype("Uint32Array"),
  "%Uint8ClampedArrayPrototype%": TypedArrayPrototype("Uint8ClampedArray"),
  "%Uint8ArrayPrototype%": {
    ...TypedArrayPrototype("Uint8Array"),
    // https://github.com/tc39/proposal-arraybuffer-base64
    setFromBase64: fn,
    // https://github.com/tc39/proposal-arraybuffer-base64
    setFromHex: fn,
    // https://github.com/tc39/proposal-arraybuffer-base64
    toBase64: fn,
    // https://github.com/tc39/proposal-arraybuffer-base64
    toHex: fn
  },
  // *** Keyed Collections
  Map: {
    // Properties of the Map Constructor
    "[[Proto]]": "%FunctionPrototype%",
    "@@species": getter,
    prototype: "%MapPrototype%",
    // https://github.com/tc39/proposal-array-grouping
    groupBy: fn
  },
  "%MapPrototype%": {
    clear: fn,
    constructor: "Map",
    delete: fn,
    entries: fn,
    forEach: fn,
    get: fn,
    getOrInsert: fn,
    getOrInsertComputed: fn,
    has: fn,
    keys: fn,
    set: fn,
    size: getter,
    values: fn,
    "@@iterator": fn,
    "@@toStringTag": "string"
  },
  "%MapIteratorPrototype%": {
    // The %MapIteratorPrototype% Object
    "[[Proto]]": "%IteratorPrototype%",
    next: fn,
    "@@toStringTag": "string"
  },
  Set: {
    // Properties of the Set Constructor
    "[[Proto]]": "%FunctionPrototype%",
    prototype: "%SetPrototype%",
    "@@species": getter,
    // Seen on QuickJS
    groupBy: false
  },
  "%SetPrototype%": {
    add: fn,
    clear: fn,
    constructor: "Set",
    delete: fn,
    entries: fn,
    forEach: fn,
    has: fn,
    keys: fn,
    size: getter,
    values: fn,
    "@@iterator": fn,
    "@@toStringTag": "string",
    // See https://github.com/tc39/proposal-set-methods
    intersection: fn,
    // See https://github.com/tc39/proposal-set-methods
    union: fn,
    // See https://github.com/tc39/proposal-set-methods
    difference: fn,
    // See https://github.com/tc39/proposal-set-methods
    symmetricDifference: fn,
    // See https://github.com/tc39/proposal-set-methods
    isSubsetOf: fn,
    // See https://github.com/tc39/proposal-set-methods
    isSupersetOf: fn,
    // See https://github.com/tc39/proposal-set-methods
    isDisjointFrom: fn
  },
  "%SetIteratorPrototype%": {
    // The %SetIteratorPrototype% Object
    "[[Proto]]": "%IteratorPrototype%",
    next: fn,
    "@@toStringTag": "string"
  },
  WeakMap: {
    // Properties of the WeakMap Constructor
    "[[Proto]]": "%FunctionPrototype%",
    prototype: "%WeakMapPrototype%"
  },
  "%WeakMapPrototype%": {
    constructor: "WeakMap",
    delete: fn,
    get: fn,
    getOrInsert: fn,
    getOrInsertComputed: fn,
    has: fn,
    set: fn,
    "@@toStringTag": "string"
  },
  WeakSet: {
    // Properties of the WeakSet Constructor
    "[[Proto]]": "%FunctionPrototype%",
    prototype: "%WeakSetPrototype%"
  },
  "%WeakSetPrototype%": {
    add: fn,
    constructor: "WeakSet",
    delete: fn,
    has: fn,
    "@@toStringTag": "string"
  },
  // *** Structured Data
  ArrayBuffer: {
    // Properties of the ArrayBuffer Constructor
    "[[Proto]]": "%FunctionPrototype%",
    isView: fn,
    prototype: "%ArrayBufferPrototype%",
    "@@species": getter,
    // See https://github.com/Moddable-OpenSource/moddable/issues/523
    fromString: false,
    // See https://github.com/Moddable-OpenSource/moddable/issues/523
    fromBigInt: false
  },
  "%ArrayBufferPrototype%": {
    byteLength: getter,
    constructor: "ArrayBuffer",
    slice: fn,
    "@@toStringTag": "string",
    // See https://github.com/Moddable-OpenSource/moddable/issues/523
    concat: false,
    // See https://github.com/tc39/proposal-resizablearraybuffer
    transfer: fn,
    resize: fn,
    resizable: getter,
    maxByteLength: getter,
    // https://github.com/tc39/proposal-arraybuffer-transfer
    transferToFixedLength: fn,
    detached: getter,
    // https://github.com/endojs/endo/pull/2309#issuecomment-2155513240
    // to be proposed
    transferToImmutable: fn,
    sliceToImmutable: fn,
    immutable: getter
  },
  // SharedArrayBuffer Objects
  SharedArrayBuffer: false,
  // UNSAFE and purposely suppressed.
  "%SharedArrayBufferPrototype%": false,
  // UNSAFE and purposely suppressed.
  DataView: {
    // Properties of the DataView Constructor
    "[[Proto]]": "%FunctionPrototype%",
    BYTES_PER_ELEMENT: "number",
    // Non std but undeletable on Safari.
    prototype: "%DataViewPrototype%"
  },
  "%DataViewPrototype%": {
    buffer: getter,
    byteLength: getter,
    byteOffset: getter,
    constructor: "DataView",
    getBigInt64: fn,
    getBigUint64: fn,
    // https://github.com/tc39/proposal-float16array
    getFloat16: fn,
    getFloat32: fn,
    getFloat64: fn,
    getInt8: fn,
    getInt16: fn,
    getInt32: fn,
    getUint8: fn,
    getUint16: fn,
    getUint32: fn,
    setBigInt64: fn,
    setBigUint64: fn,
    // https://github.com/tc39/proposal-float16array
    setFloat16: fn,
    setFloat32: fn,
    setFloat64: fn,
    setInt8: fn,
    setInt16: fn,
    setInt32: fn,
    setUint8: fn,
    setUint16: fn,
    setUint32: fn,
    "@@toStringTag": "string"
  },
  // Atomics
  Atomics: false,
  // UNSAFE and suppressed.
  JSON: {
    parse: fn,
    stringify: fn,
    "@@toStringTag": "string",
    // https://github.com/tc39/proposal-json-parse-with-source/
    rawJSON: fn,
    isRawJSON: fn
  },
  // *** Control Abstraction Objects
  // https://github.com/tc39/proposal-iterator-helpers
  Iterator: {
    // Properties of the Iterator Constructor
    "[[Proto]]": "%FunctionPrototype%",
    prototype: "%IteratorPrototype%",
    from: fn,
    // https://github.com/tc39/proposal-joint-iteration
    zip: fn,
    zipKeyed: fn,
    // https://github.com/tc39/proposal-iterator-sequencing
    concat: fn
  },
  "%IteratorPrototype%": {
    // The %IteratorPrototype% Object
    "@@iterator": fn,
    // https://github.com/tc39/proposal-iterator-helpers
    constructor: "Iterator",
    map: fn,
    filter: fn,
    take: fn,
    drop: fn,
    flatMap: fn,
    reduce: fn,
    toArray: fn,
    forEach: fn,
    some: fn,
    every: fn,
    find: fn,
    "@@toStringTag": "string",
    // https://github.com/tc39/proposal-async-iterator-helpers
    toAsync: fn,
    // https://github.com/tc39/proposal-explicit-resource-management
    // See https://github.com/Moddable-OpenSource/moddable/issues/523#issuecomment-1942904505
    "@@dispose": false
  },
  // https://github.com/tc39/proposal-iterator-helpers
  "%WrapForValidIteratorPrototype%": {
    "[[Proto]]": "%IteratorPrototype%",
    next: fn,
    return: fn
  },
  // https://github.com/tc39/proposal-iterator-helpers
  "%IteratorHelperPrototype%": {
    "[[Proto]]": "%IteratorPrototype%",
    next: fn,
    return: fn,
    "@@toStringTag": "string"
  },
  // https://github.com/tc39/proposal-async-iterator-helpers
  AsyncIterator: {
    // Properties of the Iterator Constructor
    "[[Proto]]": "%FunctionPrototype%",
    prototype: "%AsyncIteratorPrototype%",
    from: fn
  },
  "%AsyncIteratorPrototype%": {
    // The %AsyncIteratorPrototype% Object
    "@@asyncIterator": fn,
    // https://github.com/tc39/proposal-async-iterator-helpers
    constructor: "AsyncIterator",
    map: fn,
    filter: fn,
    take: fn,
    drop: fn,
    flatMap: fn,
    reduce: fn,
    toArray: fn,
    forEach: fn,
    some: fn,
    every: fn,
    find: fn,
    "@@toStringTag": "string",
    // https://github.com/tc39/proposal-explicit-resource-management
    // See https://github.com/Moddable-OpenSource/moddable/issues/523#issuecomment-1942904505
    "@@asyncDispose": false
  },
  // https://github.com/tc39/proposal-async-iterator-helpers
  "%WrapForValidAsyncIteratorPrototype%": {
    "[[Proto]]": "%AsyncIteratorPrototype%",
    next: fn,
    return: fn
  },
  // https://github.com/tc39/proposal-async-iterator-helpers
  "%AsyncIteratorHelperPrototype%": {
    "[[Proto]]": "%AsyncIteratorPrototype%",
    next: fn,
    return: fn,
    "@@toStringTag": "string"
  },
  "%InertGeneratorFunction%": {
    // Properties of the GeneratorFunction Constructor
    "[[Proto]]": "%InertFunction%",
    prototype: "%Generator%"
  },
  "%Generator%": {
    // Properties of the GeneratorFunction Prototype Object
    "[[Proto]]": "%FunctionPrototype%",
    constructor: "%InertGeneratorFunction%",
    prototype: "%GeneratorPrototype%",
    "@@toStringTag": "string"
  },
  "%InertAsyncGeneratorFunction%": {
    // Properties of the AsyncGeneratorFunction Constructor
    "[[Proto]]": "%InertFunction%",
    prototype: "%AsyncGenerator%"
  },
  "%AsyncGenerator%": {
    // Properties of the AsyncGeneratorFunction Prototype Object
    "[[Proto]]": "%FunctionPrototype%",
    constructor: "%InertAsyncGeneratorFunction%",
    prototype: "%AsyncGeneratorPrototype%",
    // length prop added here for React Native jsc-android
    // https://github.com/endojs/endo/issues/660
    // https://github.com/react-native-community/jsc-android-buildscripts/issues/181
    length: "number",
    "@@toStringTag": "string"
  },
  "%GeneratorPrototype%": {
    // Properties of the Generator Prototype Object
    "[[Proto]]": "%IteratorPrototype%",
    constructor: "%Generator%",
    next: fn,
    return: fn,
    throw: fn,
    "@@toStringTag": "string"
  },
  "%AsyncGeneratorPrototype%": {
    // Properties of the AsyncGenerator Prototype Object
    "[[Proto]]": "%AsyncIteratorPrototype%",
    constructor: "%AsyncGenerator%",
    next: fn,
    return: fn,
    throw: fn,
    "@@toStringTag": "string"
  },
  // TODO: To be replaced with Promise.delegate
  //
  // The HandledPromise global variable shimmed by `@agoric/eventual-send/shim`
  // implements an initial version of the eventual send specification at:
  // https://github.com/tc39/proposal-eventual-send
  //
  // We will likely change this to add a property to Promise called
  // Promise.delegate and put static methods on it, which will necessitate
  // another permits change to update to the current proposed standard.
  HandledPromise: {
    "[[Proto]]": "Promise",
    applyFunction: fn,
    applyFunctionSendOnly: fn,
    applyMethod: fn,
    applyMethodSendOnly: fn,
    get: fn,
    getSendOnly: fn,
    prototype: "%PromisePrototype%",
    resolve: fn
  },
  // https://github.com/tc39/proposal-source-phase-imports?tab=readme-ov-file#js-module-source
  ModuleSource: {
    "[[Proto]]": "%AbstractModuleSource%",
    prototype: "%ModuleSourcePrototype%"
  },
  "%ModuleSourcePrototype%": {
    "[[Proto]]": "%AbstractModuleSourcePrototype%",
    constructor: "ModuleSource",
    "@@toStringTag": "string",
    // https://github.com/tc39/proposal-compartments
    bindings: getter,
    needsImport: getter,
    needsImportMeta: getter,
    // @endo/module-source provides a legacy interface
    imports: getter,
    exports: getter,
    reexports: getter
  },
  "%AbstractModuleSource%": {
    "[[Proto]]": "%FunctionPrototype%",
    prototype: "%AbstractModuleSourcePrototype%"
  },
  "%AbstractModuleSourcePrototype%": {
    constructor: "%AbstractModuleSource%"
  },
  Promise: {
    // Properties of the Promise Constructor
    "[[Proto]]": "%FunctionPrototype%",
    all: fn,
    allSettled: fn,
    // https://github.com/Agoric/SES-shim/issues/550
    any: fn,
    prototype: "%PromisePrototype%",
    race: fn,
    reject: fn,
    resolve: fn,
    // https://github.com/tc39/proposal-promise-with-resolvers
    withResolvers: fn,
    "@@species": getter,
    // https://github.com/tc39/proposal-promise-try
    try: fn
  },
  "%PromisePrototype%": {
    // Properties of the Promise Prototype Object
    catch: fn,
    constructor: "Promise",
    finally: fn,
    then: fn,
    "@@toStringTag": "string",
    // Non-standard, used in node to prevent async_hooks from breaking
    "UniqueSymbol(async_id_symbol)": accessor,
    "UniqueSymbol(trigger_async_id_symbol)": accessor,
    "UniqueSymbol(destroyed)": accessor
  },
  "%InertAsyncFunction%": {
    // Properties of the AsyncFunction Constructor
    "[[Proto]]": "%InertFunction%",
    prototype: "%AsyncFunctionPrototype%"
  },
  "%AsyncFunctionPrototype%": {
    // Properties of the AsyncFunction Prototype Object
    "[[Proto]]": "%FunctionPrototype%",
    constructor: "%InertAsyncFunction%",
    // length prop added here for React Native jsc-android
    // https://github.com/endojs/endo/issues/660
    // https://github.com/react-native-community/jsc-android-buildscripts/issues/181
    length: "number",
    "@@toStringTag": "string"
  },
  // Reflection
  Reflect: {
    // The Reflect Object
    // Not a function object.
    apply: fn,
    construct: fn,
    defineProperty: fn,
    deleteProperty: fn,
    get: fn,
    getOwnPropertyDescriptor: fn,
    getPrototypeOf: fn,
    has: fn,
    isExtensible: fn,
    ownKeys: fn,
    preventExtensions: fn,
    set: fn,
    setPrototypeOf: fn,
    "@@toStringTag": "string"
  },
  Proxy: {
    // Properties of the Proxy Constructor
    "[[Proto]]": "%FunctionPrototype%",
    revocable: fn
  },
  "%Temporal.PlainDatePrototype%": {
    constructor: "%Temporal.PlainDate%",
    era: accessor,
    eraYear: accessor,
    calendarId: accessor,
    year: accessor,
    month: accessor,
    monthCode: accessor,
    day: accessor,
    dayOfWeek: accessor,
    dayOfYear: accessor,
    weekOfYear: accessor,
    yearOfWeek: accessor,
    daysInWeek: accessor,
    daysInMonth: accessor,
    daysInYear: accessor,
    monthsInYear: accessor,
    inLeapYear: accessor,
    toPlainYearMonth: fn,
    toPlainMonthDay: fn,
    add: fn,
    subtract: fn,
    with: fn,
    withCalendar: fn,
    until: fn,
    since: fn,
    equals: fn,
    toPlainDateTime: fn,
    toZonedDateTime: fn,
    toString: fn,
    toLocaleString: fn,
    toJSON: fn,
    valueOf: fn,
    "@@toStringTag": "string"
  },
  "%Temporal.PlainDate%": {
    "[[Proto]]": "%FunctionPrototype%",
    length: "number",
    name: "string",
    prototype: "%Temporal.PlainDatePrototype%",
    from: fn,
    compare: fn
  },
  "%Temporal.PlainTimePrototype%": {
    constructor: "%Temporal.PlainTime%",
    hour: accessor,
    minute: accessor,
    second: accessor,
    millisecond: accessor,
    microsecond: accessor,
    nanosecond: accessor,
    add: fn,
    subtract: fn,
    with: fn,
    until: fn,
    since: fn,
    round: fn,
    equals: fn,
    toLocaleString: fn,
    toString: fn,
    toJSON: fn,
    valueOf: fn,
    "@@toStringTag": "string"
  },
  "%Temporal.PlainTime%": {
    "[[Proto]]": "%FunctionPrototype%",
    length: "number",
    name: "string",
    prototype: "%Temporal.PlainTimePrototype%",
    from: fn,
    compare: fn
  },
  "%Temporal.PlainDateTimePrototype%": {
    constructor: "%Temporal.PlainDateTime%",
    calendarId: accessor,
    era: accessor,
    eraYear: accessor,
    year: accessor,
    month: accessor,
    monthCode: accessor,
    day: accessor,
    hour: accessor,
    minute: accessor,
    second: accessor,
    millisecond: accessor,
    microsecond: accessor,
    nanosecond: accessor,
    dayOfWeek: accessor,
    dayOfYear: accessor,
    weekOfYear: accessor,
    yearOfWeek: accessor,
    daysInWeek: accessor,
    daysInMonth: accessor,
    daysInYear: accessor,
    monthsInYear: accessor,
    inLeapYear: accessor,
    with: fn,
    withCalendar: fn,
    withPlainTime: fn,
    add: fn,
    subtract: fn,
    until: fn,
    since: fn,
    round: fn,
    equals: fn,
    toLocaleString: fn,
    toJSON: fn,
    toString: fn,
    valueOf: fn,
    toZonedDateTime: fn,
    toPlainDate: fn,
    toPlainTime: fn,
    "@@toStringTag": "string"
  },
  "%Temporal.PlainDateTime%": {
    "[[Proto]]": "%FunctionPrototype%",
    length: "number",
    name: "string",
    prototype: "%Temporal.PlainDateTimePrototype%",
    from: fn,
    compare: fn
  },
  "%Temporal.ZonedDateTimePrototype%": {
    constructor: "%Temporal.ZonedDateTime%",
    timeZoneId: accessor,
    calendarId: accessor,
    era: accessor,
    eraYear: accessor,
    year: accessor,
    month: accessor,
    monthCode: accessor,
    day: accessor,
    hour: accessor,
    minute: accessor,
    second: accessor,
    millisecond: accessor,
    microsecond: accessor,
    nanosecond: accessor,
    epochMilliseconds: accessor,
    epochNanoseconds: accessor,
    dayOfWeek: accessor,
    dayOfYear: accessor,
    weekOfYear: accessor,
    yearOfWeek: accessor,
    hoursInDay: accessor,
    daysInWeek: accessor,
    daysInMonth: accessor,
    daysInYear: accessor,
    monthsInYear: accessor,
    inLeapYear: accessor,
    offsetNanoseconds: accessor,
    offset: accessor,
    with: fn,
    withCalendar: fn,
    withPlainTime: fn,
    withTimeZone: fn,
    add: fn,
    subtract: fn,
    until: fn,
    since: fn,
    round: fn,
    equals: fn,
    toLocaleString: fn,
    toString: fn,
    toJSON: fn,
    valueOf: fn,
    startOfDay: fn,
    getTimeZoneTransition: fn,
    toInstant: fn,
    toPlainDate: fn,
    toPlainTime: fn,
    toPlainDateTime: fn,
    "@@toStringTag": "string"
  },
  "%Temporal.ZonedDateTime%": {
    "[[Proto]]": "%FunctionPrototype%",
    length: "number",
    name: "string",
    prototype: "%Temporal.ZonedDateTimePrototype%",
    from: fn,
    compare: fn
  },
  "%Temporal.DurationPrototype%": {
    constructor: "%Temporal.Duration%",
    years: accessor,
    months: accessor,
    weeks: accessor,
    days: accessor,
    hours: accessor,
    minutes: accessor,
    seconds: accessor,
    milliseconds: accessor,
    microseconds: accessor,
    nanoseconds: accessor,
    sign: accessor,
    blank: accessor,
    with: fn,
    negated: fn,
    abs: fn,
    add: fn,
    subtract: fn,
    round: fn,
    total: fn,
    toLocaleString: fn,
    toString: fn,
    toJSON: fn,
    valueOf: fn,
    "@@toStringTag": "string"
  },
  "%Temporal.Duration%": {
    "[[Proto]]": "%FunctionPrototype%",
    length: "number",
    name: "string",
    prototype: "%Temporal.DurationPrototype%",
    from: fn,
    compare: fn
  },
  "%Temporal.InstantPrototype%": {
    constructor: "%Temporal.Instant%",
    epochMilliseconds: accessor,
    epochNanoseconds: accessor,
    add: fn,
    subtract: fn,
    until: fn,
    since: fn,
    round: fn,
    equals: fn,
    toLocaleString: fn,
    toString: fn,
    toJSON: fn,
    valueOf: fn,
    toZonedDateTimeISO: fn,
    "@@toStringTag": "string"
  },
  "%Temporal.Instant%": {
    "[[Proto]]": "%FunctionPrototype%",
    length: "number",
    name: "string",
    prototype: "%Temporal.InstantPrototype%",
    from: fn,
    fromEpochMilliseconds: fn,
    fromEpochNanoseconds: fn,
    compare: fn
  },
  "%Temporal.PlainYearMonthPrototype%": {
    constructor: "%Temporal.PlainYearMonth%",
    calendarId: accessor,
    era: accessor,
    eraYear: accessor,
    year: accessor,
    month: accessor,
    monthCode: accessor,
    daysInYear: accessor,
    daysInMonth: accessor,
    monthsInYear: accessor,
    inLeapYear: accessor,
    with: fn,
    add: fn,
    subtract: fn,
    until: fn,
    since: fn,
    equals: fn,
    toLocaleString: fn,
    toString: fn,
    toJSON: fn,
    valueOf: fn,
    toPlainDate: fn,
    "@@toStringTag": "string"
  },
  "%Temporal.PlainYearMonth%": {
    "[[Proto]]": "%FunctionPrototype%",
    length: "number",
    name: "string",
    prototype: "%Temporal.PlainYearMonthPrototype%",
    from: fn,
    compare: fn
  },
  "%Temporal.PlainMonthDayPrototype%": {
    constructor: "%Temporal.PlainMonthDay%",
    calendarId: accessor,
    monthCode: accessor,
    day: accessor,
    with: fn,
    equals: fn,
    toLocaleString: fn,
    toString: fn,
    toJSON: fn,
    valueOf: fn,
    toPlainDate: fn,
    "@@toStringTag": "string"
  },
  "%Temporal.PlainMonthDay%": {
    "[[Proto]]": "%FunctionPrototype%",
    length: "number",
    name: "string",
    prototype: "%Temporal.PlainMonthDayPrototype%",
    from: fn
  },
  "%Temporal.Now%": {
    instant: fn,
    timeZoneId: fn,
    plainDateTimeISO: fn,
    zonedDateTimeISO: fn,
    plainDateISO: fn,
    plainTimeISO: fn,
    "@@toStringTag": "string"
  },
  "%InitialTemporal%": {
    Now: "%Temporal.Now%",
    PlainDate: "%Temporal.PlainDate%",
    PlainTime: "%Temporal.PlainTime%",
    PlainDateTime: "%Temporal.PlainDateTime%",
    ZonedDateTime: "%Temporal.ZonedDateTime%",
    Duration: "%Temporal.Duration%",
    Instant: "%Temporal.Instant%",
    PlainYearMonth: "%Temporal.PlainYearMonth%",
    PlainMonthDay: "%Temporal.PlainMonthDay%",
    "@@toStringTag": "string"
  },
  "%SharedTemporal%": {
    PlainDate: "%Temporal.PlainDate%",
    PlainTime: "%Temporal.PlainTime%",
    PlainDateTime: "%Temporal.PlainDateTime%",
    ZonedDateTime: "%Temporal.ZonedDateTime%",
    Duration: "%Temporal.Duration%",
    Instant: "%Temporal.Instant%",
    PlainYearMonth: "%Temporal.PlainYearMonth%",
    PlainMonthDay: "%Temporal.PlainMonthDay%",
    "@@toStringTag": "string"
  },
  // WHATWG Encoding Standard
  // https://encoding.spec.whatwg.org/
  TextEncoder: {
    // Properties of the TextEncoder Constructor
    "[[Proto]]": "%FunctionPrototype%",
    prototype: "%TextEncoderPrototype%"
  },
  "%TextEncoderPrototype%": {
    constructor: "TextEncoder",
    encode: fn,
    encodeInto: fn,
    encoding: getter,
    "@@toStringTag": "string",
    // Non-standard property used by Node.js
    "RegisteredSymbol(nodejs.util.inspect.custom)": false
  },
  TextDecoder: {
    // Properties of the TextDecoder Constructor
    "[[Proto]]": "%FunctionPrototype%",
    prototype: "%TextDecoderPrototype%"
  },
  "%TextDecoderPrototype%": {
    constructor: "TextDecoder",
    decode: fn,
    encoding: getter,
    fatal: getter,
    ignoreBOM: getter,
    "@@toStringTag": "string",
    // Non-standard property used by Node.js
    "RegisteredSymbol(nodejs.util.inspect.custom)": false
  },
  // Appendix B
  // Annex B: Additional Properties of the Global Object
  escape: fn,
  unescape: fn,
  // Proposed
  "%UniqueCompartment%": {
    "[[Proto]]": "%FunctionPrototype%",
    prototype: "%CompartmentPrototype%",
    toString: fn
  },
  "%InertCompartment%": {
    "[[Proto]]": "%FunctionPrototype%",
    prototype: "%CompartmentPrototype%",
    toString: fn
  },
  "%CompartmentPrototype%": {
    constructor: "%InertCompartment%",
    evaluate: fn,
    globalThis: getter,
    name: getter,
    import: asyncFn,
    load: asyncFn,
    importNow: fn,
    module: fn,
    __noNamespaceBox__: getter,
    "@@toStringTag": "string"
  },
  lockdown: fn,
  harden: { ...fn, isFake: "boolean" },
  "%InitialGetStackString%": fn
};

// node_modules/ses/src/intrinsics.js
var isFunction = (obj) => typeof obj === "function";
function initProperty(obj, name, desc) {
  if (hasOwn(obj, name)) {
    const preDesc = getOwnPropertyDescriptor(obj, name);
    if (!preDesc || !is(preDesc.value, desc.value) || preDesc.get !== desc.get || preDesc.set !== desc.set || preDesc.writable !== desc.writable || preDesc.enumerable !== desc.enumerable || preDesc.configurable !== desc.configurable) {
      throw TypeError2(`Conflicting definitions of ${name}`);
    }
  }
  defineProperty(obj, name, desc);
}
function initProperties(obj, descs) {
  for (const [name, desc] of entries(descs)) {
    initProperty(obj, name, desc);
  }
}
function sampleGlobals(globalObject, newPropertyNames) {
  const newIntrinsics = { __proto__: null };
  for (const [globalName, intrinsicName] of entries(newPropertyNames)) {
    if (hasOwn(globalObject, globalName)) {
      newIntrinsics[intrinsicName] = globalObject[globalName];
    }
  }
  return newIntrinsics;
}
var makeIntrinsicsCollector = (reporter) => {
  const intrinsics = create(null);
  let pseudoNatives;
  const addIntrinsics = (newIntrinsics) => {
    initProperties(intrinsics, getOwnPropertyDescriptors(newIntrinsics));
  };
  freeze(addIntrinsics);
  const completePrototypes = () => {
    for (const [name, intrinsic] of entries(intrinsics)) {
      if (isPrimitive(intrinsic)) {
        continue;
      }
      if (!hasOwn(intrinsic, "prototype")) {
        continue;
      }
      const permit = permitted[name];
      if (typeof permit !== "object") {
        throw TypeError2(`Expected permit object at permits.${name}`);
      }
      const namePrototype = permit.prototype;
      if (!namePrototype) {
        cauterizeProperty(
          intrinsic,
          "prototype",
          false,
          `${name}.prototype`,
          reporter
        );
        continue;
      }
      if (typeof namePrototype !== "string" || !hasOwn(permitted, namePrototype)) {
        throw TypeError2(`Unrecognized ${name}.prototype permits entry`);
      }
      const intrinsicPrototype = intrinsic.prototype;
      if (hasOwn(intrinsics, namePrototype)) {
        if (intrinsics[namePrototype] !== intrinsicPrototype) {
          throw TypeError2(`Conflicting bindings of ${namePrototype}`);
        }
        continue;
      }
      intrinsics[namePrototype] = intrinsicPrototype;
    }
  };
  freeze(completePrototypes);
  const finalIntrinsics = () => {
    freeze(intrinsics);
    pseudoNatives = new WeakSet2(arrayFilter(values(intrinsics), isFunction));
    return intrinsics;
  };
  freeze(finalIntrinsics);
  const isPseudoNative = (obj) => {
    if (!pseudoNatives) {
      throw TypeError2(
        "isPseudoNative can only be called after finalIntrinsics"
      );
    }
    return weaksetHas(pseudoNatives, obj);
  };
  freeze(isPseudoNative);
  const intrinsicsCollector = {
    addIntrinsics,
    completePrototypes,
    finalIntrinsics,
    isPseudoNative
  };
  freeze(intrinsicsCollector);
  addIntrinsics(constantProperties);
  addIntrinsics(sampleGlobals(universalThis, universalPropertyNames));
  return intrinsicsCollector;
};
var getGlobalIntrinsics = (globalObject, reporter) => {
  const { addIntrinsics, finalIntrinsics } = makeIntrinsicsCollector(reporter);
  addIntrinsics(sampleGlobals(globalObject, sharedGlobalPropertyNames));
  return finalIntrinsics();
};

// node_modules/ses/src/permits-intrinsics.js
function removeUnpermittedIntrinsics(intrinsics, markVirtualizedNativeFunction3, reporter) {
  const primitives = ["undefined", "boolean", "number", "string", "symbol"];
  const wellKnownSymbolNames3 = new Map2(
    Symbol2 ? arrayMap(
      arrayFilter(
        entries(permitted["%SharedSymbol%"]),
        ([name, permit]) => permit === "symbol" && typeof Symbol2[name] === "symbol"
      ),
      ([name]) => [Symbol2[name], `@@${name}`]
    ) : []
  );
  function asStringPropertyName(path, prop) {
    if (typeof prop === "string") {
      return prop;
    }
    const wellKnownSymbol = mapGet(wellKnownSymbolNames3, prop);
    if (typeof prop === "symbol") {
      if (wellKnownSymbol) {
        return wellKnownSymbol;
      } else {
        const registeredKey = symbolKeyFor(prop);
        if (registeredKey !== void 0) {
          return `RegisteredSymbol(${registeredKey})`;
        } else {
          return `Unique${String2(prop)}`;
        }
      }
    }
    throw TypeError2(`Unexpected property name type ${path} ${prop}`);
  }
  function visitPrototype(path, obj, protoName) {
    if (isPrimitive(obj)) {
      throw TypeError2(`Object expected: ${path}, ${String2(obj)}, ${protoName}`);
    }
    const proto = getPrototypeOf(obj);
    if (proto === null && protoName === null) {
      return;
    }
    if (protoName !== void 0 && typeof protoName !== "string") {
      throw TypeError2(`Malformed permit ${path}.__proto__`);
    }
    if (proto === intrinsics[protoName || "%ObjectPrototype%"]) {
      return;
    }
    throw TypeError2(
      `Unexpected [[Prototype]] at ${path}.__proto__ (expected ${protoName || "%ObjectPrototype%"})`
    );
  }
  function isAllowedPropertyValue(path, value, prop, permit) {
    if (typeof permit === "object") {
      visitProperties(path, value, permit);
      return true;
    }
    if (permit === false) {
      return false;
    }
    if (typeof permit === "string") {
      if (arrayIncludes(primitives, permit)) {
        if (prop === "prototype" || prop === "constructor") {
          throw new TypeError2(`At ${path} expected intrinsic, not ${permit}`);
        }
        if (typeof value !== permit) {
          throw TypeError2(`At ${path} expected ${permit} not ${typeof value}`);
        }
        return true;
      }
      if (hasOwn(intrinsics, permit)) {
        if (value !== intrinsics[permit]) {
          throw TypeError2(`Does not match permit for ${path}`);
        }
        return true;
      }
    }
    throw TypeError2(
      `Unexpected property ${prop} with permit ${permit} at ${path}`
    );
  }
  function isAllowedProperty(path, obj, prop, permit) {
    const desc = getOwnPropertyDescriptor(obj, prop);
    if (!desc) {
      throw TypeError2(`Property ${prop} not found at ${path}`);
    }
    if (hasOwn(desc, "value")) {
      if (isAccessorPermit(permit)) {
        throw TypeError2(`Accessor expected at ${path}`);
      }
      return isAllowedPropertyValue(path, desc.value, prop, permit);
    }
    if (!isAccessorPermit(permit)) {
      throw TypeError2(`Accessor not expected at ${path}`);
    }
    return isAllowedPropertyValue(`${path}<get>`, desc.get, prop, permit.get) && isAllowedPropertyValue(`${path}<set>`, desc.set, prop, permit.set);
  }
  function getSubPermit(obj, permit, prop) {
    const permitProp = prop === "__proto__" ? "--proto--" : prop;
    if (hasOwn(permit, permitProp)) {
      return permit[permitProp];
    }
    if (typeof obj === "function") {
      if (hasOwn(FunctionInstance, permitProp)) {
        return FunctionInstance[permitProp];
      }
    }
    return void 0;
  }
  function visitProperties(path, obj, permit) {
    if (obj === void 0 || obj === null) {
      return;
    }
    const protoName = permit["[[Proto]]"];
    visitPrototype(path, obj, protoName);
    if (typeof obj === "function") {
      markVirtualizedNativeFunction3(obj);
    }
    for (const prop of ownKeys(obj)) {
      const propString = asStringPropertyName(path, prop);
      const subPath = `${path}.${propString}`;
      const subPermit = getSubPermit(obj, permit, propString);
      if (!subPermit || !isAllowedProperty(subPath, obj, prop, subPermit)) {
        cauterizeProperty(obj, prop, subPermit === false, subPath, reporter);
      }
    }
  }
  visitProperties("intrinsics", intrinsics, permitted);
}

// node_modules/ses/src/tame-function-constructors.js
function tameFunctionConstructors() {
  try {
    FERAL_FUNCTION.prototype.constructor("return 1");
  } catch (_err) {
    return freeze({});
  }
  const newIntrinsics = {};
  function repairFunction(name, intrinsicName, declaration) {
    let FunctionInstance2;
    try {
      FunctionInstance2 = (0, eval)(declaration);
    } catch (e) {
      if (e instanceof SyntaxError2) {
        return;
      }
      throw e;
    }
    const FunctionPrototype = getPrototypeOf(FunctionInstance2);
    const InertConstructor = function() {
      throw TypeError2(
        "Function.prototype.constructor is not a valid constructor."
      );
    };
    defineProperties(InertConstructor, {
      prototype: { value: FunctionPrototype },
      name: {
        value: name,
        writable: false,
        enumerable: false,
        configurable: true
      }
    });
    defineProperties(FunctionPrototype, {
      constructor: { value: InertConstructor }
    });
    if (InertConstructor !== FERAL_FUNCTION.prototype.constructor) {
      setPrototypeOf(InertConstructor, FERAL_FUNCTION.prototype.constructor);
    }
    newIntrinsics[intrinsicName] = InertConstructor;
  }
  repairFunction("Function", "%InertFunction%", "(function(){})");
  repairFunction(
    "GeneratorFunction",
    "%InertGeneratorFunction%",
    "(function*(){})"
  );
  repairFunction(
    "AsyncFunction",
    "%InertAsyncFunction%",
    "(async function(){})"
  );
  if (AsyncGeneratorFunctionInstance !== void 0) {
    repairFunction(
      "AsyncGeneratorFunction",
      "%InertAsyncGeneratorFunction%",
      "(async function*(){})"
    );
  }
  return newIntrinsics;
}

// node_modules/ses/src/tame-date-constructor.js
function tameDateConstructor() {
  const OriginalDate = Date2;
  const DatePrototype = OriginalDate.prototype;
  const tamedMethods3 = {
    /**
     * `%SharedDate%.now()` throw a `TypeError` starting with "secure mode".
     * See https://github.com/endojs/endo/issues/910#issuecomment-1581855420
     */
    now() {
      throw TypeError2("secure mode Calling %SharedDate%.now() throws");
    }
  };
  const makeDateConstructor = ({ powers = "none" } = {}) => {
    let ResultDate;
    if (powers === "original") {
      ResultDate = function Date3(...rest) {
        if (new.target === void 0) {
          return apply(OriginalDate, void 0, rest);
        }
        return construct(OriginalDate, rest, new.target);
      };
    } else {
      ResultDate = function Date3(...rest) {
        if (new.target === void 0) {
          throw TypeError2(
            "secure mode Calling %SharedDate% constructor as a function throws"
          );
        }
        if (rest.length === 0) {
          throw TypeError2(
            "secure mode Calling new %SharedDate%() with no arguments throws"
          );
        }
        return construct(OriginalDate, rest, new.target);
      };
    }
    defineProperties(ResultDate, {
      length: { value: 7 },
      prototype: {
        value: DatePrototype,
        writable: false,
        enumerable: false,
        configurable: false
      },
      parse: {
        value: OriginalDate.parse,
        writable: true,
        enumerable: false,
        configurable: true
      },
      UTC: {
        value: OriginalDate.UTC,
        writable: true,
        enumerable: false,
        configurable: true
      }
    });
    return ResultDate;
  };
  const InitialDate = makeDateConstructor({ powers: "original" });
  const SharedDate = makeDateConstructor({ powers: "none" });
  defineProperties(InitialDate, {
    now: {
      value: OriginalDate.now,
      writable: true,
      enumerable: false,
      configurable: true
    }
  });
  defineProperties(SharedDate, {
    now: {
      value: tamedMethods3.now,
      writable: true,
      enumerable: false,
      configurable: true
    }
  });
  defineProperties(DatePrototype, {
    constructor: { value: SharedDate }
  });
  return {
    "%InitialDate%": InitialDate,
    "%SharedDate%": SharedDate
  };
}

// node_modules/ses/src/tame-math-object.js
function tameMathObject() {
  const originalMath = Math2;
  const initialMath = originalMath;
  const { random: _, ...otherDescriptors } = getOwnPropertyDescriptors(originalMath);
  const tamedMethods3 = {
    /**
     * `%SharedMath%.random()` throws a TypeError starting with "secure mode".
     * See https://github.com/endojs/endo/issues/910#issuecomment-1581855420
     */
    random() {
      throw TypeError2("secure mode %SharedMath%.random() throws");
    }
  };
  const sharedMath = create(objectPrototype, {
    ...otherDescriptors,
    random: {
      value: tamedMethods3.random,
      writable: true,
      enumerable: false,
      configurable: true
    }
  });
  return {
    "%InitialMath%": initialMath,
    "%SharedMath%": sharedMath
  };
}

// node_modules/ses/src/tame-temporal-object.js
var tameTemporalObject = () => {
  if (Temporal === void 0) {
    return {};
  }
  if (typeof Temporal !== "object") {
    throw new TypeError2(`unexpected typeof Temporal: ${typeof Temporal}`);
  }
  if (getPrototypeOf(Temporal) !== objectPrototype) {
    throw new TypeError2(
      `unexpected Temporal __proto__: ${getPrototypeOf(Temporal)}`
    );
  }
  const initialTemporal = Temporal;
  const { Now: _, ...otherDescriptors } = getOwnPropertyDescriptors(initialTemporal);
  const sharedTemporal = create(objectPrototype, otherDescriptors);
  const initialTemporalPermit = permitted["%InitialTemporal%"];
  const intrinsicEntries = [];
  for (const topName of ownKeys(Temporal)) {
    const topPermitName = initialTemporalPermit[topName];
    const topPermit = permitted[topPermitName];
    if (typeof topPermit === "object") {
      const topVal = initialTemporal[topName];
      arrayPush(intrinsicEntries, [topPermitName, topVal]);
    }
  }
  const result = {
    ...fromEntries(intrinsicEntries),
    "%InitialTemporal%": initialTemporal,
    "%SharedTemporal%": sharedTemporal
  };
  return result;
};
freeze(tameTemporalObject);
var tame_temporal_object_default = tameTemporalObject;

// node_modules/ses/src/tame-nan-sidechannel.js
var {
  setFloat16: FERAL_SET_FLOAT16,
  setFloat32: FERAL_SET_FLOAT32,
  setFloat64: FERAL_SET_FLOAT64,
  setUint16,
  setUint32,
  setBigUint64
} = dataViewPrototype;
var dataViewGetBuffer = uncurryThis(
  // @ts-expect-error we know it is there on all conforming platforms
  getOwnPropertyDescriptor(dataViewPrototype, "buffer").get
);
var canonicalNaN64Encoding = 0x7ff8000000000000n;
var canonicalNaN32Encoding = 2143289344;
var canonicalNaN16Encoding = 32256;
var requireDataView = (obj) => {
  dataViewGetBuffer(obj);
};
var toIndex = (v) => {
  const n = trunc(v);
  if (n === 0 || is(n, NaN)) {
    return 0;
  }
  if (n < 0 || n > MAX_SAFE_INTEGER) {
    throw RangeError2("Invalid offset");
  }
  return n;
};
var toNumber = (v) => (
  // @ts-expect-error Math.max uses the internal `ToNumber` to coerce its
  // argument, whatever it is, to a number.
  max(v)
);
var methods = {
  /**
   * @param {number} byteOffset
   * @param {number} value
   * @param {boolean} [isLittleEndian]
   */
  setFloat16(byteOffset, value, isLittleEndian = void 0) {
    requireDataView(this);
    byteOffset = toIndex(byteOffset);
    value = toNumber(value);
    if (is(value, NaN)) {
      return apply(setUint16, this, [
        byteOffset,
        canonicalNaN16Encoding,
        isLittleEndian
      ]);
    } else {
      return apply(FERAL_SET_FLOAT16, this, [
        byteOffset,
        value,
        isLittleEndian
      ]);
    }
  },
  /**
   * @param {number} byteOffset
   * @param {number} value
   * @param {boolean} [isLittleEndian]
   */
  setFloat32(byteOffset, value, isLittleEndian = void 0) {
    requireDataView(this);
    byteOffset = toIndex(byteOffset);
    value = toNumber(value);
    if (is(value, NaN)) {
      return apply(setUint32, this, [
        byteOffset,
        canonicalNaN32Encoding,
        isLittleEndian
      ]);
    } else {
      return apply(FERAL_SET_FLOAT32, this, [
        byteOffset,
        value,
        isLittleEndian
      ]);
    }
  },
  /**
   * @param {number} byteOffset
   * @param {number} value
   * @param {boolean} [isLittleEndian]
   */
  setFloat64(byteOffset, value, isLittleEndian = void 0) {
    requireDataView(this);
    byteOffset = toIndex(byteOffset);
    value = toNumber(value);
    if (is(value, NaN)) {
      return apply(setBigUint64, this, [
        byteOffset,
        canonicalNaN64Encoding,
        isLittleEndian
      ]);
    } else {
      return apply(FERAL_SET_FLOAT64, this, [
        byteOffset,
        value,
        isLittleEndian
      ]);
    }
  }
};
var tameNaNSideChannel = () => {
  for (const [name, method] of entries(methods)) {
    if (hasOwn(dataViewPrototype, name)) {
      defineProperty(dataViewPrototype, name, {
        // Since we're redefining properties that already exist, by omitting the
        // other descriptor attributes here, they are unchanged.
        value: method
      });
    }
  }
};

// node_modules/ses/src/tame-regexp-constructor.js
function tameRegExpConstructor(regExpTaming = "safe") {
  const RegExpPrototype = FERAL_REG_EXP.prototype;
  const makeRegExpConstructor = (_ = {}) => {
    const ResultRegExp = function RegExp2(...rest) {
      if (new.target === void 0) {
        return FERAL_REG_EXP(...rest);
      }
      return construct(FERAL_REG_EXP, rest, new.target);
    };
    defineProperties(ResultRegExp, {
      length: { value: 2 },
      prototype: {
        value: RegExpPrototype,
        writable: false,
        enumerable: false,
        configurable: false
      }
    });
    if (speciesSymbol) {
      const speciesDesc = getOwnPropertyDescriptor(
        FERAL_REG_EXP,
        speciesSymbol
      );
      if (!speciesDesc) {
        throw TypeError2("no RegExp[Symbol.species] descriptor");
      }
      defineProperties(ResultRegExp, {
        [speciesSymbol]: speciesDesc
      });
    }
    return ResultRegExp;
  };
  const InitialRegExp = makeRegExpConstructor();
  const SharedRegExp = makeRegExpConstructor();
  if (regExpTaming !== "unsafe") {
    delete RegExpPrototype.compile;
  }
  defineProperties(RegExpPrototype, {
    constructor: { value: SharedRegExp }
  });
  return {
    "%InitialRegExp%": InitialRegExp,
    "%SharedRegExp%": SharedRegExp
  };
}

// node_modules/ses/src/tame-url-constructor.js
function tameUrlConstructor(urlBlobTaming = "retain") {
  const OriginalURL = universalThis.URL;
  if (typeof OriginalURL !== "function") {
    return {};
  }
  const URLPrototype = OriginalURL.prototype;
  const SharedURL = function URL2(...rest) {
    if (new.target === void 0) {
      throw TypeError2(
        "secure mode Calling %SharedURL% constructor as a function throws"
      );
    }
    return construct(OriginalURL, rest, new.target);
  };
  defineProperties(SharedURL, {
    length: { value: OriginalURL.length },
    prototype: {
      value: URLPrototype,
      writable: false,
      enumerable: false,
      configurable: false
    }
  });
  if (typeof OriginalURL.parse === "function") {
    defineProperties(SharedURL, {
      parse: {
        value: OriginalURL.parse,
        writable: true,
        enumerable: false,
        configurable: true
      }
    });
  }
  if (typeof OriginalURL.canParse === "function") {
    defineProperties(SharedURL, {
      canParse: {
        value: OriginalURL.canParse,
        writable: true,
        enumerable: false,
        configurable: true
      }
    });
  }
  defineProperties(URLPrototype, {
    constructor: { value: SharedURL }
  });
  const InitialURL = urlBlobTaming === "remove" ? SharedURL : OriginalURL;
  return {
    "%InitialURL%": InitialURL,
    "%SharedURL%": SharedURL
  };
}

// node_modules/ses/src/enablements.js
var minEnablements = {
  "%ObjectPrototype%": {
    toString: true
  },
  "%FunctionPrototype%": {
    toString: true
    // set by "rollup"
  },
  "%ErrorPrototype%": {
    name: true
    // set by "precond", "ava", "node-fetch"
  },
  "%IteratorPrototype%": {
    toString: true,
    // https://github.com/tc39/proposal-iterator-helpers
    constructor: true,
    // https://github.com/tc39/proposal-iterator-helpers
    [toStringTagSymbol]: true
  }
};
var moderateEnablements = {
  ...minEnablements,
  "%ObjectPrototype%": {
    ...minEnablements["%ObjectPrototype%"],
    valueOf: true
  },
  // Function.prototype has no 'prototype' property to enable.
  // Function instances have their own 'name' and 'length' properties
  // which are configurable and non-writable. Thus, they are already
  // non-assignable anyway.
  "%FunctionPrototype%": {
    ...minEnablements["%FunctionPrototype%"],
    constructor: true,
    // set by "regenerator-runtime"
    bind: true
    // set by "underscore", "express"
  },
  "%ErrorPrototype%": {
    ...minEnablements["%ErrorPrototype%"],
    constructor: true,
    // set by "fast-json-patch", "node-fetch"
    message: true,
    toString: true
    // set by "bluebird"
  },
  "%IteratorPrototype%": {
    ...minEnablements["%IteratorPrototype%"],
    [iteratorSymbol]: true
    // is sometimes used in custom iterators and generators implementations eg. @rive-app/canvas
  },
  "%ArrayPrototype%": {
    toString: true,
    push: true,
    // set by "Google Analytics"
    concat: true,
    // set by mobx generated code (old TS compiler?)
    [iteratorSymbol]: true
    // set by mobx generated code (old TS compiler?)
  },
  "%TypeErrorPrototype%": {
    constructor: true,
    // set by "readable-stream"
    message: true,
    // set by "tape"
    name: true
    // set by "readable-stream", "node 14"
  },
  "%SyntaxErrorPrototype%": {
    message: true,
    // to match TypeErrorPrototype.message
    name: true
    // set by "node 14"
  },
  "%RangeErrorPrototype%": {
    message: true,
    // to match TypeErrorPrototype.message
    name: true
    // set by "node 14"
  },
  "%URIErrorPrototype%": {
    message: true,
    // to match TypeErrorPrototype.message
    name: true
    // set by "node 14"
  },
  "%EvalErrorPrototype%": {
    message: true,
    // to match TypeErrorPrototype.message
    name: true
    // set by "node 14"
  },
  "%ReferenceErrorPrototype%": {
    message: true,
    // to match TypeErrorPrototype.message
    name: true
    // set by "node 14"
  },
  // https://github.com/endojs/endo/issues/550
  "%AggregateErrorPrototype%": {
    message: true,
    // to match TypeErrorPrototype.message
    name: true
    // set by "node 14"?
  },
  "%PromisePrototype%": {
    constructor: true
    // set by "core-js"
  },
  "%TypedArrayPrototype%": "*",
  // set by https://github.com/feross/buffer
  "%Generator%": {
    constructor: true,
    name: true,
    toString: true
  }
};
var severeEnablements = {
  ...moderateEnablements,
  /**
   * Rollup (as used at least by vega) and webpack
   * (as used at least by regenerator) both turn exports into assignments
   * to a big `exports` object that inherits directly from
   * `Object.prototype`. Some of the exported names we've seen include
   * `hasOwnProperty`, `constructor`, and `toString`. But the strategy used
   * by rollup and webpack potentionally turns any exported name
   * into an assignment rejected by the override mistake. That's why
   * the `severe` enablements takes the extreme step of enabling
   * everything on `Object.prototype`.
   *
   * In addition, code doing inheritance manually will often override
   * the `constructor` property on the new prototype by assignment. We've
   * seen this several times.
   *
   * The cost of enabling all these is that they create a miserable debugging
   * experience specifically on Node.
   * https://github.com/Agoric/agoric-sdk/issues/2324
   * explains how it confused the Node console.
   *
   * (TODO Reexamine the vscode situation. I think it may have improved
   * since the following paragraph was written.)
   *
   * The vscode debugger's object inspector shows the own data properties of
   * an object, which is typically what you want, but also shows both getter
   * and setter for every accessor property whether inherited or own.
   * With the `'*'` setting here, all the properties inherited from
   * `Object.prototype` are accessors, creating an unusable display as seen
   * at As explained at
   * https://github.com/endojs/endo/blob/master/packages/ses/docs/lockdown.md#overridetaming-options
   * Open the triangles at the bottom of that section.
   */
  "%ObjectPrototype%": "*",
  /**
   * The widely used Buffer defined at https://github.com/feross/buffer
   * on initialization, manually creates the equivalent of a subclass of
   * `TypedArray`, which it then initializes by assignment. These assignments
   * include enough of the `TypeArray` methods that here, the `severe`
   * enablements just enable them all.
   */
  "%TypedArrayPrototype%": "*",
  /**
   * Needed to work with Immer before https://github.com/immerjs/immer/pull/914
   * is accepted.
   */
  "%MapPrototype%": "*",
  /**
   * Needed to work with Immer before https://github.com/immerjs/immer/pull/914
   * is accepted.
   */
  "%SetPrototype%": "*"
};

// node_modules/ses/src/enable-property-overrides.js
function enablePropertyOverrides(intrinsics, overrideTaming, { warn: warn2 }, overrideDebug = []) {
  const debugProperties = new Set2(overrideDebug);
  function enable(path, obj, prop, desc) {
    if ("value" in desc && desc.configurable) {
      const { value } = desc;
      const isDebug = setHas(debugProperties, prop);
      const { get: getter2, set: setter } = getOwnPropertyDescriptor(
        {
          get [prop]() {
            return value;
          },
          set [prop](newValue) {
            if (obj === this) {
              throw TypeError2(
                `Cannot assign to read only property '${String2(
                  prop
                )}' of '${path}'`
              );
            }
            if (hasOwn(this, prop)) {
              this[prop] = newValue;
            } else {
              if (isDebug) {
                warn2(TypeError2(`Override property ${prop}`));
              }
              defineProperty(this, prop, {
                value: newValue,
                writable: true,
                enumerable: true,
                configurable: true
              });
            }
          }
        },
        prop
      );
      defineProperty(getter2, "originalValue", {
        value,
        writable: false,
        enumerable: false,
        configurable: false
      });
      defineProperty(obj, prop, {
        get: getter2,
        set: setter,
        enumerable: desc.enumerable,
        configurable: desc.configurable
      });
    }
  }
  function enableProperty(path, obj, prop) {
    const desc = getOwnPropertyDescriptor(obj, prop);
    if (!desc) {
      return;
    }
    enable(path, obj, prop, desc);
  }
  function enableAllProperties(path, obj) {
    const descs = getOwnPropertyDescriptors(obj);
    if (!descs) {
      return;
    }
    arrayForEach(ownKeys(descs), (prop) => enable(path, obj, prop, descs[prop]));
  }
  function enableProperties(path, obj, plan2) {
    for (const prop of ownKeys(plan2)) {
      const desc = getOwnPropertyDescriptor(obj, prop);
      if (!desc || desc.get || desc.set) {
        continue;
      }
      const subPath = `${path}.${String2(prop)}`;
      const subPlan = plan2[prop];
      if (subPlan === true) {
        enableProperty(subPath, obj, prop);
      } else if (subPlan === "*") {
        enableAllProperties(subPath, desc.value);
      } else if (!isPrimitive(subPlan)) {
        enableProperties(subPath, desc.value, subPlan);
      } else {
        throw TypeError2(`Unexpected override enablement plan ${subPath}`);
      }
    }
  }
  let plan;
  switch (overrideTaming) {
    case "min": {
      plan = minEnablements;
      break;
    }
    case "moderate": {
      plan = moderateEnablements;
      break;
    }
    case "severe": {
      plan = severeEnablements;
      break;
    }
    default: {
      throw TypeError2(`unrecognized overrideTaming ${overrideTaming}`);
    }
  }
  enableProperties("root", intrinsics, plan);
}

// node_modules/ses/src/tame-locale-methods.js
var { Fail: Fail2, quote: q2 } = assert2;
var localePattern = freezeRegexp(/^(\w*[a-z])Locale([A-Z]\w*)$/);
var tamedMethods = {
  // See https://tc39.es/ecma262/#sec-string.prototype.localecompare
  localeCompare(arg) {
    if (this === null || this === void 0) {
      throw TypeError2(
        'Cannot localeCompare with null or undefined "this" value'
      );
    }
    const s = `${this}`;
    const that = `${arg}`;
    if (s < that) {
      return -1;
    }
    if (s > that) {
      return 1;
    }
    s === that || Fail2`expected ${q2(s)} and ${q2(that)} to compare`;
    return 0;
  },
  toString() {
    return `${this}`;
  }
};
var nonLocaleCompare = tamedMethods.localeCompare;
var numberToString = tamedMethods.toString;
function tameLocaleMethods(intrinsics, localeTaming = "safe") {
  if (localeTaming === "unsafe") {
    return;
  }
  defineProperty(String2.prototype, "localeCompare", {
    value: nonLocaleCompare
  });
  for (const intrinsicName of getOwnPropertyNames(intrinsics)) {
    const intrinsic = intrinsics[intrinsicName];
    if (!isPrimitive(intrinsic)) {
      for (const methodName of getOwnPropertyNames(intrinsic)) {
        const match = regexpExec(localePattern, methodName);
        if (match) {
          typeof intrinsic[methodName] === "function" || Fail2`expected ${q2(methodName)} to be a function`;
          const nonLocaleMethodName = `${match[1]}${match[2]}`;
          const method = intrinsic[nonLocaleMethodName];
          typeof method === "function" || Fail2`function ${q2(nonLocaleMethodName)} not found`;
          defineProperty(intrinsic, methodName, { value: method });
        }
      }
    }
  }
  defineProperty(Number2.prototype, "toLocaleString", {
    value: numberToString
  });
}

// node_modules/ses/src/make-eval-function.js
var makeEvalFunction = (evaluator) => {
  const newEval = {
    eval(source) {
      if (typeof source !== "string") {
        return source;
      }
      return evaluator(source);
    }
  }.eval;
  return newEval;
};

// node_modules/ses/src/make-function-constructor.js
var { Fail: Fail3 } = assert2;
var makeFunctionConstructor = (evaluator) => {
  const newFunction = function Function2(_body) {
    const bodyText = `${arrayPop(arguments) || ""}`;
    const parameters = `${arrayJoin(arguments, ",")}`;
    new FERAL_FUNCTION(parameters, "");
    new FERAL_FUNCTION(bodyText);
    const src = `(function anonymous(${parameters}
) {
${bodyText}
})`;
    return evaluator(src);
  };
  defineProperties(newFunction, {
    // Ensure that any function created in any evaluator in a realm is an
    // instance of Function in any evaluator of the same realm.
    prototype: {
      value: FERAL_FUNCTION.prototype,
      writable: false,
      enumerable: false,
      configurable: false
    }
  });
  getPrototypeOf(FERAL_FUNCTION) === FERAL_FUNCTION.prototype || Fail3`Function prototype is the same accross compartments`;
  getPrototypeOf(newFunction) === FERAL_FUNCTION.prototype || Fail3`Function constructor prototype is the same across compartments`;
  return newFunction;
};

// node_modules/ses/src/global-object.js
var setGlobalObjectSymbolUnscopables = (globalObject) => {
  defineProperty(
    globalObject,
    unscopablesSymbol,
    freeze(
      assign(create(null), {
        set: freeze(() => {
          throw TypeError2(
            `Cannot set Symbol.unscopables of a Compartment's globalThis`
          );
        }),
        enumerable: false,
        configurable: false
      })
    )
  );
};
var setGlobalObjectConstantProperties = (globalObject) => {
  for (const [name, constant] of entries(constantProperties)) {
    defineProperty(globalObject, name, {
      value: constant,
      writable: false,
      enumerable: false,
      configurable: false
    });
  }
};
var setGlobalObjectMutableProperties = (globalObject, {
  intrinsics,
  newGlobalPropertyNames,
  makeCompartmentConstructor: makeCompartmentConstructor2,
  markVirtualizedNativeFunction: markVirtualizedNativeFunction3,
  parentCompartment
}) => {
  for (const [name, intrinsicName] of entries(universalPropertyNames)) {
    if (hasOwn(intrinsics, intrinsicName)) {
      defineProperty(globalObject, name, {
        value: intrinsics[intrinsicName],
        writable: true,
        enumerable: false,
        configurable: true
      });
    }
  }
  for (const [name, intrinsicName] of entries(newGlobalPropertyNames)) {
    if (hasOwn(intrinsics, intrinsicName)) {
      defineProperty(globalObject, name, {
        value: intrinsics[intrinsicName],
        writable: true,
        enumerable: false,
        configurable: true
      });
    }
  }
  const perCompartmentGlobals = {
    globalThis: globalObject
  };
  perCompartmentGlobals.Compartment = freeze(
    makeCompartmentConstructor2(
      makeCompartmentConstructor2,
      intrinsics,
      markVirtualizedNativeFunction3,
      {
        parentCompartment,
        enforceNew: true
      }
    )
  );
  for (const [name, value] of entries(perCompartmentGlobals)) {
    defineProperty(globalObject, name, {
      value,
      writable: true,
      enumerable: false,
      configurable: true
    });
    if (typeof value === "function") {
      markVirtualizedNativeFunction3(value);
    }
  }
};
var setGlobalObjectEvaluators = (globalObject, evaluator, markVirtualizedNativeFunction3) => {
  {
    const f = freeze(makeEvalFunction(evaluator));
    markVirtualizedNativeFunction3(f);
    defineProperty(globalObject, "eval", {
      value: f,
      writable: true,
      enumerable: false,
      configurable: true
    });
  }
  {
    const f = freeze(makeFunctionConstructor(evaluator));
    markVirtualizedNativeFunction3(f);
    defineProperty(globalObject, "Function", {
      value: f,
      writable: true,
      enumerable: false,
      configurable: true
    });
  }
};

// node_modules/ses/src/strict-scope-terminator.js
var { Fail: Fail4, quote: q3 } = assert2;
var objTarget = freeze({ __proto__: null });
var alwaysThrowHandler = new Proxy2(
  objTarget,
  freeze({
    get(_shadow, prop) {
      Fail4`Please report unexpected scope handler trap: ${q3(String2(prop))}`;
    }
  })
);
var scopeProxyHandlerProperties = {
  get(_shadow, _prop) {
    return void 0;
  },
  set(_shadow, prop, _value) {
    throw ReferenceError2(`${String2(prop)} is not defined`);
  },
  has(_shadow, prop) {
    return true;
  },
  // note: this is likely a bug of safari
  // https://bugs.webkit.org/show_bug.cgi?id=195534
  getPrototypeOf(_shadow) {
    return null;
  },
  // See https://github.com/endojs/endo/issues/1510
  // TODO: report as bug to v8 or Chrome, and record issue link here.
  getOwnPropertyDescriptor(_shadow, prop) {
    const quotedProp = q3(String2(prop));
    console.warn(
      `getOwnPropertyDescriptor trap on scopeTerminatorHandler for ${quotedProp}`,
      TypeError2().stack
    );
    return void 0;
  },
  // See https://github.com/endojs/endo/issues/1490
  // TODO Report bug to JSC or Safari
  ownKeys(_shadow) {
    return [];
  }
};
var strictScopeTerminatorHandler = freeze(
  create(
    alwaysThrowHandler,
    getOwnPropertyDescriptors(scopeProxyHandlerProperties)
  )
);
var strictScopeTerminator = new Proxy2(
  objTarget,
  strictScopeTerminatorHandler
);

// node_modules/ses/src/sloppy-globals-scope-terminator.js
var objTarget2 = freeze({ __proto__: null });
var createSloppyGlobalsScopeTerminator = (globalObject) => {
  const scopeProxyHandlerProperties2 = {
    // inherit scopeTerminator behavior
    ...strictScopeTerminatorHandler,
    // Redirect set properties to the globalObject.
    set(_shadow, prop, value) {
      return reflectSet(globalObject, prop, value);
    },
    // Always claim to have a potential property in order to be the recipient of a set
    has(_shadow, _prop) {
      return true;
    }
  };
  const sloppyGlobalsScopeTerminatorHandler = freeze(
    create(
      alwaysThrowHandler,
      getOwnPropertyDescriptors(scopeProxyHandlerProperties2)
    )
  );
  const sloppyGlobalsScopeTerminator = new Proxy2(
    objTarget2,
    sloppyGlobalsScopeTerminatorHandler
  );
  return sloppyGlobalsScopeTerminator;
};
freeze(createSloppyGlobalsScopeTerminator);

// node_modules/ses/src/eval-scope.js
var { Fail: Fail5 } = assert2;
var makeEvalScopeKit = () => {
  const evalScope = create(null);
  const oneTimeEvalProperties = freeze({
    eval: {
      get() {
        delete evalScope.eval;
        return FERAL_EVAL;
      },
      enumerable: false,
      configurable: true
    }
  });
  const evalScopeKit = {
    evalScope,
    allowNextEvalToBeUnsafe() {
      const { revoked } = evalScopeKit;
      if (revoked !== null) {
        Fail5`a handler did not reset allowNextEvalToBeUnsafe ${revoked.err}`;
      }
      defineProperties(evalScope, oneTimeEvalProperties);
    },
    /** @type {null | { err: any }} */
    revoked: null
  };
  return evalScopeKit;
};

// node_modules/ses/src/get-source-url.js
var sourceMetaEntryRegExp = "\\s*[@#]\\s*([a-zA-Z][a-zA-Z0-9]*)\\s*=\\s*([^\\s\\*]*)";
var sourceMetaEntriesRegExp = freezeRegexp(
  new FERAL_REG_EXP(
    `(?:\\s*//${sourceMetaEntryRegExp}|/\\*${sourceMetaEntryRegExp}\\s*\\*/)\\s*$`
  )
);
var getSourceURL = (src) => {
  let sourceURL = "<unknown>";
  while (src.length > 0) {
    const match = regexpExec(sourceMetaEntriesRegExp, src);
    if (match === null) {
      break;
    }
    src = stringSlice(src, 0, -match[0].length);
    if (match[3] === "sourceURL") {
      sourceURL = match[4];
    } else if (match[1] === "sourceURL") {
      sourceURL = match[2];
    }
  }
  return sourceURL;
};

// node_modules/ses/src/transforms.js
function getLineNumber(src, pattern) {
  const index = regexpSearch(pattern, src);
  if (index < 0) {
    return -1;
  }
  const adjustment = src[index] === "\n" ? 1 : 0;
  return stringSplit(stringSlice(src, 0, index), "\n").length + adjustment;
}
var htmlCommentPattern = sealRegexp(
  new FERAL_REG_EXP(`(?:${"<"}!--|--${">"})`, "g")
);
var rejectHtmlComments = (src) => {
  const lineNumber = getLineNumber(src, htmlCommentPattern);
  if (lineNumber < 0) {
    return src;
  }
  const name = getSourceURL(src);
  throw SyntaxError2(
    `Possible HTML comment rejected at ${name}:${lineNumber}. (SES_HTML_COMMENT_REJECTED)`
  );
};
var evadeHtmlCommentTest = (src) => {
  const replaceFn = (match) => match[0] === "<" ? "< ! --" : "-- >";
  return regexpReplace(htmlCommentPattern, src, replaceFn);
};
var importPattern = sealRegexp(
  new FERAL_REG_EXP("(^|[^.]|\\.\\.\\.)\\bimport(\\s*(?:\\(|\\.|/[/*]))", "g")
);
var sourceMetaLinePattern = freezeRegexp(
  new FERAL_REG_EXP("^//# source(?:Mapping)?URL=[^\\s*`$'\"\\\\]*$")
);
var whitespacePattern = freezeRegexp(new FERAL_REG_EXP("^\\s$"));
var lineTerminatorPattern = freezeRegexp(
  new FERAL_REG_EXP("^[\\n\\r\\u2028\\u2029]$")
);
var sourceMetaTrailerStart = (src) => {
  let end = src.length;
  while (end > 0 && regexpExec(whitespacePattern, src[end - 1]) !== null) {
    end -= 1;
  }
  let start = src.length;
  for (; ; ) {
    let lineStart = end;
    while (lineStart > 0 && regexpExec(lineTerminatorPattern, src[lineStart - 1]) === null) {
      lineStart -= 1;
    }
    if (regexpExec(sourceMetaLinePattern, stringSlice(src, lineStart, end)) === null) {
      return start;
    }
    if (lineStart === 0) {
      return 0;
    }
    start = lineStart - 1;
    end = lineStart - 1;
  }
};
var rejectImportExpressions = (src) => {
  const scanned = stringSlice(src, 0, sourceMetaTrailerStart(src));
  const lineNumber = getLineNumber(scanned, importPattern);
  if (lineNumber < 0) {
    return src;
  }
  const name = getSourceURL(src);
  throw SyntaxError2(
    `Possible import expression rejected at ${name}:${lineNumber}. (SES_IMPORT_REJECTED)`
  );
};
var evadeImportExpressionTest = (src) => {
  const replaceFn = (_, p1, p2) => `${p1}__import__${p2}`;
  return regexpReplace(importPattern, src, replaceFn);
};
var someDirectEvalPattern = freezeRegexp(
  new FERAL_REG_EXP("(^|[^.])\\beval(\\s*\\()")
);
var rejectSomeDirectEvalExpressions = (src) => {
  const lineNumber = getLineNumber(src, someDirectEvalPattern);
  if (lineNumber < 0) {
    return src;
  }
  const name = getSourceURL(src);
  throw SyntaxError2(
    `Possible direct eval expression rejected at ${name}:${lineNumber}. (SES_EVAL_REJECTED)`
  );
};
var mandatoryTransforms = (source) => {
  source = rejectHtmlComments(source);
  source = rejectImportExpressions(source);
  return source;
};
var applyTransforms = (source, transforms2) => {
  for (let i = 0, l = transforms2.length; i < l; i += 1) {
    const transform = transforms2[i];
    source = transform(source);
  }
  return source;
};
var transforms = freeze({
  rejectHtmlComments: freeze(rejectHtmlComments),
  evadeHtmlCommentTest: freeze(evadeHtmlCommentTest),
  rejectImportExpressions: freeze(rejectImportExpressions),
  evadeImportExpressionTest: freeze(evadeImportExpressionTest),
  rejectSomeDirectEvalExpressions: freeze(rejectSomeDirectEvalExpressions),
  mandatoryTransforms: freeze(mandatoryTransforms),
  applyTransforms: freeze(applyTransforms)
});

// node_modules/ses/src/scope-constants.js
var reservedNames = new Set2([
  // 11.6.2.1 Keywords
  "await",
  "break",
  "case",
  "catch",
  "class",
  "const",
  "continue",
  "debugger",
  "default",
  "delete",
  "do",
  "else",
  "export",
  "extends",
  "finally",
  "for",
  "function",
  "if",
  "import",
  "in",
  "instanceof",
  "new",
  "return",
  "super",
  "switch",
  "this",
  "throw",
  "try",
  "typeof",
  "var",
  "void",
  "while",
  "with",
  "yield",
  // Also reserved when parsing strict mode code
  "let",
  "static",
  // 11.6.2.2 Future Reserved Words
  "enum",
  // Also reserved when parsing strict mode code
  "implements",
  "package",
  "protected",
  "interface",
  "private",
  "public",
  // Reserved but not mentioned in specs
  "await",
  "null",
  "true",
  "false",
  "this",
  "arguments",
  // Reserved by us
  "eval"
]);
var identifierPattern = freezeRegexp(/^[a-zA-Z_$][\w$]*$/);
var isValidIdentifierName = (name) => !setHas(reservedNames, name) && regexpSearch(identifierPattern, name) !== -1;
function isImmutableDataProperty(obj, name) {
  const desc = getOwnPropertyDescriptor(obj, name);
  return desc && //
  // The getters will not have .writable, don't let the falsyness of
  // 'undefined' trick us: test with === false, not ! . However descriptors
  // inherit from the (potentially poisoned) global object, so we might see
  // extra properties which weren't really there. Accessor properties have
  // 'get/set/enumerable/configurable', while data properties have
  // 'value/writable/enumerable/configurable'.
  desc.configurable === false && desc.writable === false && //
  // Checks for data properties because they're the only ones we can
  // optimize (accessors are most likely non-constant). Descriptors can't
  // can't have accessors and value properties at the same time, therefore
  // this check is sufficient. Using explicit own property deal with the
  // case where Object.prototype has been poisoned.
  hasOwn(desc, "value");
}
var getScopeConstants = (globalObject, moduleLexicals = {}) => {
  const globalObjectNames = getOwnPropertyNames(globalObject);
  const moduleLexicalNames = getOwnPropertyNames(moduleLexicals);
  const moduleLexicalConstants = arrayFilter(
    moduleLexicalNames,
    (name) => isValidIdentifierName(name) && isImmutableDataProperty(moduleLexicals, name)
  );
  const globalObjectConstants = arrayFilter(
    globalObjectNames,
    (name) => (
      // Can't define a constant: it would prevent a
      // lookup on the endowments.
      !arrayIncludes(moduleLexicalNames, name) && isValidIdentifierName(name) && isImmutableDataProperty(globalObject, name)
    )
  );
  return {
    globalObjectConstants,
    moduleLexicalConstants
  };
};

// node_modules/ses/src/make-evaluate.js
function buildOptimizer(constants, name) {
  if (constants.length === 0) return "";
  return `const {${arrayJoin(constants, ",")}} = this.${name};`;
}
var makeEvaluate = (context) => {
  const { globalObjectConstants, moduleLexicalConstants } = getScopeConstants(
    context.globalObject,
    context.moduleLexicals
  );
  const globalObjectOptimizer = buildOptimizer(
    globalObjectConstants,
    "globalObject"
  );
  const moduleLexicalOptimizer = buildOptimizer(
    moduleLexicalConstants,
    "moduleLexicals"
  );
  const evaluateFactory = FERAL_FUNCTION(`
    with (this.scopeTerminator) {
      with (this.globalObject) {
        with (this.moduleLexicals) {
          with (this.evalScope) {
            ${globalObjectOptimizer}
            ${moduleLexicalOptimizer}
            return function() {
              'use strict';
              return eval(arguments[0]);
            };
          }
        }
      }
    }
  `);
  return apply(evaluateFactory, context, []);
};

// node_modules/ses/src/make-safe-evaluator.js
var { Fail: Fail6 } = assert2;
var makeSafeEvaluator = ({
  globalObject,
  moduleLexicals = {},
  globalTransforms = [],
  sloppyGlobalsMode = false
}) => {
  const scopeTerminator = sloppyGlobalsMode ? createSloppyGlobalsScopeTerminator(globalObject) : strictScopeTerminator;
  const evalScopeKit = makeEvalScopeKit();
  const { evalScope } = evalScopeKit;
  const evaluateContext = freeze({
    evalScope,
    moduleLexicals,
    globalObject,
    scopeTerminator
  });
  let evaluate;
  const provideEvaluate = () => {
    if (!evaluate) {
      evaluate = makeEvaluate(evaluateContext);
    }
  };
  const safeEvaluate = (source, options) => {
    const { localTransforms = [] } = options || {};
    provideEvaluate();
    source = applyTransforms(
      source,
      arrayFlatMap(
        [localTransforms, globalTransforms, [mandatoryTransforms]],
        identity
      )
    );
    let err;
    try {
      evalScopeKit.allowNextEvalToBeUnsafe();
      return apply(evaluate, globalObject, [source]);
    } catch (e) {
      err = e;
      throw e;
    } finally {
      const unsafeEvalWasStillExposed = "eval" in evalScope;
      delete evalScope.eval;
      if (unsafeEvalWasStillExposed) {
        evalScopeKit.revoked = { err };
        Fail6`handler did not reset allowNextEvalToBeUnsafe ${err}`;
      }
    }
  };
  return { safeEvaluate };
};

// node_modules/ses/src/tame-function-tostring.js
var nativeSuffix = ") { [native code] }";
var markVirtualizedNativeFunction;
var tameFunctionToString = () => {
  if (markVirtualizedNativeFunction === void 0) {
    const virtualizedNativeFunctions = new WeakSet2();
    const tamingMethods = {
      toString() {
        const str = functionToString(this);
        if (stringEndsWith(str, nativeSuffix) || !weaksetHas(virtualizedNativeFunctions, this)) {
          return str;
        }
        return `function ${this.name}() { [native code] }`;
      }
    };
    defineProperty(functionPrototype, "toString", {
      value: tamingMethods.toString
    });
    markVirtualizedNativeFunction = freeze(
      (func) => weaksetAdd(virtualizedNativeFunctions, func)
    );
  }
  return markVirtualizedNativeFunction;
};

// node_modules/ses/src/tame-domains.js
function tameDomains(domainTaming = "safe") {
  if (domainTaming === "unsafe") {
    return;
  }
  const globalProcess = universalThis.process || void 0;
  if (typeof globalProcess === "object") {
    const domainDescriptor = getOwnPropertyDescriptor(globalProcess, "domain");
    if (domainDescriptor !== void 0 && domainDescriptor.get !== void 0) {
      throw TypeError2(
        `SES failed to lockdown, Node.js domains have been initialized (SES_NO_DOMAINS)`
      );
    }
    defineProperty(globalProcess, "domain", {
      value: null,
      configurable: false,
      writable: false,
      enumerable: false
    });
  }
}

// node_modules/ses/src/tame-module-source.js
var tameModuleSource = () => {
  const newIntrinsics = {};
  const ModuleSource = universalThis.ModuleSource;
  if (ModuleSource !== void 0) {
    let AbstractModuleSource = function() {
    };
    newIntrinsics.ModuleSource = ModuleSource;
    const ModuleSourceProto = getPrototypeOf(ModuleSource);
    if (ModuleSourceProto === functionPrototype) {
      setPrototypeOf(ModuleSource, AbstractModuleSource);
      newIntrinsics["%AbstractModuleSource%"] = AbstractModuleSource;
      newIntrinsics["%AbstractModuleSourcePrototype%"] = AbstractModuleSource.prototype;
    } else {
      newIntrinsics["%AbstractModuleSource%"] = ModuleSourceProto;
      newIntrinsics["%AbstractModuleSourcePrototype%"] = ModuleSourceProto.prototype;
    }
    const ModuleSourcePrototype = ModuleSource.prototype;
    if (ModuleSourcePrototype !== void 0) {
      newIntrinsics["%ModuleSourcePrototype%"] = ModuleSourcePrototype;
      const ModuleSourcePrototypeProto = getPrototypeOf(ModuleSourcePrototype);
      if (ModuleSourcePrototypeProto === objectPrototype) {
        setPrototypeOf(ModuleSource.prototype, AbstractModuleSource.prototype);
      }
    }
  }
  return newIntrinsics;
};

// node_modules/ses/src/error/console.js
var defineName = (name, fn2) => defineProperty(fn2, "name", { value: name });
var consoleLevelMethods = freeze([
  ["debug", "debug"],
  // (fmt?, ...args) verbose level on Chrome
  ["log", "log"],
  // (fmt?, ...args) info level on Chrome
  ["info", "info"],
  // (fmt?, ...args)
  ["warn", "warn"],
  // (fmt?, ...args)
  ["error", "error"],
  // (fmt?, ...args)
  ["trace", "log"],
  // (fmt?, ...args)
  ["dirxml", "log"],
  // (fmt?, ...args)          but TS typed (...data)
  ["group", "log"],
  // (fmt?, ...args)           but TS typed (...label)
  ["groupCollapsed", "log"]
  // (fmt?, ...args)  but TS typed (...label)
]);
var consoleSpecialMethods = freeze([
  ["assert", "error"],
  // (value, fmt?, ...args)
  ["dir", "log"],
  // (item, options?)
  ["timeLog", "log"]
  // (label?, ...args) no fmt string
]);
var consoleOtherMethods = freeze([
  // Insensitive to whether any argument is an error. All arguments can pass
  // thru to baseConsole as is.
  ["clear", "info"],
  // (), level is not well defined
  ["count", "info"],
  // (label?)
  ["countReset", "info"],
  // (label?), level is not well defined
  ["groupEnd", "log"],
  // ()
  // In theory tabular data may be or contain an error. However, we currently
  // do not detect these and may never.
  ["table", "log"],
  // (tabularData, properties?)
  ["time", "info"],
  // (label?)
  ["timeEnd", "info"],
  // (label?)
  // Node Inspector only, MDN, and TypeScript, but not whatwg
  ["profile", "info"],
  // (label?)
  ["profileEnd", "info"],
  // (label?)
  ["timeStamp", "info"]
  // (label?)
]);
var consoleMethodPermits = freeze([
  ...consoleLevelMethods,
  ...consoleSpecialMethods,
  ...consoleOtherMethods
]);
var sanitizeFormatData = ([...formatData]) => {
  freeze(formatData);
  if (formatData.length <= 1) {
    return formatData;
  }
  const [fmt, ...args] = formatData;
  if (typeof fmt !== "string" || !stringIncludes(fmt, "%")) {
    return formatData;
  }
  let startPos = 0;
  let argI = 0;
  let newFmt = "";
  const newArgs = [];
  for (
    let percentPos = stringIndexOf(fmt, "%");
    // Notice the `- 1` below, which leaves room for one more character after
    // the `'%'`.
    percentPos >= startPos && percentPos < fmt.length - 1 && argI < args.length;
    percentPos = stringIndexOf(fmt, "%", startPos)
  ) {
    const char = fmt[percentPos + 1];
    switch (char) {
      case "s":
      case "d":
      case "i":
      case "f":
      case "o":
      case "O": {
        newFmt += stringSlice(fmt, startPos, percentPos + 2);
        startPos = percentPos + 2;
        arrayPush(newArgs, args[argI]);
        argI += 1;
        break;
      }
      case "c": {
        newFmt += stringSlice(fmt, startPos, percentPos);
        startPos = percentPos + 2;
        argI += 1;
        break;
      }
      case "%": {
        newFmt += stringSlice(fmt, startPos, percentPos + 2);
        startPos = percentPos + 2;
        break;
      }
      default: {
        newFmt += stringSlice(fmt, startPos, percentPos);
        newFmt += `%%${char}`;
        startPos = percentPos + 2;
        break;
      }
    }
  }
  if (startPos < fmt.length) {
    newFmt += stringSlice(fmt, startPos, fmt.length);
  }
  for (; argI < args.length; argI += 1) {
    arrayPush(newArgs, args[argI]);
  }
  return (
    /** @type {any[]} */
    freeze([newFmt, ...newArgs])
  );
};
freeze(sanitizeFormatData);
var makeLoggingConsoleKit = (loggedErrorHandler2, { shouldResetForDebugging = false } = {}) => {
  if (shouldResetForDebugging) {
    loggedErrorHandler2.resetErrorTagNum();
  }
  let logArray = [];
  const loggingConsole = fromEntries(
    arrayMap(consoleMethodPermits, ([name, _]) => {
      const method = defineName(name, (...args) => {
        arrayPush(logArray, [name, ...args]);
      });
      return [name, freeze(method)];
    })
  );
  freeze(loggingConsole);
  const takeLog = () => {
    const result = freeze(logArray);
    logArray = [];
    return result;
  };
  freeze(takeLog);
  const typedLoggingConsole = (
    /** @type {VirtualConsole} */
    loggingConsole
  );
  return freeze({ loggingConsole: typedLoggingConsole, takeLog });
};
freeze(makeLoggingConsoleKit);
var ErrorInfo = {
  NOTE: "ERROR_NOTE:",
  MESSAGE: "ERROR_MESSAGE:",
  CAUSE: "cause:",
  ERRORS: "errors:"
};
freeze(ErrorInfo);
var makeCausalConsole = (feralConsole, loggedErrorHandler2) => {
  if (!feralConsole) {
    return void 0;
  }
  const Console = (
    /** @type {any} */
    feralConsole.Console
  );
  const { stdout, stderr } = universalThis.process || { __proto__: null };
  const baseConsole = typeof Console === "function" && (stdout || stderr) ? new Console({
    stdout,
    stderr,
    inspectOptions: { colors: void 0, customInspect: false }
  }) : feralConsole;
  const { getStackString, tagError: tagError2, takeMessageLogArgs, takeNoteLogArgsArray } = loggedErrorHandler2;
  const extractErrorArgs = (logArgs, subErrorsSink) => {
    const argTags = arrayMap(logArgs, (arg) => {
      if (isError(arg)) {
        arrayPush(subErrorsSink, arg);
        return `(${tagError2(arg)})`;
      }
      return arg;
    });
    return argTags;
  };
  const logErrorInfo = (severity, error, kind, logArgs, subErrorsSink) => {
    const errorTag = tagError2(error);
    const errorName = kind === ErrorInfo.MESSAGE ? `${errorTag}:` : `${errorTag} ${kind}`;
    const argTags = extractErrorArgs(logArgs, subErrorsSink);
    baseConsole[severity](errorName, ...argTags);
  };
  const logSubErrors = (severity, subErrors, optTag = void 0) => {
    if (subErrors.length === 0) {
      return;
    }
    if (subErrors.length === 1 && optTag === void 0) {
      logError(severity, subErrors[0]);
      return;
    }
    let label;
    if (subErrors.length === 1) {
      label = `Nested error`;
    } else {
      label = `Nested ${subErrors.length} errors`;
    }
    if (optTag !== void 0) {
      label = `${label} under ${optTag}`;
    }
    baseConsole.group(label);
    try {
      for (const subError of subErrors) {
        logError(severity, subError);
      }
    } finally {
      if (baseConsole.groupEnd) {
        baseConsole.groupEnd();
      }
    }
  };
  const errorsLogged = new WeakSet2();
  const makeNoteCallback = (severity) => (error, noteLogArgs) => {
    const subErrors = [];
    logErrorInfo(severity, error, ErrorInfo.NOTE, noteLogArgs, subErrors);
    logSubErrors(severity, subErrors, tagError2(error));
  };
  const logError = (severity, error) => {
    if (weaksetHas(errorsLogged, error)) {
      return;
    }
    const errorTag = tagError2(error);
    weaksetAdd(errorsLogged, error);
    const subErrors = [];
    const messageLogArgs = takeMessageLogArgs(error);
    const noteLogArgsArray = takeNoteLogArgsArray(
      error,
      makeNoteCallback(severity)
    );
    if (messageLogArgs === void 0) {
      baseConsole[severity](`${errorTag}:`, error.message);
    } else {
      logErrorInfo(
        severity,
        error,
        ErrorInfo.MESSAGE,
        messageLogArgs,
        subErrors
      );
    }
    let stackString = getStackString(error);
    if (typeof stackString === "string" && stackString.length >= 1 && !stringEndsWith(stackString, "\n")) {
      stackString += "\n";
    }
    baseConsole[severity](stackString);
    if (error.cause) {
      logErrorInfo(severity, error, ErrorInfo.CAUSE, [error.cause], subErrors);
    }
    if (error.errors) {
      logErrorInfo(severity, error, ErrorInfo.ERRORS, error.errors, subErrors);
    }
    for (const noteLogArgs of noteLogArgsArray) {
      logErrorInfo(severity, error, ErrorInfo.NOTE, noteLogArgs, subErrors);
    }
    logSubErrors(severity, subErrors, errorTag);
  };
  const levelMethods = arrayMap(consoleLevelMethods, ([name, level]) => {
    const levelMethod = defineName(name, (...logArgs) => {
      const subErrors = [];
      const argTags = extractErrorArgs(sanitizeFormatData(logArgs), subErrors);
      baseConsole[name](...argTags);
      logSubErrors(level, subErrors);
    });
    return [name, freeze(levelMethod)];
  });
  const assertMethod = defineName("assert", (...assertArgs) => {
    if (assertArgs.length <= 1) {
      baseConsole.assert(...assertArgs);
    } else {
      const [cond, ...logArgs] = assertArgs;
      const subErrors = [];
      const argTags = extractErrorArgs(sanitizeFormatData(logArgs), subErrors);
      baseConsole.assert(cond, ...argTags);
      logSubErrors("error", subErrors);
    }
  });
  const dirMethod = defineName("dir", (value, options) => {
    const subErrors = [];
    const dirArg = extractErrorArgs([value], subErrors)[0];
    if (isPrimitive(options)) {
      baseConsole.dir(dirArg, options);
    } else {
      const { colors, depth, showHidden } = options;
      baseConsole.dir(dirArg, { colors, depth, showHidden });
    }
    logSubErrors("error", subErrors);
  });
  const timeLogMethod = defineName("timeLog", (...timeLogArgs) => {
    if (timeLogArgs.length <= 1) {
      baseConsole.timeLog(...timeLogArgs);
    } else {
      const [label, ...logArgs] = timeLogArgs;
      const subErrors = [];
      const argTags = extractErrorArgs(sanitizeFormatData(logArgs), subErrors);
      baseConsole.timeLog(label, ...argTags);
      logSubErrors("log", subErrors);
    }
  });
  const otherMethods = arrayMap(consoleOtherMethods, ([name, _level]) => {
    const otherMethod = defineName(name, (...args) => {
      baseConsole[name](...args);
      return void 0;
    });
    return [name, freeze(otherMethod)];
  });
  const methodEntries = arrayFilter(
    [
      ...levelMethods,
      ["assert", assertMethod],
      ["dir", dirMethod],
      ["timeLog", timeLogMethod],
      ...otherMethods
    ],
    ([name, _]) => name in baseConsole
  );
  const causalConsole = fromEntries(methodEntries);
  return (
    /** @type {VirtualConsole} */
    freeze(causalConsole)
  );
};
freeze(makeCausalConsole);
var indentAfterAllSeps = (str, sep, indents) => {
  const [firstLine, ...restLines] = stringSplit(str, sep);
  const indentedRest = arrayFlatMap(restLines, (line) => [sep, ...indents, line]);
  return ["", firstLine, ...indentedRest];
};
var defineCausalConsoleFromLogger = (loggedErrorHandler2) => {
  const makeCausalConsoleFromLogger = (tlogger) => {
    const indents = [];
    const logWithIndent = (...args) => {
      if (indents.length > 0) {
        args = arrayFlatMap(
          args,
          (arg) => typeof arg === "string" && stringIncludes(arg, "\n") ? indentAfterAllSeps(arg, "\n", indents) : [arg]
        );
        args = [...indents, ...args];
      }
      return tlogger(...args);
    };
    const baseConsole = fromEntries([
      ...arrayMap(consoleLevelMethods, ([name]) => [
        name,
        defineName(name, (...args) => logWithIndent(...args))
      ]),
      ...arrayMap(consoleOtherMethods, ([name]) => [
        name,
        defineName(name, (...args) => logWithIndent(name, ...args))
      ])
    ]);
    baseConsole.dir = defineName(
      "dir",
      (...args) => logWithIndent("dir", ...args)
    );
    for (const name of ["group", "groupCollapsed"]) {
      if (baseConsole[name]) {
        baseConsole[name] = defineName(name, (...args) => {
          if (args.length >= 1) {
            logWithIndent(...args);
          }
          arrayPush(indents, " ");
        });
      } else {
        baseConsole[name] = defineName(name, () => {
        });
      }
    }
    baseConsole.groupEnd = defineName(
      "groupEnd",
      baseConsole.groupEnd ? (...args) => {
        arrayPop(indents);
      } : () => {
      }
    );
    harden(baseConsole);
    const causalConsole = makeCausalConsole(
      /** @type {VirtualConsole} */
      baseConsole,
      loggedErrorHandler2
    );
    return (
      /** @type {VirtualConsole} */
      causalConsole
    );
  };
  return freeze(makeCausalConsoleFromLogger);
};
freeze(defineCausalConsoleFromLogger);
var filterConsole = (baseConsole, filter, _topic = void 0) => {
  const methodPermits = arrayFilter(
    consoleMethodPermits,
    ([name, _]) => name in baseConsole
  );
  const methods2 = arrayMap(methodPermits, ([name, severity]) => {
    const method = defineName(name, (...args) => {
      if (severity === void 0 || filter.canLog(severity)) {
        baseConsole[name](...args);
      }
    });
    return [name, freeze(method)];
  });
  const filteringConsole = fromEntries(methods2);
  return (
    /** @type {VirtualConsole} */
    freeze(filteringConsole)
  );
};
freeze(filterConsole);

// node_modules/ses/src/error/unhandled-rejection.js
var makeRejectionHandlers = (reportReason) => {
  if (FinalizationRegistry === void 0) {
    return void 0;
  }
  let lastReasonId = 0;
  const idToReason = new Map2();
  let cancelChecking;
  const removeReasonId = (reasonId) => {
    mapDelete(idToReason, reasonId);
    if (cancelChecking && idToReason.size === 0) {
      cancelChecking();
      cancelChecking = void 0;
    }
  };
  const promiseToReasonId = new WeakMap2();
  const finalizeDroppedPromise = (heldReasonId) => {
    if (mapHas(idToReason, heldReasonId)) {
      const reason = mapGet(idToReason, heldReasonId);
      removeReasonId(heldReasonId);
      reportReason(reason);
    }
  };
  const promiseToReason = new FinalizationRegistry(finalizeDroppedPromise);
  const unhandledRejectionHandler = (reason, pr) => {
    lastReasonId += 1;
    const reasonId = lastReasonId;
    mapSet(idToReason, reasonId, reason);
    weakmapSet(promiseToReasonId, pr, reasonId);
    finalizationRegistryRegister(promiseToReason, pr, reasonId, pr);
  };
  const rejectionHandledHandler = (pr) => {
    const reasonId = weakmapGet(promiseToReasonId, pr);
    removeReasonId(reasonId);
  };
  const processTerminationHandler = () => {
    for (const [reasonId, reason] of mapEntries(idToReason)) {
      removeReasonId(reasonId);
      reportReason(reason);
    }
  };
  return {
    rejectionHandledHandler,
    unhandledRejectionHandler,
    processTerminationHandler
  };
};

// node_modules/ses/src/error/tame-console.js
var failFast = (message) => {
  throw TypeError2(message);
};
var wrapLogger = (logger, thisArg) => freeze((...args) => apply(logger, thisArg, args));
var tameConsole = (consoleTaming = "safe", errorTrapping = "platform", unhandledRejectionTrapping = "report", optGetStackString = void 0) => {
  let loggedErrorHandler2;
  if (optGetStackString === void 0) {
    loggedErrorHandler2 = loggedErrorHandler;
  } else {
    loggedErrorHandler2 = {
      ...loggedErrorHandler,
      getStackString: optGetStackString
    };
  }
  const originalConsole = (
    /** @type {VirtualConsole} */
    // eslint-disable-next-line no-nested-ternary
    typeof universalThis.console !== "undefined" ? universalThis.console : typeof universalThis.print === "function" ? (
      // Make a good-enough console for eshost (including only functions that
      // log at a specific level with no special argument interpretation).
      // https://console.spec.whatwg.org/#logging
      ((p) => freeze({ debug: p, log: p, info: p, warn: p, error: p }))(
        wrapLogger(universalThis.print)
      )
    ) : void 0
  );
  if (originalConsole && originalConsole.log) {
    for (const methodName of ["warn", "error"]) {
      if (!originalConsole[methodName]) {
        defineProperty(originalConsole, methodName, {
          value: wrapLogger(originalConsole.log, originalConsole)
        });
      }
    }
  }
  const ourConsole = (
    /** @type {VirtualConsole} */
    consoleTaming === "unsafe" ? originalConsole : makeCausalConsole(originalConsole, loggedErrorHandler2)
  );
  const globalProcess = universalThis.process || void 0;
  if (errorTrapping !== "none" && typeof globalProcess === "object" && typeof globalProcess.on === "function") {
    let terminate;
    if (errorTrapping === "platform" || errorTrapping === "exit") {
      const { exit } = globalProcess;
      typeof exit === "function" || failFast("missing process.exit");
      terminate = () => exit(globalProcess.exitCode || -1);
    } else if (errorTrapping === "abort") {
      terminate = globalProcess.abort;
      typeof terminate === "function" || failFast("missing process.abort");
    }
    globalProcess.on("uncaughtException", (error) => {
      ourConsole.error("SES_UNCAUGHT_EXCEPTION:", error);
      if (terminate) {
        terminate();
      }
    });
  }
  if (unhandledRejectionTrapping !== "none" && typeof globalProcess === "object" && typeof globalProcess.on === "function") {
    const handleRejection = (reason) => {
      ourConsole.error("SES_UNHANDLED_REJECTION:", reason);
    };
    const h = makeRejectionHandlers(handleRejection);
    if (h) {
      globalProcess.on("unhandledRejection", h.unhandledRejectionHandler);
      globalProcess.on("rejectionHandled", h.rejectionHandledHandler);
      globalProcess.on("exit", h.processTerminationHandler);
    }
  }
  const globalWindow = universalThis.window || void 0;
  if (errorTrapping !== "none" && typeof globalWindow === "object" && typeof globalWindow.addEventListener === "function") {
    globalWindow.addEventListener("error", (event) => {
      event.preventDefault();
      ourConsole.error("SES_UNCAUGHT_EXCEPTION:", event.error);
      if (errorTrapping === "exit" || errorTrapping === "abort") {
        globalWindow.location.href = `about:blank`;
      }
    });
  }
  if (unhandledRejectionTrapping !== "none" && typeof globalWindow === "object" && typeof globalWindow.addEventListener === "function") {
    const handleRejection = (reason) => {
      ourConsole.error("SES_UNHANDLED_REJECTION:", reason);
    };
    const h = makeRejectionHandlers(handleRejection);
    if (h) {
      globalWindow.addEventListener("unhandledrejection", (event) => {
        event.preventDefault();
        h.unhandledRejectionHandler(event.reason, event.promise);
      });
      globalWindow.addEventListener("rejectionhandled", (event) => {
        event.preventDefault();
        h.rejectionHandledHandler(event.promise);
      });
      globalWindow.addEventListener("beforeunload", (_event) => {
        h.processTerminationHandler();
      });
    }
  }
  return { console: ourConsole };
};

// node_modules/ses/src/error/tame-v8-error-constructor.js
var safeV8CallSiteMethodNames = [
  // suppress 'getThis' definitely
  "getTypeName",
  // suppress 'getFunction' definitely
  "getFunctionName",
  "getMethodName",
  "getFileName",
  "getLineNumber",
  "getColumnNumber",
  "getEvalOrigin",
  "isToplevel",
  "isEval",
  "isNative",
  "isConstructor",
  "isAsync",
  // suppress 'isPromiseAll' for now
  // suppress 'getPromiseIndex' for now
  // Additional names found by experiment, absent from
  // https://v8.dev/docs/stack-trace-api
  "getPosition",
  "getScriptNameOrSourceURL",
  "toString"
  // TODO replace to use only permitted info
];
var safeV8CallSiteFacet = (callSite) => {
  const methodEntry = (name) => {
    const method = callSite[name];
    return [name, () => apply(method, callSite, [])];
  };
  const o = fromEntries(arrayMap(safeV8CallSiteMethodNames, methodEntry));
  return create(o, {});
};
var safeV8SST = (sst) => arrayMap(sst, safeV8CallSiteFacet);
var FILENAME_NODE_DEPENDENTS_CENSOR = freezeRegexp(/\/node_modules\//);
var FILENAME_NODE_INTERNALS_CENSOR = freezeRegexp(/^(?:node:)?internal\//);
var FILENAME_ASSERT_CENSOR = freezeRegexp(
  /\/packages\/ses\/src\/error\/assert\.js$/
);
var FILENAME_EVENTUAL_SEND_CENSOR = freezeRegexp(
  /\/packages\/eventual-send\/src\//
);
var FILENAME_SES_AVA_CENSOR = freezeRegexp(
  /\/packages\/ses-ava\/src\/ses-ava-test\.js$/
);
var FILENAME_CENSORS = [
  FILENAME_NODE_DEPENDENTS_CENSOR,
  FILENAME_NODE_INTERNALS_CENSOR,
  FILENAME_ASSERT_CENSOR,
  FILENAME_EVENTUAL_SEND_CENSOR,
  FILENAME_SES_AVA_CENSOR
];
var filterFileName = (fileName) => {
  if (fileName === null) {
    return false;
  }
  for (const filter of FILENAME_CENSORS) {
    if (regexpSearch(filter, fileName) !== -1) {
      return false;
    }
  }
  return true;
};
var CALLSITE_ELLIPSIS_PATTERN1 = freezeRegexp(
  /^((?:.*[( ])?)[:/\w_-]*\/\.\.\.\/(.+)$/
);
var CALLSITE_ELLIPSIS_PATTERN2 = freezeRegexp(/^((?:.*[( ])?)\.\.\.\/(.+)$/);
var CALLSITE_PACKAGES_PATTERN = freezeRegexp(
  /^((?:.*[( ])?)[:/\w_-]*\/(packages\/.+)$/
);
var CALLSITE_FILE_2SLASH_PATTERN = freezeRegexp(
  /^((?:.*[( ])?)file:\/\/([^/].*)$/
);
var CALLSITE_PATTERNS = [
  CALLSITE_ELLIPSIS_PATTERN1,
  CALLSITE_ELLIPSIS_PATTERN2,
  CALLSITE_PACKAGES_PATTERN,
  CALLSITE_FILE_2SLASH_PATTERN
];
var shortenCallSiteString = (callSiteString) => {
  for (const filter of CALLSITE_PATTERNS) {
    const match = regexpExec(filter, callSiteString);
    if (match) {
      return arrayJoin(arraySlice(match, 1), "");
    }
  }
  return callSiteString;
};
var tameV8ErrorConstructor = (OriginalError, InitialError, errorTaming, stackFiltering) => {
  if (errorTaming === "unsafe-debug") {
    throw TypeError2(
      "internal: v8+unsafe-debug special case should already be done"
    );
  }
  const originalCaptureStackTrace = OriginalError.captureStackTrace;
  const omitFrames = stackFiltering === "concise" || stackFiltering === "omit-frames";
  const shortenPaths = stackFiltering === "concise" || stackFiltering === "shorten-paths";
  const callSiteFilter = (callSite) => {
    if (omitFrames) {
      if (callSite.getFunctionName()?.startsWith("__HIDE_")) {
        return false;
      }
      return filterFileName(callSite.getFileName());
    }
    return true;
  };
  const callSiteStringifier = (callSite) => {
    let callSiteString = `${callSite}`;
    if (shortenPaths) {
      callSiteString = shortenCallSiteString(callSiteString);
    }
    return `
  at ${callSiteString}`;
  };
  const stackStringFromSST = (_error, sst) => arrayJoin(
    arrayMap(arrayFilter(sst, callSiteFilter), callSiteStringifier),
    ""
  );
  const stackInfos = new WeakMap2();
  const tamedMethods3 = {
    // The optional `optFn` argument is for cutting off the bottom of
    // the stack --- for capturing the stack only above the topmost
    // call to that function. Since this isn't the "real" captureStackTrace
    // but instead calls the real one, if no other cutoff is provided,
    // we cut this one off.
    captureStackTrace(error, optFn = tamedMethods3.captureStackTrace) {
      if (typeof originalCaptureStackTrace === "function") {
        apply(originalCaptureStackTrace, OriginalError, [error, optFn]);
        return;
      }
      reflectSet(error, "stack", "");
    },
    // Shim of proposed special power, to reside by default only
    // in the start compartment, for getting the stack traceback
    // string associated with an error.
    // See https://tc39.es/proposal-error-stacks/
    getStackString(error) {
      let stackInfo = weakmapGet(stackInfos, error);
      if (stackInfo === void 0) {
        void error.stack;
        stackInfo = weakmapGet(stackInfos, error);
        if (!stackInfo) {
          stackInfo = { stackString: "" };
          weakmapSet(stackInfos, error, stackInfo);
        }
      }
      if (stackInfo.stackString !== void 0) {
        return stackInfo.stackString;
      }
      const stackString = stackStringFromSST(error, stackInfo.callSites);
      weakmapSet(stackInfos, error, { stackString });
      return stackString;
    },
    prepareStackTrace(error, sst) {
      if (errorTaming === "unsafe") {
        const stackString = stackStringFromSST(error, sst);
        weakmapSet(stackInfos, error, { stackString });
        return `${error}${stackString}`;
      } else {
        weakmapSet(stackInfos, error, { callSites: sst });
        return "";
      }
    }
  };
  const defaultPrepareFn = tamedMethods3.prepareStackTrace;
  OriginalError.prepareStackTrace = defaultPrepareFn;
  const systemPrepareFnSet = new WeakSet2([defaultPrepareFn]);
  const systemPrepareFnFor = (inputPrepareFn) => {
    if (weaksetHas(systemPrepareFnSet, inputPrepareFn)) {
      return inputPrepareFn;
    }
    const systemMethods = {
      prepareStackTrace(error, sst) {
        weakmapSet(stackInfos, error, { callSites: sst });
        return inputPrepareFn(error, safeV8SST(sst));
      }
    };
    weaksetAdd(systemPrepareFnSet, systemMethods.prepareStackTrace);
    return systemMethods.prepareStackTrace;
  };
  defineProperties(InitialError, {
    captureStackTrace: {
      value: tamedMethods3.captureStackTrace,
      writable: true,
      enumerable: false,
      configurable: true
    },
    prepareStackTrace: {
      get() {
        return OriginalError.prepareStackTrace;
      },
      set(inputPrepareStackTraceFn) {
        if (typeof inputPrepareStackTraceFn === "function") {
          const systemPrepareFn = systemPrepareFnFor(inputPrepareStackTraceFn);
          OriginalError.prepareStackTrace = systemPrepareFn;
        } else {
          OriginalError.prepareStackTrace = defaultPrepareFn;
        }
      },
      enumerable: false,
      configurable: true
    }
  });
  return tamedMethods3.getStackString;
};

// node_modules/ses/src/error/tame-error-constructor.js
var stackDesc = getOwnPropertyDescriptor(FERAL_ERROR.prototype, "stack");
var stackGetter = stackDesc && stackDesc.get;
var tamedMethods2 = {
  getStackString(error) {
    if (typeof stackGetter === "function") {
      return apply(stackGetter, error, []);
    } else if ("stack" in error) {
      return `${error.stack}`;
    }
    return "";
  }
};
var initialGetStackString = tamedMethods2.getStackString;
function tameErrorConstructor(errorTaming = "safe", stackFiltering = "concise") {
  const ErrorPrototype = FERAL_ERROR.prototype;
  const { captureStackTrace: originalCaptureStackTrace } = FERAL_ERROR;
  const platform = typeof originalCaptureStackTrace === "function" ? "v8" : "unknown";
  const makeErrorConstructor = (_ = {}) => {
    const ResultError = function Error4(...rest) {
      let error;
      if (new.target === void 0) {
        error = apply(FERAL_ERROR, this, rest);
      } else {
        error = construct(FERAL_ERROR, rest, new.target);
      }
      if (platform === "v8") {
        apply(originalCaptureStackTrace, FERAL_ERROR, [error, ResultError]);
      }
      return error;
    };
    defineProperties(ResultError, {
      length: { value: 1 },
      prototype: {
        value: ErrorPrototype,
        writable: false,
        enumerable: false,
        configurable: false
      }
    });
    return ResultError;
  };
  const InitialError = makeErrorConstructor({ powers: "original" });
  const SharedError = makeErrorConstructor({ powers: "none" });
  defineProperties(ErrorPrototype, {
    constructor: { value: SharedError }
  });
  for (const NativeError2 of NativeErrors) {
    setPrototypeOf(NativeError2, SharedError);
  }
  defineProperties(InitialError, {
    stackTraceLimit: {
      get() {
        if (typeof FERAL_ERROR.stackTraceLimit === "number") {
          return FERAL_ERROR.stackTraceLimit;
        }
        return void 0;
      },
      set(newLimit) {
        if (typeof newLimit !== "number") {
          return;
        }
        if (typeof FERAL_ERROR.stackTraceLimit === "number") {
          FERAL_ERROR.stackTraceLimit = newLimit;
          return;
        }
      },
      // WTF on v8 stackTraceLimit is enumerable
      enumerable: false,
      configurable: true
    }
  });
  if (errorTaming === "unsafe-debug" && platform === "v8") {
    defineProperties(InitialError, {
      prepareStackTrace: {
        get() {
          return FERAL_ERROR.prepareStackTrace;
        },
        set(newPrepareStackTrace) {
          FERAL_ERROR.prepareStackTrace = newPrepareStackTrace;
        },
        enumerable: false,
        configurable: true
      },
      captureStackTrace: {
        value: FERAL_ERROR.captureStackTrace,
        writable: true,
        enumerable: false,
        configurable: true
      }
    });
    const descs = getOwnPropertyDescriptors(InitialError);
    defineProperties(SharedError, {
      stackTraceLimit: descs.stackTraceLimit,
      prepareStackTrace: descs.prepareStackTrace,
      captureStackTrace: descs.captureStackTrace
    });
    return {
      "%InitialGetStackString%": initialGetStackString,
      "%InitialError%": InitialError,
      "%SharedError%": SharedError
    };
  }
  defineProperties(SharedError, {
    stackTraceLimit: {
      get() {
        return void 0;
      },
      set(_newLimit) {
      },
      enumerable: false,
      configurable: true
    }
  });
  if (platform === "v8") {
    defineProperties(SharedError, {
      prepareStackTrace: {
        get() {
          return () => "";
        },
        set(_prepareFn) {
        },
        enumerable: false,
        configurable: true
      },
      captureStackTrace: {
        value: (errorish, _constructorOpt) => {
          defineProperty(errorish, "stack", {
            value: ""
          });
        },
        writable: false,
        enumerable: false,
        configurable: true
      }
    });
  }
  if (platform === "v8") {
    initialGetStackString = tameV8ErrorConstructor(
      FERAL_ERROR,
      InitialError,
      errorTaming,
      stackFiltering
    );
  } else if (errorTaming === "unsafe" || errorTaming === "unsafe-debug") {
    defineProperties(ErrorPrototype, {
      stack: {
        get() {
          return initialGetStackString(this);
        },
        set(newValue) {
          defineProperties(this, {
            stack: {
              value: newValue,
              writable: true,
              enumerable: true,
              configurable: true
            }
          });
        }
      }
    });
  } else {
    defineProperties(ErrorPrototype, {
      stack: {
        get() {
          return `${this}`;
        },
        set(newValue) {
          defineProperties(this, {
            stack: {
              value: newValue,
              writable: true,
              enumerable: true,
              configurable: true
            }
          });
        }
      }
    });
  }
  return {
    "%InitialGetStackString%": initialGetStackString,
    "%InitialError%": InitialError,
    "%SharedError%": SharedError
  };
}

// node_modules/ses/src/module-load.js
var noop = () => {
};
var asyncTrampoline = async (generatorFunc, args, errorWrapper) => {
  await null;
  const iterator = generatorFunc(...args);
  let result = generatorNext(iterator);
  while (!result.done) {
    try {
      const val = await result.value;
      result = generatorNext(iterator, val);
    } catch (error) {
      result = generatorThrow(iterator, errorWrapper(error));
    }
  }
  return result.value;
};
var syncTrampoline = (generatorFunc, args) => {
  const iterator = generatorFunc(...args);
  let result = generatorNext(iterator);
  while (!result.done) {
    try {
      result = generatorNext(iterator, result.value);
    } catch (error) {
      result = generatorThrow(iterator, error);
    }
  }
  return result.value;
};
var makeAlias = (compartment, specifier) => freeze({ compartment, specifier });
var resolveAll = (imports, resolveHook, fullReferrerSpecifier) => {
  const resolvedImports = create(null);
  for (const importSpecifier of imports) {
    const fullSpecifier = resolveHook(importSpecifier, fullReferrerSpecifier);
    resolvedImports[importSpecifier] = fullSpecifier;
  }
  return freeze(resolvedImports);
};
var loadModuleSource = (compartmentPrivateFields, moduleAliases2, compartment, moduleSpecifier, moduleSource, enqueueJob, selectImplementation, moduleLoads, importMeta) => {
  const { resolveHook, name: compartmentName } = weakmapGet(
    compartmentPrivateFields,
    compartment
  );
  const { imports } = moduleSource;
  if (!isArray(imports) || arraySome(imports, (specifier) => typeof specifier !== "string")) {
    throw makeError(
      redactedDetails`Invalid module source: 'imports' must be an array of strings, got ${imports} for module ${quote(moduleSpecifier)} of compartment ${quote(compartmentName)}`
    );
  }
  const resolvedImports = resolveAll(imports, resolveHook, moduleSpecifier);
  const moduleRecord = freeze({
    compartment,
    moduleSource,
    moduleSpecifier,
    resolvedImports,
    importMeta
  });
  for (const fullSpecifier of values(resolvedImports)) {
    enqueueJob(memoizedLoadWithErrorAnnotation, [
      compartmentPrivateFields,
      moduleAliases2,
      compartment,
      fullSpecifier,
      enqueueJob,
      selectImplementation,
      moduleLoads
    ]);
  }
  return moduleRecord;
};
function* loadWithoutErrorAnnotation(compartmentPrivateFields, moduleAliases2, compartment, moduleSpecifier, enqueueJob, selectImplementation, moduleLoads) {
  const {
    importHook,
    importNowHook,
    moduleMap,
    moduleMapHook,
    moduleRecords,
    parentCompartment
  } = weakmapGet(compartmentPrivateFields, compartment);
  if (mapHas(moduleRecords, moduleSpecifier)) {
    return mapGet(moduleRecords, moduleSpecifier);
  }
  let moduleDescriptor = moduleMap[moduleSpecifier];
  if (moduleDescriptor === void 0 && moduleMapHook !== void 0) {
    moduleDescriptor = moduleMapHook(moduleSpecifier);
  }
  if (moduleDescriptor === void 0) {
    const moduleHook = selectImplementation(importHook, importNowHook);
    if (moduleHook === void 0) {
      const moduleHookName = selectImplementation(
        "importHook",
        "importNowHook"
      );
      throw makeError(
        redactedDetails`${bare(moduleHookName)} needed to load module ${quote(
          moduleSpecifier
        )} in compartment ${quote(compartment.name)}`
      );
    }
    moduleDescriptor = moduleHook(moduleSpecifier);
    if (!weakmapHas(moduleAliases2, moduleDescriptor)) {
      moduleDescriptor = yield moduleDescriptor;
    }
  }
  if (typeof moduleDescriptor === "string") {
    throw makeError(
      redactedDetails`Cannot map module ${quote(moduleSpecifier)} to ${quote(
        moduleDescriptor
      )} in parent compartment, use {source} module descriptor`,
      TypeError2
    );
  } else if (!isPrimitive(moduleDescriptor)) {
    let aliasDescriptor = weakmapGet(moduleAliases2, moduleDescriptor);
    if (aliasDescriptor !== void 0) {
      moduleDescriptor = aliasDescriptor;
    }
    if (moduleDescriptor.namespace !== void 0) {
      if (typeof moduleDescriptor.namespace === "string") {
        const {
          compartment: aliasCompartment = parentCompartment,
          namespace: aliasSpecifier
        } = moduleDescriptor;
        if (isPrimitive(aliasCompartment) || !weakmapHas(compartmentPrivateFields, aliasCompartment)) {
          throw makeError(
            redactedDetails`Invalid compartment in module descriptor for specifier ${quote(moduleSpecifier)} in compartment ${quote(compartment.name)}`
          );
        }
        const aliasRecord = yield memoizedLoadWithErrorAnnotation(
          compartmentPrivateFields,
          moduleAliases2,
          aliasCompartment,
          aliasSpecifier,
          enqueueJob,
          selectImplementation,
          moduleLoads
        );
        mapSet(moduleRecords, moduleSpecifier, aliasRecord);
        return aliasRecord;
      }
      if (!isPrimitive(moduleDescriptor.namespace)) {
        const { namespace } = moduleDescriptor;
        aliasDescriptor = weakmapGet(moduleAliases2, namespace);
        if (aliasDescriptor !== void 0) {
          moduleDescriptor = aliasDescriptor;
        } else {
          const exports = getOwnPropertyNames(namespace);
          const moduleSource2 = {
            imports: [],
            exports,
            execute(env) {
              for (const name of exports) {
                env[name] = namespace[name];
              }
            }
          };
          const importMeta = void 0;
          const moduleRecord2 = loadModuleSource(
            compartmentPrivateFields,
            moduleAliases2,
            compartment,
            moduleSpecifier,
            moduleSource2,
            enqueueJob,
            selectImplementation,
            moduleLoads,
            importMeta
          );
          mapSet(moduleRecords, moduleSpecifier, moduleRecord2);
          return moduleRecord2;
        }
      } else {
        throw makeError(
          redactedDetails`Invalid compartment in module descriptor for specifier ${quote(moduleSpecifier)} in compartment ${quote(compartment.name)}`
        );
      }
    }
    if (moduleDescriptor.source !== void 0) {
      if (typeof moduleDescriptor.source === "string") {
        const {
          source: loaderSpecifier,
          specifier: instanceSpecifier = moduleSpecifier,
          compartment: loaderCompartment = parentCompartment,
          importMeta = void 0
        } = moduleDescriptor;
        const loaderRecord = yield memoizedLoadWithErrorAnnotation(
          compartmentPrivateFields,
          moduleAliases2,
          loaderCompartment,
          loaderSpecifier,
          enqueueJob,
          selectImplementation,
          moduleLoads
        );
        const { moduleSource: moduleSource2 } = loaderRecord;
        const moduleRecord2 = loadModuleSource(
          compartmentPrivateFields,
          moduleAliases2,
          compartment,
          instanceSpecifier,
          moduleSource2,
          enqueueJob,
          selectImplementation,
          moduleLoads,
          importMeta
        );
        mapSet(moduleRecords, moduleSpecifier, moduleRecord2);
        return moduleRecord2;
      } else {
        const {
          source: moduleSource2,
          specifier: aliasSpecifier = moduleSpecifier,
          importMeta
        } = moduleDescriptor;
        const aliasRecord = loadModuleSource(
          compartmentPrivateFields,
          moduleAliases2,
          compartment,
          aliasSpecifier,
          moduleSource2,
          enqueueJob,
          selectImplementation,
          moduleLoads,
          importMeta
        );
        mapSet(moduleRecords, moduleSpecifier, aliasRecord);
        return aliasRecord;
      }
    }
    if (moduleDescriptor.archive !== void 0) {
      throw makeError(
        redactedDetails`Unsupported archive module descriptor for specifier ${quote(moduleSpecifier)} in compartment ${quote(compartment.name)}`
      );
    }
    if (moduleDescriptor.record !== void 0) {
      const {
        compartment: aliasCompartment = compartment,
        specifier: aliasSpecifier = moduleSpecifier,
        record: moduleSource2,
        importMeta
      } = moduleDescriptor;
      const aliasRecord = loadModuleSource(
        compartmentPrivateFields,
        moduleAliases2,
        aliasCompartment,
        aliasSpecifier,
        moduleSource2,
        enqueueJob,
        selectImplementation,
        moduleLoads,
        importMeta
      );
      mapSet(moduleRecords, moduleSpecifier, aliasRecord);
      mapSet(moduleRecords, aliasSpecifier, aliasRecord);
      return aliasRecord;
    }
    if (moduleDescriptor.compartment !== void 0 && moduleDescriptor.specifier !== void 0) {
      if (isPrimitive(moduleDescriptor.compartment) || !weakmapHas(compartmentPrivateFields, moduleDescriptor.compartment) || typeof moduleDescriptor.specifier !== "string") {
        throw makeError(
          redactedDetails`Invalid compartment in module descriptor for specifier ${quote(moduleSpecifier)} in compartment ${quote(compartment.name)}`
        );
      }
      const aliasRecord = yield memoizedLoadWithErrorAnnotation(
        compartmentPrivateFields,
        moduleAliases2,
        moduleDescriptor.compartment,
        moduleDescriptor.specifier,
        enqueueJob,
        selectImplementation,
        moduleLoads
      );
      mapSet(moduleRecords, moduleSpecifier, aliasRecord);
      return aliasRecord;
    }
    const moduleSource = moduleDescriptor;
    const moduleRecord = loadModuleSource(
      compartmentPrivateFields,
      moduleAliases2,
      compartment,
      moduleSpecifier,
      moduleSource,
      enqueueJob,
      selectImplementation,
      moduleLoads
    );
    mapSet(moduleRecords, moduleSpecifier, moduleRecord);
    return moduleRecord;
  } else {
    throw makeError(
      redactedDetails`module descriptor must be a string or object for specifier ${quote(
        moduleSpecifier
      )} in compartment ${quote(compartment.name)}`
    );
  }
}
var memoizedLoadWithErrorAnnotation = (compartmentPrivateFields, moduleAliases2, compartment, moduleSpecifier, enqueueJob, selectImplementation, moduleLoads) => {
  const { name: compartmentName } = weakmapGet(
    compartmentPrivateFields,
    compartment
  );
  let compartmentLoading = mapGet(moduleLoads, compartment);
  if (compartmentLoading === void 0) {
    compartmentLoading = new Map2();
    mapSet(moduleLoads, compartment, compartmentLoading);
  }
  let moduleLoading = mapGet(compartmentLoading, moduleSpecifier);
  if (moduleLoading !== void 0) {
    return moduleLoading;
  }
  moduleLoading = selectImplementation(asyncTrampoline, syncTrampoline)(
    loadWithoutErrorAnnotation,
    [
      compartmentPrivateFields,
      moduleAliases2,
      compartment,
      moduleSpecifier,
      enqueueJob,
      selectImplementation,
      moduleLoads
    ],
    (error) => {
      note(
        error,
        redactedDetails`${error.message}, loading ${quote(moduleSpecifier)} in compartment ${quote(
          compartmentName
        )}`
      );
      throw error;
    }
  );
  mapSet(compartmentLoading, moduleSpecifier, moduleLoading);
  return moduleLoading;
};
var asyncJobQueue = ({ errors = [], noAggregateErrors = false } = {}) => {
  const pendingJobs = new Set2();
  const enqueueJob = (func, args) => {
    setAdd(
      pendingJobs,
      promiseThen(func(...args), noop, (error) => {
        if (noAggregateErrors) {
          throw error;
        } else {
          arrayPush(errors, error);
        }
      })
    );
  };
  const drainQueue = async () => {
    await null;
    for (const job of pendingJobs) {
      await job;
    }
  };
  return { enqueueJob, drainQueue, errors };
};
var syncJobQueue = ({ errors = [], noAggregateErrors = false } = {}) => {
  let current = [];
  let next = [];
  const enqueueJob = (func, args) => {
    arrayPush(next, [func, args]);
  };
  const drainQueue = () => {
    for (const [func, args] of current) {
      try {
        func(...args);
      } catch (error) {
        if (noAggregateErrors) {
          throw error;
        } else {
          arrayPush(errors, error);
        }
      }
    }
    current = next;
    next = [];
    if (current.length > 0) drainQueue();
  };
  return { enqueueJob, drainQueue, errors };
};
var throwAggregateError = ({ errors, errorPrefix }) => {
  if (errors.length > 0) {
    const verbose = (
      /** @type {'' | 'verbose'} */
      getEnvironmentOption("COMPARTMENT_LOAD_ERRORS", "", ["verbose"]) === "verbose"
    );
    throw TypeError2(
      `${errorPrefix} (${errors.length} underlying failures: ${arrayJoin(
        arrayMap(errors, (error) => error.message + (verbose ? error.stack : "")),
        ", "
      )}`
    );
  }
};
var preferSync = (_asyncImpl, syncImpl) => syncImpl;
var preferAsync = (asyncImpl, _syncImpl) => asyncImpl;
var load = async (compartmentPrivateFields, moduleAliases2, compartment, moduleSpecifier, { noAggregateErrors = false } = {}) => {
  const { name: compartmentName } = weakmapGet(
    compartmentPrivateFields,
    compartment
  );
  const moduleLoads = new Map2();
  const { enqueueJob, drainQueue, errors } = asyncJobQueue({
    noAggregateErrors
  });
  enqueueJob(memoizedLoadWithErrorAnnotation, [
    compartmentPrivateFields,
    moduleAliases2,
    compartment,
    moduleSpecifier,
    enqueueJob,
    preferAsync,
    moduleLoads
  ]);
  await drainQueue();
  throwAggregateError({
    errors,
    errorPrefix: `Failed to load module ${quote(moduleSpecifier)} in package ${quote(
      compartmentName
    )}`
  });
};
var loadNow = (compartmentPrivateFields, moduleAliases2, compartment, moduleSpecifier, { noAggregateErrors = false } = {}) => {
  const { name: compartmentName } = weakmapGet(
    compartmentPrivateFields,
    compartment
  );
  const moduleLoads = new Map2();
  const { enqueueJob, drainQueue, errors } = syncJobQueue({
    noAggregateErrors
  });
  enqueueJob(memoizedLoadWithErrorAnnotation, [
    compartmentPrivateFields,
    moduleAliases2,
    compartment,
    moduleSpecifier,
    enqueueJob,
    preferSync,
    moduleLoads
  ]);
  drainQueue();
  throwAggregateError({
    errors,
    errorPrefix: `Failed to load module ${quote(moduleSpecifier)} in package ${quote(
      compartmentName
    )}`
  });
};

// node_modules/ses/src/module-proxy.js
var { quote: q4 } = assert2;
var deferExports = () => {
  let active = false;
  const exportsTarget = create(null, {
    // Make this appear like an ESM module namespace object.
    [toStringTagSymbol]: {
      value: "Module",
      writable: false,
      enumerable: false,
      configurable: false
    }
  });
  return freeze({
    activate() {
      active = true;
    },
    exportsTarget,
    exportsProxy: new Proxy2(exportsTarget, {
      get(_target, name, receiver) {
        if (!active) {
          throw TypeError2(
            `Cannot get property ${q4(
              name
            )} of module exports namespace, the module has not yet begun to execute`
          );
        }
        return reflectGet(exportsTarget, name, receiver);
      },
      set(_target, name, _value) {
        throw TypeError2(
          `Cannot set property ${q4(name)} of module exports namespace`
        );
      },
      has(_target, name) {
        if (!active) {
          throw TypeError2(
            `Cannot check property ${q4(
              name
            )}, the module has not yet begun to execute`
          );
        }
        return reflectHas(exportsTarget, name);
      },
      deleteProperty(_target, name) {
        throw TypeError2(
          `Cannot delete property ${q4(name)}s of module exports namespace`
        );
      },
      ownKeys(_target) {
        if (!active) {
          throw TypeError2(
            "Cannot enumerate keys, the module has not yet begun to execute"
          );
        }
        return ownKeys(exportsTarget);
      },
      getOwnPropertyDescriptor(_target, name) {
        if (!active) {
          throw TypeError2(
            `Cannot get own property descriptor ${q4(
              name
            )}, the module has not yet begun to execute`
          );
        }
        return reflectGetOwnPropertyDescriptor(exportsTarget, name);
      },
      preventExtensions(_target) {
        if (!active) {
          throw TypeError2(
            "Cannot prevent extensions of module exports namespace, the module has not yet begun to execute"
          );
        }
        return reflectPreventExtensions(exportsTarget);
      },
      isExtensible() {
        if (!active) {
          throw TypeError2(
            "Cannot check extensibility of module exports namespace, the module has not yet begun to execute"
          );
        }
        return reflectIsExtensible(exportsTarget);
      },
      getPrototypeOf(_target) {
        return null;
      },
      setPrototypeOf(_target, _proto) {
        throw TypeError2("Cannot set prototype of module exports namespace");
      },
      defineProperty(_target, name, _descriptor) {
        throw TypeError2(
          `Cannot define property ${q4(name)} of module exports namespace`
        );
      },
      apply(_target, _thisArg, _args) {
        throw TypeError2(
          "Cannot call module exports namespace, it is not a function"
        );
      },
      construct(_target, _args) {
        throw TypeError2(
          "Cannot construct module exports namespace, it is not a constructor"
        );
      }
    })
  });
};
var getDeferredExports = (compartment, compartmentPrivateFields, moduleAliases2, specifier) => {
  const { deferredExports } = compartmentPrivateFields;
  if (!mapHas(deferredExports, specifier)) {
    const deferred = deferExports();
    weakmapSet(
      moduleAliases2,
      deferred.exportsProxy,
      makeAlias(compartment, specifier)
    );
    mapSet(deferredExports, specifier, deferred);
  }
  return mapGet(deferredExports, specifier);
};

// node_modules/ses/src/compartment-evaluate.js
var provideCompartmentEvaluator = (compartmentFields, options) => {
  const { sloppyGlobalsMode = false, __moduleShimLexicals__ = void 0 } = options;
  let safeEvaluate;
  if (__moduleShimLexicals__ === void 0 && !sloppyGlobalsMode) {
    ({ safeEvaluate } = compartmentFields);
  } else {
    let { globalTransforms } = compartmentFields;
    const { globalObject } = compartmentFields;
    let moduleLexicals;
    if (__moduleShimLexicals__ !== void 0) {
      globalTransforms = void 0;
      moduleLexicals = create(
        null,
        getOwnPropertyDescriptors(__moduleShimLexicals__)
      );
    }
    ({ safeEvaluate } = makeSafeEvaluator({
      globalObject,
      moduleLexicals,
      globalTransforms,
      sloppyGlobalsMode
    }));
  }
  return { safeEvaluate };
};
var compartmentEvaluate = (compartmentFields, source, options) => {
  if (typeof source !== "string") {
    throw TypeError2("first argument of evaluate() must be a string");
  }
  const {
    transforms: transforms2 = [],
    __evadeHtmlCommentTest__ = false,
    __evadeImportExpressionTest__ = false,
    __rejectSomeDirectEvalExpressions__ = true
    // Note default on
  } = options;
  const localTransforms = [...transforms2];
  if (__evadeHtmlCommentTest__ === true) {
    arrayPush(localTransforms, evadeHtmlCommentTest);
  }
  if (__evadeImportExpressionTest__ === true) {
    arrayPush(localTransforms, evadeImportExpressionTest);
  }
  if (__rejectSomeDirectEvalExpressions__ === true) {
    arrayPush(localTransforms, rejectSomeDirectEvalExpressions);
  }
  const { safeEvaluate } = provideCompartmentEvaluator(
    compartmentFields,
    options
  );
  return safeEvaluate(source, {
    localTransforms
  });
};

// node_modules/ses/src/module-instance.js
var { quote: q5 } = assert2;
var makeVirtualModuleInstance = (compartmentPrivateFields, moduleSource, compartment, moduleAliases2, moduleSpecifier, resolvedImports) => {
  const { exportsProxy, exportsTarget, activate } = getDeferredExports(
    compartment,
    weakmapGet(compartmentPrivateFields, compartment),
    moduleAliases2,
    moduleSpecifier
  );
  const notifiers = create(null);
  if (moduleSource.exports) {
    if (!isArray(moduleSource.exports) || arraySome(moduleSource.exports, (name) => typeof name !== "string")) {
      throw TypeError2(
        `SES virtual module source "exports" property must be an array of strings for module ${moduleSpecifier}`
      );
    }
    arrayForEach(moduleSource.exports, (name) => {
      let value = exportsTarget[name];
      const updaters = [];
      const get = () => value;
      const set = (newValue) => {
        value = newValue;
        for (const updater of updaters) {
          updater(newValue);
        }
      };
      defineProperty(exportsTarget, name, {
        get,
        set,
        enumerable: true,
        configurable: false
      });
      notifiers[name] = (update) => {
        arrayPush(updaters, update);
        update(value);
      };
    });
    notifiers["*"] = (update) => {
      update(exportsTarget);
    };
  }
  const localState = {
    activated: false
  };
  return freeze({
    notifiers,
    exportsProxy,
    execute() {
      if (reflectHas(localState, "errorFromExecute")) {
        throw localState.errorFromExecute;
      }
      if (!localState.activated) {
        activate();
        localState.activated = true;
        try {
          moduleSource.execute(exportsTarget, compartment, resolvedImports);
        } catch (err) {
          localState.errorFromExecute = err;
          throw err;
        }
      }
    }
  });
};
var makeModuleInstance = (privateFields2, moduleAliases2, moduleRecord, importedInstances) => {
  const {
    compartment,
    moduleSpecifier,
    moduleSource,
    importMeta: moduleRecordMeta
  } = moduleRecord;
  const {
    reexports: exportAlls = [],
    __syncModuleProgram__: functorSource,
    __fixedExportMap__: fixedExportMap = {},
    __liveExportMap__: liveExportMap = {},
    __reexportMap__: reexportMap = {},
    __needsImport__: needsImport = false,
    __needsImportMeta__: needsImportMeta = false,
    __syncModuleFunctor__
  } = moduleSource;
  const compartmentFields = weakmapGet(privateFields2, compartment);
  const { __shimTransforms__, resolveHook, importMetaHook, compartmentImport } = compartmentFields;
  const { exportsProxy, exportsTarget, activate } = getDeferredExports(
    compartment,
    compartmentFields,
    moduleAliases2,
    moduleSpecifier
  );
  const exportsProps = create(null);
  const moduleLexicals = create(null);
  const onceVar = create(null);
  const liveVar = create(null);
  const importMeta = create(null);
  if (moduleRecordMeta) {
    assign(importMeta, moduleRecordMeta);
  }
  if (needsImportMeta && importMetaHook) {
    importMetaHook(moduleSpecifier, importMeta);
  }
  let dynamicImport;
  if (needsImport) {
    dynamicImport = async (importSpecifier) => compartmentImport(resolveHook(importSpecifier, moduleSpecifier));
  }
  const localGetNotify = create(null);
  const notifiers = create(null);
  arrayForEach(entries(fixedExportMap), ([fixedExportName, [localName]]) => {
    let fixedGetNotify = localGetNotify[localName];
    if (!fixedGetNotify) {
      let value;
      let tdz = true;
      let optUpdaters = [];
      const get = () => {
        if (tdz) {
          throw ReferenceError2(`binding ${q5(localName)} not yet initialized`);
        }
        return value;
      };
      const init = freeze((initValue) => {
        if (!tdz) {
          throw TypeError2(
            `Internal: binding ${q5(localName)} already initialized`
          );
        }
        value = initValue;
        const updaters = optUpdaters;
        optUpdaters = null;
        tdz = false;
        for (const updater of updaters || []) {
          updater(initValue);
        }
        return initValue;
      });
      const notify = (updater) => {
        if (updater === init) {
          return;
        }
        if (tdz) {
          arrayPush(optUpdaters || [], updater);
        } else {
          updater(value);
        }
      };
      fixedGetNotify = {
        get,
        notify
      };
      localGetNotify[localName] = fixedGetNotify;
      onceVar[localName] = init;
    }
    exportsProps[fixedExportName] = {
      get: fixedGetNotify.get,
      set: void 0,
      enumerable: true,
      configurable: false
    };
    notifiers[fixedExportName] = fixedGetNotify.notify;
  });
  arrayForEach(
    entries(liveExportMap),
    ([liveExportName, [localName, setProxyTrap]]) => {
      let liveGetNotify = localGetNotify[localName];
      if (!liveGetNotify) {
        let value;
        let tdz = true;
        const updaters = [];
        const get = () => {
          if (tdz) {
            throw ReferenceError2(
              `binding ${q5(liveExportName)} not yet initialized`
            );
          }
          return value;
        };
        const update = freeze((newValue) => {
          value = newValue;
          tdz = false;
          for (const updater of updaters) {
            updater(newValue);
          }
        });
        const set = (newValue) => {
          if (tdz) {
            throw ReferenceError2(`binding ${q5(localName)} not yet initialized`);
          }
          value = newValue;
          for (const updater of updaters) {
            updater(newValue);
          }
        };
        const notify = (updater) => {
          if (updater === update) {
            return;
          }
          arrayPush(updaters, updater);
          if (!tdz) {
            updater(value);
          }
        };
        liveGetNotify = {
          get,
          notify
        };
        localGetNotify[localName] = liveGetNotify;
        if (setProxyTrap) {
          defineProperty(moduleLexicals, localName, {
            get,
            set,
            enumerable: true,
            configurable: false
          });
        }
        liveVar[localName] = update;
      }
      exportsProps[liveExportName] = {
        get: liveGetNotify.get,
        set: void 0,
        enumerable: true,
        configurable: false
      };
      notifiers[liveExportName] = liveGetNotify.notify;
    }
  );
  const notifyStar = (update) => {
    update(exportsTarget);
  };
  notifiers["*"] = notifyStar;
  const wireUpExportNotifier = (exportName, notify) => {
    if (!notifiers[exportName] && notify !== false) {
      notifiers[exportName] = notify;
      let value;
      const update = (newValue) => value = newValue;
      notify(update);
      exportsProps[exportName] = {
        get() {
          return value;
        },
        set: void 0,
        enumerable: true,
        configurable: false
      };
    }
  };
  function imports(updateRecord) {
    const candidateAll = create(null);
    candidateAll.default = false;
    for (const [specifier, importUpdaters] of updateRecord) {
      const instance = mapGet(importedInstances, specifier);
      instance.execute();
      const { notifiers: importNotifiers } = instance;
      for (const [importName, updaters] of importUpdaters) {
        const importNotify = importNotifiers[importName];
        if (!importNotify) {
          throw SyntaxError2(
            `The requested module '${specifier}' does not provide an export named '${importName}'`
          );
        }
        for (const updater of updaters) {
          importNotify(updater);
        }
      }
      if (arrayIncludes(exportAlls, specifier)) {
        for (const [importAndExportName, importNotify] of entries(
          importNotifiers
        )) {
          if (candidateAll[importAndExportName] === void 0) {
            candidateAll[importAndExportName] = importNotify;
          } else {
            candidateAll[importAndExportName] = false;
          }
        }
      }
      if (reexportMap[specifier]) {
        for (const [localName, exportedName] of reexportMap[specifier]) {
          wireUpExportNotifier(exportedName, importNotifiers[localName]);
        }
      }
    }
    for (const [exportName, notify] of entries(candidateAll)) {
      wireUpExportNotifier(exportName, notify);
    }
    arrayForEach(
      arraySort(keys(exportsProps)),
      (k) => defineProperty(exportsTarget, k, exportsProps[k])
    );
    freeze(exportsTarget);
    activate();
  }
  let optFunctor;
  if (__syncModuleFunctor__ !== void 0) {
    optFunctor = __syncModuleFunctor__;
  } else {
    optFunctor = compartmentEvaluate(compartmentFields, functorSource, {
      globalObject: compartment.globalThis,
      transforms: __shimTransforms__,
      __moduleShimLexicals__: moduleLexicals
    });
  }
  let didThrow = false;
  let thrownError;
  function execute() {
    if (optFunctor) {
      const functor = optFunctor;
      optFunctor = null;
      try {
        functor(
          freeze({
            imports: freeze(imports),
            onceVar: freeze(onceVar),
            liveVar: freeze(liveVar),
            import: dynamicImport,
            importMeta
          })
        );
      } catch (e) {
        didThrow = true;
        thrownError = e;
      }
    }
    if (didThrow) {
      throw thrownError;
    }
  }
  return freeze({
    notifiers,
    exportsProxy,
    execute
  });
};

// node_modules/ses/src/module-link.js
var { Fail: Fail7, quote: q6 } = assert2;
var link = (compartmentPrivateFields, moduleAliases2, compartment, moduleSpecifier) => {
  const { name: compartmentName, moduleRecords } = weakmapGet(
    compartmentPrivateFields,
    compartment
  );
  const moduleRecord = mapGet(moduleRecords, moduleSpecifier);
  if (moduleRecord === void 0) {
    throw ReferenceError2(
      `Missing link to module ${q6(moduleSpecifier)} from compartment ${q6(
        compartmentName
      )}`
    );
  }
  return instantiate(compartmentPrivateFields, moduleAliases2, moduleRecord);
};
function mayBePrecompiledModuleSource(moduleSource) {
  return typeof moduleSource.__syncModuleProgram__ === "string";
}
function validatePrecompiledModuleSource(moduleSource, moduleSpecifier) {
  const { __fixedExportMap__, __liveExportMap__ } = moduleSource;
  !isPrimitive(__fixedExportMap__) || Fail7`Property '__fixedExportMap__' of a precompiled module source must be an object, got ${q6(
    __fixedExportMap__
  )}, for module ${q6(moduleSpecifier)}`;
  !isPrimitive(__liveExportMap__) || Fail7`Property '__liveExportMap__' of a precompiled module source must be an object, got ${q6(
    __liveExportMap__
  )}, for module ${q6(moduleSpecifier)}`;
}
function mayBeVirtualModuleSource(moduleSource) {
  return typeof moduleSource.execute === "function";
}
function validateVirtualModuleSource(moduleSource, moduleSpecifier) {
  const { exports } = moduleSource;
  isArray(exports) || Fail7`Invalid module source: 'exports' of a virtual module source must be an array, got ${q6(
    exports
  )}, for module ${q6(moduleSpecifier)}`;
}
function validateModuleSource(moduleSource, moduleSpecifier) {
  !isPrimitive(moduleSource) || Fail7`Invalid module source: must be of type object, got ${q6(
    moduleSource
  )}, for module ${q6(moduleSpecifier)}`;
  const { imports, exports, reexports = [] } = moduleSource;
  isArray(imports) || Fail7`Invalid module source: 'imports' must be an array, got ${q6(
    imports
  )}, for module ${q6(moduleSpecifier)}`;
  isArray(exports) || Fail7`Invalid module source: 'exports' must be an array, got ${q6(
    exports
  )}, for module ${q6(moduleSpecifier)}`;
  isArray(reexports) || Fail7`Invalid module source: 'reexports' must be an array if present, got ${q6(
    reexports
  )}, for module ${q6(moduleSpecifier)}`;
}
var instantiate = (compartmentPrivateFields, moduleAliases2, moduleRecord) => {
  const { compartment, moduleSpecifier, resolvedImports, moduleSource } = moduleRecord;
  const { instances } = weakmapGet(compartmentPrivateFields, compartment);
  if (mapHas(instances, moduleSpecifier)) {
    return mapGet(instances, moduleSpecifier);
  }
  validateModuleSource(moduleSource, moduleSpecifier);
  const importedInstances = new Map2();
  let moduleInstance;
  if (mayBePrecompiledModuleSource(moduleSource)) {
    validatePrecompiledModuleSource(moduleSource, moduleSpecifier);
    moduleInstance = makeModuleInstance(
      compartmentPrivateFields,
      moduleAliases2,
      moduleRecord,
      importedInstances
    );
  } else if (mayBeVirtualModuleSource(moduleSource)) {
    validateVirtualModuleSource(moduleSource, moduleSpecifier);
    moduleInstance = makeVirtualModuleInstance(
      compartmentPrivateFields,
      moduleSource,
      compartment,
      moduleAliases2,
      moduleSpecifier,
      resolvedImports
    );
  } else {
    throw TypeError2(`Invalid module source, got ${q6(moduleSource)}`);
  }
  mapSet(instances, moduleSpecifier, moduleInstance);
  for (const [importSpecifier, resolvedSpecifier] of entries(resolvedImports)) {
    const importedInstance = link(
      compartmentPrivateFields,
      moduleAliases2,
      compartment,
      resolvedSpecifier
    );
    mapSet(importedInstances, importSpecifier, importedInstance);
  }
  return moduleInstance;
};

// node_modules/ses/src/compartment.js
var moduleAliases = new WeakMap2();
var privateFields = new WeakMap2();
var InertCompartment = function Compartment(_endowments = {}, _modules = {}, _options = {}) {
  throw TypeError2(
    "Compartment.prototype.constructor is not a valid constructor."
  );
};
var compartmentImportNow = (compartment, specifier) => {
  const { execute, exportsProxy } = link(
    privateFields,
    moduleAliases,
    compartment,
    specifier
  );
  execute();
  return exportsProxy;
};
var CompartmentPrototype = {
  constructor: InertCompartment,
  get globalThis() {
    return (
      /** @type {CompartmentFields} */
      weakmapGet(privateFields, this).globalObject
    );
  },
  get name() {
    return (
      /** @type {CompartmentFields} */
      weakmapGet(privateFields, this).name
    );
  },
  get __noNamespaceBox__() {
    return (
      /** @type {CompartmentFields} */
      weakmapGet(privateFields, this).noNamespaceBox
    );
  },
  evaluate(source, options = {}) {
    const compartmentFields = weakmapGet(privateFields, this);
    return compartmentEvaluate(compartmentFields, source, options);
  },
  module(specifier) {
    if (typeof specifier !== "string") {
      throw TypeError2("first argument of module() must be a string");
    }
    const { exportsProxy } = getDeferredExports(
      this,
      weakmapGet(privateFields, this),
      moduleAliases,
      specifier
    );
    return exportsProxy;
  },
  async import(specifier) {
    const { noNamespaceBox, noAggregateLoadErrors } = (
      /** @type {CompartmentFields} */
      weakmapGet(privateFields, this)
    );
    if (typeof specifier !== "string") {
      throw TypeError2("first argument of import() must be a string");
    }
    return promiseThen(
      load(privateFields, moduleAliases, this, specifier, {
        noAggregateErrors: noAggregateLoadErrors
      }),
      () => {
        const namespace = compartmentImportNow(
          /** @type {Compartment} */
          this,
          specifier
        );
        if (noNamespaceBox) {
          return namespace;
        }
        return { namespace };
      }
    );
  },
  async load(specifier) {
    if (typeof specifier !== "string") {
      throw TypeError2("first argument of load() must be a string");
    }
    const { noAggregateLoadErrors } = (
      /** @type {CompartmentFields} */
      weakmapGet(privateFields, this)
    );
    return load(privateFields, moduleAliases, this, specifier, {
      noAggregateErrors: noAggregateLoadErrors
    });
  },
  importNow(specifier) {
    if (typeof specifier !== "string") {
      throw TypeError2("first argument of importNow() must be a string");
    }
    const { noAggregateLoadErrors } = (
      /** @type {CompartmentFields} */
      weakmapGet(privateFields, this)
    );
    loadNow(privateFields, moduleAliases, this, specifier, {
      noAggregateErrors: noAggregateLoadErrors
    });
    return compartmentImportNow(
      /** @type {Compartment} */
      this,
      specifier
    );
  }
};
defineProperties(CompartmentPrototype, {
  [toStringTagSymbol]: {
    value: "Compartment",
    writable: false,
    enumerable: false,
    configurable: true
  }
});
defineProperties(InertCompartment, {
  prototype: { value: CompartmentPrototype }
});
var compartmentOptions = (...args) => {
  if (args.length === 0) {
    return {};
  }
  if (args.length === 1 && typeof args[0] === "object" && args[0] !== null && "__options__" in args[0]) {
    const { __options__, ...options } = args[0];
    assert2(
      __options__ === true,
      `Compartment constructor only supports true __options__ sigil, got ${__options__}`
    );
    return options;
  } else {
    const [
      globals = (
        /** @type {Map<string, any>} */
        {}
      ),
      modules = (
        /** @type {Map<string, ModuleDescriptor>} */
        {}
      ),
      options = {}
    ] = (
      /** @type {LegacyCompartmentOptionsArgs} */
      args
    );
    assertEqual(
      options.modules,
      void 0,
      `Compartment constructor must receive either a module map argument or modules option, not both`
    );
    assertEqual(
      options.globals,
      void 0,
      `Compartment constructor must receive either globals argument or option, not both`
    );
    return {
      ...options,
      globals,
      modules
    };
  }
};
var makeCompartmentConstructor = (targetMakeCompartmentConstructor, intrinsics, markVirtualizedNativeFunction3, { parentCompartment = void 0, enforceNew = false } = {}) => {
  function Compartment2(...args) {
    if (enforceNew && new.target === void 0) {
      throw TypeError2(
        "Class constructor Compartment cannot be invoked without 'new'"
      );
    }
    const {
      name = "<unknown>",
      transforms: transforms2 = [],
      __shimTransforms__ = [],
      globals: endowmentsOption = {},
      modules: moduleMapOption = {},
      resolveHook,
      importHook,
      importNowHook,
      moduleMapHook,
      importMetaHook,
      __noNamespaceBox__: noNamespaceBox = false,
      noAggregateLoadErrors = false
    } = compartmentOptions(
      .../** @type {Parameters<typeof compartmentOptions>} */
      args
    );
    const globalTransforms = arrayFlatMap(
      [transforms2, __shimTransforms__],
      identity
    );
    const endowments = { __proto__: null, ...endowmentsOption };
    const moduleMap = { __proto__: null, ...moduleMapOption };
    const moduleRecords = new Map2();
    const instances = new Map2();
    const deferredExports = new Map2();
    const globalObject = {};
    const compartment = (
      /** @type {Compartment} */
      this
    );
    setGlobalObjectSymbolUnscopables(globalObject);
    setGlobalObjectConstantProperties(globalObject);
    const { safeEvaluate } = makeSafeEvaluator({
      globalObject,
      globalTransforms,
      sloppyGlobalsMode: false
    });
    setGlobalObjectMutableProperties(globalObject, {
      intrinsics,
      newGlobalPropertyNames: sharedGlobalPropertyNames,
      makeCompartmentConstructor: targetMakeCompartmentConstructor,
      parentCompartment: compartment,
      markVirtualizedNativeFunction: markVirtualizedNativeFunction3
    });
    setGlobalObjectEvaluators(
      globalObject,
      safeEvaluate,
      markVirtualizedNativeFunction3
    );
    assign(globalObject, endowments);
    const compartmentImport = async (fullSpecifier) => {
      if (typeof resolveHook !== "function") {
        throw TypeError2(
          `Compartment does not support dynamic import: no configured resolveHook for compartment ${quote(name)}`
        );
      }
      await load(privateFields, moduleAliases, compartment, fullSpecifier, {
        noAggregateErrors: noAggregateLoadErrors
      });
      const { execute, exportsProxy } = link(
        privateFields,
        moduleAliases,
        compartment,
        fullSpecifier
      );
      execute();
      return exportsProxy;
    };
    weakmapSet(privateFields, compartment, {
      name: `${name}`,
      globalTransforms,
      globalObject,
      safeEvaluate,
      resolveHook,
      importHook,
      importNowHook,
      moduleMap,
      moduleMapHook,
      importMetaHook,
      moduleRecords,
      __shimTransforms__,
      deferredExports,
      instances,
      parentCompartment,
      noNamespaceBox,
      compartmentImport,
      noAggregateLoadErrors
    });
  }
  Compartment2.prototype = CompartmentPrototype;
  return Compartment2;
};

// node_modules/ses/src/get-anonymous-intrinsics.js
function getConstructorOf(obj) {
  return getPrototypeOf(obj).constructor;
}
function makeArguments() {
  return arguments;
}
var getAnonymousIntrinsics = () => {
  const InertFunction = FERAL_FUNCTION.prototype.constructor;
  const argsCalleeDesc = getOwnPropertyDescriptor(makeArguments(), "callee");
  const ThrowTypeError = argsCalleeDesc && argsCalleeDesc.get;
  const StringIteratorObject = iterateString(new String2());
  const StringIteratorPrototype = getPrototypeOf(StringIteratorObject);
  const RegExpStringIterator = regexpPrototype[matchAllSymbol] && matchAllRegExp(/./, "");
  const RegExpStringIteratorPrototype = RegExpStringIterator && getPrototypeOf(RegExpStringIterator);
  const ArrayIteratorObject = iterateArray([]);
  const ArrayIteratorPrototype = getPrototypeOf(ArrayIteratorObject);
  const TypedArray2 = getPrototypeOf(FERAL_FLOAT64_ARRAY);
  const MapIteratorObject = iterateMap(new Map2());
  const MapIteratorPrototype = getPrototypeOf(MapIteratorObject);
  const SetIteratorObject = iterateSet(new Set2());
  const SetIteratorPrototype = getPrototypeOf(SetIteratorObject);
  const IteratorPrototype = getPrototypeOf(ArrayIteratorPrototype);
  function* GeneratorFunctionInstance() {
  }
  const GeneratorFunction = getConstructorOf(GeneratorFunctionInstance);
  const Generator = GeneratorFunction.prototype;
  async function AsyncFunctionInstance2() {
  }
  const AsyncFunction = getConstructorOf(AsyncFunctionInstance2);
  const intrinsics = {
    "%InertFunction%": InertFunction,
    "%ArrayIteratorPrototype%": ArrayIteratorPrototype,
    "%InertAsyncFunction%": AsyncFunction,
    "%Generator%": Generator,
    "%InertGeneratorFunction%": GeneratorFunction,
    "%IteratorPrototype%": IteratorPrototype,
    "%MapIteratorPrototype%": MapIteratorPrototype,
    "%RegExpStringIteratorPrototype%": RegExpStringIteratorPrototype,
    "%SetIteratorPrototype%": SetIteratorPrototype,
    "%StringIteratorPrototype%": StringIteratorPrototype,
    "%ThrowTypeError%": ThrowTypeError,
    "%TypedArray%": TypedArray2,
    "%InertCompartment%": InertCompartment
  };
  if (AsyncGeneratorFunctionInstance !== void 0) {
    const AsyncGeneratorFunction = getConstructorOf(
      AsyncGeneratorFunctionInstance
    );
    const AsyncGenerator = AsyncGeneratorFunction.prototype;
    const AsyncGeneratorPrototype = AsyncGenerator.prototype;
    const AsyncIteratorPrototype = getPrototypeOf(AsyncGeneratorPrototype);
    assign(intrinsics, {
      "%AsyncGenerator%": AsyncGenerator,
      "%InertAsyncGeneratorFunction%": AsyncGeneratorFunction,
      "%AsyncGeneratorPrototype%": AsyncGeneratorPrototype,
      "%AsyncIteratorPrototype%": AsyncIteratorPrototype
    });
  }
  if (universalThis.Iterator) {
    intrinsics["%IteratorHelperPrototype%"] = getPrototypeOf(
      // eslint-disable-next-line @endo/no-polymorphic-call
      universalThis.Iterator.from([]).take(0)
    );
    intrinsics["%WrapForValidIteratorPrototype%"] = getPrototypeOf(
      // eslint-disable-next-line @endo/no-polymorphic-call
      universalThis.Iterator.from({
        next() {
          return { value: void 0 };
        }
      })
    );
  }
  if (typeof universalThis.URLSearchParams === "function") {
    intrinsics["%URLSearchParamsIteratorPrototype%"] = getPrototypeOf(
      // eslint-disable-next-line @endo/no-polymorphic-call
      new universalThis.URLSearchParams().entries()
    );
  }
  if (universalThis.AsyncIterator) {
    intrinsics["%AsyncIteratorHelperPrototype%"] = getPrototypeOf(
      // eslint-disable-next-line @endo/no-polymorphic-call
      universalThis.AsyncIterator.from([]).take(0)
    );
    intrinsics["%WrapForValidAsyncIteratorPrototype%"] = getPrototypeOf(
      // eslint-disable-next-line @endo/no-polymorphic-call
      universalThis.AsyncIterator.from({ next() {
      } })
    );
  }
  return intrinsics;
};

// node_modules/ses/src/tame-harden.js
var tameHarden = (safeHarden2, hardenTaming) => {
  if (hardenTaming === "safe") {
    return safeHarden2;
  }
  Object.isExtensible = () => false;
  Object.isFrozen = () => true;
  Object.isSealed = () => true;
  Reflect.isExtensible = () => false;
  if (safeHarden2.isFake) {
    return safeHarden2;
  }
  const fakeHarden = (arg) => arg;
  fakeHarden.isFake = true;
  return freeze(fakeHarden);
};
freeze(tameHarden);

// node_modules/ses/src/tame-symbol-constructor.js
var tameSymbolConstructor = () => {
  const OriginalSymbol = Symbol2;
  const SymbolPrototype = OriginalSymbol.prototype;
  const SharedSymbol = functionBind(Symbol2, void 0);
  defineProperties(SymbolPrototype, {
    constructor: {
      value: SharedSymbol
      // leave other `constructor` attributes as is
    }
  });
  const originalDescsEntries = entries(
    getOwnPropertyDescriptors(OriginalSymbol)
  );
  const descs = fromEntries(
    arrayMap(originalDescsEntries, ([name, desc]) => [
      name,
      { ...desc, configurable: true }
    ])
  );
  defineProperties(SharedSymbol, descs);
  return { "%SharedSymbol%": SharedSymbol };
};

// node_modules/ses/src/tame-faux-data-properties.js
var throws = (thunk) => {
  try {
    thunk();
    return false;
  } catch (_err) {
    return true;
  }
};
var tameFauxDataProperty = (obj, prop, expectedValue) => {
  if (obj === void 0) {
    return false;
  }
  const desc = getOwnPropertyDescriptor(obj, prop);
  if (!desc || "value" in desc) {
    return false;
  }
  const { get, set } = desc;
  if (typeof get !== "function" || typeof set !== "function") {
    return false;
  }
  if (get() !== expectedValue) {
    return false;
  }
  if (apply(get, obj, []) !== expectedValue) {
    return false;
  }
  const testValue = "Seems to be a setter";
  const subject1 = { __proto__: null };
  apply(set, subject1, [testValue]);
  if (subject1[prop] !== testValue) {
    return false;
  }
  const subject2 = { __proto__: obj };
  apply(set, subject2, [testValue]);
  if (subject2[prop] !== testValue) {
    return false;
  }
  if (!throws(() => apply(set, obj, [expectedValue]))) {
    return false;
  }
  if ("originalValue" in get) {
    return false;
  }
  if (desc.configurable === false) {
    return false;
  }
  defineProperty(obj, prop, {
    value: expectedValue,
    writable: true,
    enumerable: desc.enumerable,
    configurable: true
  });
  return true;
};
var tameFauxDataProperties = (intrinsics) => {
  tameFauxDataProperty(
    intrinsics["%IteratorPrototype%"],
    "constructor",
    intrinsics.Iterator
  );
  tameFauxDataProperty(
    intrinsics["%IteratorPrototype%"],
    toStringTagSymbol,
    "Iterator"
  );
};

// node_modules/ses/src/tame-regenerator-runtime.js
var tameRegeneratorRuntime = () => {
  const iter = iteratorPrototype[iteratorSymbol];
  defineProperty(iteratorPrototype, iteratorSymbol, {
    configurable: true,
    get() {
      return iter;
    },
    set(value) {
      if (this === iteratorPrototype) return;
      if (hasOwn(this, iteratorSymbol)) {
        this[iteratorSymbol] = value;
      }
      defineProperty(this, iteratorSymbol, {
        value,
        writable: true,
        enumerable: true,
        configurable: true
      });
    }
  });
};

// node_modules/ses/src/shim-arraybuffer-transfer.js
var shimArrayBufferTransfer = () => {
  if (typeof arrayBufferPrototype.transfer === "function") {
    return {};
  }
  const clone = universalThis.structuredClone;
  if (typeof clone !== "function") {
    return {};
  }
  const methods2 = {
    /**
     * @param {number} [newLength]
     */
    transfer(newLength = void 0) {
      const oldLength = arrayBufferGetByteLength(this);
      if (newLength === void 0 || newLength === oldLength) {
        return clone(this, { transfer: [this] });
      }
      if (typeof newLength !== "number") {
        throw TypeError2(`transfer newLength if provided must be a number`);
      }
      if (newLength > oldLength) {
        const result = new ArrayBuffer2(newLength);
        const taOld = new Uint8Array2(this);
        const taNew = new Uint8Array2(result);
        typedArraySet(taNew, taOld);
        clone(this, { transfer: [this] });
        return result;
      } else {
        const result = arrayBufferSlice(this, 0, newLength);
        clone(this, { transfer: [this] });
        return result;
      }
    }
  };
  defineProperty(arrayBufferPrototype, "transfer", {
    // @ts-expect-error
    value: methods2.transfer,
    writable: true,
    enumerable: false,
    configurable: true
  });
  return {};
};

// node_modules/ses/src/reporting.js
var consoleReporter = {
  warn(...args) {
    universalThis.console.warn(...args);
  },
  error(...args) {
    universalThis.console.error(...args);
  },
  ...universalThis.console?.groupCollapsed ? {
    groupCollapsed(...args) {
      universalThis.console.groupCollapsed(...args);
    }
  } : void 0,
  ...universalThis.console?.groupEnd ? {
    groupEnd() {
      universalThis.console.groupEnd();
    }
  } : void 0
};
var makeReportPrinter = (print) => {
  let indent = false;
  const printIndent = (...args) => {
    if (indent) {
      print(" ", ...args);
    } else {
      print(...args);
    }
  };
  return (
    /** @type {GroupReporter} */
    {
      warn(...args) {
        printIndent(...args);
      },
      error(...args) {
        printIndent(...args);
      },
      groupCollapsed(...args) {
        assert2(!indent);
        print(...args);
        indent = true;
      },
      groupEnd() {
        indent = false;
      }
    }
  );
};
var mute = () => {
};
var chooseReporter = (reporting) => {
  if (reporting === "none") {
    return makeReportPrinter(mute);
  }
  if (universalThis.console !== void 0) {
    if (reporting === "console" || // asks for console explicitly
    universalThis.window === universalThis || // likely on browser
    universalThis.importScripts !== void 0) {
      return consoleReporter;
    }
    assert2(reporting === "platform");
    return makeReportPrinter(consoleReporter.error);
  }
  if (universalThis.print !== void 0) {
    return makeReportPrinter(universalThis.print);
  }
  return makeReportPrinter(mute);
};
var reportInGroup = (groupLabel, console2, callback) => {
  const { warn: warn2, error, groupCollapsed, groupEnd } = console2;
  const grouping = groupCollapsed && groupEnd;
  let groupStarted = false;
  try {
    return callback({
      warn(...args) {
        if (grouping && !groupStarted) {
          groupCollapsed(groupLabel);
          groupStarted = true;
        }
        warn2(...args);
      },
      error(...args) {
        if (grouping && !groupStarted) {
          groupCollapsed(groupLabel);
          groupStarted = true;
        }
        error(...args);
      }
    });
  } finally {
    if (grouping && groupStarted) {
      groupEnd();
      groupStarted = false;
    }
  }
};

// node_modules/ses/src/lockdown.js
var { Fail: Fail8, details: X, quote: q7 } = assert2;
var priorRepairIntrinsics;
var priorHardenIntrinsics;
var safeHarden = makeHardener();
var probeHostEvaluators = () => {
  let functionAllowed;
  try {
    functionAllowed = FERAL_FUNCTION("return true")();
  } catch (_error) {
    functionAllowed = false;
  }
  let evalAllowed;
  try {
    evalAllowed = FERAL_EVAL("true");
  } catch (_error) {
    evalAllowed = false;
  }
  let directEvalAllowed;
  if (functionAllowed && evalAllowed) {
    directEvalAllowed = FERAL_FUNCTION(
      "eval",
      "SES_changed",
      `        eval("SES_changed = true");
        return SES_changed;
      `
    )(FERAL_EVAL, false);
    if (!directEvalAllowed) {
      delete universalThis.SES_changed;
    }
  }
  return { functionAllowed, evalAllowed, directEvalAllowed };
};
var repairIntrinsics = (options = {}) => {
  const {
    errorTaming = (
      /** @type {'safe' | 'unsafe' | 'unsafe-debug'} */
      getEnvironmentOption("LOCKDOWN_ERROR_TAMING", "safe", ["unsafe", "unsafe-debug"])
    ),
    errorTrapping = (
      /** @type {'platform' | 'none' | 'report' | 'abort' | 'exit'} */
      getEnvironmentOption("LOCKDOWN_ERROR_TRAPPING", "platform", [
        "none",
        "report",
        "abort",
        "exit"
      ])
    ),
    reporting = (
      /** @type {'platform' | 'console' | 'none'} */
      getEnvironmentOption("LOCKDOWN_REPORTING", "platform", ["console", "none"])
    ),
    unhandledRejectionTrapping = (
      /** @type {'none' | 'report'} */
      getEnvironmentOption("LOCKDOWN_UNHANDLED_REJECTION_TRAPPING", "report", ["none"])
    ),
    regExpTaming = (
      /** @type {'safe' | 'unsafe'} */
      getEnvironmentOption("LOCKDOWN_REGEXP_TAMING", "safe", ["unsafe"])
    ),
    localeTaming = (
      /** @type {'safe' | 'unsafe'} */
      getEnvironmentOption("LOCKDOWN_LOCALE_TAMING", "safe", ["unsafe"])
    ),
    consoleTaming = (
      /** @type {'unsafe' | 'safe'} */
      getEnvironmentOption("LOCKDOWN_CONSOLE_TAMING", "safe", ["unsafe"])
    ),
    overrideTaming = (
      /** @type {'moderate' | 'min' | 'severe'} */
      getEnvironmentOption("LOCKDOWN_OVERRIDE_TAMING", "moderate", ["min", "severe"])
    ),
    stackFiltering = (
      /** @type {'concise' | 'omit-frames' | 'shorten-paths' | 'verbose'} */
      getEnvironmentOption("LOCKDOWN_STACK_FILTERING", "concise", [
        "omit-frames",
        "shorten-paths",
        "verbose"
      ])
    ),
    domainTaming = (
      /** @type {'safe' | 'unsafe'} */
      getEnvironmentOption("LOCKDOWN_DOMAIN_TAMING", "safe", ["unsafe"])
    ),
    evalTaming = (
      /** @type {'safe-eval' | 'unsafe-eval' | 'no-eval'} */
      getEnvironmentOption("LOCKDOWN_EVAL_TAMING", "safe-eval", [
        "unsafe-eval",
        "no-eval",
        // deprecated
        "safeEval",
        "unsafeEval",
        "noEval"
      ])
    ),
    overrideDebug = (
      /** @type {string[]} */
      arrayFilter(
        stringSplit(getEnvironmentOption("LOCKDOWN_OVERRIDE_DEBUG", ""), ","),
        /** @param {string} debugName */
        (debugName) => debugName !== ""
      )
    ),
    legacyRegeneratorRuntimeTaming = (
      /** @type {'safe' | 'unsafe-ignore'} */
      getEnvironmentOption("LOCKDOWN_LEGACY_REGENERATOR_RUNTIME_TAMING", "safe", [
        "unsafe-ignore"
      ])
    ),
    __hardenTaming__ = (
      /** @type {'safe' | 'unsafe'} */
      getEnvironmentOption("LOCKDOWN_HARDEN_TAMING", "safe", ["unsafe"])
    ),
    urlBlobTaming = (
      /** @type {'retain' | 'remove'} */
      getEnvironmentOption("LOCKDOWN_URL_BLOB_TAMING", "retain", ["remove"])
    ),
    dateTaming,
    // deprecated
    mathTaming,
    // deprecated
    ...extraOptions
  } = options;
  const extraOptionsNames = ownKeys(extraOptions);
  extraOptionsNames.length === 0 || Fail8`lockdown(): non supported option ${q7(extraOptionsNames)}`;
  const reporter = chooseReporter(reporting);
  const { warn: warn2 } = reporter;
  if (dateTaming !== void 0) {
    warn2(
      `SES The 'dateTaming' option is deprecated and does nothing. In the future specifying it will be an error.`
    );
  }
  if (mathTaming !== void 0) {
    warn2(
      `SES The 'mathTaming' option is deprecated and does nothing. In the future specifying it will be an error.`
    );
  }
  priorRepairIntrinsics === void 0 || // eslint-disable-next-line @endo/no-polymorphic-call
  assert2.fail(
    X`Already locked down at ${priorRepairIntrinsics} (SES_ALREADY_LOCKED_DOWN)`,
    TypeError2
  );
  priorRepairIntrinsics = TypeError2("Prior lockdown (SES_ALREADY_LOCKED_DOWN)");
  priorRepairIntrinsics.stack;
  const { functionAllowed, evalAllowed, directEvalAllowed } = probeHostEvaluators();
  if (directEvalAllowed === false && evalTaming === "safe-eval" && (functionAllowed || evalAllowed)) {
    throw TypeError2(
      "SES cannot initialize unless 'eval' is the original intrinsic 'eval', suitable for direct eval (dynamically scoped eval) (SES_DIRECT_EVAL)"
    );
  }
  const seemsToBeLockedDown = () => {
    return universalThis.Function.prototype.constructor !== universalThis.Function && // @ts-ignore harden is absent on globalThis type def.
    typeof universalThis.harden === "function" && // @ts-ignore lockdown is absent on globalThis type def.
    typeof universalThis.lockdown === "function" && universalThis.Date.prototype.constructor !== universalThis.Date && typeof universalThis.Date.now === "function" && // @ts-ignore does not recognize that Date constructor is a special
    // Function.
    // eslint-disable-next-line @endo/no-polymorphic-call
    is(universalThis.Date.prototype.constructor.now(), NaN);
  };
  if (seemsToBeLockedDown()) {
    throw TypeError2(
      `Already locked down but not by this SES instance (SES_MULTIPLE_INSTANCES)`
    );
  }
  tameDomains(domainTaming);
  const markVirtualizedNativeFunction3 = tameFunctionToString();
  const { addIntrinsics, completePrototypes, finalIntrinsics } = makeIntrinsicsCollector(reporter);
  const tamedHarden = tameHarden(safeHarden, __hardenTaming__);
  addIntrinsics({ harden: tamedHarden });
  addIntrinsics(tameFunctionConstructors());
  addIntrinsics(tameDateConstructor());
  addIntrinsics(tameErrorConstructor(errorTaming, stackFiltering));
  addIntrinsics(tameMathObject());
  addIntrinsics(tame_temporal_object_default());
  tameNaNSideChannel();
  addIntrinsics(tameRegExpConstructor(regExpTaming));
  addIntrinsics(tameSymbolConstructor());
  addIntrinsics(tameUrlConstructor(urlBlobTaming));
  addIntrinsics(shimArrayBufferTransfer());
  addIntrinsics(tameModuleSource());
  addIntrinsics(getAnonymousIntrinsics());
  completePrototypes();
  const intrinsics = finalIntrinsics();
  const symbolForHarden2 = symbolFor("harden");
  const priorHarden = intrinsics.Object[symbolForHarden2];
  if (priorHarden) {
    if (priorHarden.lockdownError) {
      throw priorHarden.lockdownError;
    }
    throw new TypeError2(
      "Cannot lockdown (repairIntrinsics) if a prior harden implementation has been used and installed. Check for libraries using @endo/harden before lockdown."
    );
  }
  intrinsics.Object[symbolForHarden2] = tamedHarden;
  const hostIntrinsics = { __proto__: null };
  if (typeof universalThis.Buffer === "function") {
    hostIntrinsics.Buffer = universalThis.Buffer;
  }
  let optGetStackString;
  if (errorTaming === "safe") {
    optGetStackString = intrinsics["%InitialGetStackString%"];
  }
  const consoleRecord = tameConsole(
    consoleTaming,
    errorTrapping,
    unhandledRejectionTrapping,
    optGetStackString
  );
  universalThis.console = /** @type {Console} */
  consoleRecord.console;
  if (typeof /** @type {any} */
  consoleRecord.console._times === "object") {
    hostIntrinsics.SafeMap = getPrototypeOf(
      // eslint-disable-next-line no-underscore-dangle
      /** @type {any} */
      consoleRecord.console._times
    );
  }
  if (errorTaming !== "unsafe" && errorTaming !== "unsafe-debug") {
    universalThis.assert = makeAssert();
  }
  tameLocaleMethods(intrinsics, localeTaming);
  tameFauxDataProperties(intrinsics);
  reportInGroup(
    "SES Removing unpermitted intrinsics",
    reporter,
    (groupReporter) => removeUnpermittedIntrinsics(
      intrinsics,
      markVirtualizedNativeFunction3,
      groupReporter
    )
  );
  setGlobalObjectConstantProperties(universalThis);
  setGlobalObjectMutableProperties(universalThis, {
    intrinsics,
    newGlobalPropertyNames: initialGlobalPropertyNames,
    makeCompartmentConstructor,
    markVirtualizedNativeFunction: markVirtualizedNativeFunction3
  });
  if (evalTaming === "no-eval" || // deprecated
  evalTaming === "noEval") {
    setGlobalObjectEvaluators(
      universalThis,
      noEvalEvaluate,
      markVirtualizedNativeFunction3
    );
  } else if (evalTaming === "safe-eval" || // deprecated
  evalTaming === "safeEval") {
    const { safeEvaluate } = makeSafeEvaluator({ globalObject: universalThis });
    setGlobalObjectEvaluators(
      universalThis,
      safeEvaluate,
      markVirtualizedNativeFunction3
    );
  } else if (evalTaming === "unsafe-eval" || // deprecated
  evalTaming === "unsafeEval") {
  }
  const hardenIntrinsics = () => {
    priorHardenIntrinsics === void 0 || // eslint-disable-next-line @endo/no-polymorphic-call
    assert2.fail(
      X`Already locked down at ${priorHardenIntrinsics} (SES_ALREADY_LOCKED_DOWN)`,
      TypeError2
    );
    priorHardenIntrinsics = TypeError2(
      "Prior lockdown (SES_ALREADY_LOCKED_DOWN)"
    );
    priorHardenIntrinsics.stack;
    reportInGroup(
      "SES Enabling property overrides",
      reporter,
      (groupReporter) => enablePropertyOverrides(
        intrinsics,
        overrideTaming,
        groupReporter,
        overrideDebug
      )
    );
    if (legacyRegeneratorRuntimeTaming === "unsafe-ignore") {
      tameRegeneratorRuntime();
    }
    const toHarden = {
      intrinsics,
      hostIntrinsics,
      globals: {
        // Harden evaluators
        Function: universalThis.Function,
        eval: universalThis.eval,
        // @ts-ignore Compartment does exist on globalThis
        Compartment: universalThis.Compartment,
        // Harden Symbol
        Symbol: universalThis.Symbol
      }
    };
    for (const prop of getOwnPropertyNames(initialGlobalPropertyNames)) {
      toHarden.globals[prop] = universalThis[prop];
    }
    tamedHarden(toHarden);
    return tamedHarden;
  };
  return hardenIntrinsics;
};

// node_modules/ses/src/lockdown-shim.js
universalThis.lockdown = (options) => {
  const hardenIntrinsics = repairIntrinsics(options);
  universalThis.harden = hardenIntrinsics();
};
universalThis.repairIntrinsics = (options) => {
  const hardenIntrinsics = repairIntrinsics(options);
  universalThis.hardenIntrinsics = () => {
    universalThis.harden = hardenIntrinsics();
  };
};

// node_modules/ses/src/compartment-shim.js
var markVirtualizedNativeFunction2 = tameFunctionToString();
var muteReporter = chooseReporter("none");
universalThis.Compartment = makeCompartmentConstructor(
  makeCompartmentConstructor,
  // Any reporting that would need to be done should have already been done
  // during `lockdown()`.
  // See https://github.com/endojs/endo/pull/2624#discussion_r1840979770
  getGlobalIntrinsics(universalThis, muteReporter),
  markVirtualizedNativeFunction2,
  {
    enforceNew: true
  }
);

// node_modules/ses/src/assert-shim.js
universalThis.assert = makeAssert(void 0, true);

// node_modules/ses/src/console-shim.js
var makeCausalConsoleFromLoggerForSesAva = defineCausalConsoleFromLogger(loggedErrorHandler);
var MAKE_CAUSAL_CONSOLE_FROM_LOGGER_KEY_FOR_SES_AVA = symbolFor(
  "MAKE_CAUSAL_CONSOLE_FROM_LOGGER_KEY_FOR_SES_AVA"
);
universalThis[MAKE_CAUSAL_CONSOLE_FROM_LOGGER_KEY_FOR_SES_AVA] = makeCausalConsoleFromLoggerForSesAva;

// node_modules/@endo/harden/make-hardener.js
var {
  Array: Array4,
  JSON: JSON4,
  Number: Number3,
  Object: Object6,
  Reflect: Reflect5,
  Set: Set3,
  String: String4,
  Symbol: Symbol4,
  Uint8Array: Uint8Array4,
  WeakSet: WeakSet3
} = globalThis;
var {
  // The feral Error constructor is safe for internal use, but must not be
  // revealed to post-lockdown code in any compartment including the start
  // compartment since in V8 at least it bears stack inspection capabilities.
  Error: FERAL_ERROR2,
  TypeError: TypeError5
} = globalThis;
var {
  freeze: freeze6,
  getOwnPropertyDescriptor: getOwnPropertyDescriptor3,
  getOwnPropertyDescriptors: getOwnPropertyDescriptors3,
  getPrototypeOf: getPrototypeOf3,
  prototype: objectPrototype2,
  preventExtensions: preventExtensions2
} = Object6;
var { toStringTag: toStringTagSymbol3 } = Symbol4;
var { isInteger: isInteger2 } = Number3;
var { stringify: stringifyJson2 } = JSON4;
var { defineProperty: originalDefineProperty2 } = Object6;
var defineProperty3 = (object, prop, descriptor) => {
  const result = originalDefineProperty2(object, prop, descriptor);
  if (result !== object) {
    throw TypeError5(
      `Please report that the original defineProperty silently failed to set ${stringifyJson2(
        String4(prop)
      )}. (SES_DEFINE_PROPERTY_FAILED_SILENTLY)`
    );
  }
  return result;
};
var { apply: apply4, ownKeys: ownKeys3 } = Reflect5;
var { prototype: arrayPrototype2 } = Array4;
var { prototype: setPrototype2 } = Set3;
var { prototype: weaksetPrototype2 } = WeakSet3;
var { prototype: functionPrototype2 } = Function;
var typedArrayPrototype3 = getPrototypeOf3(Uint8Array4.prototype);
var { bind: bind2 } = functionPrototype2;
var uncurryThis3 = bind2.bind(bind2.call);
if (!("hasOwn" in Object6)) {
  const ObjectPrototypeHasOwnProperty = objectPrototype2.hasOwnProperty;
  const hasOwnShim = (obj, key) => {
    if (obj === void 0 || obj === null) {
      throw TypeError5("Cannot convert undefined or null to object");
    }
    return apply4(ObjectPrototypeHasOwnProperty, obj, [key]);
  };
  defineProperty3(Object6, "hasOwn", {
    value: hasOwnShim,
    writable: true,
    enumerable: false,
    configurable: true
  });
}
var { hasOwn: hasOwn2 } = Object6;
var arrayForEach2 = uncurryThis3(arrayPrototype2.forEach);
var setAdd2 = uncurryThis3(setPrototype2.add);
var setForEach2 = uncurryThis3(setPrototype2.forEach);
var setHas2 = uncurryThis3(setPrototype2.has);
var weaksetAdd2 = uncurryThis3(weaksetPrototype2.add);
var weaksetHas2 = uncurryThis3(weaksetPrototype2.has);
var isPrimitive2 = (val) => !val || typeof val !== "object" && typeof val !== "function";
var isError2 = (value) => value instanceof FERAL_ERROR2;
var makeTypeError2 = () => {
  try {
    null.null;
    throw TypeError5("obligatory");
  } catch (error) {
    return error;
  }
};
var typeErrorStackDesc2 = getOwnPropertyDescriptor3(makeTypeError2(), "stack");
var errorStackDesc2 = getOwnPropertyDescriptor3(Error("obligatory"), "stack");
var feralStackGetter2;
var feralStackSetter2;
if (typeErrorStackDesc2 !== void 0 && typeErrorStackDesc2.get !== void 0) {
  if (
    // In the v8 case as we understand it, all errors have an own stack
    // accessor property, but within the same realm, all these accessor
    // properties have the same getter and have the same setter.
    // This is therefore the case that we repair.
    errorStackDesc2 !== void 0 && typeof typeErrorStackDesc2.get === "function" && typeErrorStackDesc2.get === errorStackDesc2.get && typeof typeErrorStackDesc2.set === "function" && typeErrorStackDesc2.set === errorStackDesc2.set
  ) {
    feralStackGetter2 = freeze6(typeErrorStackDesc2.get);
    feralStackSetter2 = freeze6(typeErrorStackDesc2.set);
  } else {
    throw TypeError5(
      "Unexpected Error own stack accessor functions (SES_UNEXPECTED_ERROR_OWN_STACK_ACCESSOR)"
    );
  }
}
var FERAL_STACK_GETTER2 = feralStackGetter2;
var FERAL_STACK_SETTER2 = feralStackSetter2;
var assert3 = (condition) => {
  if (!condition) {
    throw new TypeError5("assertion failed");
  }
};
var typedArrayToStringTag2 = getOwnPropertyDescriptor3(
  typedArrayPrototype3,
  toStringTagSymbol3
);
assert3(typedArrayToStringTag2);
var getTypedArrayToStringTag2 = typedArrayToStringTag2.get;
assert3(getTypedArrayToStringTag2);
var isTypedArray2 = (object) => {
  const tag = apply4(getTypedArrayToStringTag2, object, []);
  return tag !== void 0;
};
var isCanonicalIntegerIndexString2 = (propertyKey) => {
  const n = +String4(propertyKey);
  return isInteger2(n) && String4(n) === propertyKey;
};
var freezeTypedArray2 = (array) => {
  preventExtensions2(array);
  arrayForEach2(ownKeys3(array), (name) => {
    const desc = getOwnPropertyDescriptor3(array, name);
    assert3(desc);
    if (!isCanonicalIntegerIndexString2(name)) {
      defineProperty3(array, name, {
        ...desc,
        writable: false,
        configurable: false
      });
    }
  });
};
var makeHardener2 = ({ traversePrototypes = false } = {}) => {
  const hardened = new WeakSet3();
  const { harden: harden3 } = {
    /**
     * @template T
     * @param {T} root
     * @returns {T}
     */
    harden(root) {
      const toFreeze = new Set3();
      function enqueue(val) {
        if (isPrimitive2(val)) {
          return;
        }
        const type = typeof val;
        if (type !== "object" && type !== "function") {
          throw TypeError5(`Unexpected typeof: ${type}`);
        }
        if (weaksetHas2(hardened, val) || setHas2(toFreeze, val)) {
          return;
        }
        setAdd2(toFreeze, val);
      }
      const baseFreezeAndTraverse = (obj) => {
        if (isTypedArray2(obj)) {
          freezeTypedArray2(obj);
        } else {
          freeze6(obj);
        }
        const descs = getOwnPropertyDescriptors3(obj);
        if (traversePrototypes) {
          const proto = getPrototypeOf3(obj);
          enqueue(proto);
        }
        arrayForEach2(ownKeys3(descs), (name) => {
          const desc = descs[
            /** @type {string} */
            name
          ];
          if (hasOwn2(desc, "value")) {
            enqueue(desc.value);
          } else {
            enqueue(desc.get);
            enqueue(desc.set);
          }
        });
      };
      const freezeAndTraverse = FERAL_STACK_GETTER2 === void 0 && FERAL_STACK_SETTER2 === void 0 ? (
        // On platforms without v8's error own stack accessor problem,
        // don't pay for any extra overhead.
        baseFreezeAndTraverse
      ) : (obj) => {
        if (isError2(obj)) {
          const stackDesc2 = getOwnPropertyDescriptor3(obj, "stack");
          if (stackDesc2 && stackDesc2.get === FERAL_STACK_GETTER2 && stackDesc2.configurable) {
            defineProperty3(obj, "stack", {
              // NOTE: Calls getter during harden, which seems dangerous.
              // But we're only calling the problematic getter whose
              // hazards we think we understand.
              // @ts-expect-error TS should know FERAL_STACK_GETTER
              // cannot be `undefined` here.
              // See https://github.com/endojs/endo/pull/2232#discussion_r1575179471
              value: apply4(FERAL_STACK_GETTER2, obj, [])
            });
          }
        }
        return baseFreezeAndTraverse(obj);
      };
      const dequeue = () => {
        setForEach2(toFreeze, freezeAndTraverse);
      };
      const markHardened = (value) => {
        weaksetAdd2(hardened, value);
      };
      const commit = () => {
        setForEach2(toFreeze, markHardened);
      };
      enqueue(root);
      dequeue();
      commit();
      return root;
    }
  };
  return harden3;
};

// node_modules/@endo/harden/make-selector.js
var symbolForHarden = /* @__PURE__ */ Symbol.for("harden");
var makeHardenerSelector = (makeHardener3) => {
  const selectHarden = () => {
    const { [symbolForHarden]: objectHarden } = Object;
    if (objectHarden) {
      if (typeof objectHarden !== "function") {
        throw new Error("@endo/harden expected callable Object[@harden]");
      }
      return objectHarden;
    }
    const { harden: globalHarden } = globalThis;
    if (globalHarden) {
      if (typeof globalHarden !== "function") {
        throw new Error("@endo/harden expected callable globalThis.harden");
      }
      return globalHarden;
    }
    const harden4 = makeHardener3();
    Object.defineProperty(Object, symbolForHarden, {
      value: harden4,
      configurable: false,
      writable: false
    });
    return harden4;
  };
  let selectedHarden;
  const harden3 = (object) => {
    if (!selectedHarden) {
      selectedHarden = selectHarden();
    }
    return selectedHarden(object);
  };
  Object.freeze(harden3);
  return harden3;
};

// node_modules/@endo/harden/index.js
var harden2 = makeHardenerSelector(
  () => makeHardener2({ traversePrototypes: false })
);
var harden_default = harden2;

// node_modules/@endo/eventual-send/src/track-turns.js
var hiddenPriorError;
var hiddenCurrentTurn = 0;
var hiddenCurrentEvent = 0;
var VERBOSE = environmentOptionsListHas("DEBUG", "track-turns");
var ENABLED = (
  /** @type {'disabled' | 'enabled'} */
  getEnvironmentOption("TRACK_TURNS", "disabled", ["enabled"]) === "enabled"
);
var addRejectionNote = (detailsNote) => (reason) => {
  if (reason instanceof Error) {
    globalThis.assert.note(reason, detailsNote);
  }
  if (VERBOSE) {
    console.log("REJECTED at top of event loop", reason);
  }
};
var wrapFunction = (func, sendingError, X6) => (...args) => {
  hiddenPriorError = sendingError;
  hiddenCurrentTurn += 1;
  hiddenCurrentEvent = 0;
  try {
    let result;
    try {
      result = func(...args);
    } catch (err) {
      if (err instanceof Error) {
        globalThis.assert.note(
          err,
          X6`Thrown from: ${hiddenPriorError}:${hiddenCurrentTurn}.${hiddenCurrentEvent}`
        );
      }
      if (VERBOSE) {
        console.log("THROWN to top of event loop", err);
      }
      throw err;
    }
    const detailsNote = X6`Rejection from: ${hiddenPriorError}:${hiddenCurrentTurn}.${hiddenCurrentEvent}`;
    Promise.resolve(result).catch(addRejectionNote(detailsNote));
    return result;
  } finally {
    hiddenPriorError = void 0;
  }
};
var trackTurns = (funcs) => {
  if (!ENABLED || typeof globalThis === "undefined" || !globalThis.assert) {
    return funcs;
  }
  const { details: X6, note: annotateError3 } = globalThis.assert;
  hiddenCurrentEvent += 1;
  const sendingError = Error(
    `Event: ${hiddenCurrentTurn}.${hiddenCurrentEvent}`
  );
  if (hiddenPriorError !== void 0) {
    annotateError3(sendingError, X6`Caused by: ${hiddenPriorError}`);
  }
  return (
    /** @type {T} */
    funcs.map((func) => func && wrapFunction(func, sendingError, X6))
  );
};

// node_modules/@endo/eventual-send/src/message-breakpoints.js
var { quote: q8, Fail: Fail9 } = assert;
var { hasOwn: hasOwn3, freeze: freeze7, entries: entries3 } = Object;
var isJSONRecord = (val) => typeof val === "object" && val !== null && !Array.isArray(val);
var simplifyTag = (tag) => {
  for (const prefix of ["Alleged: ", "DebugName: "]) {
    if (tag.startsWith(prefix)) {
      return tag.slice(prefix.length);
    }
  }
  return tag;
};
var makeMessageBreakpointTester = (optionName) => {
  let breakpoints = JSON.parse(getEnvironmentOption(optionName, "null"));
  if (breakpoints === null) {
    return void 0;
  }
  let breakpointsTable;
  const getBreakpoints = () => breakpoints;
  freeze7(getBreakpoints);
  const setBreakpoints = (newBreakpoints = breakpoints) => {
    isJSONRecord(newBreakpoints) || Fail9`Expected ${q8(optionName)} option to be a JSON breakpoints record`;
    const newBreakpointsTable = { __proto__: null };
    for (const [tag, methodBPs] of entries3(newBreakpoints)) {
      tag === simplifyTag(tag) || Fail9`Just use simple tag ${q8(simplifyTag(tag))} rather than ${q8(tag)}`;
      isJSONRecord(methodBPs) || Fail9`Expected ${q8(optionName)} option's ${q8(
        tag
      )} to be a JSON methods breakpoints record`;
      for (const [methodName, count] of entries3(methodBPs)) {
        count === "*" || typeof count === "number" && Number.isSafeInteger(count) && count >= 0 || Fail9`Expected ${q8(optionName)} option's ${q8(tag)}.${q8(
          methodName
        )} to be "*" or a non-negative integer`;
        const classBPs = hasOwn3(newBreakpointsTable, methodName) ? newBreakpointsTable[methodName] : newBreakpointsTable[methodName] = {
          // @ts-expect-error confused by __proto__
          __proto__: null
        };
        classBPs[tag] = count;
      }
    }
    breakpoints = newBreakpoints;
    breakpointsTable = newBreakpointsTable;
  };
  freeze7(setBreakpoints);
  const shouldBreakpoint = (recipient, methodName) => {
    if (methodName === void 0 || methodName === null) {
      return false;
    }
    const classBPs = breakpointsTable[methodName] || breakpointsTable["*"];
    if (classBPs === void 0) {
      return false;
    }
    let tag = simplifyTag(recipient[Symbol.toStringTag]);
    let count = classBPs[tag];
    if (count === void 0) {
      tag = "*";
      count = classBPs[tag];
      if (count === void 0) {
        return false;
      }
    }
    if (count === "*") {
      return true;
    }
    if (count === 0) {
      return true;
    }
    assert(typeof count === "number" && count >= 1);
    classBPs[tag] = count - 1;
    return false;
  };
  freeze7(shouldBreakpoint);
  const breakpointTester = freeze7({
    getBreakpoints,
    setBreakpoints,
    shouldBreakpoint
  });
  breakpointTester.setBreakpoints();
  return breakpointTester;
};
freeze7(makeMessageBreakpointTester);

// node_modules/@endo/eventual-send/src/local.js
var { details: X2, quote: q9, Fail: Fail10 } = assert;
var { getOwnPropertyDescriptors: getOwnPropertyDescriptors4, getPrototypeOf: getPrototypeOf4, freeze: freeze8 } = Object;
var { apply: apply5, ownKeys: ownKeys4 } = Reflect;
var ntypeof = (specimen) => specimen === null ? "null" : typeof specimen;
var onDelivery = makeMessageBreakpointTester("ENDO_DELIVERY_BREAKPOINTS");
var isPrimitive3 = (val) => !val || typeof val !== "object" && typeof val !== "function";
var compareStringified = (a, b2) => {
  if (typeof a === typeof b2) {
    const left = String(a);
    const right = String(b2);
    return left < right ? -1 : left > right ? 1 : 0;
  }
  if (typeof a === "symbol") {
    assert(typeof b2 === "string");
    return -1;
  }
  assert(typeof a === "string");
  assert(typeof b2 === "symbol");
  return 1;
};
var getMethodNames = (val) => {
  let layer = val;
  const names = /* @__PURE__ */ new Set();
  while (layer !== null && layer !== Object.prototype) {
    const descs = getOwnPropertyDescriptors4(layer);
    for (const name of ownKeys4(descs)) {
      if (typeof val[name] === "function") {
        names.add(name);
      }
    }
    if (isPrimitive3(val)) {
      break;
    }
    layer = getPrototypeOf4(layer);
  }
  return harden_default([...names].sort(compareStringified));
};
freeze8(getMethodNames);
var localApplyFunction = (recipient, args) => {
  typeof recipient === "function" || assert.fail(
    X2`Cannot invoke target as a function; typeof target is ${q9(
      ntypeof(recipient)
    )}`,
    TypeError
  );
  if (onDelivery && onDelivery.shouldBreakpoint(recipient, void 0)) {
    debugger;
  }
  const result = apply5(recipient, void 0, args);
  return result;
};
var localApplyMethod = (recipient, methodName, args) => {
  if (methodName === void 0 || methodName === null) {
    return localApplyFunction(recipient, args);
  }
  if (recipient === void 0 || recipient === null) {
    assert.fail(
      X2`Cannot deliver ${q9(methodName)} to target; typeof target is ${q9(
        ntypeof(recipient)
      )}`,
      TypeError
    );
  }
  const fn2 = recipient[methodName];
  if (fn2 === void 0) {
    assert.fail(
      X2`target has no method ${q9(methodName)}, has ${q9(
        getMethodNames(recipient)
      )}`,
      TypeError
    );
  }
  const ftype = ntypeof(fn2);
  typeof fn2 === "function" || Fail10`invoked method ${q9(methodName)} is not a function; it is a ${q9(
    ftype
  )}`;
  if (onDelivery && onDelivery.shouldBreakpoint(recipient, methodName)) {
    debugger;
  }
  const result = apply5(fn2, recipient, args);
  return result;
};
var localGet = (t, key) => t[key];

// node_modules/@endo/eventual-send/src/postponed.js
var makePostponedHandler = (HandledPromise2) => {
  let donePostponing;
  const interlockP = new Promise((resolve) => {
    donePostponing = () => resolve(void 0);
  });
  const makePostponedOperation = (postponedOperation) => {
    return function postpone(x, ...args) {
      return new HandledPromise2((resolve, reject) => {
        interlockP.then((_) => {
          resolve(HandledPromise2[postponedOperation](x, ...args));
        }).catch(reject);
      });
    };
  };
  const postponedHandler = {
    get: makePostponedOperation("get"),
    getSendOnly: makePostponedOperation("getSendOnly"),
    applyFunction: makePostponedOperation("applyFunction"),
    applyFunctionSendOnly: makePostponedOperation("applyFunctionSendOnly"),
    applyMethod: makePostponedOperation("applyMethod"),
    applyMethodSendOnly: makePostponedOperation("applyMethodSendOnly")
  };
  assert(donePostponing);
  return [postponedHandler, donePostponing];
};

// node_modules/@endo/eventual-send/src/handled-promise.js
var { Fail: Fail11, details: X3, quote: q10, note: annotateError } = assert;
var {
  create: create2,
  freeze: freeze9,
  getOwnPropertyDescriptor: getOwnPropertyDescriptor4,
  getOwnPropertyDescriptors: getOwnPropertyDescriptors5,
  defineProperties: defineProperties3,
  getPrototypeOf: getPrototypeOf5,
  setPrototypeOf: setPrototypeOf2,
  isFrozen: isFrozen2,
  is: objectIs
} = Object;
var { apply: apply6, construct: construct2, ownKeys: ownKeys5 } = Reflect;
var SEND_ONLY_RE = /^(.*)SendOnly$/;
var coerceToObjectProperty = (specimen) => {
  if (typeof specimen === "symbol") {
    return specimen;
  }
  return String(specimen);
};
var makeHandledPromise = () => {
  const presenceToHandler = /* @__PURE__ */ new WeakMap();
  const presenceToPromise = /* @__PURE__ */ new WeakMap();
  const promiseToPendingHandler = /* @__PURE__ */ new WeakMap();
  const promiseToPresence = /* @__PURE__ */ new WeakMap();
  const forwardedPromiseToPromise = /* @__PURE__ */ new WeakMap();
  const shorten = (target) => {
    let p = target;
    while (forwardedPromiseToPromise.has(p)) {
      p = forwardedPromiseToPromise.get(p);
    }
    const presence = promiseToPresence.get(p);
    if (presence) {
      while (!objectIs(target, p)) {
        const parent = forwardedPromiseToPromise.get(target);
        forwardedPromiseToPromise.delete(target);
        promiseToPendingHandler.delete(target);
        promiseToPresence.set(target, presence);
        target = parent;
      }
    } else {
      while (!objectIs(target, p)) {
        const parent = forwardedPromiseToPromise.get(target);
        forwardedPromiseToPromise.set(target, p);
        promiseToPendingHandler.delete(target);
        target = parent;
      }
    }
    return target;
  };
  let forwardingHandler;
  let handle;
  const dispatchToHandler = (handlerName, handler, operation, o, opArgs, returnedP) => {
    let actualOp = operation;
    const matchSendOnly = SEND_ONLY_RE.exec(actualOp);
    const makeResult = (result) => matchSendOnly ? void 0 : result;
    if (matchSendOnly) {
      returnedP = void 0;
    }
    if (matchSendOnly && typeof handler[actualOp] !== "function") {
      actualOp = /** @type {'get' | 'applyMethod' | 'applyFunction'} */
      matchSendOnly[1];
    }
    const hfn = handler[actualOp];
    if (typeof hfn === "function") {
      const result = apply6(hfn, handler, [o, ...opArgs, returnedP]);
      return makeResult(result);
    }
    if (actualOp === "applyMethod") {
      const [prop, args] = opArgs;
      const getResultP = handle(
        o,
        "get",
        // The argument to 'get' is a string or symbol.
        [coerceToObjectProperty(prop)],
        void 0
      );
      return makeResult(handle(getResultP, "applyFunction", [args], returnedP));
    }
    if (actualOp === "applyFunction") {
      const amfn = handler.applyMethod;
      if (typeof amfn === "function") {
        const [args] = opArgs;
        const result = apply6(amfn, handler, [o, void 0, [args], returnedP]);
        return makeResult(result);
      }
    }
    throw assert.fail(
      X3`${q10(handlerName)} is defined but has no methods needed for ${q10(
        operation
      )} (has ${q10(getMethodNames(handler))})`,
      TypeError
    );
  };
  let HandledPromise2;
  function baseHandledPromise(executor, pendingHandler = void 0) {
    new.target || Fail11`must be invoked with "new"`;
    let handledResolve;
    let handledReject;
    let resolved = false;
    let resolvedTarget = null;
    let handledP;
    let continueForwarding = () => {
    };
    const assertNotYetForwarded = () => {
      !forwardedPromiseToPromise.has(handledP) || assert.fail(X3`internal: already forwarded`, TypeError);
    };
    const superExecutor = (superResolve, superReject) => {
      handledResolve = (value) => {
        if (resolved) {
          return;
        }
        assertNotYetForwarded();
        value = shorten(value);
        let targetP;
        if (promiseToPendingHandler.has(value) || promiseToPresence.has(value)) {
          targetP = value;
        } else {
          promiseToPendingHandler.delete(handledP);
          targetP = presenceToPromise.get(value);
        }
        if (targetP && !objectIs(targetP, handledP)) {
          forwardedPromiseToPromise.set(handledP, targetP);
        } else {
          forwardedPromiseToPromise.delete(handledP);
        }
        shorten(handledP);
        superResolve(value);
        resolved = true;
        resolvedTarget = value;
        continueForwarding();
      };
      handledReject = (reason) => {
        if (resolved) {
          return;
        }
        harden_default(reason);
        assertNotYetForwarded();
        promiseToPendingHandler.delete(handledP);
        resolved = true;
        superReject(reason);
        continueForwarding();
      };
    };
    handledP = harden_default(construct2(Promise, [superExecutor], new.target));
    if (!pendingHandler) {
      [pendingHandler, continueForwarding] = makePostponedHandler(HandledPromise2);
    }
    const validateHandler = (h) => {
      Object(h) === h || assert.fail(X3`Handler ${h} cannot be a primitive`, TypeError);
    };
    validateHandler(pendingHandler);
    promiseToPendingHandler.set(handledP, pendingHandler);
    const rejectHandled = (reason) => {
      if (resolved) {
        return;
      }
      assertNotYetForwarded();
      handledReject(reason);
    };
    const resolveWithPresence = (presenceHandler = pendingHandler, options = {}) => {
      if (resolved) {
        return resolvedTarget;
      }
      assertNotYetForwarded();
      try {
        validateHandler(presenceHandler);
        const { proxy: proxyOpts } = options;
        let presence;
        if (proxyOpts) {
          const {
            handler: proxyHandler,
            // The proxy target can be frozen but should not be hardened
            // so it remains trapping.
            // See https://github.com/endojs/endo/blob/master/packages/ses/docs/preparing-for-stabilize.md
            target: proxyTarget,
            revokerCallback
          } = proxyOpts;
          if (revokerCallback) {
            const { proxy, revoke } = Proxy.revocable(
              proxyTarget,
              proxyHandler
            );
            presence = proxy;
            revokerCallback(revoke);
          } else {
            presence = new Proxy(proxyTarget, proxyHandler);
          }
        } else {
          presence = create2(null);
        }
        resolvedTarget = presence;
        presenceToPromise.set(resolvedTarget, handledP);
        promiseToPresence.set(handledP, resolvedTarget);
        presenceToHandler.set(resolvedTarget, presenceHandler);
        handledResolve(resolvedTarget);
        return resolvedTarget;
      } catch (e) {
        annotateError(e, X3`during resolveWithPresence`);
        handledReject(e);
        throw e;
      }
    };
    const resolveHandled = (target) => {
      if (resolved) {
        return;
      }
      assertNotYetForwarded();
      try {
        handledResolve(target);
      } catch (e) {
        handledReject(e);
      }
    };
    executor(resolveHandled, rejectHandled, resolveWithPresence);
    return handledP;
  }
  const isSafePromise3 = (p) => {
    return isFrozen2(p) && getPrototypeOf5(p) === Promise.prototype && Promise.resolve(p) === p && getOwnPropertyDescriptor4(p, "then") === void 0 && getOwnPropertyDescriptor4(p, "constructor") === void 0;
  };
  const staticMethods = {
    get(target, prop) {
      prop = coerceToObjectProperty(prop);
      return handle(target, "get", [prop]);
    },
    getSendOnly(target, prop) {
      prop = coerceToObjectProperty(prop);
      handle(target, "getSendOnly", [prop]).catch(() => {
      });
    },
    applyFunction(target, args) {
      args = [...args];
      return handle(target, "applyFunction", [args]);
    },
    applyFunctionSendOnly(target, args) {
      args = [...args];
      handle(target, "applyFunctionSendOnly", [args]).catch(() => {
      });
    },
    applyMethod(target, prop, args) {
      prop = coerceToObjectProperty(prop);
      args = [...args];
      return handle(target, "applyMethod", [prop, args]);
    },
    applyMethodSendOnly(target, prop, args) {
      prop = coerceToObjectProperty(prop);
      args = [...args];
      handle(target, "applyMethodSendOnly", [prop, args]).catch(() => {
      });
    },
    resolve(value) {
      let resolvedPromise = presenceToPromise.get(
        /** @type {any} */
        value
      );
      if (!resolvedPromise) {
        resolvedPromise = Promise.resolve(value);
      }
      harden_default(resolvedPromise);
      if (isSafePromise3(resolvedPromise)) {
        return resolvedPromise;
      }
      const executeThen = (resolve, reject) => resolvedPromise.then(resolve, reject);
      return harden_default(
        Promise.resolve().then(() => new HandledPromise2(executeThen))
      );
    }
  };
  const makeForwarder = (operation, localImpl) => {
    return (o, ...args) => {
      const presenceHandler = presenceToHandler.get(o);
      if (!presenceHandler) {
        return localImpl(o, ...args);
      }
      return dispatchToHandler(
        "presenceHandler",
        presenceHandler,
        operation,
        o,
        args
      );
    };
  };
  forwardingHandler = {
    get: makeForwarder("get", localGet),
    getSendOnly: makeForwarder("getSendOnly", localGet),
    applyFunction: makeForwarder("applyFunction", localApplyFunction),
    applyFunctionSendOnly: makeForwarder(
      "applyFunctionSendOnly",
      localApplyFunction
    ),
    applyMethod: makeForwarder("applyMethod", localApplyMethod),
    applyMethodSendOnly: makeForwarder("applyMethodSendOnly", localApplyMethod)
  };
  handle = (...handleArgs) => {
    harden_default(handleArgs);
    const [_p, operation, opArgs, ...dispatchArgs] = handleArgs;
    let [p] = handleArgs;
    const doDispatch = (handlerName, handler, o) => dispatchToHandler(
      handlerName,
      handler,
      operation,
      o,
      opArgs,
      ...dispatchArgs.length === 0 ? [returnedP] : dispatchArgs
    );
    const [trackedDoDispatch] = trackTurns([doDispatch]);
    const returnedP = new HandledPromise2((resolve, reject) => {
      let raceIsOver = false;
      const win = (handlerName, handler, o) => {
        if (raceIsOver) {
          return;
        }
        try {
          resolve(harden_default(trackedDoDispatch(handlerName, handler, o)));
        } catch (reason) {
          reject(harden_default(reason));
        }
        raceIsOver = true;
      };
      const lose = (reason) => {
        if (raceIsOver) {
          return;
        }
        reject(harden_default(reason));
        raceIsOver = true;
      };
      staticMethods.resolve(p).then((o) => win("forwardingHandler", forwardingHandler, o)).catch(lose);
      staticMethods.resolve().then(() => {
        p = shorten(p);
        const pendingHandler = promiseToPendingHandler.get(p);
        if (pendingHandler) {
          win("pendingHandler", pendingHandler, p);
        } else if (!p || typeof p.then !== "function") {
          win("forwardingHandler", forwardingHandler, p);
        } else if (promiseToPresence.has(p)) {
          const o = promiseToPresence.get(p);
          win("forwardingHandler", forwardingHandler, o);
        }
      }).catch(lose);
    });
    return harden_default(returnedP);
  };
  baseHandledPromise.prototype = Promise.prototype;
  setPrototypeOf2(baseHandledPromise, Promise);
  defineProperties3(
    baseHandledPromise,
    getOwnPropertyDescriptors5(staticMethods)
  );
  HandledPromise2 = baseHandledPromise;
  freeze9(HandledPromise2);
  for (const key of ownKeys5(HandledPromise2)) {
    if (key !== "prototype") {
      freeze9(HandledPromise2[key]);
    }
  }
  return HandledPromise2;
};

// node_modules/@endo/eventual-send/shim.js
if (typeof globalThis.HandledPromise === "undefined") {
  globalThis.HandledPromise = makeHandledPromise();
}

// node_modules/@endo/nat/src/index.js
var ZERO_N = BigInt(0);
var ONE_N = BigInt(1);
var { freeze: freeze10 } = Object;
var isNat = (allegedNum) => {
  if (typeof allegedNum === "bigint") {
    return allegedNum >= 0;
  }
  if (typeof allegedNum !== "number") {
    return false;
  }
  return Number.isSafeInteger(allegedNum) && allegedNum >= 0;
};
freeze10(isNat);
var Nat = (allegedNum) => {
  if (typeof allegedNum === "bigint") {
    if (allegedNum < ZERO_N) {
      throw RangeError(`${allegedNum} is negative`);
    }
    return allegedNum;
  }
  if (typeof allegedNum === "number") {
    if (!Number.isSafeInteger(allegedNum)) {
      throw RangeError(`${allegedNum} is not a safe integer`);
    }
    if (allegedNum < 0) {
      throw RangeError(`${allegedNum} is negative`);
    }
    return BigInt(allegedNum);
  }
  throw TypeError(
    `${allegedNum} is a ${typeof allegedNum} but must be a bigint or a number`
  );
};
freeze10(Nat);

// node_modules/@endo/errors/index.js
var { defineProperty: defineProperty4 } = Object;
var globalAssert = globalThis.assert;
if (globalAssert === void 0) {
  throw Error(
    `Cannot initialize @endo/errors, missing globalThis.assert, import 'ses' before '@endo/errors'`
  );
}
var missing = [
  "typeof",
  "fail",
  "equal",
  "string",
  "note",
  "details",
  "Fail",
  "quote",
  // As of 2025-07, the Agoric chain's bootstrap vat runs with a version of SES
  // that predates addition of the 'bare' and 'makeError' methods, so we must
  // tolerate their absence and fall back to other behavior in that environment
  // (see below).
  // 'bare',
  // 'makeError',
  "makeAssert"
].filter((name) => globalAssert[name] === void 0);
if (globalAssert.makeError === void 0 && globalAssert.error === void 0) {
  missing.push("makeError");
}
if (missing.length > 0) {
  throw Error(
    `Cannot initialize @endo/errors, missing globalThis.assert methods ${missing.join(
      ", "
    )}`
  );
}
var {
  bare: globalBare,
  details,
  error: globalError,
  Fail: Fail12,
  makeAssert: _omittedMakeAssert,
  makeError: globalMakeError,
  note: note2,
  quote: quote2,
  ...assertions
} = globalAssert;
var assert4 = (value, optDetails, errContructor, options) => globalAssert(value, optDetails, errContructor, options);
Object.assign(assert4, assertions);
var bare2 = globalBare || quote2;
var makeError2 = globalMakeError || globalError;
var b = bare2;
var X4 = details;
var q11 = quote2;
var annotateError2 = note2;
var hideAndHardenFunction = (func) => {
  typeof func === "function" || Fail12`${func} must be a function`;
  const { name } = func;
  defineProperty4(func, "name", {
    // Use `String` in case `name` is a symbol.
    value: `__HIDE_${String(name)}`
  });
  return harden_default(func);
};

// node_modules/@endo/marshal/node_modules/@endo/pass-style/src/passStyle-helpers.js
var { isArray: isArray2 } = Array;
var { prototype: functionPrototype3 } = Function;
var {
  getOwnPropertyDescriptor: getOwnPropertyDescriptor5,
  getPrototypeOf: getPrototypeOf6,
  hasOwn: hasOwn4,
  isFrozen: isFrozen3,
  prototype: objectPrototype3
} = Object;
var { apply: apply7 } = Reflect;
var { toStringTag: toStringTagSymbol4 } = Symbol;
var typedArrayPrototype4 = getPrototypeOf6(Uint8Array.prototype);
var typedArrayToStringTagDesc = getOwnPropertyDescriptor5(
  typedArrayPrototype4,
  toStringTagSymbol4
);
assert(typedArrayToStringTagDesc);
var getTypedArrayToStringTag3 = typedArrayToStringTagDesc.get;
assert(typeof getTypedArrayToStringTag3 === "function");
var isPrimitive4 = (val) => (
  // Safer would be `Object(val) !== val` but is too expensive on XS.
  // So instead we use this adhoc set of type tests. But this is not safe in
  // the face of possible evolution of the language. Beware!
  !val || typeof val !== "object" && typeof val !== "function"
);
hideAndHardenFunction(isPrimitive4);
var isObject = (val) => (
  // Safer would be `Object(val) -== val` but is too expensive on XS.
  // So instead we use this adhoc set of type tests. But this is not safe in
  // the face of possible evolution of the language. Beware!
  !!val && (typeof val === "object" || typeof val === "function")
);
hideAndHardenFunction(isObject);
var isTypedArray3 = (object) => {
  const tag = apply7(getTypedArrayToStringTag3, object, []);
  return tag !== void 0;
};
hideAndHardenFunction(isTypedArray3);
var PASS_STYLE = (
  /** @type {'Symbol(passStyle)'} */
  /** @type {unknown} */
  /* @__PURE__ */ Symbol.for("passStyle")
);
var assertChecker = (cond, details2) => {
  assert(cond, details2);
  return true;
};
hideAndHardenFunction(assertChecker);
var confirmOwnDataDescriptor = (candidate, propName, shouldBeEnumerable, reject) => {
  const desc = (
    /** @type {PropertyDescriptor} */
    getOwnPropertyDescriptor5(candidate, propName)
  );
  return (desc !== void 0 || reject && reject`${q11(propName)} property expected: ${candidate}`) && (hasOwn4(desc, "value") || reject && reject`${q11(propName)} must not be an accessor property: ${candidate}`) && (shouldBeEnumerable ? desc.enumerable || reject && reject`${q11(propName)} must be an enumerable property: ${candidate}` : !desc.enumerable || reject && reject`${q11(propName)} must not be an enumerable property: ${candidate}`) ? desc : (
    /** @type {PropertyDescriptor} */
    /** @type {unknown} */
    void 0
  );
};
harden_default(confirmOwnDataDescriptor);
var getTag = (tagRecord) => tagRecord[Symbol.toStringTag];
harden_default(getTag);
var confirmPassStyle = (obj, passStyle, expectedPassStyle, reject) => {
  return passStyle === expectedPassStyle || reject && reject`Expected ${q11(expectedPassStyle)}, not ${q11(passStyle)}: ${obj}`;
};
harden_default(confirmPassStyle);
var makeConfirmTagRecord = (confirmProto) => {
  const confirmTagRecord3 = (tagRecord, expectedPassStyle, reject) => {
    return (!isPrimitive4(tagRecord) || reject && reject`A non-object cannot be a tagRecord: ${tagRecord}`) && (isFrozen3(tagRecord) || reject && reject`A tagRecord must be frozen: ${tagRecord}`) && (!isArray2(tagRecord) || reject && reject`An array cannot be a tagRecord: ${tagRecord}`) && confirmPassStyle(
      tagRecord,
      confirmOwnDataDescriptor(tagRecord, PASS_STYLE, false, reject)?.value,
      expectedPassStyle,
      reject
    ) && (typeof confirmOwnDataDescriptor(
      tagRecord,
      Symbol.toStringTag,
      false,
      reject
    )?.value === "string" || reject && reject`A [Symbol.toStringTag]-named property must be a string: ${tagRecord}`) && confirmProto(tagRecord, getPrototypeOf6(tagRecord), reject);
  };
  return harden_default(confirmTagRecord3);
};
var confirmTagRecord = makeConfirmTagRecord(
  (val, proto, reject) => proto === objectPrototype3 || reject && reject`A tagRecord must inherit from Object.prototype: ${val}`
);
harden_default(confirmTagRecord);
var confirmFunctionTagRecord = makeConfirmTagRecord(
  (val, proto, reject) => proto === functionPrototype3 || proto !== null && getPrototypeOf6(proto) === functionPrototype3 || reject && reject`For functions, a tagRecord must inherit from Function.prototype: ${val}`
);
harden_default(confirmFunctionTagRecord);

// node_modules/@endo/marshal/node_modules/@endo/pass-style/src/remotable.js
var canBeMethod = (func) => typeof func === "function" && !(PASS_STYLE in func);
harden_default(canBeMethod);
var canBeMethodName = (key) => (
  // typeof key === 'string' || typeof key === 'symbol';
  typeof key === "string" || typeof key === "symbol" || typeof key === "number"
);
harden_default(canBeMethodName);
var getRemotableMethodNames = (behaviorMethods) => getMethodNames(behaviorMethods);
harden_default(getRemotableMethodNames);
var { ownKeys: ownKeys6 } = Reflect;
var { isArray: isArray3 } = Array;
var {
  getPrototypeOf: getPrototypeOf7,
  isFrozen: isFrozen4,
  prototype: objectPrototype4,
  getOwnPropertyDescriptors: getOwnPropertyDescriptors6,
  hasOwn: hasOwn5
} = Object;
var confirmIface = (iface, reject) => {
  return (
    // TODO other possible ifaces, once we have third party veracity
    (typeof iface === "string" || reject && reject`For now, interface ${iface} must be a string; unimplemented`) && (iface === "Remotable" || iface.startsWith("Alleged: ") || iface.startsWith("DebugName: ") || reject && reject`For now, iface ${q11(
      iface
    )} must be "Remotable" or begin with "Alleged: " or "DebugName: "; unimplemented`)
  );
};
var assertIface = (iface) => confirmIface(iface, Fail12);
hideAndHardenFunction(assertIface);
var confirmRemotableProtoOf = (original, reject) => {
  !isPrimitive4(original) || Fail12`Remotables must be objects or functions: ${original}`;
  const proto = getPrototypeOf7(original);
  if (proto === objectPrototype4 || proto === null || proto === Function.prototype) {
    return reject && reject`Remotables must be explicitly declared: ${q11(original)}`;
  }
  if (typeof original === "object") {
    const protoProto = getPrototypeOf7(proto);
    if (protoProto !== objectPrototype4 && protoProto !== null) {
      return confirmRemotable(proto, reject);
    }
    if (!confirmTagRecord(proto, "remotable", reject)) {
      return false;
    }
  } else if (typeof original === "function") {
    if (!confirmFunctionTagRecord(proto, "remotable", reject)) {
      return false;
    }
  }
  const passStyleKey = (
    /** @type {unknown} */
    PASS_STYLE
  );
  const tagKey = (
    /** @type {unknown} */
    Symbol.toStringTag
  );
  const {
    // confirmTagRecord already verified PASS_STYLE and Symbol.toStringTag own data properties.
    [
      /** @type {string} */
      passStyleKey
    ]: _passStyleDesc,
    [
      /** @type {string} */
      tagKey
    ]: { value: iface },
    ...restDescs
  } = getOwnPropertyDescriptors6(proto);
  return (ownKeys6(restDescs).length === 0 || reject && reject`Unexpected properties on Remotable Proto ${ownKeys6(restDescs)}`) && confirmIface(iface, reject);
};
var confirmedRemotables = /* @__PURE__ */ new WeakSet();
var confirmRemotable = (val, reject) => {
  if (confirmedRemotables.has(val)) {
    return true;
  }
  if (!isFrozen4(val)) {
    return reject && reject`cannot serialize non-frozen objects like ${val}`;
  }
  if (!RemotableHelper.confirmCanBeValid(val, reject)) {
    return false;
  }
  const result = confirmRemotableProtoOf(val, reject);
  if (result) {
    confirmedRemotables.add(val);
  }
  return result;
};
var getInterfaceOf = (val) => {
  if (isPrimitive4(val) || val[PASS_STYLE] !== "remotable" || !confirmRemotable(val, false)) {
    return void 0;
  }
  return getTag(val);
};
harden_default(getInterfaceOf);
var RemotableHelper = harden_default({
  styleName: "remotable",
  confirmCanBeValid: (candidate, reject) => {
    const validType = (!isPrimitive4(candidate) || reject && reject`cannot serialize non-objects as Remotable ${candidate}`) && (!isArray3(candidate) || reject && reject`cannot serialize arrays as Remotable ${candidate}`);
    if (!validType) {
      return false;
    }
    const descs = getOwnPropertyDescriptors6(candidate);
    if (typeof candidate === "object") {
      return ownKeys6(descs).every((key) => {
        return (
          // Typecast needed due to https://github.com/microsoft/TypeScript/issues/1863
          (hasOwn5(descs[
            /** @type {string} */
            key
          ], "value") || reject && reject`cannot serialize Remotables with accessors like ${q11(
            String(key)
          )} in ${candidate}`) && (key === Symbol.toStringTag && confirmIface(candidate[key], reject) || (canBeMethod(candidate[key]) || reject && reject`cannot serialize Remotables with non-methods like ${q11(
            String(key)
          )} in ${candidate}`) && (key !== PASS_STYLE || reject && reject`A pass-by-remote cannot shadow ${q11(PASS_STYLE)}`))
        );
      });
    } else if (typeof candidate === "function") {
      const {
        name: nameDesc,
        length: lengthDesc,
        // @ts-ignore TS doesn't like symbols as computed indexes??
        [Symbol.toStringTag]: toStringTagDesc,
        ...restDescs
      } = descs;
      const restKeys = ownKeys6(restDescs);
      return (nameDesc && typeof nameDesc.value === "string" || reject && reject`Far function name must be a string, in ${candidate}`) && (lengthDesc && typeof lengthDesc.value === "number" || reject && reject`Far function length must be a number, in ${candidate}`) && (toStringTagDesc === void 0 || (typeof toStringTagDesc.value === "string" || reject && reject`Far function @@toStringTag must be a string, in ${candidate}`) && confirmIface(toStringTagDesc.value, reject)) && (restKeys.length === 0 || reject && reject`Far functions unexpected properties besides .name and .length ${restKeys}`);
    }
    return reject && reject`unrecognized typeof ${candidate}`;
  },
  assertRestValid: (candidate) => confirmRemotable(candidate, Fail12),
  every: (_passable, _fn) => true
});

// node_modules/@endo/marshal/node_modules/@endo/pass-style/src/make-far.js
var { prototype: functionPrototype4 } = Function;
var {
  getPrototypeOf: getPrototypeOf8,
  setPrototypeOf: setPrototypeOf3,
  create: create3,
  isFrozen: isFrozen5,
  prototype: objectPrototype5
} = Object;
var makeRemotableProto = (remotable, iface) => {
  let oldProto = getPrototypeOf8(remotable);
  if (typeof remotable === "object") {
    if (oldProto === null) {
      oldProto = objectPrototype5;
    }
    oldProto === objectPrototype5 || Fail12`For now, remotables cannot inherit from anything unusual, in ${remotable}`;
  } else if (typeof remotable === "function") {
    oldProto !== null || Fail12`Original function must not inherit from null: ${remotable}`;
    oldProto === functionPrototype4 || getPrototypeOf8(oldProto) === functionPrototype4 || Fail12`Far functions must originally inherit from Function.prototype, in ${remotable}`;
  } else {
    Fail12`unrecognized typeof ${remotable}`;
  }
  return harden_default(
    create3(oldProto, {
      [PASS_STYLE]: { value: "remotable" },
      [Symbol.toStringTag]: { value: iface }
    })
  );
};
var assertCanBeRemotable = (candidate) => RemotableHelper.confirmCanBeValid(candidate, Fail12);
var Remotable = (iface = "Remotable", props = void 0, remotable = (
  /** @type {T} */
  {}
)) => {
  assertIface(iface);
  assert(iface);
  props === void 0 || Fail12`Remotable props not yet implemented ${props}`;
  assertCanBeRemotable(remotable);
  !(PASS_STYLE in remotable) || Fail12`Remotable ${remotable} is already marked as a ${q11(
    remotable[PASS_STYLE]
  )}`;
  isFrozen5(remotable) === isFrozen5({}) || Fail12`Remotable ${remotable} is already frozen`;
  const remotableProto = makeRemotableProto(remotable, iface);
  const mutateHardenAndCheck = (target) => {
    setPrototypeOf3(target, remotableProto);
    harden_default(target);
    assertCanBeRemotable(target);
  };
  mutateHardenAndCheck({});
  mutateHardenAndCheck(remotable);
  assert(iface !== void 0);
  return (
    /** @type {any} */
    remotable
  );
};
harden_default(Remotable);
var GET_METHOD_NAMES = "__getMethodNames__";
var getMethodNamesMethod = harden_default({
  [GET_METHOD_NAMES]() {
    return getMethodNames(this);
  }
})[GET_METHOD_NAMES];
var getMethodNamesDescriptor = harden_default({
  value: getMethodNamesMethod,
  enumerable: false,
  configurable: false,
  writable: false
});
var Far = (farName, remotable = void 0) => {
  const r = remotable === void 0 ? (
    /** @type {T} */
    {}
  ) : remotable;
  if (typeof r === "object" && !(GET_METHOD_NAMES in r)) {
    Object.defineProperty(r, GET_METHOD_NAMES, getMethodNamesDescriptor);
  }
  return Remotable(`Alleged: ${farName}`, void 0, r);
};
harden_default(Far);
var ToFarFunction = (farName, func) => {
  if (getInterfaceOf(func) !== void 0) {
    return func;
  }
  return Far(farName, (...args) => func(...args));
};
harden_default(ToFarFunction);

// node_modules/@endo/marshal/node_modules/@endo/pass-style/src/iter-helpers.js
var mapIterable = (baseIterable, func) => (
  /** @type {Iterable<U>} */
  Far("mapped iterable", {
    [Symbol.iterator]: () => {
      const baseIterator = baseIterable[Symbol.iterator]();
      return Far("mapped iterator", {
        next: () => {
          const { value: baseValue, done } = baseIterator.next();
          const value = done ? baseValue : func(baseValue);
          return harden_default({ value, done: !!done });
        }
      });
    }
  })
);
harden_default(mapIterable);
var filterIterable = (baseIterable, pred) => (
  /** @type {Iterable<U>} */
  Far("filtered iterable", {
    [Symbol.iterator]: () => {
      const baseIterator = baseIterable[Symbol.iterator]();
      return Far("filtered iterator", {
        next: () => {
          for (; ; ) {
            const result = baseIterator.next();
            const { value, done } = result;
            if (done || pred(value)) {
              return result;
            }
          }
        }
      });
    }
  })
);
harden_default(filterIterable);

// node_modules/@endo/harden/is-noop.js
var { getOwnPropertyDescriptor: getOwnPropertyDescriptor6 } = Object;
var memo = /* @__PURE__ */ new WeakMap();
var hardenIsNoop = (harden3) => {
  let isNoop = memo.get(harden3);
  if (isNoop !== void 0) return isNoop;
  const subject = harden3({ __proto__: null, x: 0 });
  const desc = getOwnPropertyDescriptor6(subject, "x");
  isNoop = desc?.writable === true;
  memo.set(harden3, isNoop);
  return isNoop;
};
var is_noop_default = hardenIsNoop;

// node_modules/@endo/marshal/node_modules/@endo/pass-style/src/error.js
var {
  defineProperty: defineProperty5,
  getPrototypeOf: getPrototypeOf9,
  getOwnPropertyDescriptors: getOwnPropertyDescriptors7,
  getOwnPropertyDescriptor: getOwnPropertyDescriptor7,
  hasOwn: hasOwn6,
  entries: entries4,
  freeze: freeze11
} = Object;
var { apply: apply8 } = Reflect;
var makeTypeError3 = () => {
  try {
    null.null;
    throw TypeError("obligatory");
  } catch (error) {
    return (
      /** @type {TypeError} */
      error
    );
  }
};
var makeRepairError = () => {
  if (!is_noop_default(harden_default)) {
    return void 0;
  }
  const typeErrorStackDesc3 = getOwnPropertyDescriptor7(makeTypeError3(), "stack");
  const errorStackDesc3 = getOwnPropertyDescriptor7(Error("obligatory"), "stack");
  if (typeErrorStackDesc3 === void 0 || typeErrorStackDesc3.get === void 0) {
    return void 0;
  }
  if (errorStackDesc3 === void 0 || typeof typeErrorStackDesc3.get !== "function" || typeErrorStackDesc3.get !== errorStackDesc3.get || typeof typeErrorStackDesc3.set !== "function" || typeErrorStackDesc3.set !== errorStackDesc3.set) {
    throw TypeError(
      "Unexpected Error own stack accessor functions (PASS_STYLE_UNEXPECTED_ERROR_OWN_STACK_ACCESSOR)"
    );
  }
  const feralStackGetter3 = freeze11(errorStackDesc3.get);
  const repairError3 = (error) => {
    const stackDesc2 = getOwnPropertyDescriptor7(error, "stack");
    if (stackDesc2 && stackDesc2.get === feralStackGetter3 && stackDesc2.configurable) {
      defineProperty5(error, "stack", {
        // NOTE: Calls getter during harden, which seems dangerous.
        // But we're only calling the problematic getter whose
        // hazards we think we understand.
        value: apply8(feralStackGetter3, error, [])
      });
    }
  };
  harden_default(repairError3);
  return repairError3;
};
harden_default(makeRepairError);
var repairError = makeRepairError();
var errorConstructors = /* @__PURE__ */ new Map(
  // Cast because otherwise TS is confused by AggregateError
  // See https://github.com/endojs/endo/pull/2042#discussion_r1484933028
  /** @type {Array<[string, import('ses').GenericErrorConstructor]>} */
  [
    ["Error", Error],
    ["EvalError", EvalError],
    ["RangeError", RangeError],
    ["ReferenceError", ReferenceError],
    ["SyntaxError", SyntaxError],
    ["TypeError", TypeError],
    ["URIError", URIError]
    // https://github.com/endojs/endo/issues/550
    // To accommodate platforms prior to AggregateError, we comment out the
    // following line and instead conditionally add it to the map below.
    // ['AggregateError', AggregateError],
  ]
);
if (typeof AggregateError !== "undefined") {
  errorConstructors.set("AggregateError", AggregateError);
}
var getErrorConstructor = (name) => errorConstructors.get(name);
harden_default(getErrorConstructor);
var confirmErrorLike = (candidate, reject) => {
  return candidate instanceof Error || reject && reject`Error expected: ${candidate}`;
};
harden_default(confirmErrorLike);
var isErrorLike = (candidate) => confirmErrorLike(candidate, false);
hideAndHardenFunction(isErrorLike);
var confirmRecursivelyPassableErrorPropertyDesc = (propName, desc, passStyleOfRecur, reject) => {
  if (desc.enumerable) {
    return reject && reject`Passable Error ${q11(
      propName
    )} own property must not be enumerable: ${desc}`;
  }
  if (!hasOwn6(desc, "value")) {
    return reject && reject`Passable Error ${q11(
      propName
    )} own property must be a data property: ${desc}`;
  }
  const { value } = desc;
  switch (propName) {
    case "message":
    case "stack": {
      return typeof value === "string" || reject && reject`Passable Error ${q11(
        propName
      )} own property must be a string: ${value}`;
    }
    case "cause": {
      return confirmRecursivelyPassableError(value, passStyleOfRecur, reject);
    }
    case "errors": {
      if (!Array.isArray(value) || passStyleOfRecur(value) !== "copyArray") {
        return reject && reject`Passable Error ${q11(
          propName
        )} own property must be a copyArray: ${value}`;
      }
      return value.every(
        (err) => (
          // eslint-disable-next-line no-use-before-define
          confirmRecursivelyPassableError(err, passStyleOfRecur, reject)
        )
      );
    }
    default: {
      break;
    }
  }
  return reject && reject`Passable Error has extra unpassed property ${q11(propName)}`;
};
harden_default(confirmRecursivelyPassableErrorPropertyDesc);
var confirmRecursivelyPassableError = (candidate, passStyleOfRecur, reject) => {
  if (!confirmErrorLike(candidate, reject)) {
    return false;
  }
  const proto = getPrototypeOf9(candidate);
  const { name } = proto;
  const errConstructor = getErrorConstructor(name);
  if (errConstructor === void 0 || errConstructor.prototype !== proto) {
    return reject && reject`Passable Error must inherit from an error class .prototype: ${candidate}`;
  }
  if (repairError !== void 0) {
    repairError(candidate);
  }
  const descs = getOwnPropertyDescriptors7(candidate);
  if (!("message" in descs)) {
    return reject && reject`Passable Error must have an own "message" string property: ${candidate}`;
  }
  return entries4(descs).every(
    ([propName, desc]) => confirmRecursivelyPassableErrorPropertyDesc(
      propName,
      desc,
      passStyleOfRecur,
      reject
    )
  );
};
harden_default(confirmRecursivelyPassableError);
var ErrorHelper = harden_default({
  styleName: "error",
  confirmCanBeValid: confirmErrorLike,
  assertRestValid: (candidate, passStyleOfRecur) => confirmRecursivelyPassableError(candidate, passStyleOfRecur, Fail12)
});

// node_modules/@endo/marshal/node_modules/@endo/pass-style/src/symbol.js
var { ownKeys: ownKeys7 } = Reflect;
var wellKnownSymbolNames = new Map(
  ownKeys7(Symbol).filter(
    (name) => typeof name === "string" && typeof Symbol[name] === "symbol"
  ).filter((name) => {
    !name.startsWith("@@") || Fail12`Did not expect Symbol to have a symbol-valued property name starting with "@@" ${q11(
      name
    )}`;
    return true;
  }).map((name) => [Symbol[name], `@@${name}`])
);
var isPassableSymbol = (sym) => typeof sym === "symbol" && (typeof Symbol.keyFor(sym) === "string" || wellKnownSymbolNames.has(sym));
harden_default(isPassableSymbol);
var assertPassableSymbol = (sym) => isPassableSymbol(sym) || Fail12`Only registered symbols or well-known symbols are passable: ${q11(sym)}`;
hideAndHardenFunction(assertPassableSymbol);
var nameForPassableSymbol = (sym) => {
  const name = Symbol.keyFor(sym);
  if (name === void 0) {
    return wellKnownSymbolNames.get(sym);
  }
  if (name.startsWith("@@")) {
    return `@@${name}`;
  }
  return name;
};
harden_default(nameForPassableSymbol);
var AtAtPrefixPattern = /^@@(.*)$/;
harden_default(AtAtPrefixPattern);
var passableSymbolForName = (name) => {
  typeof name === "string" || Fail12`${q11(name)} must be a string, not ${q11(typeof name)}`;
  const match = AtAtPrefixPattern.exec(name);
  if (match) {
    const suffix = match[1];
    if (suffix.startsWith("@@")) {
      return Symbol.for(suffix);
    } else {
      const sym = Symbol[suffix];
      if (typeof sym === "symbol") {
        return sym;
      }
      Fail12`Reserved for well known symbol ${q11(suffix)}: ${q11(name)}`;
    }
  }
  return Symbol.for(name);
};
harden_default(passableSymbolForName);

// node_modules/@endo/marshal/node_modules/@endo/pass-style/src/string.js
var hasWellFormedStringMethod = !!String.prototype.isWellFormed;
var isWellFormedString = hasWellFormedStringMethod ? (str) => typeof str === "string" && str.isWellFormed() : (str) => {
  if (typeof str !== "string") {
    return false;
  }
  for (const ch of str) {
    const cp = (
      /** @type {number} */
      ch.codePointAt(0)
    );
    if (cp >= 55296 && cp <= 57343) {
      return false;
    }
  }
  return true;
};
hideAndHardenFunction(isWellFormedString);
var assertWellFormedString = (str) => {
  isWellFormedString(str) || Fail12`Expected well-formed unicode string: ${str}`;
};
hideAndHardenFunction(assertWellFormedString);
var ONLY_WELL_FORMED_STRINGS_PASSABLE = getEnvironmentOption("ONLY_WELL_FORMED_STRINGS_PASSABLE", "disabled", [
  "enabled"
]) === "enabled";
var assertPassableString = (str) => {
  typeof str === "string" || Fail12`Expected string ${str}`;
  !ONLY_WELL_FORMED_STRINGS_PASSABLE || assertWellFormedString(str);
};
hideAndHardenFunction(assertPassableString);

// node_modules/@endo/promise-kit/src/promise-executor-kit.js
var makeReleasingExecutorKit = () => {
  let internalResolve;
  let internalReject;
  const resolve = (value) => {
    if (internalResolve) {
      internalResolve(value);
      internalResolve = null;
      internalReject = null;
    } else {
      assert(internalResolve === null);
    }
  };
  const reject = (reason) => {
    if (internalReject) {
      internalReject(reason);
      internalResolve = null;
      internalReject = null;
    } else {
      assert(internalReject === null);
    }
  };
  const executor = (res, rej) => {
    assert(internalResolve === void 0 && internalReject === void 0);
    internalResolve = res;
    internalReject = rej;
  };
  return harden_default({ resolve, reject, executor });
};
harden_default(makeReleasingExecutorKit);

// node_modules/@endo/promise-kit/src/memo-race.js
var isPrimitive5 = (val) => !val || typeof val !== "object" && typeof val !== "function";
var knownPromises = /* @__PURE__ */ new WeakMap();
var markSettled = (record) => {
  if (!record || record.settled) {
    return /* @__PURE__ */ new Set();
  }
  const { deferreds } = record;
  Object.assign(record, {
    deferreds: void 0,
    settled: true
  });
  Object.freeze(record);
  return deferreds;
};
var getMemoRecord = (value) => {
  if (isPrimitive5(value)) {
    return harden_default({ settled: true });
  }
  let record = knownPromises.get(value);
  if (!record) {
    record = { deferreds: /* @__PURE__ */ new Set(), settled: false };
    knownPromises.set(value, record);
    Promise.resolve(value).then(
      (val) => {
        for (const { resolve } of markSettled(record)) {
          resolve(val);
        }
      },
      (err) => {
        for (const { reject } of markSettled(record)) {
          reject(err);
        }
      }
    );
  }
  return record;
};
var { race } = {
  /**
   * Creates a Promise that is resolved or rejected when any of the provided Promises are resolved
   * or rejected.
   *
   * Unlike `Promise.race` it cleans up after itself so a non-resolved value doesn't hold onto
   * the result promise.
   *
   * @template {readonly unknown[] | []} T
   * @template {PromiseConstructor} [P=PromiseConstructor]
   * @this {P}
   * @param {T} values An iterable of Promises.
   * @returns {Promise<Awaited<T[number]>>} A new Promise.
   */
  race(values5) {
    let deferred;
    const cachedValues = [];
    const C = this;
    const result = new C((resolve, reject) => {
      deferred = { resolve, reject };
      for (const value of values5) {
        cachedValues.push(value);
        const { settled, deferreds } = getMemoRecord(value);
        if (settled) {
          C.resolve(value).then(resolve, reject);
        } else {
          deferreds.add(deferred);
        }
      }
    });
    return result.finally(() => {
      for (const value of cachedValues) {
        const { deferreds } = getMemoRecord(value);
        if (deferreds) {
          deferreds.delete(deferred);
        }
      }
    });
  }
};

// node_modules/@endo/promise-kit/src/is-promise.js
function isPromise(maybePromise) {
  return Promise.resolve(maybePromise) === maybePromise;
}
harden_default(isPromise);

// node_modules/@endo/promise-kit/index.js
var BestPipelinablePromise = globalThis.HandledPromise || Promise;
function makePromiseKit() {
  const { resolve, reject, executor } = makeReleasingExecutorKit();
  const promise = new BestPipelinablePromise(executor);
  return harden_default({ promise, resolve, reject });
}
harden_default(makePromiseKit);
function racePromises(values5) {
  return harden_default(race.call(BestPipelinablePromise, values5));
}
harden_default(racePromises);

// node_modules/@endo/marshal/node_modules/@endo/pass-style/src/copyArray.js
var { getPrototypeOf: getPrototypeOf10 } = Object;
var { ownKeys: ownKeys8 } = Reflect;
var { isArray: isArray4, prototype: arrayPrototype3 } = Array;
var CopyArrayHelper = harden_default({
  styleName: "copyArray",
  confirmCanBeValid: (candidate, reject) => isArray4(candidate) || reject && reject`Array expected: ${candidate}`,
  assertRestValid: (candidate, passStyleOfRecur) => {
    getPrototypeOf10(candidate) === arrayPrototype3 || assert.fail(X4`Malformed array: ${candidate}`, TypeError);
    const len = (
      /** @type {number} */
      confirmOwnDataDescriptor(candidate, "length", false, Fail12).value
    );
    for (let i = 0; i < len; i += 1) {
      passStyleOfRecur(
        confirmOwnDataDescriptor(candidate, i, true, Fail12).value
      );
    }
    ownKeys8(candidate).length === len + 1 || assert.fail(X4`Arrays must not have non-indexes: ${candidate}`, TypeError);
  }
});

// node_modules/@endo/marshal/node_modules/@endo/pass-style/src/byteArray.js
var { getPrototypeOf: getPrototypeOf11, getOwnPropertyDescriptor: getOwnPropertyDescriptor8 } = Object;
var { ownKeys: ownKeys9, apply: apply9 } = Reflect;
var { prototype: arrayBufferPrototype4 } = ArrayBuffer;
var immutableDescriptor = getOwnPropertyDescriptor8(
  arrayBufferPrototype4,
  "immutable"
);
var immutableGetter = (
  /** @type {((this: ArrayBuffer) => boolean) | undefined} */
  immutableDescriptor?.get || (() => false)
);
var allowedOwnDataProperties = /* @__PURE__ */ new Map([[Symbol.toStringTag, "string"]]);
var ByteArrayHelper = harden_default({
  styleName: "byteArray",
  confirmCanBeValid: (candidate, reject) => candidate instanceof ArrayBuffer && candidate.immutable || reject && reject`Immutable ArrayBuffer expected: ${candidate}`,
  assertRestValid: (candidate, _passStyleOfRecur) => {
    getPrototypeOf11(candidate) === arrayBufferPrototype4 || assert.fail(X4`Malformed ByteArray ${candidate}`, TypeError);
    apply9(immutableGetter, candidate, []) || Fail12`Must be an immutable ArrayBuffer: ${candidate}`;
    for (const key of ownKeys9(candidate)) {
      const expectedValueType = allowedOwnDataProperties.get(key);
      expectedValueType !== void 0 || assert.fail(
        X4`ByteArrays must not have own properties: ${candidate}`,
        TypeError
      );
      const descriptor = getOwnPropertyDescriptor8(candidate, key);
      const valueType = descriptor && "value" in descriptor ? typeof descriptor.value : void 0;
      descriptor !== void 0 && descriptor.enumerable === false && valueType === expectedValueType || assert.fail(
        X4`ByteArray own-property ${key} must be a non-enumerable data property of typeof ${expectedValueType}: ${candidate}`,
        TypeError
      );
    }
  }
});

// node_modules/@endo/marshal/node_modules/@endo/pass-style/src/copyRecord.js
var { ownKeys: ownKeys10 } = Reflect;
var { getPrototypeOf: getPrototypeOf12, prototype: objectPrototype6 } = Object;
var confirmObjectPrototype = (candidate, reject) => {
  return getPrototypeOf12(candidate) === objectPrototype6 || reject && reject`Records must inherit from Object.prototype: ${candidate}`;
};
var confirmPropertyCanBeValid = (candidate, key, value, reject) => {
  return (typeof key === "string" || reject && reject`Records can only have string-named properties: ${candidate}`) && (!canBeMethod(value) || reject && // TODO: Update message now that there is no such thing as "implicit Remotable".
  reject`Records cannot contain non-far functions because they may be methods of an implicit Remotable: ${candidate}`);
};
var CopyRecordHelper = harden_default({
  styleName: "copyRecord",
  confirmCanBeValid: (candidate, reject) => {
    return confirmObjectPrototype(candidate, reject) && // Reject any candidate with a symbol-keyed property or method-like property
    // (such input is potentially a Remotable).
    ownKeys10(candidate).every(
      (key) => confirmPropertyCanBeValid(candidate, key, candidate[key], reject)
    );
  },
  assertRestValid: (candidate, passStyleOfRecur) => {
    for (const name of ownKeys10(candidate)) {
      const { value } = confirmOwnDataDescriptor(candidate, name, true, Fail12);
      passStyleOfRecur(value);
    }
  }
});

// node_modules/@endo/marshal/node_modules/@endo/pass-style/src/tagged.js
var { ownKeys: ownKeys11 } = Reflect;
var { getOwnPropertyDescriptors: getOwnPropertyDescriptors8 } = Object;
var TaggedHelper = harden_default({
  styleName: "tagged",
  confirmCanBeValid: (candidate, reject) => confirmPassStyle(candidate, candidate[PASS_STYLE], "tagged", reject),
  assertRestValid: (candidate, passStyleOfRecur) => {
    confirmTagRecord(candidate, "tagged", Fail12);
    const passStyleKey = (
      /** @type {unknown} */
      PASS_STYLE
    );
    const tagKey = (
      /** @type {unknown} */
      Symbol.toStringTag
    );
    const {
      // confirmTagRecord already verified PASS_STYLE and Symbol.toStringTag own data properties.
      [
        /** @type {string} */
        passStyleKey
      ]: _passStyleDesc,
      [
        /** @type {string} */
        tagKey
      ]: _labelDesc,
      payload: _payloadDesc,
      // value checked by recursive walk at the end
      ...restDescs
    } = getOwnPropertyDescriptors8(candidate);
    ownKeys11(restDescs).length === 0 || Fail12`Unexpected properties on tagged record ${ownKeys11(restDescs)}`;
    passStyleOfRecur(
      confirmOwnDataDescriptor(candidate, "payload", true, Fail12).value
    );
  }
});

// node_modules/@endo/marshal/node_modules/@endo/pass-style/src/safe-promise.js
var { isFrozen: isFrozen6, getPrototypeOf: getPrototypeOf13, getOwnPropertyDescriptor: getOwnPropertyDescriptor9, hasOwn: hasOwn7 } = Object;
var { ownKeys: ownKeys12 } = Reflect;
var { toStringTag } = Symbol;
var confirmPromiseOwnKeys = (pr, reject) => {
  const keys3 = ownKeys12(pr);
  if (keys3.length === 0) {
    return true;
  }
  const unknownKeys = keys3.filter(
    (key) => typeof key !== "symbol" || !hasOwn7(Promise.prototype, key)
  );
  if (unknownKeys.length !== 0) {
    return reject && reject`${pr} - Must not have any own properties: ${q11(unknownKeys)}`;
  }
  const checkSafeOwnKey = (key) => {
    if (key === toStringTag) {
      const tagDesc = getOwnPropertyDescriptor9(pr, toStringTag);
      assert(tagDesc !== void 0);
      return (hasOwn7(tagDesc, "value") || reject && reject`Own @@toStringTag must be a data property, not an accessor: ${q11(tagDesc)}`) && (typeof tagDesc.value === "string" || reject && reject`Own @@toStringTag value must be a string: ${q11(tagDesc.value)}`) && (!tagDesc.enumerable || reject && reject`Own @@toStringTag must not be enumerable: ${q11(tagDesc)}`);
    }
    const val = pr[key];
    if (val === void 0 || typeof val === "number") {
      return true;
    }
    if (typeof val === "object" && val !== null && isFrozen6(val) && getPrototypeOf13(val) === Object.prototype) {
      const subKeys = ownKeys12(val);
      if (subKeys.length === 0) {
        return true;
      }
      if (subKeys.length === 1 && subKeys[0] === "destroyed" && val.destroyed === false) {
        return true;
      }
    }
    return reject && reject`Unexpected Node async_hooks additions to promise: ${pr}.${q11(
      String(key)
    )} is ${val}`;
  };
  return keys3.every(checkSafeOwnKey);
};
var confirmSafePromise = (pr, reject) => {
  return (isFrozen6(pr) || reject && reject`${pr} - Must be frozen`) && (isPromise(pr) || reject && reject`${pr} - Must be a promise`) && (getPrototypeOf13(pr) === Promise.prototype || reject && reject`${pr} - Must inherit from Promise.prototype: ${q11(
    getPrototypeOf13(pr)
  )}`) && confirmPromiseOwnKeys(
    /** @type {Promise} */
    pr,
    reject
  );
};
harden_default(confirmSafePromise);
var isSafePromise = (pr) => confirmSafePromise(pr, false);
hideAndHardenFunction(isSafePromise);
var assertSafePromise = (pr) => confirmSafePromise(pr, Fail12);
hideAndHardenFunction(assertSafePromise);

// node_modules/@endo/marshal/node_modules/@endo/pass-style/src/passStyleOf.js
var { ownKeys: ownKeys13 } = Reflect;
var { isFrozen: isFrozen7, getOwnPropertyDescriptors: getOwnPropertyDescriptors9, values: values2 } = Object;
var makeHelperTable = (passStyleHelpers) => {
  const HelperTable = {
    __proto__: null,
    copyArray: void 0,
    byteArray: void 0,
    copyRecord: void 0,
    tagged: void 0,
    error: void 0,
    remotable: void 0
  };
  for (const helper of passStyleHelpers) {
    const { styleName } = helper;
    styleName in HelperTable || Fail12`Unrecognized helper: ${q11(styleName)}`;
    HelperTable[styleName] === void 0 || Fail12`conflicting helpers for ${q11(styleName)}`;
    HelperTable[styleName] = helper;
  }
  for (const styleName of ownKeys13(HelperTable)) {
    HelperTable[styleName] !== void 0 || Fail12`missing helper for ${q11(styleName)}`;
  }
  return (
    /** @type {HelpersRecord} */
    /** @type {unknown} */
    harden_default(HelperTable)
  );
};
var assertValid = (helper, candidate, passStyleOfRecur) => {
  helper.confirmCanBeValid(candidate, Fail12);
  helper.assertRestValid(candidate, passStyleOfRecur);
};
var makePassStyleOf = (passStyleHelpers) => {
  const HelperTable = makeHelperTable(passStyleHelpers);
  const remotableHelper = HelperTable.remotable;
  const passStyleMemo = /* @__PURE__ */ new WeakMap();
  const passStyleOf3 = (passable) => {
    const inProgress = /* @__PURE__ */ new Set();
    const passStyleOfRecur = (inner) => {
      const innerIsObject = !isPrimitive4(inner);
      if (innerIsObject) {
        const innerStyle = passStyleMemo.get(inner);
        if (innerStyle) {
          return innerStyle;
        }
        !inProgress.has(inner) || Fail12`Pass-by-copy data cannot be cyclic ${inner}`;
        inProgress.add(inner);
      }
      const passStyle = passStyleOfInternal(inner);
      if (innerIsObject) {
        passStyleMemo.set(inner, passStyle);
        inProgress.delete(inner);
      }
      return passStyle;
    };
    const passStyleOfInternal = (inner) => {
      const typestr = typeof inner;
      switch (typestr) {
        case "undefined":
        case "boolean":
        case "number":
        case "bigint": {
          return typestr;
        }
        case "string": {
          assertPassableString(inner);
          return "string";
        }
        case "symbol": {
          assertPassableSymbol(inner);
          return "symbol";
        }
        case "object": {
          if (inner === null) {
            return "null";
          }
          if (!isFrozen7(inner)) {
            assert.fail(
              // TypedArrays get special treatment in harden()
              // and a corresponding special error message here.
              isTypedArray3(inner) ? X4`Cannot pass mutable typed arrays like ${inner}.` : X4`Cannot pass non-frozen objects like ${inner}. Use harden()`
            );
          }
          if (isPromise(inner)) {
            assertSafePromise(inner);
            return "promise";
          }
          typeof inner.then !== "function" || Fail12`Cannot pass non-promise thenables`;
          const passStyleTag = inner[PASS_STYLE];
          if (passStyleTag !== void 0) {
            assert.typeof(passStyleTag, "string");
            const helper = HelperTable[passStyleTag];
            helper !== void 0 || Fail12`Unrecognized PassStyle: ${q11(passStyleTag)}`;
            assertValid(helper, inner, passStyleOfRecur);
            return (
              /** @type {PassStyle} */
              passStyleTag
            );
          }
          for (const helper of passStyleHelpers) {
            if (helper.confirmCanBeValid(inner, false)) {
              helper.assertRestValid(inner, passStyleOfRecur);
              return helper.styleName;
            }
          }
          assertValid(remotableHelper, inner, passStyleOfRecur);
          return "remotable";
        }
        case "function": {
          isFrozen7(inner) || Fail12`Cannot pass non-frozen objects like ${inner}. Use harden()`;
          typeof inner.then !== "function" || Fail12`Cannot pass non-promise thenables`;
          assertValid(remotableHelper, inner, passStyleOfRecur);
          return "remotable";
        }
        default: {
          throw assert.fail(X4`Unrecognized typeof ${q11(typestr)}`, TypeError);
        }
      }
    };
    return passStyleOfRecur(passable);
  };
  return harden_default(passStyleOf3);
};
var PassStyleOfEndowmentSymbol = /* @__PURE__ */ Symbol.for("@endo passStyleOf");
var passStyleOf = globalThis && globalThis[PassStyleOfEndowmentSymbol] || makePassStyleOf([
  CopyArrayHelper,
  ByteArrayHelper,
  CopyRecordHelper,
  TaggedHelper,
  ErrorHelper,
  RemotableHelper
]);
var assertPassable = (val) => {
  passStyleOf(val);
};
hideAndHardenFunction(assertPassable);
var isPassable = (specimen) => {
  try {
    return passStyleOf(specimen) !== void 0;
  } catch (_) {
    return false;
  }
};
hideAndHardenFunction(isPassable);
var isPassableErrorPropertyDesc = (name, desc) => confirmRecursivelyPassableErrorPropertyDesc(name, desc, passStyleOf, false);
var toPassableError = (err) => {
  harden_default(err);
  if (confirmRecursivelyPassableError(err, passStyleOf, false)) {
    return err;
  }
  const { name, message } = err;
  const { cause: causeDesc, errors: errorsDesc } = getOwnPropertyDescriptors9(err);
  let cause;
  let errors;
  if (causeDesc && isPassableErrorPropertyDesc("cause", causeDesc)) {
    cause = causeDesc.value;
  }
  if (errorsDesc && isPassableErrorPropertyDesc("errors", errorsDesc)) {
    errors = errorsDesc.value;
  }
  const errConstructor = getErrorConstructor(`${name}`) || Error;
  const newError = makeError2(`${message}`, errConstructor, {
    // @ts-ignore Assuming cause is Error | undefined
    cause,
    errors
  });
  harden_default(newError);
  annotateError2(newError, X4`copied from error ${err}`);
  passStyleOf(newError) === "error" || Fail12`Expected ${newError} to be a passable error`;
  return newError;
};
harden_default(toPassableError);
var toThrowable = (specimen) => {
  harden_default(specimen);
  if (isErrorLike(specimen)) {
    return toPassableError(
      /** @type {Error} */
      specimen
    );
  }
  if (!isPrimitive4(specimen)) {
    const passStyle = (
      /** @type {PassStyle} */
      passStyleOf(specimen)
    );
    switch (passStyle) {
      case "copyArray": {
        const elements = (
          /** @type {CopyArray} */
          specimen
        );
        for (const element of elements) {
          element === toThrowable(element) || Fail12`nested toThrowable coercion not yet supported ${element}`;
        }
        break;
      }
      case "copyRecord": {
        const rec = (
          /** @type {CopyRecord} */
          specimen
        );
        for (const val of values2(rec)) {
          val === toThrowable(val) || Fail12`nested toThrowable coercion not yet supported ${val}`;
        }
        break;
      }
      case "tagged": {
        const tg = (
          /** @type {CopyTagged} */
          specimen
        );
        const { payload } = tg;
        payload === toThrowable(payload) || Fail12`nested toThrowable coercion not yet supported ${payload}`;
        break;
      }
      case "error": {
        const er = (
          /** @type {Error} */
          specimen
        );
        er === toThrowable(er) || Fail12`nested toThrowable coercion not yet supported ${er}`;
        break;
      }
      default: {
        throw Fail12`A ${q11(passStyle)} is not throwable: ${specimen}`;
      }
    }
  }
  return (
    /** @type {Passable<never,never>} */
    specimen
  );
};
harden_default(toThrowable);

// node_modules/@endo/marshal/node_modules/@endo/pass-style/src/makeTagged.js
var { create: create4, prototype: objectPrototype7 } = Object;
var makeTagged = (tag, payload) => {
  typeof tag === "string" || Fail12`The tag of a tagged record must be a string: ${tag}`;
  assertPassable(harden_default(payload));
  return harden_default(
    create4(objectPrototype7, {
      [PASS_STYLE]: { value: "tagged" },
      [Symbol.toStringTag]: { value: tag },
      payload: { value: payload, enumerable: true }
    })
  );
};
harden_default(makeTagged);

// node_modules/@endo/marshal/node_modules/@endo/pass-style/src/typeGuards.js
var isCopyArray = (arr) => passStyleOf(arr) === "copyArray";
hideAndHardenFunction(isCopyArray);
var isByteArray = (arr) => passStyleOf(arr) === "byteArray";
hideAndHardenFunction(isByteArray);
var isRecord = (record) => passStyleOf(record) === "copyRecord";
hideAndHardenFunction(isRecord);
var isRemotable = (remotable) => passStyleOf(remotable) === "remotable";
hideAndHardenFunction(isRemotable);
var assertCopyArray = (arr, optNameOfArray = "Alleged array") => {
  const passStyle = passStyleOf(arr);
  passStyle === "copyArray" || Fail12`${q11(optNameOfArray)} ${arr} must be a pass-by-copy array, not ${q11(
    passStyle
  )}`;
};
hideAndHardenFunction(assertCopyArray);
var assertByteArray = (arr, optNameOfArray = "Alleged byteArray") => {
  const passStyle = passStyleOf(arr);
  passStyle === "byteArray" || Fail12`${q11(
    optNameOfArray
  )} ${arr} must be a pass-by-copy binary data, not ${q11(passStyle)}`;
};
hideAndHardenFunction(assertByteArray);
var assertRecord = (record, optNameOfRecord = "Alleged record") => {
  const passStyle = passStyleOf(record);
  passStyle === "copyRecord" || Fail12`${q11(optNameOfRecord)} ${record} must be a pass-by-copy record, not ${q11(
    passStyle
  )}`;
};
hideAndHardenFunction(assertRecord);
var assertRemotable = (remotable, optNameOfRemotable = "Alleged remotable") => {
  const passStyle = passStyleOf(remotable);
  passStyle === "remotable" || Fail12`${q11(optNameOfRemotable)} ${remotable} must be a remotable, not ${q11(
    passStyle
  )}`;
};
hideAndHardenFunction(assertRemotable);
var confirmAtom = (val, reject) => {
  let passStyle;
  try {
    passStyle = passStyleOf(val);
  } catch (err) {
    return reject && reject`Not even Passable: ${q11(err)}: ${val}`;
  }
  switch (passStyle) {
    case "undefined":
    case "null":
    case "boolean":
    case "number":
    case "bigint":
    case "string":
    case "byteArray":
    case "symbol": {
      return true;
    }
    default: {
      return reject && reject`A ${q11(passStyle)} cannot be an atom: ${val}`;
    }
  }
};
var isAtom = (val) => confirmAtom(val, false);
hideAndHardenFunction(isAtom);
var assertAtom = (val) => {
  confirmAtom(val, Fail12);
};
hideAndHardenFunction(assertAtom);

// node_modules/@endo/eventual-send/src/E.js
var { details: X5, quote: q12, Fail: Fail13, error: makeError3 } = assert;
var { assign: assign2, freeze: freeze12 } = Object;
var onSend = makeMessageBreakpointTester("ENDO_SEND_BREAKPOINTS");
var baseFreezableProxyHandler = {
  set(_target, _prop, _value) {
    return false;
  },
  isExtensible(_target) {
    return false;
  },
  setPrototypeOf(_target, _value) {
    return false;
  },
  deleteProperty(_target, _prop) {
    return false;
  }
};
var makeEProxyHandler = (recipient, HandledPromise2) => harden_default({
  ...baseFreezableProxyHandler,
  get: (_target, propertyKey, receiver) => {
    return harden_default(
      {
        // This function purposely checks the `this` value (see above)
        // In order to be `this` sensitive it is defined using concise method
        // syntax rather than as an arrow function. To ensure the function
        // is not constructable, it also avoids the `function` syntax.
        /** @type {(...args: any[]) => Promise<unknown>} */
        [propertyKey](...args) {
          if (this !== receiver) {
            return HandledPromise2.reject(
              makeError3(
                X5`Unexpected receiver for "${q12(propertyKey)}" method of E(${q12(
                  recipient
                )})`
              )
            );
          }
          if (onSend && onSend.shouldBreakpoint(recipient, propertyKey)) {
            debugger;
          }
          return HandledPromise2.applyMethod(recipient, propertyKey, args);
        }
        // @ts-expect-error https://github.com/microsoft/TypeScript/issues/50319
      }[propertyKey]
    );
  },
  apply: (_target, _thisArg, argArray = []) => {
    if (onSend && onSend.shouldBreakpoint(recipient, void 0)) {
      debugger;
    }
    return HandledPromise2.applyFunction(recipient, argArray);
  },
  has: (_target, _p) => {
    return true;
  }
});
var makeESendOnlyProxyHandler = (recipient, HandledPromise2) => harden_default({
  ...baseFreezableProxyHandler,
  get: (_target, propertyKey, receiver) => {
    return harden_default(
      {
        // This function purposely checks the `this` value (see above)
        // In order to be `this` sensitive it is defined using concise method
        // syntax rather than as an arrow function. To ensure the function
        // is not constructable, it also avoids the `function` syntax.
        /** @type {(...args: any[]) => undefined} */
        [propertyKey](...args) {
          this === receiver || Fail13`Unexpected receiver for "${q12(
            propertyKey
          )}" method of E.sendOnly(${q12(recipient)})`;
          if (onSend && onSend.shouldBreakpoint(recipient, propertyKey)) {
            debugger;
          }
          HandledPromise2.applyMethodSendOnly(recipient, propertyKey, args);
          return void 0;
        }
        // @ts-expect-error https://github.com/microsoft/TypeScript/issues/50319
      }[propertyKey]
    );
  },
  apply: (_target, _thisArg, argsArray = []) => {
    if (onSend && onSend.shouldBreakpoint(recipient, void 0)) {
      debugger;
    }
    HandledPromise2.applyFunctionSendOnly(recipient, argsArray);
    return void 0;
  },
  has: (_target, _p) => {
    return true;
  }
});
var makeEGetProxyHandler = (x, HandledPromise2) => harden_default({
  ...baseFreezableProxyHandler,
  has: (_target, _prop) => true,
  get: (_target, prop) => HandledPromise2.get(x, prop)
});
var funcTarget = freeze12(() => {
});
var objTarget3 = freeze12({ __proto__: null });
var makeE = (HandledPromise2) => {
  return harden_default(
    assign2(
      /**
       * E(x) returns a proxy on which you can call arbitrary methods. Each of these
       * method calls returns a promise. The method will be invoked on whatever
       * 'x' designates (or resolves to) in a future turn, not this one.
       *
       * An example call would be
       *
       * E(zoe).install(bundle)
       *   .then(installationHandle => { ... })
       *   .catch(err => { ... });
       *
       *  See https://endojs.github.io/endo/functions/_endo_far.E.html for details.
       *
       * @template T
       * @param {T} x target for method/function call
       * @returns {ECallableOrMethods<RemoteFunctions<T>>} method/function call proxy
       */
      // @ts-expect-error XXX typedef
      (x) => new Proxy(funcTarget, makeEProxyHandler(x, HandledPromise2)),
      {
        /**
         * E.get(x) returns a proxy on which you can get arbitrary properties.
         * Each of these properties returns a promise for the property.  The promise
         * value will be the property fetched from whatever 'x' designates (or
         * resolves to) in a future turn, not this one.
         *
         * @template T
         * @param {T} x target for property get
         * @returns {EGetters<LocalRecord<T>>} property get proxy
         * @readonly
         */
        // @ts-expect-error XXX typedef
        get: (x) => new Proxy(objTarget3, makeEGetProxyHandler(x, HandledPromise2)),
        /**
         * E.resolve(x) converts x to a handled promise. It is
         * shorthand for HandledPromise.resolve(x)
         *
         * @template T
         * @param {T} x value to convert to a handled promise
         * @returns {Promise<Awaited<T>>} handled promise for x
         * @readonly
         */
        resolve: HandledPromise2.resolve,
        /**
         * E.sendOnly returns a proxy similar to E, but for which the results
         * are ignored (undefined is returned).
         *
         * @template T
         * @param {T} x target for method/function call
         * @returns {ESendOnlyCallableOrMethods<RemoteFunctions<T>>} method/function call proxy
         * @readonly
         */
        sendOnly: (x) => (
          // @ts-expect-error XXX typedef
          new Proxy(funcTarget, makeESendOnlyProxyHandler(x, HandledPromise2))
        ),
        /**
         * E.when(x, res, rej) is equivalent to
         * HandledPromise.resolve(x).then(res, rej)
         *
         * @template T
         * @template [U = T]
         * @param {T|PromiseLike<T>} x value to convert to a handled promise
         * @param {(value: T) => ERef<U>} [onfulfilled]
         * @param {(reason: any) => ERef<U>} [onrejected]
         * @returns {Promise<U>}
         * @readonly
         */
        when: (x, onfulfilled, onrejected) => HandledPromise2.resolve(x).then(
          ...trackTurns([onfulfilled, onrejected])
        )
      }
    )
  );
};
var E_default = makeE;

// node_modules/@endo/eventual-send/src/no-shim.js
var hp = HandledPromise;
var E = E_default(hp);

// node_modules/@endo/marshal/node_modules/@endo/pass-style/src/deeplyFulfilled.js
var { ownKeys: ownKeys14 } = Reflect;
var { fromEntries: fromEntries2 } = Object;
var deeplyFulfilled = async (val) => {
  if (isAtom(val)) {
    return (
      /** @type {DeeplyAwaited<T>} */
      val
    );
  }
  if (isPromise(val)) {
    return E.when(val, (nonp) => deeplyFulfilled(nonp));
  }
  const passStyle = passStyleOf(val);
  switch (passStyle) {
    case "copyRecord": {
      const rec = (
        /** @type {CopyRecord} */
        val
      );
      const names = (
        /** @type {string[]} */
        ownKeys14(rec)
      );
      const valPs = names.map((name) => deeplyFulfilled(rec[name]));
      return E.when(
        Promise.all(valPs),
        (vals) => harden_default(fromEntries2(vals.map((c, i) => [names[i], c])))
      );
    }
    case "copyArray": {
      const arr = (
        /** @type {CopyArray} */
        val
      );
      const valPs = arr.map((p) => deeplyFulfilled(p));
      return E.when(Promise.all(valPs), (vals) => harden_default(vals));
    }
    case "byteArray": {
      const byteArray = (
        /** @type {ByteArray} */
        /** @type {unknown} */
        val
      );
      return byteArray;
    }
    case "tagged": {
      const tgd = (
        /** @type {CopyTagged} */
        val
      );
      const tag = getTag(tgd);
      return E.when(
        deeplyFulfilled(tgd.payload),
        (payload) => makeTagged(tag, payload)
      );
    }
    case "remotable": {
      const rem = (
        /** @type {RemotableObject} */
        val
      );
      return rem;
    }
    case "error": {
      const err = (
        /** @type {Error} */
        val
      );
      return err;
    }
    case "promise": {
      const prom = (
        /** @type {Promise} */
        /** @type {unknown} */
        val
      );
      return E.when(prom, (nonp) => deeplyFulfilled(nonp));
    }
    default: {
      throw assert.fail(X4`Unexpected passStyle ${q11(passStyle)}`, TypeError);
    }
  }
};
harden_default(deeplyFulfilled);

// node_modules/@endo/marshal/src/encodeToCapData.js
var { ownKeys: ownKeys15 } = Reflect;
var { isArray: isArray5 } = Array;
var {
  getOwnPropertyDescriptors: getOwnPropertyDescriptors10,
  defineProperties: defineProperties4,
  is: is2,
  entries: entries5,
  fromEntries: fromEntries3,
  freeze: freeze13,
  hasOwn: hasOwn8
} = Object;
var QCLASS = "@qclass";
var hasQClass = (encoded) => hasOwn8(encoded, QCLASS);
var qclassMatches = (encoded, qclass) => !isPrimitive4(encoded) && !isArray5(encoded) && hasQClass(encoded) && encoded[QCLASS] === qclass;
var dontEncodeRemotableToCapData = (rem) => Fail12`remotable unexpected: ${rem}`;
var dontEncodePromiseToCapData = (prom) => Fail12`promise unexpected: ${prom}`;
var dontEncodeErrorToCapData = (err) => Fail12`error object unexpected: ${err}`;
var makeEncodeToCapData = (encodeOptions = {}) => {
  const {
    encodeRemotableToCapData = dontEncodeRemotableToCapData,
    encodePromiseToCapData = dontEncodePromiseToCapData,
    encodeErrorToCapData = dontEncodeErrorToCapData
  } = encodeOptions;
  const encodeToCapDataRecur = (passable) => {
    const passStyle = passStyleOf(passable);
    switch (passStyle) {
      case "null":
      case "boolean":
      case "string": {
        return passable;
      }
      case "undefined": {
        return { [QCLASS]: "undefined" };
      }
      case "number": {
        if (Number.isNaN(passable)) {
          return { [QCLASS]: "NaN" };
        } else if (passable === Infinity) {
          return { [QCLASS]: "Infinity" };
        } else if (passable === -Infinity) {
          return { [QCLASS]: "-Infinity" };
        }
        return is2(passable, -0) ? 0 : passable;
      }
      case "bigint": {
        return {
          [QCLASS]: "bigint",
          digits: String(passable)
        };
      }
      case "symbol": {
        assertPassableSymbol(passable);
        const name = (
          /** @type {string} */
          nameForPassableSymbol(passable)
        );
        return {
          [QCLASS]: "symbol",
          name
        };
      }
      case "copyRecord": {
        if (hasOwn8(passable, QCLASS)) {
          const { [QCLASS]: qclassValue, ...rest } = passable;
          const result = {
            [QCLASS]: "hilbert",
            original: encodeToCapDataRecur(qclassValue)
          };
          if (ownKeys15(rest).length >= 1) {
            result.rest = encodeToCapDataRecur(freeze13(rest));
          }
          return result;
        }
        const names = ownKeys15(passable).sort();
        return fromEntries3(
          names.map((name) => [name, encodeToCapDataRecur(passable[name])])
        );
      }
      case "copyArray": {
        return passable.map(encodeToCapDataRecur);
      }
      case "byteArray": {
        throw Fail12`marsal of byteArray not yet implemented: ${passable}`;
      }
      case "tagged": {
        return {
          [QCLASS]: "tagged",
          tag: getTag(passable),
          payload: encodeToCapDataRecur(passable.payload)
        };
      }
      case "remotable": {
        const encoded = encodeRemotableToCapData(
          passable,
          encodeToCapDataRecur
        );
        if (qclassMatches(encoded, "slot")) {
          return encoded;
        }
        throw Fail12`internal: Remotable encoding must be an object with ${q11(
          QCLASS
        )} ${q11("slot")}: ${encoded}`;
      }
      case "promise": {
        const encoded = encodePromiseToCapData(passable, encodeToCapDataRecur);
        if (qclassMatches(encoded, "slot")) {
          return encoded;
        }
        throw Fail12`internal: Promise encoding must be an object with ${q11(
          QCLASS,
          "slot"
        )}: ${encoded}`;
      }
      case "error": {
        const encoded = encodeErrorToCapData(passable, encodeToCapDataRecur);
        if (qclassMatches(encoded, "error")) {
          return encoded;
        }
        throw Fail12`internal: Error encoding must be an object with ${q11(
          QCLASS,
          "error"
        )}: ${encoded}`;
      }
      default: {
        throw assert.fail(
          X4`internal: Unrecognized passStyle ${q11(passStyle)}`,
          TypeError
        );
      }
    }
  };
  const encodeToCapData = (passable) => {
    if (isErrorLike(passable)) {
      return harden_default(encodeErrorToCapData(passable, encodeToCapDataRecur));
    }
    return harden_default(encodeToCapDataRecur(passable));
  };
  return harden_default(encodeToCapData);
};
harden_default(makeEncodeToCapData);
var dontDecodeRemotableOrPromiseFromCapData = (slotEncoding) => Fail12`remotable or promise unexpected: ${slotEncoding}`;
var dontDecodeErrorFromCapData = (errorEncoding) => Fail12`error unexpected: ${errorEncoding}`;
var makeDecodeFromCapData = (decodeOptions = {}) => {
  const {
    decodeRemotableFromCapData = dontDecodeRemotableOrPromiseFromCapData,
    decodePromiseFromCapData = dontDecodeRemotableOrPromiseFromCapData,
    decodeErrorFromCapData = dontDecodeErrorFromCapData
  } = decodeOptions;
  decodeRemotableFromCapData === decodePromiseFromCapData || Fail12`An implementation restriction for now: If either decodeRemotableFromCapData or decodePromiseFromCapData is provided, both must be provided and they must be the same: ${q11(
    decodeRemotableFromCapData
  )} vs ${q11(decodePromiseFromCapData)}`;
  const decodeFromCapData = (jsonEncoded) => {
    if (isPrimitive4(jsonEncoded)) {
      return jsonEncoded;
    }
    if (isArray5(jsonEncoded)) {
      return jsonEncoded.map((encodedVal) => decodeFromCapData(encodedVal));
    } else if (hasQClass(jsonEncoded)) {
      const qclass = jsonEncoded[QCLASS];
      typeof qclass === "string" || Fail12`invalid ${q11(QCLASS)} typeof ${q11(typeof qclass)}`;
      switch (qclass) {
        // Encoding of primitives not handled by JSON
        case "undefined": {
          return void 0;
        }
        case "NaN": {
          return NaN;
        }
        case "Infinity": {
          return Infinity;
        }
        case "-Infinity": {
          return -Infinity;
        }
        case "bigint": {
          const { digits } = jsonEncoded;
          typeof digits === "string" || Fail12`invalid digits typeof ${q11(typeof digits)}`;
          return BigInt(digits);
        }
        case "@@asyncIterator": {
          return Symbol.asyncIterator;
        }
        case "symbol": {
          const { name } = jsonEncoded;
          return passableSymbolForName(name);
        }
        case "tagged": {
          const { tag, payload } = jsonEncoded;
          return makeTagged(tag, decodeFromCapData(payload));
        }
        case "slot": {
          const decoded = decodeRemotableFromCapData(
            jsonEncoded,
            decodeFromCapData
          );
          return decoded;
        }
        case "error": {
          const decoded = decodeErrorFromCapData(
            jsonEncoded,
            decodeFromCapData
          );
          if (passStyleOf(decoded) === "error") {
            return decoded;
          }
          throw Fail12`internal: decodeErrorFromCapData option must return an error: ${decoded}`;
        }
        case "hilbert": {
          const { original, rest } = jsonEncoded;
          hasOwn8(jsonEncoded, "original") || Fail12`Invalid Hilbert Hotel encoding ${jsonEncoded}`;
          const result = { [QCLASS]: decodeFromCapData(original) };
          if (hasOwn8(jsonEncoded, "rest")) {
            const isNonEmptyObject = typeof rest === "object" && rest !== null && ownKeys15(rest).length >= 1;
            if (!isNonEmptyObject) {
              throw Fail12`Rest encoding must be a non-empty object: ${rest}`;
            }
            const restObj = decodeFromCapData(rest);
            !hasOwn8(restObj, QCLASS) || Fail12`Rest must not contain its own definition of ${q11(QCLASS)}`;
            defineProperties4(result, getOwnPropertyDescriptors10(restObj));
          }
          return result;
        }
        // @ts-expect-error This is the error case we're testing for
        case "ibid": {
          throw Fail12`The capData protocol no longer supports ${q11(QCLASS)} ${q11(
            qclass
          )}`;
        }
        default: {
          throw assert.fail(
            X4`unrecognized ${q11(QCLASS)} ${q11(qclass)}`,
            TypeError
          );
        }
      }
    } else {
      assert(typeof jsonEncoded === "object" && jsonEncoded !== null);
      const decodeEntry = ([name, encodedVal]) => {
        typeof name === "string" || Fail12`Property ${q11(name)} of ${jsonEncoded} must be a string`;
        return [name, decodeFromCapData(encodedVal)];
      };
      const decodedEntries = entries5(jsonEncoded).map(decodeEntry);
      return fromEntries3(decodedEntries);
    }
  };
  return harden_default(decodeFromCapData);
};

// node_modules/@endo/common/object-map.js
var typedEntries = (
  /** @type {TypedEntries} */
  Object.entries
);
var fromTypedEntries = (
  /** @type {FromTypedEntries} */
  Object.fromEntries
);
var typedMap = (
  /** @type {TypedMap} */
  Function.prototype.call.bind(Array.prototype.map)
);
var objectMap = (original, mapFn) => {
  const oldEntries = typedEntries(original);
  const mapEntry = ([k, v]) => [k, mapFn(v, k)];
  const newEntries = typedMap(oldEntries, mapEntry);
  const newObj = fromTypedEntries(newEntries);
  return (
    /** @type {any} */
    harden_default(newObj)
  );
};
harden_default(objectMap);
var objectExtendEach = (original, extendFn) => {
  const newEntries = typedMap(
    typedEntries(original),
    /** @type {([k, v]: [string, object]) => [string, object]} */
    ([k, v]) => [k, { ...v, ...extendFn(v, k) }]
  );
  return (
    /** @type {any} */
    harden_default(fromTypedEntries(newEntries))
  );
};
harden_default(objectExtendEach);

// node_modules/@endo/marshal/src/encodeToSmallcaps.js
var { ownKeys: ownKeys16 } = Reflect;
var { isArray: isArray6 } = Array;
var { is: is3, entries: entries6, fromEntries: fromEntries4, hasOwn: hasOwn9 } = Object;
var BANG = "!".charCodeAt(0);
var DASH = "-".charCodeAt(0);
var startsSpecial = (encodedStr) => {
  if (encodedStr === "") {
    return false;
  }
  const code = encodedStr.charCodeAt(0);
  return BANG <= code && code <= DASH;
};
var dontEncodeRemotableToSmallcaps = (rem) => Fail12`remotable unexpected: ${rem}`;
var dontEncodePromiseToSmallcaps = (prom) => Fail12`promise unexpected: ${prom}`;
var dontEncodeErrorToSmallcaps = (err) => Fail12`error object unexpected: ${q11(err)}`;
var makeEncodeToSmallcaps = (encodeOptions = {}) => {
  const {
    encodeRemotableToSmallcaps = dontEncodeRemotableToSmallcaps,
    encodePromiseToSmallcaps = dontEncodePromiseToSmallcaps,
    encodeErrorToSmallcaps = dontEncodeErrorToSmallcaps
  } = encodeOptions;
  const assertEncodedError = (encoding) => {
    typeof encoding === "object" && hasOwn9(encoding, "#error") || Fail12`internal: Error encoding must have "#error" property: ${q11(
      encoding
    )}`;
    const message = encoding["#error"];
    typeof message === "string" && (!startsSpecial(message) || message.charAt(0) === "!") || Fail12`internal: Error encoding must have string message: ${q11(message)}`;
  };
  const encodeToSmallcapsRecur = (passable) => {
    const passStyle = passStyleOf(passable);
    switch (passStyle) {
      case "null":
      case "boolean": {
        return passable;
      }
      case "string": {
        if (startsSpecial(passable)) {
          return `!${passable}`;
        }
        return passable;
      }
      case "undefined": {
        return "#undefined";
      }
      case "number": {
        if (Number.isNaN(passable)) {
          return "#NaN";
        } else if (passable === Infinity) {
          return "#Infinity";
        } else if (passable === -Infinity) {
          return "#-Infinity";
        }
        return is3(passable, -0) ? 0 : passable;
      }
      case "bigint": {
        const str = String(passable);
        return (
          /** @type {bigint} */
          passable < ZERO_N ? str : `+${str}`
        );
      }
      case "symbol": {
        assertPassableSymbol(passable);
        const name = (
          /** @type {string} */
          nameForPassableSymbol(passable)
        );
        return `%${name}`;
      }
      case "copyRecord": {
        const names = ownKeys16(passable).sort();
        return fromEntries4(
          names.map((name) => [
            encodeToSmallcapsRecur(name),
            encodeToSmallcapsRecur(passable[name])
          ])
        );
      }
      case "copyArray": {
        return passable.map(encodeToSmallcapsRecur);
      }
      case "byteArray": {
        throw Fail12`marsal of byteArray not yet implemented: ${passable}`;
      }
      case "tagged": {
        return {
          "#tag": encodeToSmallcapsRecur(getTag(passable)),
          payload: encodeToSmallcapsRecur(passable.payload)
        };
      }
      case "remotable": {
        const result = encodeRemotableToSmallcaps(
          passable,
          encodeToSmallcapsRecur
        );
        if (typeof result === "string" && result.charAt(0) === "$") {
          return result;
        }
        throw Fail12`internal: Remotable encoding must start with "$": ${result}`;
      }
      case "promise": {
        const result = encodePromiseToSmallcaps(
          passable,
          encodeToSmallcapsRecur
        );
        if (typeof result === "string" && result.charAt(0) === "&") {
          return result;
        }
        throw Fail12`internal: Promise encoding must start with "&": ${result}`;
      }
      case "error": {
        const result = encodeErrorToSmallcaps(passable, encodeToSmallcapsRecur);
        assertEncodedError(result);
        return result;
      }
      default: {
        throw assert.fail(
          X4`internal: Unrecognized passStyle ${q11(passStyle)}`,
          TypeError
        );
      }
    }
  };
  const encodeToSmallcaps = (passable) => {
    if (isErrorLike(passable)) {
      const result = harden_default(
        encodeErrorToSmallcaps(passable, encodeToSmallcapsRecur)
      );
      assertEncodedError(result);
      return result;
    }
    return harden_default(encodeToSmallcapsRecur(passable));
  };
  return harden_default(encodeToSmallcaps);
};
harden_default(makeEncodeToSmallcaps);
var dontDecodeRemotableFromSmallcaps = (encoding) => Fail12`remotable unexpected: ${encoding}`;
var dontDecodePromiseFromSmallcaps = (encoding) => Fail12`promise unexpected: ${encoding}`;
var dontDecodeErrorFromSmallcaps = (encoding) => Fail12`error unexpected: ${q11(encoding)}`;
var makeDecodeFromSmallcaps = (decodeOptions = {}) => {
  const {
    decodeRemotableFromSmallcaps = dontDecodeRemotableFromSmallcaps,
    decodePromiseFromSmallcaps = dontDecodePromiseFromSmallcaps,
    decodeErrorFromSmallcaps = dontDecodeErrorFromSmallcaps
  } = decodeOptions;
  const decodeFromSmallcaps = (encoding) => {
    switch (typeof encoding) {
      case "boolean":
      case "number": {
        return encoding;
      }
      case "string": {
        if (!startsSpecial(encoding)) {
          return encoding;
        }
        const c = encoding.charAt(0);
        switch (c) {
          case "!": {
            return encoding.slice(1);
          }
          case "%": {
            return passableSymbolForName(encoding.slice(1));
          }
          case "#": {
            switch (encoding) {
              case "#undefined": {
                return void 0;
              }
              case "#NaN": {
                return NaN;
              }
              case "#Infinity": {
                return Infinity;
              }
              case "#-Infinity": {
                return -Infinity;
              }
              default: {
                throw assert.fail(
                  X4`unknown constant "${q11(encoding)}"`,
                  TypeError
                );
              }
            }
          }
          case "+":
          case "-": {
            return BigInt(encoding);
          }
          case "$": {
            const result = decodeRemotableFromSmallcaps(
              encoding,
              decodeFromSmallcaps
            );
            if (passStyleOf(result) !== "remotable") {
              Fail12`internal: decodeRemotableFromSmallcaps option must return a remotable: ${result}`;
            }
            return result;
          }
          case "&": {
            const result = decodePromiseFromSmallcaps(
              encoding,
              decodeFromSmallcaps
            );
            if (passStyleOf(result) !== "promise") {
              Fail12`internal: decodePromiseFromSmallcaps option must return a promise: ${result}`;
            }
            return result;
          }
          default: {
            throw Fail12`Special char ${q11(
              c
            )} reserved for future use: ${encoding}`;
          }
        }
      }
      case "object": {
        if (encoding === null) {
          return encoding;
        }
        if (isArray6(encoding)) {
          return encoding.map((val) => decodeFromSmallcaps(val));
        }
        if (hasOwn9(encoding, "#tag")) {
          const { "#tag": tag, payload, ...rest } = encoding;
          typeof tag === "string" || Fail12`Value of "#tag", the tag, must be a string: ${encoding}`;
          ownKeys16(rest).length === 0 || Fail12`#tag record unexpected properties: ${q11(ownKeys16(rest))}`;
          return makeTagged(
            decodeFromSmallcaps(tag),
            decodeFromSmallcaps(payload)
          );
        }
        if (hasOwn9(encoding, "#error")) {
          const result = decodeErrorFromSmallcaps(
            encoding,
            decodeFromSmallcaps
          );
          passStyleOf(result) === "error" || Fail12`internal: decodeErrorFromSmallcaps option must return an error: ${result}`;
          return result;
        }
        const decodeEntry = ([encodedName, encodedVal]) => {
          typeof encodedName === "string" || Fail12`Property name ${q11(
            encodedName
          )} of ${encoding} must be a string`;
          encodedName.charAt(0) !== "#" || Fail12`Unrecognized record type ${q11(encodedName)}: ${encoding}`;
          const name = decodeFromSmallcaps(encodedName);
          typeof name === "string" || Fail12`Decoded property name ${name} from ${encoding} must be a string`;
          return [name, decodeFromSmallcaps(encodedVal)];
        };
        const decodedEntries = entries6(encoding).map(decodeEntry);
        return fromEntries4(decodedEntries);
      }
      default: {
        throw assert.fail(
          X4`internal: unrecognized JSON typeof ${q11(
            typeof encoding
          )}: ${encoding}`,
          TypeError
        );
      }
    }
  };
  return harden_default(decodeFromSmallcaps);
};

// node_modules/@endo/marshal/src/marshal.js
var { defineProperties: defineProperties5, hasOwn: hasOwn10 } = Object;
var { isArray: isArray7 } = Array;
var { ownKeys: ownKeys17 } = Reflect;
var defaultValToSlotFn = (x) => x;
var defaultSlotToValFn = (x, _) => x;
var makeMarshal = (convertValToSlot = defaultValToSlotFn, convertSlotToVal = defaultSlotToValFn, {
  errorTagging = "on",
  marshalName = "anon-marshal",
  // TODO Temporary hack.
  // See https://github.com/Agoric/agoric-sdk/issues/2780
  errorIdNum = 1e4,
  // We prefer that the caller instead log to somewhere hidden
  // to be revealed when correlating with the received error.
  marshalSaveError = (err) => console.log("Temporary logging of sent error", err),
  // Default to 'capdata' because it was implemented first.
  // Sometimes, ontogeny does recapitulate phylogeny ;)
  serializeBodyFormat = "capdata"
} = {}) => {
  assert.typeof(marshalName, "string");
  errorTagging === "on" || errorTagging === "off" || Fail12`The errorTagging option can only be "on" or "off" ${errorTagging}`;
  const nextErrorId = () => {
    errorIdNum += 1;
    return `error:${marshalName}#${errorIdNum}`;
  };
  const toCapData = (root) => {
    const slots = [];
    const slotMap = /* @__PURE__ */ new Map();
    const encodeSlotCommon = (passable) => {
      let index = slotMap.get(passable);
      if (index !== void 0) {
        assert.typeof(index, "number");
        return harden_default({ index, repeat: true });
      }
      index = slots.length;
      const slot = convertValToSlot(passable);
      slots.push(slot);
      slotMap.set(passable, index);
      return harden_default({ index, repeat: false });
    };
    const encodeErrorCommon = (err, encodeRecur) => {
      const message = encodeRecur(`${err.message}`);
      assert.typeof(message, "string");
      const name = encodeRecur(`${err.name}`);
      assert.typeof(name, "string");
      if (errorTagging === "on") {
        const errorId = encodeRecur(nextErrorId());
        assert.typeof(errorId, "string");
        annotateError2(err, X4`Sent as ${errorId}`);
        marshalSaveError(err);
        return harden_default({ errorId, message, name });
      } else {
        return harden_default({ message, name });
      }
    };
    if (serializeBodyFormat === "capdata") {
      const encodeSlotToCapData = (passable, iface = void 0) => {
        const { index, repeat } = encodeSlotCommon(passable);
        if (repeat === true || iface === void 0) {
          return harden_default({ [QCLASS]: "slot", index });
        } else {
          return harden_default({ [QCLASS]: "slot", iface, index });
        }
      };
      const encodeRemotableToCapData = (val, _encodeRecur) => encodeSlotToCapData(val, getInterfaceOf(val));
      const encodePromiseToCapData = (promise, _encodeRecur) => encodeSlotToCapData(promise);
      const encodeErrorToCapData = (err, encodeRecur) => {
        const errData = encodeErrorCommon(err, encodeRecur);
        return harden_default({ [QCLASS]: "error", ...errData });
      };
      const encodeToCapData = makeEncodeToCapData({
        encodeRemotableToCapData,
        encodePromiseToCapData,
        encodeErrorToCapData
      });
      const encoded = encodeToCapData(root);
      const body = JSON.stringify(encoded);
      return harden_default({
        body,
        slots
      });
    } else if (serializeBodyFormat === "smallcaps") {
      const encodeSlotToSmallcaps = (prefix, passable, iface = void 0) => {
        const { index, repeat } = encodeSlotCommon(passable);
        if (repeat === true || iface === void 0) {
          return `${prefix}${index}`;
        }
        return `${prefix}${index}.${iface}`;
      };
      const encodeRemotableToSmallcaps = (remotable, _encodeRecur) => encodeSlotToSmallcaps("$", remotable, getInterfaceOf(remotable));
      const encodePromiseToSmallcaps = (promise, _encodeRecur) => encodeSlotToSmallcaps("&", promise);
      const encodeErrorToSmallcaps = (err, encodeRecur) => {
        const errData = encodeErrorCommon(err, encodeRecur);
        const { message, ...rest } = errData;
        return harden_default({ "#error": message, ...rest });
      };
      const encodeToSmallcaps = makeEncodeToSmallcaps({
        encodeRemotableToSmallcaps,
        encodePromiseToSmallcaps,
        encodeErrorToSmallcaps
      });
      const encoded = encodeToSmallcaps(root);
      const smallcapsBody = JSON.stringify(encoded);
      return harden_default({
        // Valid JSON cannot begin with a '#', so this is a valid signal
        // indicating smallcaps format.
        body: `#${smallcapsBody}`,
        slots
      });
    } else {
      throw Fail12`Unrecognized serializeBodyFormat: ${q11(serializeBodyFormat)}`;
    }
  };
  const makeFullRevive = (slots) => {
    const valMap = /* @__PURE__ */ new Map();
    const decodeSlotCommon = (slotData) => {
      const { iface = void 0, index, ...rest } = slotData;
      ownKeys17(rest).length === 0 || Fail12`unexpected encoded slot properties ${q11(ownKeys17(rest))}`;
      const extant = valMap.get(index);
      if (extant) {
        return extant;
      }
      const slot = slots[Number(Nat(index))];
      const val = convertSlotToVal(slot, iface);
      valMap.set(index, val);
      return val;
    };
    const decodeErrorCommon = (errData, decodeRecur) => {
      const {
        errorId = void 0,
        message,
        name,
        cause = void 0,
        errors = void 0,
        ...rest
      } = errData;
      const dName = decodeRecur(name);
      const dMessage = decodeRecur(message);
      const dErrorId = (
        /** @type {string} */
        errorId && decodeRecur(errorId)
      );
      if (typeof dName !== "string") {
        throw Fail12`invalid error name typeof ${q11(typeof dName)}`;
      }
      if (typeof dMessage !== "string") {
        throw Fail12`invalid error message typeof ${q11(typeof dMessage)}`;
      }
      const errConstructor = getErrorConstructor(dName) || Error;
      const errorName = dErrorId === void 0 ? `Remote${errConstructor.name}` : `Remote${errConstructor.name}(${dErrorId})`;
      const options = {
        errorName,
        sanitize: false
      };
      if (cause) {
        options.cause = decodeRecur(cause);
      }
      if (errors) {
        options.errors = decodeRecur(errors);
      }
      const rawError = makeError2(dMessage, errConstructor, options);
      const descs = objectMap(rest, (data) => ({
        value: decodeRecur(data),
        writable: false,
        enumerable: false,
        configurable: false
      }));
      defineProperties5(rawError, descs);
      harden_default(rawError);
      return toPassableError(rawError);
    };
    const decodeRemotableOrPromiseFromCapData = (rawTree, _decodeRecur) => {
      const { [QCLASS]: _, ...slotData } = rawTree;
      return decodeSlotCommon(slotData);
    };
    const decodeErrorFromCapData = (rawTree, decodeRecur) => {
      const { [QCLASS]: _, ...errData } = rawTree;
      return decodeErrorCommon(errData, decodeRecur);
    };
    const reviveFromCapData = makeDecodeFromCapData({
      decodeRemotableFromCapData: decodeRemotableOrPromiseFromCapData,
      decodePromiseFromCapData: decodeRemotableOrPromiseFromCapData,
      decodeErrorFromCapData
    });
    const makeDecodeSlotFromSmallcaps = (prefix) => {
      return (stringEncoding, _decodeRecur) => {
        assert(stringEncoding.charAt(0) === prefix);
        const i = stringEncoding.indexOf(".");
        const index = Number(stringEncoding.slice(1, i < 0 ? void 0 : i));
        const iface = i < 0 ? void 0 : stringEncoding.slice(i + 1);
        return decodeSlotCommon({
          ...iface !== void 0 && { iface },
          index
        });
      };
    };
    const decodeRemotableFromSmallcaps = makeDecodeSlotFromSmallcaps("$");
    const decodePromiseFromSmallcaps = makeDecodeSlotFromSmallcaps("&");
    const decodeErrorFromSmallcaps = (encoding, decodeRecur) => {
      const { "#error": message, ...restErrData } = encoding;
      !hasOwn10(restErrData, "message") || Fail12`unexpected encoded error property ${q11("message")}`;
      return decodeErrorCommon({ message, ...restErrData }, decodeRecur);
    };
    const reviveFromSmallcaps = makeDecodeFromSmallcaps({
      // @ts-ignore XXX SmallCapsEncoding
      decodeRemotableFromSmallcaps,
      // @ts-ignore XXX SmallCapsEncoding
      decodePromiseFromSmallcaps,
      decodeErrorFromSmallcaps
    });
    return harden_default({ reviveFromCapData, reviveFromSmallcaps });
  };
  const fromCapData = (data) => {
    const { body, slots } = data;
    typeof body === "string" || Fail12`unserialize() given non-capdata (.body is ${body}, not string)`;
    isArray7(data.slots) || Fail12`unserialize() given non-capdata (.slots are not Array)`;
    const { reviveFromCapData, reviveFromSmallcaps } = makeFullRevive(slots);
    let result;
    if (body.charAt(0) === "#") {
      const smallcapsBody = body.slice(1);
      const encoding = harden_default(JSON.parse(smallcapsBody));
      result = harden_default(reviveFromSmallcaps(encoding));
    } else {
      const rawTree = harden_default(JSON.parse(body));
      result = harden_default(reviveFromCapData(rawTree));
    }
    assertPassable(result);
    return (
      /** @type {PassableCap} */
      result
    );
  };
  return harden_default({
    toCapData,
    fromCapData,
    // for backwards compatibility
    /** @deprecated use toCapData */
    serialize: toCapData,
    /** @deprecated use fromCapData */
    unserialize: fromCapData
  });
};

// node_modules/@endo/marshal/src/marshal-stringify.js
var { freeze: freeze14 } = Object;
var doNotConvertValToSlot = (val) => Fail12`Marshal's stringify rejects presences and promises ${val}`;
var doNotConvertSlotToVal = (slot, _iface) => Fail12`Marshal's parse must not encode any slots ${slot}`;
var badArrayHandler = harden_default({
  get: (_target, name, _receiver) => {
    if (name === "length") {
      return 0;
    }
    throw Fail12`Marshal's parse must not encode any slot positions ${name}`;
  }
});
var arrayTarget = freeze14(
  /** @type {any[]} */
  []
);
var badArray = new Proxy(arrayTarget, badArrayHandler);
var { serialize, unserialize } = makeMarshal(
  doNotConvertValToSlot,
  doNotConvertSlotToVal,
  {
    errorTagging: "off",
    // TODO fix tests to works with smallcaps.
    serializeBodyFormat: "capdata"
  }
);
var stringify2 = (val) => serialize(val).body;
harden_default(stringify2);
var parse2 = (str) => unserialize(
  // `freeze` but not `harden` since the `badArray` proxy and its target
  // must remain trapping.
  // See https://github.com/endojs/endo/blob/master/packages/ses/docs/preparing-for-stabilize.md
  freeze14({
    body: str,
    slots: badArray
  })
);
harden_default(parse2);

// node_modules/@endo/marshal/src/marshal-justin.js
var { ownKeys: ownKeys18 } = Reflect;
var { isArray: isArray8 } = Array;
var { stringify: quote3 } = JSON;
var makeYesIndenter = () => {
  const strings = [];
  let level = 0;
  let needSpace = false;
  const line = () => {
    needSpace = false;
    return strings.push("\n", "  ".repeat(level));
  };
  return harden_default({
    open: (openBracket) => {
      level += 1;
      if (needSpace) {
        strings.push(" ");
      }
      needSpace = false;
      return strings.push(openBracket);
    },
    line,
    next: (token) => {
      if (needSpace && token !== "," && token !== ")") {
        strings.push(" ");
      }
      needSpace = true;
      return strings.push(token);
    },
    close: (closeBracket) => {
      assert(level >= 1);
      level -= 1;
      line();
      return strings.push(closeBracket);
    },
    done: () => {
      assert.equal(level, 0);
      return strings.join("");
    }
  });
};
var badPairPattern = /^(?:\w\w|<<|>>|\+\+|--|<!|->)$/;
var makeNoIndenter = () => {
  const strings = [];
  return harden_default({
    open: (openBracket) => strings.push(openBracket),
    line: () => strings.length,
    next: (token) => {
      if (strings.length >= 1) {
        const last = strings[strings.length - 1];
        if (last.length >= 1 && token.length >= 1) {
          const pair = `${last[last.length - 1]}${token[0]}`;
          if (badPairPattern.test(pair)) {
            strings.push(" ");
          }
        }
      }
      return strings.push(token);
    },
    close: (closeBracket) => {
      if (strings.length >= 1 && strings[strings.length - 1] === ",") {
        strings.pop();
      }
      return strings.push(closeBracket);
    },
    done: () => strings.join("")
  });
};
var identPattern = /^[a-zA-Z]\w*$/;
harden_default(identPattern);
var AtAtPrefixPattern2 = /^@@(.*)$/;
harden_default(AtAtPrefixPattern2);
var decodeToJustin = (encoding, shouldIndent = false, slots = []) => {
  const prepare = (rawTree) => {
    if (isPrimitive4(rawTree)) {
      return;
    }
    assert.typeof(rawTree, "object");
    assert(rawTree !== null);
    if (QCLASS in rawTree) {
      const qclass = rawTree[QCLASS];
      typeof qclass === "string" || Fail12`invalid qclass typeof ${q11(typeof qclass)}`;
      assert(!isArray8(rawTree));
      switch (rawTree["@qclass"]) {
        case "undefined":
        case "NaN":
        case "Infinity":
        case "-Infinity": {
          return;
        }
        case "bigint": {
          const { digits } = rawTree;
          typeof digits === "string" || Fail12`invalid digits typeof ${q11(typeof digits)}`;
          return;
        }
        case "@@asyncIterator": {
          return;
        }
        case "symbol": {
          const { name } = rawTree;
          assert.typeof(name, "string");
          const sym = passableSymbolForName(name);
          assert.typeof(sym, "symbol");
          return;
        }
        case "tagged": {
          const { tag, payload } = rawTree;
          assert.typeof(tag, "string");
          prepare(payload);
          return;
        }
        case "slot": {
          const { index, iface } = rawTree;
          assert.typeof(index, "number");
          Nat(index);
          if (iface !== void 0) {
            assert.typeof(iface, "string");
          }
          return;
        }
        case "hilbert": {
          const { original, rest } = rawTree;
          "original" in rawTree || Fail12`Invalid Hilbert Hotel encoding ${rawTree}`;
          prepare(original);
          if ("rest" in rawTree) {
            if (typeof rest !== "object") {
              throw Fail12`Rest ${rest} encoding must be an object`;
            }
            if (rest === null) {
              throw Fail12`Rest ${rest} encoding must not be null`;
            }
            if (isArray8(rest)) {
              throw Fail12`Rest ${rest} encoding must not be an array`;
            }
            if (QCLASS in rest) {
              throw Fail12`Rest encoding ${rest} must not contain ${q11(QCLASS)}`;
            }
            const names = ownKeys18(rest);
            for (const name of names) {
              typeof name === "string" || Fail12`Property name ${name} of ${rawTree} must be a string`;
              prepare(rest[name]);
            }
          }
          return;
        }
        case "error": {
          const { name, message } = rawTree;
          if (typeof name !== "string") {
            throw Fail12`invalid error name typeof ${q11(typeof name)}`;
          }
          getErrorConstructor(name) !== void 0 || Fail12`Must be the name of an Error constructor ${name}`;
          typeof message === "string" || Fail12`invalid error message typeof ${q11(typeof message)}`;
          return;
        }
        default: {
          assert.fail(X4`unrecognized ${q11(QCLASS)} ${q11(qclass)}`, TypeError);
        }
      }
    } else if (isArray8(rawTree)) {
      const { length } = rawTree;
      for (let i = 0; i < length; i += 1) {
        prepare(rawTree[i]);
      }
    } else {
      const names = ownKeys18(rawTree);
      for (const name of names) {
        if (typeof name !== "string") {
          throw Fail12`Property name ${name} of ${rawTree} must be a string`;
        }
        prepare(rawTree[name]);
      }
    }
  };
  const makeIndenter = shouldIndent ? makeYesIndenter : makeNoIndenter;
  let out = makeIndenter();
  const decode = (rawTree) => {
    return recur(rawTree);
  };
  const decodeProperty = (name, value) => {
    out.line();
    if (name === "__proto__") {
      out.next(`["__proto__"]:`);
    } else if (identPattern.test(name)) {
      out.next(`${name}:`);
    } else {
      out.next(`${quote3(name)}:`);
    }
    decode(value);
    out.next(",");
  };
  const recur = (rawTree) => {
    if (isPrimitive4(rawTree)) {
      return out.next(quote3(rawTree));
    }
    assert.typeof(rawTree, "object");
    assert(rawTree !== null);
    if (QCLASS in rawTree) {
      const qclass = rawTree[QCLASS];
      assert.typeof(qclass, "string");
      assert(!isArray8(rawTree));
      switch (rawTree["@qclass"]) {
        // Encoding of primitives not handled by JSON
        case "undefined":
        case "NaN":
        case "Infinity":
        case "-Infinity": {
          return out.next(qclass);
        }
        case "bigint": {
          const { digits } = rawTree;
          assert.typeof(digits, "string");
          return out.next(`${BigInt(digits)}n`);
        }
        case "@@asyncIterator": {
          return out.next("Symbol.asyncIterator");
        }
        case "symbol": {
          const { name } = rawTree;
          assert.typeof(name, "string");
          const sym = passableSymbolForName(name);
          assert.typeof(sym, "symbol");
          const registeredName = nameForPassableSymbol(sym);
          if (registeredName === void 0) {
            const match = AtAtPrefixPattern2.exec(name);
            assert(match !== null);
            const suffix = match[1];
            assert(Symbol[suffix] === sym);
            assert(identPattern.test(suffix));
            return out.next(`Symbol.${suffix}`);
          }
          return out.next(`passableSymbolForName(${quote3(registeredName)})`);
        }
        case "tagged": {
          const { tag, payload } = rawTree;
          out.next(`makeTagged(${quote3(tag)}`);
          out.next(",");
          decode(payload);
          return out.next(")");
        }
        case "slot": {
          const { iface } = rawTree;
          const index = Number(Nat(rawTree.index));
          const nestedRender = (arg) => {
            const oldOut = out;
            try {
              out = makeNoIndenter();
              decode(arg);
              return out.done();
            } finally {
              out = oldOut;
            }
          };
          if (index < slots.length) {
            const renderedSlot = nestedRender(slots[index]);
            return iface === void 0 ? out.next(`slotToVal(${renderedSlot})`) : out.next(`slotToVal(${renderedSlot},${nestedRender(iface)})`);
          }
          return iface === void 0 ? out.next(`slot(${index})`) : out.next(`slot(${index},${nestedRender(iface)})`);
        }
        case "hilbert": {
          const { original, rest } = rawTree;
          out.open("{");
          decodeProperty(QCLASS, original);
          if ("rest" in rawTree) {
            assert.typeof(rest, "object");
            assert(rest !== null);
            const names = ownKeys18(rest);
            for (const name of names) {
              if (typeof name !== "string") {
                throw Fail12`Property name ${q11(
                  name
                )} of ${rest} must be a string`;
              }
              decodeProperty(name, rest[name]);
            }
          }
          return out.close("}");
        }
        case "error": {
          const {
            name,
            message,
            cause = void 0,
            errors = void 0
          } = rawTree;
          cause === void 0 || Fail12`error cause not yet implemented in marshal-justin`;
          name !== `AggregateError` || Fail12`AggregateError not yet implemented in marshal-justin`;
          errors === void 0 || Fail12`error errors not yet implemented in marshal-justin`;
          return out.next(`${name}(${quote3(message)})`);
        }
        default: {
          throw assert.fail(
            X4`unrecognized ${q11(QCLASS)} ${q11(qclass)}`,
            TypeError
          );
        }
      }
    } else if (isArray8(rawTree)) {
      const { length } = rawTree;
      if (length === 0) {
        return out.next("[]");
      } else {
        out.open("[");
        for (let i = 0; i < length; i += 1) {
          out.line();
          decode(rawTree[i]);
          out.next(",");
        }
        return out.close("]");
      }
    } else {
      const names = (
        /** @type {string[]} */
        ownKeys18(rawTree)
      );
      if (names.length === 0) {
        return out.next("{}");
      } else {
        out.open("{");
        for (const name of names) {
          decodeProperty(name, rawTree[name]);
        }
        return out.close("}");
      }
    }
  };
  prepare(encoding);
  decode(encoding);
  return out.done();
};
harden_default(decodeToJustin);
var passableAsJustin = (passable, shouldIndent = true) => {
  let slotCount = 0;
  const convertValToSlot = (val) => `s${slotCount++}`;
  const { toCapData } = makeMarshal(convertValToSlot);
  const { body, slots } = toCapData(passable);
  const encoded = JSON.parse(body);
  return decodeToJustin(encoded, shouldIndent, slots);
};
harden_default(passableAsJustin);
var qp = (payload) => `\`${passableAsJustin(harden_default(payload), true)}\``;
harden_default(qp);

// node_modules/@endo/marshal/src/encodePassable.js
var { isArray: isArray9 } = Array;
var { fromEntries: fromEntries5, is: is4 } = Object;
var { ownKeys: ownKeys19 } = Reflect;
var rC0 = /[\x00-\x1F]/;
var getSuffix = (str, index) => index === 0 ? str : str.substring(index);
var recordNames = (record) => (
  // https://github.com/endojs/endo/pull/1260#discussion_r1003657244
  // compares two ways of reverse sorting, and shows that `.sort().reverse()`
  // is currently faster on Moddable XS, while the other way,
  // `.sort(reverseComparator)`, is faster on v8. We currently care more about
  // XS performance, so we reverse sort using `.sort().reverse()`.
  harden_default(
    /** @type {string[]} */
    ownKeys19(record).sort().reverse()
  )
);
harden_default(recordNames);
var recordValues = (record, names) => harden_default(names.map((name) => record[name]));
harden_default(recordValues);
var zeroes = Array(16).fill(void 0).map((_, i) => "0".repeat(i));
var zeroPad = (n, size) => {
  const nStr = `${n}`;
  const fillLen = size - nStr.length;
  if (fillLen === 0) return nStr;
  assert(fillLen > 0 && fillLen < zeroes.length);
  return `${zeroes[fillLen]}${nStr}`;
};
harden_default(zeroPad);
var { buffer: hiddenBuffer } = new BigUint64Array(1);
var bufferView = new DataView(hiddenBuffer);
var canonicalNaN = 0x7ff8000000000000n;
var encodeBinary64 = (f) => {
  if (is4(f, -0)) {
    f = 0;
  }
  bufferView.setFloat64(0, f);
  let bits = bufferView.getBigUint64(0);
  if (is4(f, NaN)) {
    bits = canonicalNaN;
  }
  if (f < 0) {
    bits ^= 0xffffffffffffffffn;
  } else {
    bits ^= 0x8000000000000000n;
  }
  return `f${zeroPad(bits.toString(16), 16)}`;
};
var decodeBinary64 = (encoded, skip = 0) => {
  encoded.charAt(skip) === "f" || Fail12`Encoded number expected: ${encoded}`;
  let bits = BigInt(`0x${getSuffix(encoded, skip + 1)}`);
  if (encoded.charAt(skip + 1) < "8") {
    bits ^= 0xffffffffffffffffn;
  } else {
    bits ^= 0x8000000000000000n;
  }
  bufferView.setBigUint64(0, bits);
  const result = bufferView.getFloat64(0);
  !is4(result, -0) || Fail12`Unexpected negative zero: ${getSuffix(encoded, skip)}`;
  return result;
};
var encodeBigInt = (n) => {
  const abs = n < ZERO_N ? -n : n;
  const nDigits = abs.toString().length;
  const lDigits = nDigits.toString().length;
  if (n < ZERO_N) {
    return `n${// A "#" for each digit beyond the first
    // in the decimal *count* of decimal digits.
    "#".repeat(lDigits - 1)}${// The ten's complement of the count of digits.
    (10 ** lDigits - nDigits).toString().padStart(lDigits, "0")}:${// The ten's complement of the digits.
    (10n ** BigInt(nDigits) + n).toString().padStart(nDigits, "0")}`;
  } else {
    return `p${// A "~" for each digit beyond the first
    // in the decimal *count* of decimal digits.
    "~".repeat(lDigits - 1)}${// The count of digits.
    nDigits}:${// The digits.
    n}`;
  }
};
var rBigIntPayload = /([0-9]+)(:([0-9]+$|)|)/s;
var decodeBigInt = (encoded) => {
  const typePrefix = encoded.charAt(0);
  typePrefix === "p" || typePrefix === "n" || Fail12`Encoded bigint expected: ${encoded}`;
  const {
    index: lDigits,
    1: snDigits,
    2: tail,
    3: digits
  } = encoded.match(rBigIntPayload) || Fail12`Digit count expected: ${encoded}`;
  snDigits.length === lDigits || Fail12`Unary-prefixed decimal digit count expected: ${encoded}`;
  let nDigits = parseInt(snDigits, 10);
  if (typePrefix === "n") {
    nDigits = 10 ** /** @type {number} */
    lDigits - nDigits;
  }
  tail.charAt(0) === ":" || Fail12`Separator expected: ${encoded}`;
  digits.length === nDigits || Fail12`Fixed-length digit sequence expected: ${encoded}`;
  let n = BigInt(digits);
  if (typePrefix === "n") {
    n = -(10n ** BigInt(nDigits) - n);
  }
  return n;
};
var stringEscapes = Array(34).fill(void 0).map((_, cp) => {
  switch (String.fromCharCode(cp)) {
    case " ":
      return "!_";
    case "!":
      return "!|";
    default:
      return `!${String.fromCharCode(cp + 33)}`;
  }
});
stringEscapes["^".charCodeAt(0)] = "_@";
stringEscapes["_".charCodeAt(0)] = "__";
var encodeCompactStringSuffix = (str) => str.replace(/[\0-!^_]/g, (ch) => stringEscapes[ch.charCodeAt(0)]);
var decodeCompactStringSuffix = (encoded) => {
  return encoded.replace(/([\0-!_])(.|\n)?/g, (esc, prefix, suffix) => {
    switch (esc) {
      case "!_":
        return " ";
      case "!|":
        return "!";
      case "_@":
        return "^";
      case "__":
        return "_";
      default: {
        const ch = (
          /** @type {string} */
          suffix
        );
        prefix === "!" && suffix !== void 0 && ch >= "!" && ch <= "@" || Fail12`invalid string escape: ${q11(esc)}`;
        return String.fromCharCode(ch.charCodeAt(0) - 33);
      }
    }
  });
};
var encodeLegacyStringSuffix = (str) => str;
var decodeLegacyStringSuffix = (encoded) => encoded;
var encodeCompactArray = (array, encodePassable) => {
  const chars = ["^"];
  for (const element of array) {
    const enc = encodePassable(element);
    chars.push(enc, " ");
  }
  return chars.join("");
};
var decodeCompactArray = (encoded, decodePassable, skip = 0) => {
  const elements = [];
  let depth = 0;
  let nextIndex = skip + 1;
  let currentElementStart = skip + 1;
  for (const { 0: ch, index: i } of encoded.matchAll(/[\^ ]/g)) {
    const index = (
      /** @type {number} */
      i
    );
    if (index <= skip) {
      if (index === skip) {
        ch === "^" || Fail12`Encoded array expected: ${getSuffix(encoded, skip)}`;
      }
    } else if (ch === "^") {
      depth += 1;
    } else {
      if (index === nextIndex) {
        depth -= 1;
        depth >= 0 || // prettier-ignore
        Fail12`unexpected array element terminator: ${encoded.slice(skip, index + 2)}`;
      }
      if (depth === 0) {
        elements.push(
          decodePassable(encoded.slice(currentElementStart, index))
        );
        currentElementStart = index + 1;
      }
    }
    nextIndex = index + 1;
  }
  depth === 0 || Fail12`unterminated array: ${getSuffix(encoded, skip)}`;
  nextIndex === encoded.length || Fail12`unterminated array element: ${getSuffix(
    encoded,
    currentElementStart
  )}`;
  return harden_default(elements);
};
var encodeLegacyArray = (array, encodePassable) => {
  const chars = ["["];
  for (const element of array) {
    const enc = encodePassable(element);
    for (const c of enc) {
      if (c === "\0" || c === "") {
        chars.push("");
      }
      chars.push(c);
    }
    chars.push("\0");
  }
  return chars.join("");
};
var decodeLegacyArray = (encoded, decodePassable, skip = 0) => {
  const elements = [];
  const elemChars = [];
  let stillToSkip = skip + 1;
  let inEscape = false;
  for (const c of encoded) {
    if (stillToSkip > 0) {
      stillToSkip -= 1;
      if (stillToSkip === 0) {
        c === "[" || Fail12`Encoded array expected: ${getSuffix(encoded, skip)}`;
      }
    } else if (inEscape) {
      c === "\0" || c === "" || Fail12`Unexpected character after u0001 escape: ${c}`;
      elemChars.push(c);
    } else if (c === "\0") {
      const encodedElement = elemChars.join("");
      elemChars.length = 0;
      const element = decodePassable(encodedElement);
      elements.push(element);
    } else if (c === "") {
      inEscape = true;
      continue;
    } else {
      elemChars.push(c);
    }
    inEscape = false;
  }
  !inEscape || Fail12`unexpected end of encoding ${getSuffix(encoded, skip)}`;
  elemChars.length === 0 || Fail12`encoding terminated early: ${getSuffix(encoded, skip)}`;
  return harden_default(elements);
};
var encodeByteArray = (byteArray, _encodePassable) => {
  Fail12`encodePassable(byteArray) not yet implemented: ${byteArray}`;
  return "";
};
var encodeRecord = (record, encodeArray, encodePassable) => {
  const names = recordNames(record);
  const values5 = recordValues(record, names);
  return `(${encodeArray(harden_default([names, values5]), encodePassable)}`;
};
var decodeRecord = (encoded, decodeArray, decodePassable, skip = 0) => {
  assert(encoded.charAt(skip) === "(");
  const unzippedEntries = decodeArray(encoded, decodePassable, skip + 1);
  unzippedEntries.length === 2 || Fail12`expected keys,values pair: ${getSuffix(encoded, skip)}`;
  const [keys3, vals] = unzippedEntries;
  passStyleOf(keys3) === "copyArray" && passStyleOf(vals) === "copyArray" && keys3.length === vals.length && keys3.every((key) => typeof key === "string") || Fail12`not a valid record encoding: ${getSuffix(encoded, skip)}`;
  const mapEntries2 = keys3.map((key, i) => [key, vals[i]]);
  const record = harden_default(fromEntries5(mapEntries2));
  assertRecord(record, "decoded record");
  return record;
};
var encodeTagged = (tagged, encodeArray, encodePassable) => `:${encodeArray(harden_default([getTag(tagged), tagged.payload]), encodePassable)}`;
var decodeTagged = (encoded, decodeArray, decodePassable, skip = 0) => {
  assert(encoded.charAt(skip) === ":");
  const taggedPayload = decodeArray(encoded, decodePassable, skip + 1);
  taggedPayload.length === 2 || Fail12`expected tag,payload pair: ${getSuffix(encoded, skip)}`;
  const [tag, payload] = taggedPayload;
  passStyleOf(tag) === "string" || Fail12`not a valid tagged encoding: ${getSuffix(encoded, skip)}`;
  return makeTagged(tag, payload);
};
var makeEncodeRemotable = (unsafeEncodeRemotable, verifyEncoding) => {
  const encodeRemotable = (r, innerEncode) => {
    const encoding = unsafeEncodeRemotable(r, innerEncode);
    typeof encoding === "string" && encoding.charAt(0) === "r" || Fail12`Remotable encoding must start with "r": ${encoding}`;
    verifyEncoding(encoding, "Remotable");
    return encoding;
  };
  return encodeRemotable;
};
var makeEncodePromise = (unsafeEncodePromise, verifyEncoding) => {
  const encodePromise = (p, innerEncode) => {
    const encoding = unsafeEncodePromise(p, innerEncode);
    typeof encoding === "string" && encoding.charAt(0) === "?" || Fail12`Promise encoding must start with "?": ${encoding}`;
    verifyEncoding(encoding, "Promise");
    return encoding;
  };
  return encodePromise;
};
var makeEncodeError = (unsafeEncodeError, verifyEncoding) => {
  const encodeError = (err, innerEncode) => {
    const encoding = unsafeEncodeError(err, innerEncode);
    typeof encoding === "string" && encoding.charAt(0) === "!" || Fail12`Error encoding must start with "!": ${encoding}`;
    verifyEncoding(encoding, "Error");
    return encoding;
  };
  return encodeError;
};
var makeInnerEncode = (encodeStringSuffix, encodeArray, options) => {
  const {
    encodeRemotable: unsafeEncodeRemotable,
    encodePromise: unsafeEncodePromise,
    encodeError: unsafeEncodeError,
    verifyEncoding = () => {
    }
  } = options;
  const encodeRemotable = makeEncodeRemotable(
    unsafeEncodeRemotable,
    verifyEncoding
  );
  const encodePromise = makeEncodePromise(unsafeEncodePromise, verifyEncoding);
  const encodeError = makeEncodeError(unsafeEncodeError, verifyEncoding);
  const innerEncode = (passable) => {
    if (isErrorLike(passable)) {
      return encodeError(passable, innerEncode);
    }
    const passStyle = passStyleOf(passable);
    switch (passStyle) {
      case "null": {
        return "v";
      }
      case "undefined": {
        return "z";
      }
      case "number": {
        return encodeBinary64(passable);
      }
      case "string": {
        return `s${encodeStringSuffix(passable)}`;
      }
      case "boolean": {
        return `b${passable}`;
      }
      case "bigint": {
        return encodeBigInt(passable);
      }
      case "remotable": {
        return encodeRemotable(passable, innerEncode);
      }
      case "error": {
        return encodeError(passable, innerEncode);
      }
      case "promise": {
        return encodePromise(passable, innerEncode);
      }
      case "symbol": {
        const name = nameForPassableSymbol(passable);
        assert.typeof(name, "string");
        return `y${encodeStringSuffix(name)}`;
      }
      case "copyArray": {
        return encodeArray(passable, innerEncode);
      }
      case "byteArray": {
        return encodeByteArray(passable, innerEncode);
      }
      case "copyRecord": {
        return encodeRecord(passable, encodeArray, innerEncode);
      }
      case "tagged": {
        return encodeTagged(passable, encodeArray, innerEncode);
      }
      default: {
        throw Fail12`a ${q11(passStyle)} cannot be used as a collection passable`;
      }
    }
  };
  return innerEncode;
};
var liberalDecoders = (
  /** @type {Required<DecodeOptions>} */
  /** @type {unknown} */
  {
    decodeRemotable: (_encoding, _innerDecode) => void 0,
    decodePromise: (_encoding, _innerDecode) => void 0,
    decodeError: (_encoding, _innerDecode) => void 0
  }
);
var makeInnerDecode = (decodeStringSuffix, decodeArray, options) => {
  const { decodeRemotable, decodePromise, decodeError } = options;
  const innerDecode = (encoded, skip = 0) => {
    switch (encoded.charAt(skip)) {
      case "v": {
        return null;
      }
      case "z": {
        return void 0;
      }
      case "f": {
        return decodeBinary64(encoded, skip);
      }
      case "s": {
        return decodeStringSuffix(getSuffix(encoded, skip + 1));
      }
      case "b": {
        const substring = getSuffix(encoded, skip + 1);
        if (substring === "true") {
          return true;
        } else if (substring === "false") {
          return false;
        }
        throw Fail12`expected encoded boolean to be "btrue" or "bfalse": ${substring}`;
      }
      case "n":
      case "p": {
        return decodeBigInt(getSuffix(encoded, skip));
      }
      case "r": {
        return decodeRemotable(getSuffix(encoded, skip), innerDecode);
      }
      case "?": {
        return decodePromise(getSuffix(encoded, skip), innerDecode);
      }
      case "!": {
        return decodeError(getSuffix(encoded, skip), innerDecode);
      }
      case "y": {
        const name = decodeStringSuffix(getSuffix(encoded, skip + 1));
        return passableSymbolForName(name);
      }
      case "[":
      case "^": {
        return decodeArray(encoded, innerDecode, skip);
      }
      case "(": {
        return decodeRecord(encoded, decodeArray, innerDecode, skip);
      }
      case ":": {
        return decodeTagged(encoded, decodeArray, innerDecode, skip);
      }
      default: {
        throw Fail12`invalid database key: ${getSuffix(encoded, skip)}`;
      }
    }
  };
  return innerDecode;
};
var makePassableKit = (options = {}) => {
  const {
    encodeRemotable = (r, _) => Fail12`remotable unexpected: ${r}`,
    encodePromise = (p, _) => Fail12`promise unexpected: ${p}`,
    encodeError = (err, _) => Fail12`error unexpected: ${err}`,
    format = "legacyOrdered",
    decodeRemotable = (encoding, _) => Fail12`remotable unexpected: ${encoding}`,
    decodePromise = (encoding, _) => Fail12`promise unexpected: ${encoding}`,
    decodeError = (encoding, _) => Fail12`error unexpected: ${encoding}`
  } = options;
  let encodePassable;
  const encodeOptions = { encodeRemotable, encodePromise, encodeError, format };
  if (format === "compactOrdered") {
    const liberalDecode = makeInnerDecode(
      decodeCompactStringSuffix,
      decodeCompactArray,
      liberalDecoders
    );
    const verifyEncoding = (encoding, label) => {
      !encoding.match(rC0) || Fail12`${b(
        label
      )} encoding must not contain a C0 control character: ${encoding}`;
      const decoded = decodeCompactArray(`^v ${encoding} v `, liberalDecode);
      isArray9(decoded) && decoded.length === 3 && decoded[0] === null && decoded[2] === null || Fail12`${b(label)} encoding must be embeddable: ${encoding}`;
    };
    const encodeCompact = makeInnerEncode(
      encodeCompactStringSuffix,
      encodeCompactArray,
      { ...encodeOptions, verifyEncoding }
    );
    encodePassable = (passable) => `~${encodeCompact(passable)}`;
  } else if (format === "legacyOrdered") {
    encodePassable = makeInnerEncode(
      encodeLegacyStringSuffix,
      encodeLegacyArray,
      encodeOptions
    );
  } else {
    throw Fail12`Unrecognized format: ${q11(format)}`;
  }
  const decodeOptions = { decodeRemotable, decodePromise, decodeError };
  const decodeCompact = makeInnerDecode(
    decodeCompactStringSuffix,
    decodeCompactArray,
    decodeOptions
  );
  const decodeLegacy = makeInnerDecode(
    decodeLegacyStringSuffix,
    decodeLegacyArray,
    decodeOptions
  );
  const decodePassable = (encoded) => {
    if (encoded.charAt(0) === "~") {
      return decodeCompact(encoded, 1);
    }
    return decodeLegacy(encoded);
  };
  return harden_default({ encodePassable, decodePassable });
};
harden_default(makePassableKit);
var makeEncodePassable = (encodeOptions) => {
  const { encodePassable } = makePassableKit(encodeOptions);
  return encodePassable;
};
harden_default(makeEncodePassable);
var makeDecodePassable = (decodeOptions) => {
  const { decodePassable } = makePassableKit(decodeOptions);
  return decodePassable;
};
harden_default(makeDecodePassable);
var isEncodedRemotable = (encoded) => encoded.charAt(0) === "r";
harden_default(isEncodedRemotable);
var passStylePrefixes = {
  error: "!",
  copyRecord: "(",
  tagged: ":",
  promise: "?",
  copyArray: "[^",
  byteArray: "a",
  boolean: "b",
  number: "f",
  bigint: "np",
  remotable: "r",
  string: "s",
  null: "v",
  symbol: "y",
  // Because Array.prototype.sort puts undefined values at the end without
  // passing them to a comparison function, undefined MUST be the last
  // category.
  undefined: "z"
};
Object.setPrototypeOf(passStylePrefixes, null);
harden_default(passStylePrefixes);

// node_modules/@endo/memoize/src/memoize.js
var encapsulatedPumpkin = harden_default({});
var memoize = (fn2) => {
  const memo2 = /* @__PURE__ */ new WeakMap();
  const memoFn = (arg) => {
    if (memo2.has(arg)) {
      const memoedResult = (
        /** @type {R} */
        memo2.get(arg)
      );
      if (memoedResult === encapsulatedPumpkin) {
        throw new TypeError("no recursion through memoization with same arg");
      }
      return memoedResult;
    }
    memo2.set(
      arg,
      /** @type {R} */
      encapsulatedPumpkin
    );
    let result;
    try {
      result = fn2(arg);
    } catch (e) {
      memo2.delete(arg);
      throw e;
    }
    memo2.set(arg, result);
    return result;
  };
  return harden_default(memoFn);
};
harden_default(memoize);

// node_modules/@endo/marshal/src/rankOrder.js
var { isNaN: NumberIsNaN } = Number;
var { entries: entries7, fromEntries: fromEntries6, setPrototypeOf: setPrototypeOf4, is: is5 } = Object;
var ENDO_RANK_STRINGS = getEnvironmentOption("ENDO_RANK_STRINGS", "utf16-code-unit-order", [
  "unicode-code-point-order",
  "error-if-order-choice-matters"
]);
var sameValueZero = (x, y) => x === y || is5(x, y);
var trivialComparator = (left, right) => (
  // eslint-disable-next-line no-nested-ternary
  left < right ? -1 : left === right ? 0 : 1
);
harden_default(trivialComparator);
var compareByCodePoints = (left, right) => {
  const leftIter = left[Symbol.iterator]();
  const rightIter = right[Symbol.iterator]();
  for (; ; ) {
    const { value: leftChar } = leftIter.next();
    const { value: rightChar } = rightIter.next();
    if (leftChar === void 0 && rightChar === void 0) {
      return 0;
    } else if (leftChar === void 0) {
      return -1;
    } else if (rightChar === void 0) {
      return 1;
    }
    const leftCodepoint = (
      /** @type {number} */
      leftChar.codePointAt(0)
    );
    const rightCodepoint = (
      /** @type {number} */
      rightChar.codePointAt(0)
    );
    if (leftCodepoint < rightCodepoint) return -1;
    if (leftCodepoint > rightCodepoint) return 1;
  }
};
harden_default(compareByCodePoints);
var compareNumerics = (left, right) => {
  if (left < right) return -1;
  if (left > right) return 1;
  if (NumberIsNaN(left) === NumberIsNaN(right)) return 0;
  if (NumberIsNaN(right)) return -1;
  assert(NumberIsNaN(left));
  return 1;
};
harden_default(compareNumerics);
var passStyleRanks = (
  /** @type {PassStyleRanksRecord} */
  fromEntries6(
    entries7(passStylePrefixes).sort(([_leftStyle, leftPrefixes], [_rightStyle, rightPrefixes]) => {
      return trivialComparator(leftPrefixes, rightPrefixes);
    }).map(([passStyle, prefixes], index) => {
      prefixes === prefixes.split("").sort().join("") || Fail12`unsorted prefixes for passStyle ${q11(passStyle)}: ${q11(prefixes)}`;
      const cover = [
        prefixes.charAt(0),
        String.fromCharCode(prefixes.charCodeAt(prefixes.length - 1) + 1)
      ];
      return [passStyle, { index, cover }];
    })
  )
);
setPrototypeOf4(passStyleRanks, null);
harden_default(passStyleRanks);
var getPassStyleCover = (passStyle) => passStyleRanks[passStyle].cover;
harden_default(getPassStyleCover);
var { null: nullTypePrefix } = passStylePrefixes;
nullTypePrefix.length === 1 || Fail12`internal: null pass style prefix must be a single character, not ${q11(nullTypePrefix)}`;
var provideStaticRanks = memoize(
  /** @type {(encodePassable: ((p: Atom) => string)) => StaticRanksRecord} */
  (encodePassable) => {
    const encodedNull = encodePassable(null);
    encodedNull.endsWith(nullTypePrefix) || Fail12`expected null encoding ${q11(nullTypePrefix)} not found in ${q11(encodedNull)}`;
    const prefix = encodedNull.slice(0, -nullTypePrefix.length);
    return harden_default({
      __proto__: null,
      ...objectMap(passStyleRanks, ({ index, cover }) => {
        const [lower, upper] = cover;
        const prefixedCover = (
          /** @type {RankCover} */
          [
            `${prefix}${lower}`,
            `${prefix}${upper}`
          ]
        );
        return { index, cover: prefixedCover };
      }),
      // The full upper bound ends with `{` because `|` is reserved to exceed
      // all pass style prefixes; @see {@link passStylePrefixes}.
      "*": { cover: [prefix, `${prefix}{`] }
    });
  }
);
var memoOfSorted = /* @__PURE__ */ new WeakMap();
var comparatorMirrorImages = /* @__PURE__ */ new WeakMap();
var makeComparatorKit = (compareRemotables = (_x, _y) => NaN) => {
  const comparator = (left, right) => {
    if (sameValueZero(left, right)) {
      return 0;
    }
    const leftStyle = passStyleOf(left);
    const rightStyle = passStyleOf(right);
    if (leftStyle !== rightStyle) {
      return compareNumerics(
        passStyleRanks[leftStyle].index,
        passStyleRanks[rightStyle].index
      );
    }
    switch (leftStyle) {
      case "remotable": {
        return compareRemotables(left, right);
      }
      case "undefined":
      case "null":
      case "error":
      case "promise": {
        return 0;
      }
      case "boolean":
      case "bigint": {
        return trivialComparator(left, right);
      }
      case "string": {
        switch (ENDO_RANK_STRINGS) {
          case "utf16-code-unit-order": {
            return trivialComparator(left, right);
          }
          case "unicode-code-point-order": {
            return compareByCodePoints(left, right);
          }
          case "error-if-order-choice-matters": {
            const result1 = trivialComparator(left, right);
            const result2 = compareByCodePoints(left, right);
            result1 === result2 || Fail12`Comparisons differed: ${left} vs ${right}, ${q11(result1)} vs ${q11(result2)}`;
            return result1;
          }
          default: {
            throw Fail12`Unexpected ENDO_RANK_STRINGS ${q11(ENDO_RANK_STRINGS)}`;
          }
        }
      }
      case "symbol": {
        return comparator(
          nameForPassableSymbol(left),
          nameForPassableSymbol(right)
        );
      }
      case "number": {
        return compareNumerics(left, right);
      }
      case "copyRecord": {
        const leftNames = recordNames(left);
        const rightNames = recordNames(right);
        const result = comparator(leftNames, rightNames);
        if (result !== 0) {
          return result;
        }
        const leftValues = recordValues(left, leftNames);
        const rightValues = recordValues(right, rightNames);
        return comparator(leftValues, rightValues);
      }
      case "copyArray": {
        const len = Math.min(left.length, right.length);
        for (let i = 0; i < len; i += 1) {
          const result = comparator(left[i], right[i]);
          if (result !== 0) {
            return result;
          }
        }
        return comparator(left.length, right.length);
      }
      case "byteArray": {
        const { byteLength: leftLen } = left;
        const { byteLength: rightLen } = right;
        if (leftLen < rightLen) {
          return -1;
        }
        if (leftLen > rightLen) {
          return 1;
        }
        const leftArray = Object.getPrototypeOf(left) === ArrayBuffer.prototype ? new Uint8Array(left) : new Uint8Array(left.slice(0));
        const rightArray = Object.getPrototypeOf(right) === ArrayBuffer.prototype ? new Uint8Array(right) : new Uint8Array(right.slice(0));
        for (let i = 0; i < leftLen; i += 1) {
          const leftByte = leftArray[i];
          const rightByte = rightArray[i];
          if (leftByte < rightByte) {
            return -1;
          }
          if (leftByte > rightByte) {
            return 1;
          }
        }
        return 0;
      }
      case "tagged": {
        const labelComp = comparator(getTag(left), getTag(right));
        if (labelComp !== 0) {
          return labelComp;
        }
        return comparator(left.payload, right.payload);
      }
      default: {
        throw Fail12`Unrecognized passStyle: ${q11(leftStyle)}`;
      }
    }
  };
  const outerComparator = (x, y) => (
    // When the inner comparator returns NaN to indicate incomparability,
    // replace that with 0 to indicate a tie.
    /** @type {Exclude<PartialComparison, NaN>} */
    comparator(x, y) || 0
  );
  const antiComparator = (x, y) => outerComparator(y, x);
  memoOfSorted.set(outerComparator, /* @__PURE__ */ new WeakSet());
  memoOfSorted.set(antiComparator, /* @__PURE__ */ new WeakSet());
  comparatorMirrorImages.set(outerComparator, antiComparator);
  comparatorMirrorImages.set(antiComparator, outerComparator);
  return harden_default({ comparator: outerComparator, antiComparator });
};
harden_default(makeComparatorKit);
var comparatorMirrorImage = (comparator) => comparatorMirrorImages.get(comparator);
harden_default(comparatorMirrorImage);
var { comparator: compareRank, antiComparator: compareAntiRank } = makeComparatorKit();
var {
  comparator: compareRankRemotablesTied,
  antiComparator: compareAntiRankRemotablesTied
} = makeComparatorKit((_x, _y) => 0);
var isRankSorted = (passables, compare = compareRankRemotablesTied) => {
  const subMemoOfSorted = memoOfSorted.get(compare);
  assert(subMemoOfSorted !== void 0);
  if (subMemoOfSorted.has(passables)) {
    return true;
  }
  assert(passStyleOf(passables) === "copyArray");
  for (let i = 1; i < passables.length; i += 1) {
    if (compare(passables[i - 1], passables[i]) >= 1) {
      return false;
    }
  }
  subMemoOfSorted.add(passables);
  return true;
};
harden_default(isRankSorted);
var assertRankSorted = (sorted, compare = compareRankRemotablesTied) => isRankSorted(sorted, compare) || // TODO assert on bug could lead to infinite recursion. Fix.
// eslint-disable-next-line no-use-before-define
Fail12`Must be rank sorted: ${sorted} vs ${sortByRank(sorted, compare)}`;
harden_default(assertRankSorted);
var sortByRank = (passables, compare = compareRankRemotablesTied) => {
  let unsorted;
  if (Array.isArray(passables)) {
    harden_default(passables);
    if (isRankSorted(passables, compare)) {
      return passables;
    }
    unsorted = [...passables];
  } else {
    unsorted = Array.from(passables, harden_default);
  }
  const sorted = unsorted.sort(compare);
  if (compare(true, void 0) > 0) {
    let i = sorted.length - 1;
    while (i >= 0 && sorted[i] === void 0) i -= 1;
    const n = sorted.length - i - 1;
    if (n > 0 && n < sorted.length) {
      sorted.copyWithin(n, 0);
      sorted.fill(
        /** @type {T} */
        void 0,
        0,
        n
      );
    }
  }
  harden_default(sorted);
  const subMemoOfSorted = memoOfSorted.get(compare);
  assert(subMemoOfSorted !== void 0);
  subMemoOfSorted.add(sorted);
  return sorted;
};
harden_default(sortByRank);
var rankSearch = (sorted, key, compare = compareRankRemotablesTied, bias = "leftMost") => {
  assertRankSorted(sorted, compare);
  let left = 0;
  let right = sorted.length;
  while (left < right) {
    const m = Math.floor((left + right) / 2);
    const comp = compare(sorted[m], key);
    if (comp <= -1 || comp === 0 && bias === "rightMost") {
      left = m + 1;
    } else {
      assert(comp >= 1 || comp === 0 && bias === "leftMost");
      right = m;
    }
  }
  return bias === "leftMost" ? left : right - 1;
};
var getIndexCover = (sorted, [leftKey, rightKey], compare = compareRankRemotablesTied) => {
  assertRankSorted(sorted, compare);
  const leftIndex = rankSearch(sorted, leftKey, compare, "leftMost");
  const rightIndex = rankSearch(sorted, rightKey, compare, "rightMost");
  return [leftIndex, rightIndex];
};
harden_default(getIndexCover);
var FullRankCover = harden_default(["", "{"]);
var coveredEntries = (sorted, [leftIndex, rightIndex]) => {
  const iterable = harden_default({
    [Symbol.iterator]: () => {
      let i = leftIndex;
      return harden_default({
        next: () => {
          if (i <= rightIndex) {
            const element = sorted[i];
            i += 1;
            return harden_default({ value: [i, element], done: false });
          } else {
            return harden_default({ value: void 0, done: true });
          }
        }
      });
    }
  });
  return iterable;
};
harden_default(coveredEntries);
var maxRank = (compare, a, b2) => compare(a, b2) >= 0 ? a : b2;
var minRank = (compare, a, b2) => compare(a, b2) <= 0 ? a : b2;
var unionRankCovers = (covers, compare = compareRankRemotablesTied) => {
  covers.length > 0 || Fail12`Cannot union empty covers`;
  const unionRankCoverPair = ([leftA, rightA], [leftB, rightB]) => [
    minRank(compare, leftA, leftB),
    maxRank(compare, rightA, rightB)
  ];
  return covers.reduce(unionRankCoverPair);
};
harden_default(unionRankCovers);
var intersectRankCovers = (covers, compare = compareRankRemotablesTied) => {
  covers.length > 0 || Fail12`Cannot intersect empty covers`;
  const intersectRankCoverPair = ([leftA, rightA], [leftB, rightB]) => [
    maxRank(compare, leftA, leftB),
    minRank(compare, rightA, rightB)
  ];
  return covers.reduce(intersectRankCoverPair);
};
harden_default(intersectRankCovers);
var makeFullOrderComparatorKit = (longLived = false) => {
  let numSeen = 0;
  const seen = longLived ? /* @__PURE__ */ new WeakMap() : /* @__PURE__ */ new Map();
  const tag = (r) => {
    if (seen.has(r)) {
      return seen.get(r);
    }
    numSeen += 1;
    seen.set(r, numSeen);
    return numSeen;
  };
  const compareRemotables = (x, y) => compareRank(tag(x), tag(y));
  return makeComparatorKit(compareRemotables);
};
harden_default(makeFullOrderComparatorKit);

// node_modules/@endo/captp/src/trap.js
var { freeze: freeze15 } = Object;
var nearTrapImpl = harden_default({
  applyFunction(target, args) {
    return target(...args);
  },
  applyMethod(target, prop, args) {
    return target[prop](...args);
  },
  get(target, prop) {
    return target[prop];
  }
});
var baseFreezableProxyHandler2 = {
  set(_target, _prop, _value) {
    return false;
  },
  isExtensible(_target) {
    return false;
  },
  setPrototypeOf(_target, _value) {
    return false;
  },
  deleteProperty(_target, _prop) {
    return false;
  }
};
var TrapProxyHandler = (x, trapImpl) => {
  return harden_default({
    ...baseFreezableProxyHandler2,
    get(_target, p, _receiver) {
      return (...args) => trapImpl.applyMethod(x, p, args);
    },
    apply(_target, _thisArg, argArray = []) {
      return trapImpl.applyFunction(x, argArray);
    },
    has(_target, _p) {
      return true;
    }
  });
};
var funcTarget2 = freeze15(() => {
});
var objTarget4 = freeze15({ __proto__: null });
var makeTrap = (trapImpl) => {
  const Trap = (x) => {
    const handler = TrapProxyHandler(x, trapImpl);
    return new Proxy(funcTarget2, handler);
  };
  const makeTrapGetterProxy = (x) => {
    const handler = harden_default({
      ...baseFreezableProxyHandler2,
      has(_target, _prop) {
        return true;
      },
      get(_target, prop) {
        return trapImpl.get(x, prop);
      }
    });
    return new Proxy(objTarget4, handler);
  };
  Trap.get = makeTrapGetterProxy;
  return harden_default(Trap);
};

// node_modules/@endo/pass-style/src/passStyle-helpers.js
var { isArray: isArray10 } = Array;
var { prototype: functionPrototype5 } = Function;
var {
  getOwnPropertyDescriptor: getOwnPropertyDescriptor10,
  getPrototypeOf: getPrototypeOf14,
  hasOwn: hasOwn11,
  isFrozen: isFrozen8,
  prototype: objectPrototype8
} = Object;
var { apply: apply10 } = Reflect;
var { toStringTag: toStringTagSymbol5 } = Symbol;
var typedArrayPrototype5 = getPrototypeOf14(Uint8Array.prototype);
var typedArrayToStringTagDesc2 = getOwnPropertyDescriptor10(
  typedArrayPrototype5,
  toStringTagSymbol5
);
assert(typedArrayToStringTagDesc2);
var getTypedArrayToStringTag4 = typedArrayToStringTagDesc2.get;
assert(typeof getTypedArrayToStringTag4 === "function");
var isPrimitive6 = (val) => (
  // Safer would be `Object(val) !== val` but is too expensive on XS.
  // So instead we use this adhoc set of type tests. But this is not safe in
  // the face of possible evolution of the language. Beware!
  !val || typeof val !== "object" && typeof val !== "function"
);
hideAndHardenFunction(isPrimitive6);
var isObject2 = (val) => (
  // Safer would be `Object(val) -== val` but is too expensive on XS.
  // So instead we use this adhoc set of type tests. But this is not safe in
  // the face of possible evolution of the language. Beware!
  !!val && (typeof val === "object" || typeof val === "function")
);
hideAndHardenFunction(isObject2);
var isTypedArray4 = (object) => {
  const tag = apply10(getTypedArrayToStringTag4, object, []);
  return tag !== void 0;
};
hideAndHardenFunction(isTypedArray4);
var PASS_STYLE2 = (
  /** @type {'Symbol(passStyle)'} */
  /** @type {unknown} */
  /* @__PURE__ */ Symbol.for("passStyle")
);
var assertChecker2 = (cond, details2) => {
  assert(cond, details2);
  return true;
};
hideAndHardenFunction(assertChecker2);
var confirmOwnDataDescriptor2 = (candidate, propName, shouldBeEnumerable, reject) => {
  const desc = (
    /** @type {PropertyDescriptor} */
    getOwnPropertyDescriptor10(candidate, propName)
  );
  return (desc !== void 0 || reject && reject`${q11(propName)} property expected: ${candidate}`) && (hasOwn11(desc, "value") || reject && reject`${q11(propName)} must not be an accessor property: ${candidate}`) && (shouldBeEnumerable ? desc.enumerable || reject && reject`${q11(propName)} must be an enumerable property: ${candidate}` : !desc.enumerable || reject && reject`${q11(propName)} must not be an enumerable property: ${candidate}`) ? desc : (
    /** @type {PropertyDescriptor} */
    /** @type {unknown} */
    void 0
  );
};
harden_default(confirmOwnDataDescriptor2);
var getTag2 = (tagRecord) => tagRecord[Symbol.toStringTag];
harden_default(getTag2);
var confirmPassStyle2 = (obj, passStyle, expectedPassStyle, reject) => {
  return passStyle === expectedPassStyle || reject && reject`Expected ${q11(expectedPassStyle)}, not ${q11(passStyle)}: ${obj}`;
};
harden_default(confirmPassStyle2);
var makeConfirmTagRecord2 = (confirmProto) => {
  const confirmTagRecord3 = (tagRecord, expectedPassStyle, reject) => {
    return (!isPrimitive6(tagRecord) || reject && reject`A non-object cannot be a tagRecord: ${tagRecord}`) && (isFrozen8(tagRecord) || reject && reject`A tagRecord must be frozen: ${tagRecord}`) && (!isArray10(tagRecord) || reject && reject`An array cannot be a tagRecord: ${tagRecord}`) && confirmPassStyle2(
      tagRecord,
      confirmOwnDataDescriptor2(tagRecord, PASS_STYLE2, false, reject)?.value,
      expectedPassStyle,
      reject
    ) && (typeof confirmOwnDataDescriptor2(
      tagRecord,
      Symbol.toStringTag,
      false,
      reject
    )?.value === "string" || reject && reject`A [Symbol.toStringTag]-named property must be a string: ${tagRecord}`) && confirmProto(tagRecord, getPrototypeOf14(tagRecord), reject);
  };
  return harden_default(confirmTagRecord3);
};
var confirmTagRecord2 = makeConfirmTagRecord2(
  (val, proto, reject) => proto === objectPrototype8 || reject && reject`A tagRecord must inherit from Object.prototype: ${val}`
);
harden_default(confirmTagRecord2);
var confirmFunctionTagRecord2 = makeConfirmTagRecord2(
  (val, proto, reject) => proto === functionPrototype5 || proto !== null && getPrototypeOf14(proto) === functionPrototype5 || reject && reject`For functions, a tagRecord must inherit from Function.prototype: ${val}`
);
harden_default(confirmFunctionTagRecord2);

// node_modules/@endo/pass-style/src/remotable.js
var canBeMethod2 = (func) => typeof func === "function" && !(PASS_STYLE2 in func);
harden_default(canBeMethod2);
var canBeMethodName2 = (key) => (
  // typeof key === 'string' || typeof key === 'symbol';
  typeof key === "string" || typeof key === "symbol" || typeof key === "number"
);
harden_default(canBeMethodName2);
var getRemotableMethodNames2 = (behaviorMethods) => getMethodNames(behaviorMethods);
harden_default(getRemotableMethodNames2);
var { ownKeys: ownKeys20 } = Reflect;
var { isArray: isArray11 } = Array;
var {
  getPrototypeOf: getPrototypeOf15,
  isFrozen: isFrozen9,
  prototype: objectPrototype9,
  getOwnPropertyDescriptors: getOwnPropertyDescriptors11,
  hasOwn: hasOwn12
} = Object;
var confirmIface2 = (iface, reject) => {
  return (
    // TODO other possible ifaces, once we have third party veracity
    (typeof iface === "string" || reject && reject`For now, interface ${iface} must be a string; unimplemented`) && (iface === "Remotable" || iface.startsWith("Alleged: ") || iface.startsWith("DebugName: ") || reject && reject`For now, iface ${q11(
      iface
    )} must be "Remotable" or begin with "Alleged: " or "DebugName: "; unimplemented`)
  );
};
var assertIface2 = (iface) => confirmIface2(iface, Fail12);
hideAndHardenFunction(assertIface2);
var confirmRemotableProtoOf2 = (original, reject) => {
  !isPrimitive6(original) || Fail12`Remotables must be objects or functions: ${original}`;
  const proto = getPrototypeOf15(original);
  if (proto === objectPrototype9 || proto === null || proto === Function.prototype) {
    return reject && reject`Remotables must be explicitly declared: ${q11(original)}`;
  }
  if (typeof original === "object") {
    const protoProto = getPrototypeOf15(proto);
    if (protoProto !== objectPrototype9 && protoProto !== null) {
      return confirmRemotable2(proto, reject);
    }
    if (!confirmTagRecord2(proto, "remotable", reject)) {
      return false;
    }
  } else if (typeof original === "function") {
    if (!confirmFunctionTagRecord2(proto, "remotable", reject)) {
      return false;
    }
  }
  const passStyleKey = (
    /** @type {unknown} */
    PASS_STYLE2
  );
  const tagKey = (
    /** @type {unknown} */
    Symbol.toStringTag
  );
  const {
    // confirmTagRecord already verified PASS_STYLE and Symbol.toStringTag own data properties.
    [
      /** @type {string} */
      passStyleKey
    ]: _passStyleDesc,
    [
      /** @type {string} */
      tagKey
    ]: { value: iface },
    ...restDescs
  } = getOwnPropertyDescriptors11(proto);
  return (ownKeys20(restDescs).length === 0 || reject && reject`Unexpected properties on Remotable Proto ${ownKeys20(restDescs)}`) && confirmIface2(iface, reject);
};
var confirmedRemotables2 = /* @__PURE__ */ new WeakSet();
var confirmRemotable2 = (val, reject) => {
  if (confirmedRemotables2.has(val)) {
    return true;
  }
  if (!isFrozen9(val)) {
    return reject && reject`cannot serialize non-frozen objects like ${val}`;
  }
  if (!RemotableHelper2.confirmCanBeValid(val, reject)) {
    return false;
  }
  const result = confirmRemotableProtoOf2(val, reject);
  if (result) {
    confirmedRemotables2.add(val);
  }
  return result;
};
var getInterfaceOf2 = (val) => {
  if (isPrimitive6(val) || val[PASS_STYLE2] !== "remotable" || !confirmRemotable2(val, false)) {
    return void 0;
  }
  return getTag2(val);
};
harden_default(getInterfaceOf2);
var RemotableHelper2 = harden_default({
  styleName: "remotable",
  confirmCanBeValid: (candidate, reject) => {
    const validType = (!isPrimitive6(candidate) || reject && reject`cannot serialize non-objects as Remotable ${candidate}`) && (!isArray11(candidate) || reject && reject`cannot serialize arrays as Remotable ${candidate}`);
    if (!validType) {
      return false;
    }
    const descs = getOwnPropertyDescriptors11(candidate);
    if (typeof candidate === "object") {
      return ownKeys20(descs).every((key) => {
        return (
          // Typecast needed due to https://github.com/microsoft/TypeScript/issues/1863
          (hasOwn12(descs[
            /** @type {string} */
            key
          ], "value") || reject && reject`cannot serialize Remotables with accessors like ${q11(
            String(key)
          )} in ${candidate}`) && (key === Symbol.toStringTag && confirmIface2(candidate[key], reject) || (canBeMethod2(candidate[key]) || reject && reject`cannot serialize Remotables with non-methods like ${q11(
            String(key)
          )} in ${candidate}`) && (key !== PASS_STYLE2 || reject && reject`A pass-by-remote cannot shadow ${q11(PASS_STYLE2)}`))
        );
      });
    } else if (typeof candidate === "function") {
      const {
        name: nameDesc,
        length: lengthDesc,
        // @ts-ignore TS doesn't like symbols as computed indexes??
        [Symbol.toStringTag]: toStringTagDesc,
        ...restDescs
      } = descs;
      const restKeys = ownKeys20(restDescs);
      return (nameDesc && typeof nameDesc.value === "string" || reject && reject`Far function name must be a string, in ${candidate}`) && (lengthDesc && typeof lengthDesc.value === "number" || reject && reject`Far function length must be a number, in ${candidate}`) && (toStringTagDesc === void 0 || (typeof toStringTagDesc.value === "string" || reject && reject`Far function @@toStringTag must be a string, in ${candidate}`) && confirmIface2(toStringTagDesc.value, reject)) && (restKeys.length === 0 || reject && reject`Far functions unexpected properties besides .name and .length ${restKeys}`);
    }
    return reject && reject`unrecognized typeof ${candidate}`;
  },
  assertRestValid: (candidate) => confirmRemotable2(candidate, Fail12),
  every: (_passable, _fn) => true
});

// node_modules/@endo/pass-style/src/make-far.js
var { prototype: functionPrototype6 } = Function;
var {
  getPrototypeOf: getPrototypeOf16,
  setPrototypeOf: setPrototypeOf5,
  create: create5,
  isFrozen: isFrozen10,
  prototype: objectPrototype10
} = Object;
var makeRemotableProto2 = (remotable, iface) => {
  let oldProto = getPrototypeOf16(remotable);
  if (typeof remotable === "object") {
    if (oldProto === null) {
      oldProto = objectPrototype10;
    }
    oldProto === objectPrototype10 || Fail12`For now, remotables cannot inherit from anything unusual, in ${remotable}`;
  } else if (typeof remotable === "function") {
    oldProto !== null || Fail12`Original function must not inherit from null: ${remotable}`;
    oldProto === functionPrototype6 || getPrototypeOf16(oldProto) === functionPrototype6 || Fail12`Far functions must originally inherit from Function.prototype, in ${remotable}`;
  } else {
    Fail12`unrecognized typeof ${remotable}`;
  }
  return harden_default(
    create5(oldProto, {
      [PASS_STYLE2]: { value: "remotable" },
      [Symbol.toStringTag]: { value: iface }
    })
  );
};
var assertCanBeRemotable2 = (candidate) => RemotableHelper2.confirmCanBeValid(candidate, Fail12);
var Remotable2 = (iface = "Remotable", props = void 0, remotable = (
  /** @type {T} */
  {}
)) => {
  assertIface2(iface);
  assert(iface);
  props === void 0 || Fail12`Remotable props not yet implemented ${props}`;
  assertCanBeRemotable2(remotable);
  !(PASS_STYLE2 in remotable) || Fail12`Remotable ${remotable} is already marked as a ${q11(
    remotable[PASS_STYLE2]
  )}`;
  isFrozen10(remotable) === isFrozen10({}) || Fail12`Remotable ${remotable} is already frozen`;
  const remotableProto = makeRemotableProto2(remotable, iface);
  const mutateHardenAndCheck = (target) => {
    setPrototypeOf5(target, remotableProto);
    harden_default(target);
    assertCanBeRemotable2(target);
  };
  mutateHardenAndCheck({});
  mutateHardenAndCheck(remotable);
  assert(iface !== void 0);
  return (
    /** @type {any} */
    remotable
  );
};
harden_default(Remotable2);
var GET_METHOD_NAMES2 = "__getMethodNames__";
var getMethodNamesMethod2 = harden_default({
  [GET_METHOD_NAMES2]() {
    return getMethodNames(this);
  }
})[GET_METHOD_NAMES2];
var getMethodNamesDescriptor2 = harden_default({
  value: getMethodNamesMethod2,
  enumerable: false,
  configurable: false,
  writable: false
});
var Far2 = (farName, remotable = void 0) => {
  const r = remotable === void 0 ? (
    /** @type {T} */
    {}
  ) : remotable;
  if (typeof r === "object" && !(GET_METHOD_NAMES2 in r)) {
    Object.defineProperty(r, GET_METHOD_NAMES2, getMethodNamesDescriptor2);
  }
  return Remotable2(`Alleged: ${farName}`, void 0, r);
};
harden_default(Far2);
var ToFarFunction2 = (farName, func) => {
  if (getInterfaceOf2(func) !== void 0) {
    return func;
  }
  return Far2(farName, (...args) => func(...args));
};
harden_default(ToFarFunction2);

// node_modules/@endo/pass-style/src/iter-helpers.js
var mapIterable2 = (baseIterable, func) => (
  /** @type {Iterable<U>} */
  Far2("mapped iterable", {
    [Symbol.iterator]: () => {
      const baseIterator = baseIterable[Symbol.iterator]();
      return Far2("mapped iterator", {
        next: () => {
          const { value: baseValue, done } = baseIterator.next();
          const value = done ? baseValue : func(baseValue);
          return harden_default({ value, done: !!done });
        }
      });
    }
  })
);
harden_default(mapIterable2);
var filterIterable2 = (baseIterable, pred) => (
  /** @type {Iterable<U>} */
  Far2("filtered iterable", {
    [Symbol.iterator]: () => {
      const baseIterator = baseIterable[Symbol.iterator]();
      return Far2("filtered iterator", {
        next: () => {
          for (; ; ) {
            const result = baseIterator.next();
            const { value, done } = result;
            if (done || pred(value)) {
              return result;
            }
          }
        }
      });
    }
  })
);
harden_default(filterIterable2);

// node_modules/@endo/pass-style/src/error.js
var {
  defineProperty: defineProperty6,
  getPrototypeOf: getPrototypeOf17,
  getOwnPropertyDescriptors: getOwnPropertyDescriptors12,
  getOwnPropertyDescriptor: getOwnPropertyDescriptor11,
  hasOwn: hasOwn13,
  entries: entries8,
  freeze: freeze16
} = Object;
var { apply: apply11 } = Reflect;
var makeTypeError4 = () => {
  try {
    null.null;
    throw TypeError("obligatory");
  } catch (error) {
    return (
      /** @type {TypeError} */
      error
    );
  }
};
var makeRepairError2 = () => {
  if (!is_noop_default(harden_default)) {
    return void 0;
  }
  const typeErrorStackDesc3 = getOwnPropertyDescriptor11(makeTypeError4(), "stack");
  const errorStackDesc3 = getOwnPropertyDescriptor11(Error("obligatory"), "stack");
  if (typeErrorStackDesc3 === void 0 || typeErrorStackDesc3.get === void 0) {
    return void 0;
  }
  if (errorStackDesc3 === void 0 || typeof typeErrorStackDesc3.get !== "function" || typeErrorStackDesc3.get !== errorStackDesc3.get || typeof typeErrorStackDesc3.set !== "function" || typeErrorStackDesc3.set !== errorStackDesc3.set) {
    throw TypeError(
      "Unexpected Error own stack accessor functions (PASS_STYLE_UNEXPECTED_ERROR_OWN_STACK_ACCESSOR)"
    );
  }
  const feralStackGetter3 = freeze16(errorStackDesc3.get);
  const repairError3 = (error) => {
    const stackDesc2 = getOwnPropertyDescriptor11(error, "stack");
    if (stackDesc2 && stackDesc2.get === feralStackGetter3 && stackDesc2.configurable) {
      defineProperty6(error, "stack", {
        // NOTE: Calls getter during harden, which seems dangerous.
        // But we're only calling the problematic getter whose
        // hazards we think we understand.
        value: apply11(feralStackGetter3, error, [])
      });
    }
  };
  harden_default(repairError3);
  return repairError3;
};
harden_default(makeRepairError2);
var repairError2 = makeRepairError2();
var errorConstructors2 = /* @__PURE__ */ new Map(
  // Cast because otherwise TS is confused by AggregateError
  // See https://github.com/endojs/endo/pull/2042#discussion_r1484933028
  /** @type {Array<[string, import('ses').GenericErrorConstructor]>} */
  [
    ["Error", Error],
    ["EvalError", EvalError],
    ["RangeError", RangeError],
    ["ReferenceError", ReferenceError],
    ["SyntaxError", SyntaxError],
    ["TypeError", TypeError],
    ["URIError", URIError]
    // https://github.com/endojs/endo/issues/550
    // To accommodate platforms prior to AggregateError, we comment out the
    // following line and instead conditionally add it to the map below.
    // ['AggregateError', AggregateError],
  ]
);
if (typeof AggregateError !== "undefined") {
  errorConstructors2.set("AggregateError", AggregateError);
}
var getErrorConstructor2 = (name) => errorConstructors2.get(name);
harden_default(getErrorConstructor2);
var confirmErrorLike2 = (candidate, reject) => {
  return candidate instanceof Error || reject && reject`Error expected: ${candidate}`;
};
harden_default(confirmErrorLike2);
var isErrorLike2 = (candidate) => confirmErrorLike2(candidate, false);
hideAndHardenFunction(isErrorLike2);
var confirmRecursivelyPassableErrorPropertyDesc2 = (propName, desc, passStyleOfRecur, reject) => {
  if (desc.enumerable) {
    return reject && reject`Passable Error ${q11(
      propName
    )} own property must not be enumerable: ${desc}`;
  }
  if (!hasOwn13(desc, "value")) {
    return reject && reject`Passable Error ${q11(
      propName
    )} own property must be a data property: ${desc}`;
  }
  const { value } = desc;
  switch (propName) {
    case "message":
    case "stack": {
      return typeof value === "string" || reject && reject`Passable Error ${q11(
        propName
      )} own property must be a string: ${value}`;
    }
    case "cause": {
      return confirmRecursivelyPassableError2(value, passStyleOfRecur, reject);
    }
    case "errors": {
      if (!Array.isArray(value) || passStyleOfRecur(value) !== "copyArray") {
        return reject && reject`Passable Error ${q11(
          propName
        )} own property must be a copyArray: ${value}`;
      }
      return value.every(
        (err) => (
          // eslint-disable-next-line no-use-before-define
          confirmRecursivelyPassableError2(err, passStyleOfRecur, reject)
        )
      );
    }
    default: {
      break;
    }
  }
  return reject && reject`Passable Error has extra unpassed property ${q11(propName)}`;
};
harden_default(confirmRecursivelyPassableErrorPropertyDesc2);
var confirmRecursivelyPassableError2 = (candidate, passStyleOfRecur, reject) => {
  if (!confirmErrorLike2(candidate, reject)) {
    return false;
  }
  const proto = getPrototypeOf17(candidate);
  const { name } = proto;
  const errConstructor = getErrorConstructor2(name);
  if (errConstructor === void 0 || errConstructor.prototype !== proto) {
    return reject && reject`Passable Error must inherit from an error class .prototype: ${candidate}`;
  }
  if (repairError2 !== void 0) {
    repairError2(candidate);
  }
  const descs = getOwnPropertyDescriptors12(candidate);
  if (!("message" in descs)) {
    return reject && reject`Passable Error must have an own "message" string property: ${candidate}`;
  }
  return entries8(descs).every(
    ([propName, desc]) => confirmRecursivelyPassableErrorPropertyDesc2(
      propName,
      desc,
      passStyleOfRecur,
      reject
    )
  );
};
harden_default(confirmRecursivelyPassableError2);
var ErrorHelper2 = harden_default({
  styleName: "error",
  confirmCanBeValid: confirmErrorLike2,
  assertRestValid: (candidate, passStyleOfRecur) => confirmRecursivelyPassableError2(candidate, passStyleOfRecur, Fail12)
});

// node_modules/@endo/pass-style/src/symbol.js
var { ownKeys: ownKeys21 } = Reflect;
var wellKnownSymbolNames2 = new Map(
  ownKeys21(Symbol).filter(
    (name) => typeof name === "string" && typeof Symbol[name] === "symbol"
  ).filter((name) => {
    !name.startsWith("@@") || Fail12`Did not expect Symbol to have a symbol-valued property name starting with "@@" ${q11(
      name
    )}`;
    return true;
  }).map((name) => [Symbol[name], `@@${name}`])
);
var isPassableSymbol2 = (sym) => typeof sym === "symbol" && (typeof Symbol.keyFor(sym) === "string" || wellKnownSymbolNames2.has(sym));
harden_default(isPassableSymbol2);
var assertPassableSymbol2 = (sym) => isPassableSymbol2(sym) || Fail12`Only registered symbols or well-known symbols are passable: ${q11(sym)}`;
hideAndHardenFunction(assertPassableSymbol2);
var nameForPassableSymbol2 = (sym) => {
  const name = Symbol.keyFor(sym);
  if (name === void 0) {
    return wellKnownSymbolNames2.get(sym);
  }
  if (name.startsWith("@@")) {
    return `@@${name}`;
  }
  return name;
};
harden_default(nameForPassableSymbol2);
var AtAtPrefixPattern3 = /^@@(.*)$/;
harden_default(AtAtPrefixPattern3);
var passableSymbolForName2 = (name) => {
  typeof name === "string" || Fail12`${q11(name)} must be a string, not ${q11(typeof name)}`;
  const match = AtAtPrefixPattern3.exec(name);
  if (match) {
    const suffix = match[1];
    if (suffix.startsWith("@@")) {
      return Symbol.for(suffix);
    } else {
      const sym = Symbol[suffix];
      if (typeof sym === "symbol") {
        return sym;
      }
      Fail12`Reserved for well known symbol ${q11(suffix)}: ${q11(name)}`;
    }
  }
  return Symbol.for(name);
};
harden_default(passableSymbolForName2);

// node_modules/@endo/pass-style/src/string.js
var hasWellFormedStringMethod2 = !!String.prototype.isWellFormed;
var isWellFormedString2 = hasWellFormedStringMethod2 ? (str) => typeof str === "string" && str.isWellFormed() : (str) => {
  if (typeof str !== "string") {
    return false;
  }
  for (const ch of str) {
    const cp = (
      /** @type {number} */
      ch.codePointAt(0)
    );
    if (cp >= 55296 && cp <= 57343) {
      return false;
    }
  }
  return true;
};
hideAndHardenFunction(isWellFormedString2);
var assertWellFormedString2 = (str) => {
  isWellFormedString2(str) || Fail12`Expected well-formed unicode string: ${str}`;
};
hideAndHardenFunction(assertWellFormedString2);
var ONLY_WELL_FORMED_STRINGS_PASSABLE2 = getEnvironmentOption("ONLY_WELL_FORMED_STRINGS_PASSABLE", "disabled", [
  "enabled"
]) === "enabled";
var assertPassableString2 = (str) => {
  typeof str === "string" || Fail12`Expected string ${str}`;
  !ONLY_WELL_FORMED_STRINGS_PASSABLE2 || assertWellFormedString2(str);
};
hideAndHardenFunction(assertPassableString2);

// node_modules/@endo/pass-style/src/copyArray.js
var { getPrototypeOf: getPrototypeOf18 } = Object;
var { ownKeys: ownKeys22 } = Reflect;
var { isArray: isArray12, prototype: arrayPrototype4 } = Array;
var CopyArrayHelper2 = harden_default({
  styleName: "copyArray",
  confirmCanBeValid: (candidate, reject) => isArray12(candidate) || reject && reject`Array expected: ${candidate}`,
  assertRestValid: (candidate, passStyleOfRecur) => {
    getPrototypeOf18(candidate) === arrayPrototype4 || assert.fail(X4`Malformed array: ${candidate}`, TypeError);
    const len = (
      /** @type {number} */
      confirmOwnDataDescriptor2(candidate, "length", false, Fail12).value
    );
    for (let i = 0; i < len; i += 1) {
      passStyleOfRecur(
        confirmOwnDataDescriptor2(candidate, i, true, Fail12).value
      );
    }
    ownKeys22(candidate).length === len + 1 || assert.fail(X4`Arrays must not have non-indexes: ${candidate}`, TypeError);
  }
});

// node_modules/@endo/pass-style/src/byteArray.js
var { getPrototypeOf: getPrototypeOf19, getOwnPropertyDescriptor: getOwnPropertyDescriptor12 } = Object;
var { ownKeys: ownKeys23, apply: apply12 } = Reflect;
var { prototype: arrayBufferPrototype5 } = ArrayBuffer;
var immutableDescriptor2 = getOwnPropertyDescriptor12(
  arrayBufferPrototype5,
  "immutable"
);
var immutableGetter2 = (
  /** @type {((this: ArrayBuffer) => boolean) | undefined} */
  immutableDescriptor2?.get || (() => false)
);
var allowedOwnDataProperties2 = /* @__PURE__ */ new Map([[Symbol.toStringTag, "string"]]);
var ByteArrayHelper2 = harden_default({
  styleName: "byteArray",
  confirmCanBeValid: (candidate, reject) => candidate instanceof ArrayBuffer && candidate.immutable || reject && reject`Immutable ArrayBuffer expected: ${candidate}`,
  assertRestValid: (candidate, _passStyleOfRecur) => {
    getPrototypeOf19(candidate) === arrayBufferPrototype5 || assert.fail(X4`Malformed ByteArray ${candidate}`, TypeError);
    apply12(immutableGetter2, candidate, []) || Fail12`Must be an immutable ArrayBuffer: ${candidate}`;
    for (const key of ownKeys23(candidate)) {
      const expectedValueType = allowedOwnDataProperties2.get(key);
      expectedValueType !== void 0 || assert.fail(
        X4`ByteArrays must not have own properties: ${candidate}`,
        TypeError
      );
      const descriptor = getOwnPropertyDescriptor12(candidate, key);
      const valueType = descriptor && "value" in descriptor ? typeof descriptor.value : void 0;
      descriptor !== void 0 && descriptor.enumerable === false && valueType === expectedValueType || assert.fail(
        X4`ByteArray own-property ${key} must be a non-enumerable data property of typeof ${expectedValueType}: ${candidate}`,
        TypeError
      );
    }
  }
});

// node_modules/@endo/pass-style/src/copyRecord.js
var { ownKeys: ownKeys24 } = Reflect;
var { getPrototypeOf: getPrototypeOf20, prototype: objectPrototype11 } = Object;
var confirmObjectPrototype2 = (candidate, reject) => {
  return getPrototypeOf20(candidate) === objectPrototype11 || reject && reject`Records must inherit from Object.prototype: ${candidate}`;
};
var confirmPropertyCanBeValid2 = (candidate, key, value, reject) => {
  return (typeof key === "string" || reject && reject`Records can only have string-named properties: ${candidate}`) && (!canBeMethod2(value) || reject && // TODO: Update message now that there is no such thing as "implicit Remotable".
  reject`Records cannot contain non-far functions because they may be methods of an implicit Remotable: ${candidate}`);
};
var CopyRecordHelper2 = harden_default({
  styleName: "copyRecord",
  confirmCanBeValid: (candidate, reject) => {
    return confirmObjectPrototype2(candidate, reject) && // Reject any candidate with a symbol-keyed property or method-like property
    // (such input is potentially a Remotable).
    ownKeys24(candidate).every(
      (key) => confirmPropertyCanBeValid2(candidate, key, candidate[key], reject)
    );
  },
  assertRestValid: (candidate, passStyleOfRecur) => {
    for (const name of ownKeys24(candidate)) {
      const { value } = confirmOwnDataDescriptor2(candidate, name, true, Fail12);
      passStyleOfRecur(value);
    }
  }
});

// node_modules/@endo/pass-style/src/tagged.js
var { ownKeys: ownKeys25 } = Reflect;
var { getOwnPropertyDescriptors: getOwnPropertyDescriptors13 } = Object;
var TaggedHelper2 = harden_default({
  styleName: "tagged",
  confirmCanBeValid: (candidate, reject) => confirmPassStyle2(candidate, candidate[PASS_STYLE2], "tagged", reject),
  assertRestValid: (candidate, passStyleOfRecur) => {
    confirmTagRecord2(candidate, "tagged", Fail12);
    const passStyleKey = (
      /** @type {unknown} */
      PASS_STYLE2
    );
    const tagKey = (
      /** @type {unknown} */
      Symbol.toStringTag
    );
    const {
      // confirmTagRecord already verified PASS_STYLE and Symbol.toStringTag own data properties.
      [
        /** @type {string} */
        passStyleKey
      ]: _passStyleDesc,
      [
        /** @type {string} */
        tagKey
      ]: _labelDesc,
      payload: _payloadDesc,
      // value checked by recursive walk at the end
      ...restDescs
    } = getOwnPropertyDescriptors13(candidate);
    ownKeys25(restDescs).length === 0 || Fail12`Unexpected properties on tagged record ${ownKeys25(restDescs)}`;
    passStyleOfRecur(
      confirmOwnDataDescriptor2(candidate, "payload", true, Fail12).value
    );
  }
});

// node_modules/@endo/pass-style/src/safe-promise.js
var { isFrozen: isFrozen11, getPrototypeOf: getPrototypeOf21, getOwnPropertyDescriptor: getOwnPropertyDescriptor13, hasOwn: hasOwn14 } = Object;
var { ownKeys: ownKeys26 } = Reflect;
var { toStringTag: toStringTag2 } = Symbol;
var confirmPromiseOwnKeys2 = (pr, reject) => {
  const keys3 = ownKeys26(pr);
  if (keys3.length === 0) {
    return true;
  }
  const unknownKeys = keys3.filter(
    (key) => typeof key !== "symbol" || !hasOwn14(Promise.prototype, key)
  );
  if (unknownKeys.length !== 0) {
    return reject && reject`${pr} - Must not have any own properties: ${q11(unknownKeys)}`;
  }
  const checkSafeOwnKey = (key) => {
    if (key === toStringTag2) {
      const tagDesc = getOwnPropertyDescriptor13(pr, toStringTag2);
      assert(tagDesc !== void 0);
      return (hasOwn14(tagDesc, "value") || reject && reject`Own @@toStringTag must be a data property, not an accessor: ${q11(tagDesc)}`) && (typeof tagDesc.value === "string" || reject && reject`Own @@toStringTag value must be a string: ${q11(tagDesc.value)}`) && (!tagDesc.enumerable || reject && reject`Own @@toStringTag must not be enumerable: ${q11(tagDesc)}`);
    }
    const val = pr[key];
    if (val === void 0 || typeof val === "number") {
      return true;
    }
    if (typeof val === "object" && val !== null && isFrozen11(val) && getPrototypeOf21(val) === Object.prototype) {
      const subKeys = ownKeys26(val);
      if (subKeys.length === 0) {
        return true;
      }
      if (subKeys.length === 1 && subKeys[0] === "destroyed" && val.destroyed === false) {
        return true;
      }
    }
    return reject && reject`Unexpected Node async_hooks additions to promise: ${pr}.${q11(
      String(key)
    )} is ${val}`;
  };
  return keys3.every(checkSafeOwnKey);
};
var confirmSafePromise2 = (pr, reject) => {
  return (isFrozen11(pr) || reject && reject`${pr} - Must be frozen`) && (isPromise(pr) || reject && reject`${pr} - Must be a promise`) && (getPrototypeOf21(pr) === Promise.prototype || reject && reject`${pr} - Must inherit from Promise.prototype: ${q11(
    getPrototypeOf21(pr)
  )}`) && confirmPromiseOwnKeys2(
    /** @type {Promise} */
    pr,
    reject
  );
};
harden_default(confirmSafePromise2);
var isSafePromise2 = (pr) => confirmSafePromise2(pr, false);
hideAndHardenFunction(isSafePromise2);
var assertSafePromise2 = (pr) => confirmSafePromise2(pr, Fail12);
hideAndHardenFunction(assertSafePromise2);

// node_modules/@endo/pass-style/src/passStyleOf.js
var { ownKeys: ownKeys27 } = Reflect;
var { isFrozen: isFrozen12, getOwnPropertyDescriptors: getOwnPropertyDescriptors14, values: values3 } = Object;
var makeHelperTable2 = (passStyleHelpers) => {
  const HelperTable = {
    __proto__: null,
    copyArray: void 0,
    byteArray: void 0,
    copyRecord: void 0,
    tagged: void 0,
    error: void 0,
    remotable: void 0
  };
  for (const helper of passStyleHelpers) {
    const { styleName } = helper;
    styleName in HelperTable || Fail12`Unrecognized helper: ${q11(styleName)}`;
    HelperTable[styleName] === void 0 || Fail12`conflicting helpers for ${q11(styleName)}`;
    HelperTable[styleName] = helper;
  }
  for (const styleName of ownKeys27(HelperTable)) {
    HelperTable[styleName] !== void 0 || Fail12`missing helper for ${q11(styleName)}`;
  }
  return (
    /** @type {HelpersRecord} */
    /** @type {unknown} */
    harden_default(HelperTable)
  );
};
var assertValid2 = (helper, candidate, passStyleOfRecur) => {
  helper.confirmCanBeValid(candidate, Fail12);
  helper.assertRestValid(candidate, passStyleOfRecur);
};
var makePassStyleOf2 = (passStyleHelpers) => {
  const HelperTable = makeHelperTable2(passStyleHelpers);
  const remotableHelper = HelperTable.remotable;
  const passStyleMemo = /* @__PURE__ */ new WeakMap();
  const passStyleOf3 = (passable) => {
    const inProgress = /* @__PURE__ */ new Set();
    const passStyleOfRecur = (inner) => {
      const innerIsObject = !isPrimitive6(inner);
      if (innerIsObject) {
        const innerStyle = passStyleMemo.get(inner);
        if (innerStyle) {
          return innerStyle;
        }
        !inProgress.has(inner) || Fail12`Pass-by-copy data cannot be cyclic ${inner}`;
        inProgress.add(inner);
      }
      const passStyle = passStyleOfInternal(inner);
      if (innerIsObject) {
        passStyleMemo.set(inner, passStyle);
        inProgress.delete(inner);
      }
      return passStyle;
    };
    const passStyleOfInternal = (inner) => {
      const typestr = typeof inner;
      switch (typestr) {
        case "undefined":
        case "boolean":
        case "number":
        case "bigint": {
          return typestr;
        }
        case "string": {
          assertPassableString2(inner);
          return "string";
        }
        case "symbol": {
          assertPassableSymbol2(inner);
          return "symbol";
        }
        case "object": {
          if (inner === null) {
            return "null";
          }
          if (!isFrozen12(inner)) {
            assert.fail(
              // TypedArrays get special treatment in harden()
              // and a corresponding special error message here.
              isTypedArray4(inner) ? X4`Cannot pass mutable typed arrays like ${inner}.` : X4`Cannot pass non-frozen objects like ${inner}. Use harden()`
            );
          }
          if (isPromise(inner)) {
            assertSafePromise2(inner);
            return "promise";
          }
          typeof inner.then !== "function" || Fail12`Cannot pass non-promise thenables`;
          const passStyleTag = inner[PASS_STYLE2];
          if (passStyleTag !== void 0) {
            assert.typeof(passStyleTag, "string");
            const helper = HelperTable[passStyleTag];
            helper !== void 0 || Fail12`Unrecognized PassStyle: ${q11(passStyleTag)}`;
            assertValid2(helper, inner, passStyleOfRecur);
            return (
              /** @type {PassStyle} */
              passStyleTag
            );
          }
          for (const helper of passStyleHelpers) {
            if (helper.confirmCanBeValid(inner, false)) {
              helper.assertRestValid(inner, passStyleOfRecur);
              return helper.styleName;
            }
          }
          assertValid2(remotableHelper, inner, passStyleOfRecur);
          return "remotable";
        }
        case "function": {
          isFrozen12(inner) || Fail12`Cannot pass non-frozen objects like ${inner}. Use harden()`;
          typeof inner.then !== "function" || Fail12`Cannot pass non-promise thenables`;
          assertValid2(remotableHelper, inner, passStyleOfRecur);
          return "remotable";
        }
        default: {
          throw assert.fail(X4`Unrecognized typeof ${q11(typestr)}`, TypeError);
        }
      }
    };
    return passStyleOfRecur(passable);
  };
  return harden_default(passStyleOf3);
};
var PassStyleOfEndowmentSymbol2 = /* @__PURE__ */ Symbol.for("@endo passStyleOf");
var passStyleOf2 = globalThis && globalThis[PassStyleOfEndowmentSymbol2] || makePassStyleOf2([
  CopyArrayHelper2,
  ByteArrayHelper2,
  CopyRecordHelper2,
  TaggedHelper2,
  ErrorHelper2,
  RemotableHelper2
]);
var assertPassable2 = (val) => {
  passStyleOf2(val);
};
hideAndHardenFunction(assertPassable2);
var isPassable2 = (specimen) => {
  try {
    return passStyleOf2(specimen) !== void 0;
  } catch (_) {
    return false;
  }
};
hideAndHardenFunction(isPassable2);
var isPassableErrorPropertyDesc2 = (name, desc) => confirmRecursivelyPassableErrorPropertyDesc2(name, desc, passStyleOf2, false);
var toPassableError2 = (err) => {
  harden_default(err);
  if (confirmRecursivelyPassableError2(err, passStyleOf2, false)) {
    return err;
  }
  const { name, message } = err;
  const { cause: causeDesc, errors: errorsDesc } = getOwnPropertyDescriptors14(err);
  let cause;
  let errors;
  if (causeDesc && isPassableErrorPropertyDesc2("cause", causeDesc)) {
    cause = causeDesc.value;
  }
  if (errorsDesc && isPassableErrorPropertyDesc2("errors", errorsDesc)) {
    errors = errorsDesc.value;
  }
  const errConstructor = getErrorConstructor2(`${name}`) || Error;
  const newError = makeError2(`${message}`, errConstructor, {
    // @ts-ignore Assuming cause is Error | undefined
    cause,
    errors
  });
  harden_default(newError);
  annotateError2(newError, X4`copied from error ${err}`);
  passStyleOf2(newError) === "error" || Fail12`Expected ${newError} to be a passable error`;
  return newError;
};
harden_default(toPassableError2);
var toThrowable2 = (specimen) => {
  harden_default(specimen);
  if (isErrorLike2(specimen)) {
    return toPassableError2(
      /** @type {Error} */
      specimen
    );
  }
  if (!isPrimitive6(specimen)) {
    const passStyle = (
      /** @type {PassStyle} */
      passStyleOf2(specimen)
    );
    switch (passStyle) {
      case "copyArray": {
        const elements = (
          /** @type {CopyArray} */
          specimen
        );
        for (const element of elements) {
          element === toThrowable2(element) || Fail12`nested toThrowable coercion not yet supported ${element}`;
        }
        break;
      }
      case "copyRecord": {
        const rec = (
          /** @type {CopyRecord} */
          specimen
        );
        for (const val of values3(rec)) {
          val === toThrowable2(val) || Fail12`nested toThrowable coercion not yet supported ${val}`;
        }
        break;
      }
      case "tagged": {
        const tg = (
          /** @type {CopyTagged} */
          specimen
        );
        const { payload } = tg;
        payload === toThrowable2(payload) || Fail12`nested toThrowable coercion not yet supported ${payload}`;
        break;
      }
      case "error": {
        const er = (
          /** @type {Error} */
          specimen
        );
        er === toThrowable2(er) || Fail12`nested toThrowable coercion not yet supported ${er}`;
        break;
      }
      default: {
        throw Fail12`A ${q11(passStyle)} is not throwable: ${specimen}`;
      }
    }
  }
  return (
    /** @type {Passable<never,never>} */
    specimen
  );
};
harden_default(toThrowable2);

// node_modules/@endo/pass-style/src/makeTagged.js
var { create: create6, prototype: objectPrototype12 } = Object;
var makeTagged2 = (tag, payload) => {
  typeof tag === "string" || Fail12`The tag of a tagged record must be a string: ${tag}`;
  assertPassable2(harden_default(payload));
  return harden_default(
    create6(objectPrototype12, {
      [PASS_STYLE2]: { value: "tagged" },
      [Symbol.toStringTag]: { value: tag },
      payload: { value: payload, enumerable: true }
    })
  );
};
harden_default(makeTagged2);

// node_modules/@endo/pass-style/src/typeGuards.js
var isCopyArray2 = (arr) => passStyleOf2(arr) === "copyArray";
hideAndHardenFunction(isCopyArray2);
var isByteArray2 = (arr) => passStyleOf2(arr) === "byteArray";
hideAndHardenFunction(isByteArray2);
var isRecord2 = (record) => passStyleOf2(record) === "copyRecord";
hideAndHardenFunction(isRecord2);
var isRemotable2 = (remotable) => passStyleOf2(remotable) === "remotable";
hideAndHardenFunction(isRemotable2);
var assertCopyArray2 = (arr, optNameOfArray = "Alleged array") => {
  const passStyle = passStyleOf2(arr);
  passStyle === "copyArray" || Fail12`${q11(optNameOfArray)} ${arr} must be a pass-by-copy array, not ${q11(
    passStyle
  )}`;
};
hideAndHardenFunction(assertCopyArray2);
var assertByteArray2 = (arr, optNameOfArray = "Alleged byteArray") => {
  const passStyle = passStyleOf2(arr);
  passStyle === "byteArray" || Fail12`${q11(
    optNameOfArray
  )} ${arr} must be a pass-by-copy binary data, not ${q11(passStyle)}`;
};
hideAndHardenFunction(assertByteArray2);
var assertRecord2 = (record, optNameOfRecord = "Alleged record") => {
  const passStyle = passStyleOf2(record);
  passStyle === "copyRecord" || Fail12`${q11(optNameOfRecord)} ${record} must be a pass-by-copy record, not ${q11(
    passStyle
  )}`;
};
hideAndHardenFunction(assertRecord2);
var assertRemotable2 = (remotable, optNameOfRemotable = "Alleged remotable") => {
  const passStyle = passStyleOf2(remotable);
  passStyle === "remotable" || Fail12`${q11(optNameOfRemotable)} ${remotable} must be a remotable, not ${q11(
    passStyle
  )}`;
};
hideAndHardenFunction(assertRemotable2);
var confirmAtom2 = (val, reject) => {
  let passStyle;
  try {
    passStyle = passStyleOf2(val);
  } catch (err) {
    return reject && reject`Not even Passable: ${q11(err)}: ${val}`;
  }
  switch (passStyle) {
    case "undefined":
    case "null":
    case "boolean":
    case "number":
    case "bigint":
    case "string":
    case "byteArray":
    case "symbol": {
      return true;
    }
    default: {
      return reject && reject`A ${q11(passStyle)} cannot be an atom: ${val}`;
    }
  }
};
var isAtom2 = (val) => confirmAtom2(val, false);
hideAndHardenFunction(isAtom2);
var assertAtom2 = (val) => {
  confirmAtom2(val, Fail12);
};
hideAndHardenFunction(assertAtom2);

// node_modules/@endo/pass-style/src/deeplyFulfilled.js
var { ownKeys: ownKeys28 } = Reflect;
var { fromEntries: fromEntries7 } = Object;
var deeplyFulfilled2 = async (val) => {
  if (isAtom2(val)) {
    return (
      /** @type {DeeplyAwaited<T>} */
      val
    );
  }
  if (isPromise(val)) {
    return E.when(val, (nonp) => deeplyFulfilled2(nonp));
  }
  const passStyle = passStyleOf2(val);
  switch (passStyle) {
    case "copyRecord": {
      const rec = (
        /** @type {CopyRecord} */
        val
      );
      const names = (
        /** @type {string[]} */
        ownKeys28(rec)
      );
      const valPs = names.map((name) => deeplyFulfilled2(rec[name]));
      return E.when(
        Promise.all(valPs),
        (vals) => harden_default(fromEntries7(vals.map((c, i) => [names[i], c])))
      );
    }
    case "copyArray": {
      const arr = (
        /** @type {CopyArray} */
        val
      );
      const valPs = arr.map((p) => deeplyFulfilled2(p));
      return E.when(Promise.all(valPs), (vals) => harden_default(vals));
    }
    case "byteArray": {
      const byteArray = (
        /** @type {ByteArray} */
        /** @type {unknown} */
        val
      );
      return byteArray;
    }
    case "tagged": {
      const tgd = (
        /** @type {CopyTagged} */
        val
      );
      const tag = getTag2(tgd);
      return E.when(
        deeplyFulfilled2(tgd.payload),
        (payload) => makeTagged2(tag, payload)
      );
    }
    case "remotable": {
      const rem = (
        /** @type {RemotableObject} */
        val
      );
      return rem;
    }
    case "error": {
      const err = (
        /** @type {Error} */
        val
      );
      return err;
    }
    case "promise": {
      const prom = (
        /** @type {Promise} */
        /** @type {unknown} */
        val
      );
      return E.when(prom, (nonp) => deeplyFulfilled2(nonp));
    }
    default: {
      throw assert.fail(X4`Unexpected passStyle ${q11(passStyle)}`, TypeError);
    }
  }
};
harden_default(deeplyFulfilled2);

// node_modules/@endo/captp/src/finalize.js
var { WeakRef, FinalizationRegistry: FinalizationRegistry2 } = globalThis;
var makeFinalizingMap = (finalizer, opts) => {
  const { weakValues = false } = opts || {};
  if (!weakValues || !WeakRef || !FinalizationRegistry2) {
    const keyToVal = /* @__PURE__ */ new Map();
    return Far2("fakeFinalizingMap", {
      clearWithoutFinalizing: keyToVal.clear.bind(keyToVal),
      get: keyToVal.get.bind(keyToVal),
      has: keyToVal.has.bind(keyToVal),
      set: (key, val) => {
        keyToVal.set(key, val);
      },
      delete: keyToVal.delete.bind(keyToVal),
      getSize: () => keyToVal.size
    });
  }
  const keyToRef = /* @__PURE__ */ new Map();
  const registry = new FinalizationRegistry2((key) => {
    finalizingMap.delete(key);
  });
  const finalizingMap = Far2("finalizingMap", {
    /**
     * `clearWithoutFinalizing` does not `deref` anything, and so does not
     * suppress collection of the weakly-pointed-to values until the end of the
     * turn.  Because `clearWithoutFinalizing` immediately removes all entries
     * from this map, this possible collection is not observable using only this
     * map instance.  But it is observable via other uses of WeakRef or
     * FinalizationGroup, including other map instances made by this
     * `makeFinalizingMap`.
     */
    clearWithoutFinalizing: () => {
      for (const ref of keyToRef.values()) {
        registry.unregister(ref);
      }
      keyToRef.clear();
    },
    // Does deref, and thus does guarantee stability of the value until the
    // end of the turn.
    get: (key) => keyToRef.get(key)?.deref(),
    has: (key) => finalizingMap.get(key) !== void 0,
    // Does deref, and thus does guarantee stability of both old and new values
    // until the end of the turn.
    set: (key, ref) => {
      assert(!isPrimitive6(ref));
      finalizingMap.delete(key);
      const newWR = new WeakRef(ref);
      keyToRef.set(key, newWR);
      registry.register(ref, key, newWR);
    },
    delete: (key) => {
      const wr = keyToRef.get(key);
      if (!wr) {
        return false;
      }
      registry.unregister(wr);
      keyToRef.delete(key);
      if (finalizer) {
        finalizer(key);
      }
      return true;
    },
    getSize: () => keyToRef.size
  });
  return finalizingMap;
};

// node_modules/@endo/captp/src/captp.js
var WELL_KNOWN_SLOT_PROPERTIES = harden_default(["answerID", "questionID", "target"]);
var sink = () => {
};
harden_default(sink);
var isThenable = (maybeThenable) => maybeThenable && typeof maybeThenable.then === "function";
var reverseSlot = (slot) => {
  const otherDir = slot[1] === "+" ? "-" : "+";
  const revslot = `${slot[0]}${otherDir}${slot.slice(2)}`;
  return revslot;
};
var makeDefaultCapTPImportExportTables = ({
  gcImports,
  releaseSlot,
  makeRemoteKit
}) => {
  const slotToExported = /* @__PURE__ */ new Map();
  const slotToImported = makeFinalizingMap(
    /**
     * @param {CapTPSlot} slotID
     */
    (slotID) => {
      releaseSlot(slotID);
    },
    { weakValues: gcImports }
  );
  let lastExportID = 0;
  let lastPromiseID = 0;
  const makeSlotForValue = (val) => {
    let slot;
    if (isPromise(val)) {
      lastPromiseID += 1;
      slot = `p+${lastPromiseID}`;
    } else {
      lastExportID += 1;
      slot = `o+${lastExportID}`;
    }
    return slot;
  };
  const makeValueForSlot = (slot, iface) => {
    let val;
    const { promise, settler } = makeRemoteKit(slot);
    if (slot[0] === "o" || slot[0] === "t") {
      val = Remotable(iface, void 0, settler.resolveWithPresence());
    } else if (slot[0] === "p") {
      val = promise;
    } else {
      Fail12`Unknown slot type ${slot}`;
    }
    return { val, settler };
  };
  return {
    makeSlotForValue,
    makeValueForSlot,
    hasImport: (slot) => slotToImported.has(slot),
    getImport: (slot) => slotToImported.get(slot),
    markAsImported: (slot, val) => slotToImported.set(slot, val),
    hasExport: (slot) => slotToExported.has(slot),
    getExport: (slot) => slotToExported.get(slot),
    markAsExported: (slot, val) => slotToExported.set(slot, val),
    deleteExport: (slot) => slotToExported.delete(slot),
    didDisconnect: () => slotToImported.clearWithoutFinalizing()
  };
};
var makeCapTP = (ourId, rawSend, bootstrapObj = void 0, opts = {}) => {
  const sendStats = {};
  const recvStats = {};
  const gcStats = {
    DROPPED: 0
  };
  const getStats = () => harden_default({
    send: { ...sendStats },
    recv: { ...recvStats },
    gc: { ...gcStats }
  });
  const {
    onReject = (err) => console.error("CapTP", ourId, "exception:", err),
    epoch = 0,
    exportHook,
    importHook,
    trapGuest,
    trapHost,
    gcImports = false,
    makeCapTPImportExportTables = makeDefaultCapTPImportExportTables
  } = opts;
  !(trapHost && trapGuest) || Fail12`CapTP ${ourId} can only be one of either trapGuest or trapHost`;
  const disconnectReason = (id) => Error(`${JSON.stringify(id)} connection closed`);
  const trapIteratorResultP = /* @__PURE__ */ new Map();
  const trapIterator = /* @__PURE__ */ new Map();
  let unplug = false;
  const quietReject = (reason = void 0, returnIt = true) => {
    if ((unplug === false || reason !== unplug) && reason !== void 0) {
      onReject(reason);
    }
    if (!returnIt) {
      return Promise.resolve();
    }
    const p = Promise.reject(reason);
    p.catch(sink);
    return p;
  };
  const makeRefCounter = (specimenToRefCount, predicate) => {
    const seen = /* @__PURE__ */ new Set();
    return harden_default({
      /**
       * @param {T} specimen
       * @returns {T}
       */
      add(specimen) {
        if (predicate(specimen)) {
          seen.add(specimen);
        }
        return specimen;
      },
      commit() {
        for (const specimen of seen.keys()) {
          const numRefs = specimenToRefCount.get(specimen) || 0;
          specimenToRefCount.set(specimen, numRefs + 1);
        }
        seen.clear();
      },
      abort() {
        seen.clear();
      }
    });
  };
  const slotToNumRefs = /* @__PURE__ */ new Map();
  const recvSlot = makeRefCounter(
    slotToNumRefs,
    (slot) => typeof slot === "string" && slot[1] === "-"
  );
  const sendSlot = makeRefCounter(
    slotToNumRefs,
    (slot) => typeof slot === "string" && slot[1] === "+"
  );
  const send = (obj) => {
    sendStats[obj.type] = (sendStats[obj.type] || 0) + 1;
    for (const prop of WELL_KNOWN_SLOT_PROPERTIES) {
      sendSlot.add(obj[prop]);
    }
    sendSlot.commit();
    if (unplug !== false) {
      return;
    }
    Promise.resolve(rawSend(obj)).catch(abort);
  };
  const { serialize: serialize2, unserialize: unserialize2 } = makeMarshal(
    // eslint-disable-next-line no-use-before-define
    convertValToSlot,
    // eslint-disable-next-line no-use-before-define
    convertSlotToVal,
    {
      marshalName: `captp:${ourId}`,
      // TODO Temporary hack.
      // See https://github.com/Agoric/agoric-sdk/issues/2780
      errorIdNum: 2e4,
      // TODO: fix captp to be compatible with smallcaps
      serializeBodyFormat: "capdata"
    }
  );
  const valToSlot = /* @__PURE__ */ new WeakMap();
  const exportedTrapHandlers = /* @__PURE__ */ new WeakSet();
  let lastQuestionID = 0;
  let lastTrapID = 0;
  const settlers = /* @__PURE__ */ new Map();
  const answers = /* @__PURE__ */ new Map();
  const makeRemoteKit = (target) => {
    const handler2 = {
      get(_o, prop) {
        if (unplug !== false) {
          return quietReject(unplug);
        }
        const [questionID, promise2] = makeQuestion();
        send({
          type: "CTP_CALL",
          epoch,
          questionID,
          target,
          method: serialize2(harden_default([prop]))
        });
        return promise2;
      },
      applyFunction(_o, args) {
        if (unplug !== false) {
          return quietReject(unplug);
        }
        const [questionID, promise2] = makeQuestion();
        send({
          type: "CTP_CALL",
          epoch,
          questionID,
          target,
          // @ts-expect-error Type 'unknown' is not assignable to type 'Passable<PassableCap, Error>'.
          method: serialize2(harden_default([null, args]))
        });
        return promise2;
      },
      applyMethod(_o, prop, args) {
        if (unplug !== false) {
          return quietReject(unplug);
        }
        const [questionID, promise2] = makeQuestion();
        send({
          type: "CTP_CALL",
          epoch,
          questionID,
          target,
          // @ts-expect-error Type 'unknown' is not assignable to type 'Passable<PassableCap, Error>'.
          method: serialize2(harden_default([prop, args]))
        });
        return promise2;
      }
    };
    let settler;
    const executor = (resolve, reject, resolveWithPresence) => {
      const s = Far("settler", {
        resolve,
        reject,
        resolveWithPresence: () => resolveWithPresence(handler2)
      });
      settler = s;
    };
    const promise = new hp(executor, handler2);
    assert(settler);
    promise.catch((e) => quietReject(e, false));
    return harden_default({ promise, settler });
  };
  const releaseSlot = (slotID) => {
    const decRefs = slotToNumRefs.get(slotID) || 0;
    slotToNumRefs.delete(slotID);
    send({ type: "CTP_DROP", slotID, decRefs, epoch });
  };
  const importExportTables = makeCapTPImportExportTables({
    gcImports,
    releaseSlot,
    // eslint-disable-next-line no-use-before-define
    makeRemoteKit
  });
  function convertValToSlot(val) {
    if (!valToSlot.has(val)) {
      let slot2;
      if (exportedTrapHandlers.has(val)) {
        lastTrapID += 1;
        slot2 = `t+${lastTrapID}`;
      } else {
        slot2 = importExportTables.makeSlotForValue(val);
      }
      if (exportHook) {
        exportHook(val, slot2);
      }
      if (isPromise(val)) {
        const promiseID = reverseSlot(slot2);
        const resolved = (result) => send({
          type: "CTP_RESOLVE",
          promiseID,
          res: serialize2(harden_default(result))
        });
        const rejected = (reason) => send({
          type: "CTP_RESOLVE",
          promiseID,
          rej: serialize2(harden_default(reason))
        });
        E.when(
          val,
          resolved,
          rejected
          // Propagate internal errors as rejections.
        ).catch(rejected);
      }
      valToSlot.set(val, slot2);
      importExportTables.markAsExported(slot2, val);
    }
    const slot = valToSlot.get(val);
    assert.typeof(slot, "string");
    sendSlot.add(slot);
    return slot;
  }
  const IS_REMOTE_PUMPKIN = harden_default({});
  const assertValIsLocal = (val) => {
    const slot = valToSlot.get(val);
    if (slot && slot[1] === "-") {
      throw IS_REMOTE_PUMPKIN;
    }
  };
  const { serialize: assertOnlyLocal } = makeMarshal(assertValIsLocal);
  const isOnlyLocal = (specimen) => {
    try {
      assertOnlyLocal(harden_default(specimen));
      return true;
    } catch (e) {
      if (e === IS_REMOTE_PUMPKIN) {
        return false;
      }
      throw e;
    }
  };
  const makeQuestion = () => {
    lastQuestionID += 1;
    const slotID = `q-${lastQuestionID}`;
    const { promise, settler } = makeRemoteKit(slotID);
    settlers.set(slotID, settler);
    valToSlot.set(promise, slotID);
    importExportTables.markAsImported(slotID, promise);
    return [sendSlot.add(slotID), promise];
  };
  function convertSlotToVal(theirSlot, iface = void 0) {
    const slot = reverseSlot(theirSlot);
    if (slot[1] === "+") {
      importExportTables.hasExport(slot) || Fail12`Unknown export ${slot}`;
      return importExportTables.getExport(slot);
    }
    if (!importExportTables.hasImport(slot)) {
      if (iface === void 0) {
        iface = `Alleged: Presence ${ourId} ${slot}`;
      }
      const { val, settler } = importExportTables.makeValueForSlot(slot, iface);
      if (importHook) {
        importHook(val, slot);
      }
      if (slot[0] === "p") {
        settlers.set(slot, settler);
      }
      importExportTables.markAsImported(slot, val);
      valToSlot.set(val, slot);
    }
    recvSlot.add(slot);
    return importExportTables.getImport(slot);
  }
  const handler = {
    // Remote is asking for bootstrap object
    CTP_BOOTSTRAP(obj) {
      const { questionID } = obj;
      const bootstrap = typeof bootstrapObj === "function" ? bootstrapObj(obj) : bootstrapObj;
      E.when(bootstrap, (bs) => {
        answers.set(questionID, bs);
        send({
          type: "CTP_RETURN",
          epoch,
          answerID: questionID,
          result: serialize2(bs)
        });
      });
    },
    CTP_DROP(obj) {
      const { slotID, decRefs = 0 } = obj;
      slotID[1] === "-" || Fail12`Cannot drop non-exported ${slotID}`;
      const slot = reverseSlot(slotID);
      const numRefs = slotToNumRefs.get(slot) || 0;
      const toDecr = Number(decRefs);
      if (numRefs > toDecr) {
        slotToNumRefs.set(slot, numRefs - toDecr);
      } else {
        gcStats.DROPPED += 1;
        slotToNumRefs.delete(slot);
        importExportTables.deleteExport(slot);
        answers.delete(slot);
      }
    },
    // Remote is invoking a method or retrieving a property.
    CTP_CALL(obj) {
      const { questionID, target, trap } = obj;
      const [prop, args] = unserialize2(obj.method);
      let val;
      if (answers.has(target)) {
        val = answers.get(target);
      } else {
        val = unserialize2({
          body: JSON.stringify({
            [QCLASS]: "slot",
            index: 0
          }),
          slots: [target]
        });
      }
      let processResult = (isReject, value) => {
        let serial;
        try {
          serial = serialize2(harden_default(value));
        } catch (error) {
          isReject = true;
          serial = serialize2(harden_default(
            /** @type {any} */
            error
          ));
        }
        send({
          type: "CTP_RETURN",
          epoch,
          answerID: questionID,
          [isReject ? "exception" : "result"]: serial
        });
      };
      if (trap) {
        exportedTrapHandlers.has(val) || Fail12`Refused Trap(${val}) because target was not registered with makeTrapHandler`;
        assert.typeof(
          trapHost,
          "function",
          X4`CapTP cannot answer Trap(${val}) without a trapHost function`
        );
        const resultPK = makePromiseKit();
        trapIteratorResultP.set(questionID, resultPK.promise);
        processResult = (isReject, value) => {
          const serialized = serialize2(harden_default(value));
          const ait = trapHost([isReject, serialized]);
          if (!ait) {
            resultPK.resolve({ done: true });
            return;
          }
          trapIterator.set(questionID, ait);
          resultPK.resolve({ done: false });
        };
      }
      let hp2;
      if (!args) {
        hp2 = hp.get(val, prop);
      } else if (prop === null) {
        hp2 = hp.applyFunction(val, args);
      } else {
        hp2 = hp.applyMethod(val, prop, args);
      }
      answers.set(questionID, hp2);
      hp2.then(
        (fulfilment) => processResult(false, fulfilment),
        (reason) => processResult(true, reason)
      ).catch((reason) => processResult(true, reason));
    },
    // Have the host serve more of the reply.
    CTP_TRAP_ITERATE: (obj) => {
      trapHost || Fail12`CTP_TRAP_ITERATE is impossible without a trapHost`;
      const { questionID, serialized } = obj;
      const resultP = trapIteratorResultP.get(questionID);
      resultP || Fail12`CTP_TRAP_ITERATE did not expect ${questionID}`;
      const [method, args] = unserialize2(serialized);
      const getNextResultP = async () => {
        const result = await resultP;
        const cleanup = () => {
          trapIterator.delete(questionID);
          trapIteratorResultP.delete(questionID);
          return harden_default({ done: true });
        };
        try {
          if (!result || result.done) {
            return cleanup();
          }
          const ait = trapIterator.get(questionID);
          if (!ait) {
            return cleanup();
          }
          return await ait[method](...args);
        } catch (e) {
          cleanup();
          if (!e) {
            Fail12`trapGuest expected trapHost AsyncIterator(${questionID}) to be done, but it wasn't`;
          }
          annotateError2(
            /** @type {Error} */
            e,
            X4`trapHost AsyncIterator(${questionID}) threw`
          );
          throw e;
        }
      };
      const nextResultP = getNextResultP();
      trapIteratorResultP.set(questionID, nextResultP);
      return nextResultP.then(sink);
    },
    // Answer to one of our questions.
    CTP_RETURN(obj) {
      const { result, exception, answerID } = obj;
      const settler = settlers.get(answerID);
      if (!settler) {
        throw Error(
          `Got an answer to a question we have not asked. (answerID = ${answerID} )`
        );
      }
      settlers.delete(answerID);
      if ("exception" in obj) {
        settler.reject(unserialize2(exception));
      } else {
        settler.resolve(unserialize2(result));
      }
    },
    // Resolution to an imported promise
    CTP_RESOLVE(obj) {
      const { promiseID, res, rej } = obj;
      const settler = settlers.get(promiseID);
      if (!settler) {
        throw Error(
          `Got a resolvement of a promise we have not imported. (promiseID = ${promiseID} )`
        );
      }
      settlers.delete(promiseID);
      if ("rej" in obj) {
        settler.reject(unserialize2(rej));
      } else {
        settler.resolve(unserialize2(res));
      }
    },
    // The other side has signaled something has gone wrong.
    // Pull the plug!
    CTP_DISCONNECT(obj) {
      const { reason = disconnectReason(ourId) } = obj;
      if (unplug === false) {
        quietReject(obj.reason, false);
        unplug = reason;
        Promise.resolve(rawSend(obj)).catch(sink);
      }
      importExportTables.didDisconnect();
      for (const settler of settlers.values()) {
        settler.reject(reason);
      }
    }
  };
  const getBootstrap = async () => {
    if (unplug !== false) {
      return quietReject(unplug);
    }
    const [questionID, promise] = makeQuestion();
    send({
      type: "CTP_BOOTSTRAP",
      epoch,
      questionID
    });
    return harden_default(promise);
  };
  harden_default(handler);
  const validTypes = new Set(Object.keys(handler));
  for (const t of validTypes.keys()) {
    sendStats[t] = 0;
    recvStats[t] = 0;
  }
  const dispatch = (obj) => {
    try {
      validTypes.has(obj.type) || Fail12`unknown message type ${obj.type}`;
      recvStats[obj.type] += 1;
      if (unplug !== false) {
        return false;
      }
      const fn2 = handler[obj.type];
      if (!fn2) {
        return false;
      }
      for (const prop of WELL_KNOWN_SLOT_PROPERTIES) {
        recvSlot.add(obj[prop]);
      }
      fn2(obj);
      recvSlot.commit();
      return true;
    } catch (e) {
      recvSlot.abort();
      quietReject(e, false);
      return false;
    }
  };
  const abort = (reason) => {
    dispatch({ type: "CTP_DISCONNECT", epoch, reason });
  };
  const makeTrapHandler = (name, obj) => {
    const far = Far(name, obj);
    exportedTrapHandlers.add(far);
    return far;
  };
  const rets = {
    abort,
    dispatch,
    getBootstrap,
    getStats,
    isOnlyLocal,
    serialize: serialize2,
    unserialize: unserialize2,
    makeTrapHandler,
    Trap: (
      /** @type {import('./ts-types.js').Trap | undefined} */
      void 0
    ),
    makeRemoteKit
  };
  if (trapGuest) {
    assert.typeof(trapGuest, "function", X4`opts.trapGuest must be a function`);
    const makeTrapImpl = (implMethod) => (val, ...implArgs) => {
      Promise.resolve(val) !== val || Fail12`Trap(${val}) target cannot be a promise`;
      const slot = valToSlot.get(val);
      if (!(slot && slot[1] === "-")) {
        Fail12`Trap(${val}) target was not imported`;
      }
      slot[0] === "t" || Fail12`Trap(${val}) imported target was not created with makeTrapHandler`;
      lastQuestionID += 1;
      const questionID = `q-${lastQuestionID}`;
      let method;
      switch (implMethod) {
        case "get": {
          const [prop] = implArgs;
          method = serialize2(harden_default([prop]));
          break;
        }
        case "applyFunction": {
          const [args] = implArgs;
          method = serialize2(harden_default([null, args]));
          break;
        }
        case "applyMethod": {
          const [prop, args] = implArgs;
          method = serialize2(harden_default([prop, args]));
          break;
        }
        default: {
          Fail12`Internal error; unrecognized implMethod ${implMethod}`;
        }
      }
      const [isException, serialized] = trapGuest({
        trapMethod: implMethod,
        // @ts-expect-error TypeScript confused by `Fail` too?
        slot,
        trapArgs: implArgs,
        startTrap: () => {
          send({
            type: "CTP_CALL",
            epoch,
            trap: true,
            // This is the magic marker.
            questionID,
            target: slot,
            method
          });
          const makeIteratorMethod = (iteratorMethod, done) => (...args) => {
            send({
              type: "CTP_TRAP_ITERATE",
              epoch,
              questionID,
              serialized: serialize2(harden_default([iteratorMethod, args]))
            });
            return harden_default({ done, value: void 0 });
          };
          return harden_default({
            next: makeIteratorMethod("next", false),
            return: makeIteratorMethod("return", true),
            throw: makeIteratorMethod("throw", true)
          });
        }
      });
      const value = unserialize2(serialized);
      !isThenable(value) || Fail12`Trap(${val}) reply cannot be a Thenable; have ${value}`;
      if (isException) {
        throw value;
      }
      return value;
    };
    const trapImpl = {
      applyFunction: makeTrapImpl("applyFunction"),
      applyMethod: makeTrapImpl("applyMethod"),
      get: makeTrapImpl("get")
    };
    harden_default(trapImpl);
    rets.Trap = makeTrap(trapImpl);
  }
  return harden_default(rets);
};

// node_modules/@endo/captp/src/atomics.js
var MIN_DATA_BUFFER_LENGTH = 1;
var TRANSFER_OVERHEAD_LENGTH = BigUint64Array.BYTES_PER_ELEMENT + Int32Array.BYTES_PER_ELEMENT;
var MIN_TRANSFER_BUFFER_LENGTH = MIN_DATA_BUFFER_LENGTH + TRANSFER_OVERHEAD_LENGTH;

// node_modules/@trystero-p2p/core/dist/primitives.mjs
var encoder = /* @__PURE__ */ new TextEncoder();
var decoder = /* @__PURE__ */ new TextDecoder();
var libName = "Trystero";
var libId = "trystero";
var domainTag = (name, version) => `${libId}:${name}:v${version}`;
var socketInitialFailureSymbol = /* @__PURE__ */ Symbol.for(`${libId}.socketInitialFailure`);
var pluginSlotSymbol = /* @__PURE__ */ Symbol.for(`${libId}.slot`);
var mkErr = (msg) => /* @__PURE__ */ new Error(`${libName}: ${msg}`);
var unreachable = (x) => {
  throw mkErr(x);
};
var toJson = JSON.stringify;
var fromJson = (s) => {
  try {
    return JSON.parse(s);
  } catch {
    throw mkErr(`failed to parse JSON (${s.length} bytes)`);
  }
};
var encodeBytes = (txt) => encoder.encode(txt);
var encodeBytesInto = (txt, dest) => encoder.encodeInto(txt, dest);
var utf8ByteLength = (txt) => {
  let bytes = 0;
  for (let i = 0; i < txt.length; i++) {
    const code = txt.charCodeAt(i);
    if (code < 128) bytes += 1;
    else if (code < 2048) bytes += 2;
    else if (code >= 55296 && code <= 56319 && i + 1 < txt.length && (txt.charCodeAt(i + 1) & 64512) === 56320) {
      bytes += 4;
      i++;
    } else bytes += 3;
  }
  return bytes;
};
var decodeBytes = (buf) => decoder.decode(buf);
var b64UrlEncodeOpts = {
  alphabet: "base64url",
  omitPadding: true
};
var b64UrlDecodeOpts = { alphabet: "base64url" };
var nativeToBase64 = Uint8Array.prototype.toBase64;
var nativeFromBase64 = Uint8Array.fromBase64;
var toBase64Url = typeof nativeToBase64 === "function" ? (bytes) => nativeToBase64.call(bytes, b64UrlEncodeOpts) : (bytes) => {
  let bin = "";
  for (let i = 0; i < bytes.byteLength; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
};
var fromBase64Url = typeof nativeFromBase64 === "function" ? (b64url) => nativeFromBase64(b64url, b64UrlDecodeOpts) : (b64url) => {
  const padded = b64url.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(padded + "=".repeat((4 - padded.length % 4) % 4));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
};
var base62Alphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
var base64UrlRe = /^[A-Za-z0-9_-]+$/;
var bytesToBigInt = (bytes) => {
  let res = 0n;
  for (const b2 of bytes) res = res << 8n | BigInt(b2);
  return res;
};
var bytesMatch = (a, b2) => {
  if (a.byteLength !== b2.byteLength) return false;
  for (let i = 0; i < a.byteLength; i++) if (a[i] !== b2[i]) return false;
  return true;
};
var hash32 = (str) => {
  const bytes = encodeBytes(str);
  let h = 2166136261;
  for (let i = 0; i < bytes.byteLength; i++) h = Math.imul(h ^ bytes[i], 16777619);
  h ^= h >>> 16;
  h = Math.imul(h, 2246822507);
  h ^= h >>> 13;
  h = Math.imul(h, 3266489909);
  return (h ^ h >>> 16) >>> 0;
};
var createBoundedCache = (maxSize = 4096) => {
  const map = /* @__PURE__ */ new Map();
  return {
    get size() {
      return map.size;
    },
    get: (key) => {
      if (!map.has(key)) return;
      const value = map.get(key);
      map.delete(key);
      map.set(key, value);
      return value;
    },
    has: (key) => map.has(key),
    set: (key, value) => {
      if (map.has(key)) map.delete(key);
      else if (map.size >= maxSize) {
        const oldest = map.keys().next().value;
        if (oldest !== void 0) map.delete(oldest);
      }
      map.set(key, value);
    },
    delete: (key) => map.delete(key),
    clear: () => map.clear(),
    keys: () => [...map.keys()],
    entries: () => [...map.entries()]
  };
};

// node_modules/@trystero-p2p/core/dist/emitter.mjs
var noOp = () => {
};
var logHandlerErr = (kind, err) => console.error(`${libName} ${kind} error:`, err);
var createEventEmitter = (kind, onActiveChange) => {
  const subs = /* @__PURE__ */ new Set();
  let clearEpoch = 0;
  const invoke = (handler, args) => {
    try {
      const res = handler(...args);
      if (res && typeof res.then === "function") Promise.resolve(res).catch((err) => logHandlerErr(kind, err));
    } catch (err) {
      logHandlerErr(kind, err);
    }
  };
  return [
    (handler, options, getReplayItems) => {
      if (typeof handler !== "function") throw mkErr(`${kind.endsWith("handler") ? kind : `${kind} handler`} must be a function`);
      const signal = options?.signal;
      if (signal?.aborted) return noOp;
      const once = Boolean(options?.once);
      const abortCleanup = signal ? new AbortController() : null;
      let state;
      const unsub = () => {
        switch (state.phase) {
          case "closed":
            return;
          case "replaying": {
            const cleanup = state.abortCleanup;
            state = { phase: "closed" };
            cleanup?.abort();
            return;
          }
          case "live": {
            const { entry: liveEntry, abortCleanup: cleanup } = state;
            state = { phase: "closed" };
            cleanup?.abort();
            if (subs.delete(liveEntry) && subs.size === 0) onActiveChange?.(false);
            return;
          }
          default:
            unreachable(state);
        }
      };
      const entry = [(...args) => {
        if (state.phase !== "live") return;
        if (once) unsub();
        invoke(handler, args);
      }, unsub];
      const activateAfterReplay = () => {
        switch (state.phase) {
          case "replaying": {
            if (state.epoch !== clearEpoch) {
              unsub();
              return;
            }
            const wasEmpty = subs.size === 0;
            state = {
              phase: "live",
              entry,
              abortCleanup: state.abortCleanup
            };
            subs.add(entry);
            if (wasEmpty) onActiveChange?.(true);
            return;
          }
          case "live":
          case "closed":
            return;
          default:
            unreachable(state);
        }
      };
      state = {
        phase: "replaying",
        epoch: clearEpoch,
        abortCleanup
      };
      if (abortCleanup && signal) signal.addEventListener("abort", unsub, {
        once: true,
        signal: abortCleanup.signal
      });
      if (options?.replay && getReplayItems) {
        const currentPhase = () => state;
        for (const item of getReplayItems()) {
          const cur = currentPhase();
          if (cur.phase !== "replaying" || cur.epoch !== clearEpoch) {
            unsub();
            break;
          }
          if (once) unsub();
          invoke(handler, item);
        }
      }
      activateAfterReplay();
      return unsub;
    },
    (...args) => {
      for (const sub of Array.from(subs)) sub[0](...args);
    },
    () => {
      clearEpoch++;
      for (const sub of Array.from(subs)) sub[1]();
    },
    () => subs.size > 0
  ];
};
var initSingleHandler = (name, onChange) => {
  let current = null;
  return [
    (handler, options) => {
      if (typeof handler !== "function") throw mkErr(`${name} handler must be a function`);
      const signal = options?.signal;
      if (signal?.aborted) return noOp;
      if (current) throw mkErr(`${name} handler already registered; unsubscribe first`);
      const once = Boolean(options?.once);
      const abortCleanup = signal ? new AbortController() : null;
      let active = true;
      const unsub = () => {
        if (!active) return;
        active = false;
        abortCleanup?.abort();
        if (current?.[1] === unsub) {
          current = null;
          onChange?.(null);
        }
      };
      const call = ((...args) => {
        if (!active) return;
        if (once) unsub();
        return handler(...args);
      });
      current = [call, unsub];
      if (abortCleanup && signal) signal.addEventListener("abort", unsub, {
        once: true,
        signal: abortCleanup.signal
      });
      onChange?.(call);
      return unsub;
    },
    () => current?.[0] ?? null,
    () => current?.[1]()
  ];
};

// node_modules/@trystero-p2p/core/dist/utils.mjs
var lockMethods = (target, methodNames) => {
  for (const name of methodNames) {
    const fn2 = target[name];
    Object.defineProperty(target, name, {
      get: () => fn2,
      set: () => {
        throw new TypeError(`${libName}: ${name} is a method; call ${name}(handler), which returns an unsubscribe function`);
      },
      enumerable: true,
      configurable: true
    });
  }
  return target;
};
var authMetaKey = `__${libId}Auth`;
var cmpStr = (a, b2) => a < b2 ? -1 : a > b2 ? 1 : 0;
var warn = (msg) => console.warn(`${libName}: ${msg}`);
var warnNoPeer = (id) => warn(`no peer with id ${id} found`);
var warnEphemeralAdmin = () => warn("roles({selfAsAdmin: true}) with an ephemeral identity orphans the room on close; use identity: 'local' or an imported UserIdentity");
var logErr = (kind, err) => console.error(`${libName} ${kind} error:`, err);
var logActionHandlerErr = (err) => logErr("action handler", err);
var peerDisconnectedMsg = "peer disconnected";
var peerDisconnectedErr = /* @__PURE__ */ mkErr(peerDisconnectedMsg);
var peerBannedMsg = "peer banned";
var peerBannedErr = /* @__PURE__ */ mkErr(peerBannedMsg);
var mkBannedErr = (reason, peerId) => ({
  code: "banned",
  message: reason ? `${peerBannedMsg}: ${reason}` : peerBannedMsg,
  ...reason !== void 0 ? { reason } : {},
  ...peerId ? { peerId } : {}
});
var peerLeftRoomErr = /* @__PURE__ */ mkErr("peer left room");
var roomLeftErr = /* @__PURE__ */ mkErr("room left");
var roomFullMsg = "room full";
var roomFullErr = /* @__PURE__ */ mkErr(roomFullMsg);
var operationAbortedMsg = "operation aborted";
var insufficientAuthPrefix = "insufficient authority";
var invalidP256KeyErr = /* @__PURE__ */ mkErr("invalid ECDSA P-256 public key");
var posSafeIntErr = (name) => mkErr(`${name} must be a positive safe integer`);
var requiresRolesErr = (feature) => mkErr(`${feature} requires roles() in joinRoom config`);
var selfCertRoomRolesErr = /* @__PURE__ */ requiresRolesErr("self-certifying room ID");
var actionRedefinedErr = (type) => mkErr(`action type "${type}" cannot be redefined`);
var invalidActionMsg = (what) => `invalid action ${what}`;
var noActivePeerMsg = (id) => `no active peer with id ${id}`;
var requiredErr = (field) => mkErr(`${field} is required`);
var { floor } = Math;
var alloc = (n, f) => Array(n).fill(void 0).map(f);
var base62UnbiasedLimit = 248;
var genId = (n) => {
  if (n <= 0) return "";
  const buf = new Uint8Array(Math.ceil(n * 1.15) + 4);
  let out = "";
  while (out.length < n) {
    crypto.getRandomValues(buf);
    for (let i = 0; i < buf.byteLength && out.length < n; i++) {
      const b2 = buf[i];
      if (b2 < base62UnbiasedLimit) out += base62Alphabet[b2 % 62];
    }
  }
  return out;
};
var all2 = /* @__PURE__ */ Promise.all.bind(Promise);
var isBrowser = typeof window !== "undefined";
var entries9 = Object.entries;
var fromEntries8 = Object.fromEntries;
var keys2 = Object.keys;
var values4 = Object.values;
var noOp2 = () => {
};
var candidateType = "candidate";
var resetTimer = (timer) => {
  if (timer !== null && timer !== void 0) clearTimeout(timer);
  return null;
};
var unrefTimer = (t) => {
  t?.unref?.();
};
var toErrorMessage = (reason, fallback) => {
  if (reason instanceof Error && reason.message) return reason.message;
  if (typeof reason === "string" && reason) return reason;
  return toJson(reason ?? fallback);
};
var toError = (reason, fallback) => reason instanceof Error ? reason : mkErr(toErrorMessage(reason, fallback));
var topicPath = (...parts) => toJson(parts);
var shuffle = (xs, seed) => {
  const a = [...xs];
  let state = (Math.trunc(seed) || 1) >>> 0;
  const rand = () => {
    state = state + 1831565813 >>> 0;
    let t = Math.imul(state ^ state >>> 15, 1 | state);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  let i = a.length;
  while (i) {
    const j = floor(rand() * i--);
    const tmp = a[i];
    a[i] = a[j];
    a[j] = tmp;
  }
  return a;
};
var strToNum = (str, limit = Number.MAX_SAFE_INTEGER) => hash32(str) % limit;
var protocolViolations = /* @__PURE__ */ new WeakSet();
var markProtocolViolation = (err) => {
  protocolViolations.add(err);
  return err;
};
var mkViolationErr = (msg) => markProtocolViolation(mkErr(msg));
var userIdRegex = /* @__PURE__ */ new RegExp(`^[0-9A-Za-z]{${22}}$`);
var selfCertifyingRoomRegex = /* @__PURE__ */ new RegExp(`^(.+)~([0-9A-Za-z]{${22}})$`);
var splitSelfCertRoom = (roomId) => {
  const match = selfCertifyingRoomRegex.exec(roomId);
  return match?.[1] && match[2] ? [match[1], match[2]] : [roomId, null];
};
var formatSelfCertifyingRoomId = (base, userId) => `${splitSelfCertRoom(base)[0]}~${userId}`;
var toPayloadSource = (data) => {
  if (typeof Blob !== "undefined" && data instanceof Blob) return [2, data];
  if (data instanceof ArrayBuffer || ArrayBuffer.isView(data)) return [2, data instanceof ArrayBuffer ? new Uint8Array(data) : new Uint8Array(data.buffer, data.byteOffset, data.byteLength)];
  const isText = typeof data === "string";
  return [isText ? 0 : 1, encodeBytes(isText ? data : toJson(data))];
};
var hasIceUrl = (servers, pattern) => servers.some(({ urls }) => [urls].flat().some((url) => pattern.test(url)));
var isObj = (v) => Boolean(v && typeof v === "object" && !Array.isArray(v));
var isStr = (v) => typeof v === "string" && v.length > 0;
var isPosSafeInt = (n) => typeof n === "number" && Number.isSafeInteger(n) && n > 0;
var isValidSig = (s) => typeof s === "string" && s.length >= 64 && s.length <= 128;
var validateRoleCertificateShape = (c) => isObj(c) && c["v"] === 1 && isStr(c["certId"]) && isStr(c["issuerPubKey"]) && isStr(c["subUserId"]) && isStr(c["appId"]) && isStr(c["roomId"]) && Array.isArray(c["roles"]) && c["roles"].length > 0 && c["roles"].every(isStr) && isPosSafeInt(c["seq"]) && isPosSafeInt(c["iat"]) && isValidSig(c["sig"]);
var createWindowCounter = (maxEntries, limit, windowMs = 3e4) => {
  const map = createBoundedCache(maxEntries);
  return [
    (id) => {
      const now2 = Date.now();
      let cur = map.get(id);
      if (!cur || now2 - cur[1] > windowMs) {
        cur = [0, now2];
        map.set(id, cur);
      }
      return ++cur[0] >= limit;
    },
    (id) => {
      map.delete(id);
    },
    (id) => {
      const cur = map.get(id);
      return Boolean(cur && Date.now() - cur[1] <= windowMs && cur[0] >= limit);
    }
  ];
};

// node_modules/@trystero-p2p/core/dist/anti-entropy.mjs
var defaultFanout = 2;
var defaultPullTimeoutMs = 1500;
var defaultPeriodicIntervalMs = 15e3;
var defaultMaxPages = 32;
var timeoutCooldownMs = 1e4;
var isValidSyncCursor = (c) => c === void 0 || typeof c === "string" && c.length <= 512;
var hashWithSeed = (value, seed) => {
  let h = (2166136261 ^ seed) >>> 0;
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h;
};
var occupiesFanoutSlot = (state) => state.phase === "in-flight" || state.phase === "completed";
var createAntiEntropySync = ({ fanout = defaultFanout, pullTimeoutMs = defaultPullTimeoutMs, periodicIntervalMs = defaultPeriodicIntervalMs, maxPages = defaultMaxPages, canSync = () => true, getDirectPeers, isPeerSendable, sendPull }) => {
  const seed = crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(1))[0];
  const peerStates = /* @__PURE__ */ new Map();
  let schedulerPhase = "active";
  let periodicCursor = 0;
  const countCompleted = () => {
    let count = 0;
    for (const state of peerStates.values()) if (state.phase === "completed") count++;
    return count;
  };
  const countActiveOrCompleted = () => {
    let count = 0;
    for (const state of peerStates.values()) if (occupiesFanoutSlot(state)) count++;
    return count;
  };
  const hasInFlight = () => {
    for (const state of peerStates.values()) if (state.phase === "in-flight") return true;
    return false;
  };
  const clearPeerState = (peerId) => {
    const cur = peerStates.get(peerId);
    if (!cur) return;
    switch (cur.phase) {
      case "in-flight":
        resetTimer(cur.timer);
        peerStates.delete(peerId);
        return;
      case "completed":
      case "cooldown":
        peerStates.delete(peerId);
        return;
      default:
        unreachable(cur);
    }
  };
  const isCoolingDown = (peerId, now2) => {
    const cur = peerStates.get(peerId);
    if (cur?.phase !== "cooldown") return false;
    if (now2 >= cur.until) {
      peerStates.delete(peerId);
      return false;
    }
    return true;
  };
  const selectRankedPeers = (skipCooldown = true) => {
    const now2 = Date.now();
    return getDirectPeers().filter((id) => isPeerSendable(id) && (!skipCooldown || !isCoolingDown(id, now2))).map((id) => [id, hashWithSeed(id, seed)]).sort((a, b2) => a[1] - b2[1] || cmpStr(a[0], b2[0])).map(([id]) => id);
  };
  const transitionFailedPull = (peerId, pullId) => {
    const cur = peerStates.get(peerId);
    if (schedulerPhase === "closed" || cur?.phase !== "in-flight" || cur.pullId !== pullId) return;
    resetTimer(cur.timer);
    if (isPeerSendable(peerId)) peerStates.set(peerId, {
      phase: "cooldown",
      until: Date.now() + timeoutCooldownMs
    });
    else peerStates.delete(peerId);
    if (countCompleted() < fanout) fillFanout();
  };
  const makePullTimer = (peerId, pullId) => {
    const timer = setTimeout(() => transitionFailedPull(peerId, pullId), pullTimeoutMs);
    unrefTimer(timer);
    return timer;
  };
  const startPull = (peerId, cursor, pages = 0, preserveStaleDigest = false) => {
    if (schedulerPhase === "closed" || !canSync() || pages >= maxPages || !isPeerSendable(peerId)) {
      clearPeerState(peerId);
      return false;
    }
    const prev = peerStates.get(peerId);
    if (prev?.phase === "in-flight") resetTimer(prev.timer);
    const pullId = /* @__PURE__ */ Symbol();
    const timer = makePullTimer(peerId, pullId);
    peerStates.set(peerId, {
      phase: "in-flight",
      pullId,
      timer,
      pages: pages + 1,
      staleDigest: preserveStaleDigest
    });
    Promise.resolve().then(() => sendPull(peerId, cursor)).catch(() => transitionFailedPull(peerId, pullId));
    return true;
  };
  const fillFanout = () => {
    if (schedulerPhase === "closed" || !canSync()) return;
    let activeOrCompleted = countActiveOrCompleted();
    for (const candidate of selectRankedPeers()) {
      if (activeOrCompleted >= fanout) break;
      if (!peerStates.has(candidate) && startPull(candidate)) activeOrCompleted++;
    }
  };
  const pullPeer = (peerId, force = false) => {
    if (schedulerPhase === "closed" || !canSync()) return;
    const cur = peerStates.get(peerId);
    if (!cur) {
      startPull(peerId);
      return;
    }
    switch (cur.phase) {
      case "in-flight":
        if (force && !cur.staleDigest) peerStates.set(peerId, {
          ...cur,
          staleDigest: true
        });
        return;
      case "completed":
        if (force) startPull(peerId);
        return;
      case "cooldown":
        startPull(peerId);
        return;
      default:
        unreachable(cur);
    }
  };
  const onSyncPage = (fromPeerId, nextCursor) => {
    const cur = peerStates.get(fromPeerId);
    if (schedulerPhase === "closed" || cur?.phase !== "in-flight") return;
    if (nextCursor && cur.pages < maxPages) {
      startPull(fromPeerId, nextCursor, cur.pages, cur.staleDigest);
      return;
    }
    resetTimer(cur.timer);
    if (cur.staleDigest) {
      peerStates.delete(fromPeerId);
      startPull(fromPeerId);
      return;
    }
    peerStates.set(fromPeerId, { phase: "completed" });
  };
  const onPeerJoined = (peerId, forcePull = false) => {
    if (schedulerPhase === "closed") return;
    const cur = peerStates.get(peerId);
    if (cur?.phase === "in-flight") {
      if (!cur.staleDigest) peerStates.set(peerId, {
        ...cur,
        staleDigest: true
      });
    } else peerStates.delete(peerId);
    if (forcePull) pullPeer(peerId, true);
    fillFanout();
  };
  const onPeerDisconnected = (peerId) => {
    clearPeerState(peerId);
    if (schedulerPhase !== "closed" && countCompleted() < fanout) fillFanout();
  };
  const scheduleRepull = () => {
    if (schedulerPhase !== "active" || getDirectPeers().length === 0) return;
    schedulerPhase = "repull-queued";
    queueMicrotask(() => {
      if (schedulerPhase !== "repull-queued") return;
      schedulerPhase = "active";
      if (!canSync()) return;
      for (const [pid, state] of peerStates) switch (state.phase) {
        case "completed":
          peerStates.delete(pid);
          break;
        case "in-flight":
          if (!state.staleDigest) peerStates.set(pid, {
            ...state,
            staleDigest: true
          });
          break;
        case "cooldown":
          break;
        default:
          unreachable(state);
      }
      fillFanout();
    });
  };
  const periodicTimer = periodicIntervalMs > 0 ? setInterval(() => {
    if (schedulerPhase === "closed" || !canSync() || hasInFlight()) return;
    let ranked = selectRankedPeers();
    if (ranked.length === 0) ranked = selectRankedPeers(false);
    if (ranked.length === 0) return;
    const pick = ranked[periodicCursor++ % ranked.length];
    startPull(pick);
  }, periodicIntervalMs) : void 0;
  unrefTimer(periodicTimer);
  const destroy = () => {
    schedulerPhase = "closed";
    if (periodicTimer !== void 0) clearInterval(periodicTimer);
    for (const state of peerStates.values()) if (state.phase === "in-flight") resetTimer(state.timer);
    peerStates.clear();
  };
  return {
    pullPeer,
    onSyncPage,
    onPeerJoined,
    onPeerDisconnected,
    scheduleRepull,
    isPullInFlight: (peerId) => peerStates.get(peerId)?.phase === "in-flight",
    destroy
  };
};

// node_modules/@trystero-p2p/core/dist/crypto.mjs
var ecdsaKeyAlgo = {
  name: "ECDSA",
  namedCurve: "P-256"
};
var ecdsaSignAlgo = {
  name: "ECDSA",
  hash: "SHA-256"
};
var algo = "AES-GCM";
var gcmIvBytes = 12;
var hmacAlgo = "HMAC";
var pbkdf2Iterations = 6e5;
var emptyHkdfSalt = /* @__PURE__ */ new Uint8Array(32);
var roomAesInfo = /* @__PURE__ */ encodeBytes(domainTag("room-aes", 3));
var roomHmacInfo = /* @__PURE__ */ encodeBytes(domainTag("room-hmac", 3));
var topicHashCache = /* @__PURE__ */ createBoundedCache(4096);
var derivedRoomKeysCache = /* @__PURE__ */ createBoundedCache(64);
var p256N = 115792089210356248762697446949407573529996955224135760342422259061068512044369n;
var p256HalfN = p256N >> 1n;
var normalizeLowSP256Signature = (sig) => {
  if (sig.byteLength !== 64) return sig;
  const s = bytesToBigInt(sig.subarray(32, 64));
  if (s <= p256HalfN) return sig;
  const out = sig.slice();
  let lowS = p256N - s;
  for (let i = 63; i >= 32; i--) {
    out[i] = Number(lowS & 255n);
    lowS >>= 8n;
  }
  return out;
};
var isLowSP256Signature = (sig) => {
  if (sig.byteLength !== 64) return false;
  const r = bytesToBigInt(sig.subarray(0, 32));
  const s = bytesToBigInt(sig.subarray(32, 64));
  return r > 0n && r < p256N && s > 0n && s <= p256HalfN;
};
var sha256 = async (input) => new Uint8Array(await crypto.subtle.digest("SHA-256", typeof input === "string" ? encodeBytes(input) : input));
var ecdsaSign = async (privateKey, data) => normalizeLowSP256Signature(new Uint8Array(await crypto.subtle.sign(ecdsaSignAlgo, privateKey, data)));
var ecdsaVerify = (publicKey, sig, data) => crypto.subtle.verify(ecdsaSignAlgo, publicKey, sig, data);
var hashTopic = async (str) => {
  const cached = topicHashCache.get(str);
  if (cached !== void 0) return cached;
  const digest = toBase64Url(await sha256(str));
  topicHashCache.set(str, digest);
  return digest;
};
var derivePasswordRoomKeys = (secret, appId, roomId) => {
  const cacheKey = toJson([
    secret,
    appId,
    roomId
  ]);
  const existing = derivedRoomKeysCache.get(cacheKey);
  if (existing) return existing;
  const deriveP = (async () => {
    const [baseKey, salt] = await Promise.all([crypto.subtle.importKey("raw", encodeBytes(secret), "PBKDF2", false, ["deriveBits"]), sha256(toJson([
      domainTag("pbkdf2-master", 3),
      appId,
      roomId
    ]))]);
    const masterBits = new Uint8Array(await crypto.subtle.deriveBits({
      name: "PBKDF2",
      salt,
      iterations: pbkdf2Iterations,
      hash: "SHA-256"
    }, baseKey, 256));
    try {
      const hkdfKey = await crypto.subtle.importKey("raw", masterBits, "HKDF", false, ["deriveKey"]);
      const [aesKey, hmacKey] = await Promise.all([crypto.subtle.deriveKey({
        name: "HKDF",
        hash: "SHA-256",
        salt: emptyHkdfSalt,
        info: roomAesInfo
      }, hkdfKey, {
        name: algo,
        length: 256
      }, false, ["encrypt", "decrypt"]), crypto.subtle.deriveKey({
        name: "HKDF",
        hash: "SHA-256",
        salt: emptyHkdfSalt,
        info: roomHmacInfo
      }, hkdfKey, {
        name: hmacAlgo,
        hash: "SHA-256",
        length: 256
      }, false, ["sign", "verify"])]);
      return {
        aesKey,
        hmacKey
      };
    } finally {
      masterBits.fill(0);
    }
  })();
  deriveP.catch(() => {
    derivedRoomKeysCache.delete(cacheKey);
  });
  derivedRoomKeysCache.set(cacheKey, deriveP);
  return deriveP;
};
var genKey = async (secret, appId, roomId) => {
  if (!secret) {
    const aesRaw = await sha256(toJson([
      domainTag("room-aes", 3),
      appId,
      roomId
    ]));
    return crypto.subtle.importKey("raw", aesRaw, { name: algo }, false, ["encrypt", "decrypt"]);
  }
  return (await derivePasswordRoomKeys(secret, appId, roomId)).aesKey;
};
var gcmParams = (iv, aad) => aad === void 0 ? {
  name: algo,
  iv
} : {
  name: algo,
  iv,
  additionalData: encodeBytes(aad)
};
var encrypt = async (keyP, plaintext, aad) => {
  const iv = crypto.getRandomValues(new Uint8Array(gcmIvBytes));
  const ct = new Uint8Array(await crypto.subtle.encrypt(gcmParams(iv, aad), await keyP, encodeBytes(plaintext)));
  const packed = new Uint8Array(gcmIvBytes + ct.byteLength);
  packed.set(iv, 0);
  packed.set(ct, gcmIvBytes);
  return toBase64Url(packed);
};
var decrypt = async (keyP, raw, aad) => {
  if (typeof raw !== "string" || !base64UrlRe.test(raw)) throw mkErr("invalid ciphertext");
  const packed = fromBase64Url(raw);
  if (packed.byteLength < 28 || toBase64Url(packed) !== raw) throw mkErr("invalid ciphertext");
  return decodeBytes(await crypto.subtle.decrypt(gcmParams(packed.subarray(0, gcmIvBytes), aad), await keyP, packed.subarray(gcmIvBytes)));
};

// node_modules/@trystero-p2p/core/dist/identity-idb.mjs
var lockPrefix = `${libId}:user_identity:v1:`;
var idbDbName = `${libId}_identity_v1`;
var idbStoreName = "identities";
var idbErr = (op) => mkErr(`IndexedDB ${op} failed`);
var idbProbeBytes = /* @__PURE__ */ encodeBytes(domainTag("idb-key-probe", 1));
var buildUserIdentityFromIdbRecord = (rec) => ({
  userId: rec.userId,
  signPubJwk: rec.signPubJwk,
  sign: (payload) => ecdsaSign(rec.privateKey, payload)
});
var openIdentityDb = () => new Promise((resolve, reject) => {
  const req = indexedDB.open(idbDbName, 1);
  req.onupgradeneeded = () => {
    const db = req.result;
    if (!db.objectStoreNames.contains(idbStoreName)) db.createObjectStore(idbStoreName);
  };
  req.onsuccess = () => resolve(req.result);
  req.onerror = () => reject(req.error ?? idbErr("open"));
});
var idbGetRecord = (db, appId) => new Promise((resolve, reject) => {
  const req = db.transaction(idbStoreName, "readonly").objectStore(idbStoreName).get(appId);
  req.onsuccess = () => resolve(req.result);
  req.onerror = () => reject(req.error ?? idbErr("get"));
});
var idbWriteTx = (db, run, op) => new Promise((resolve, reject) => {
  const tx = db.transaction(idbStoreName, "readwrite");
  let state;
  const stageResult = (value) => {
    switch (state.phase) {
      case "pending":
      case "staged":
        state = {
          phase: "staged",
          value
        };
        return;
      case "done":
        return;
      default:
        unreachable(state);
    }
  };
  const fail = (err) => {
    switch (state.phase) {
      case "pending":
      case "staged":
        state = { phase: "done" };
        reject(err instanceof Error ? err : tx.error ?? idbErr(op));
        return;
      case "done":
        return;
      default:
        unreachable(state);
    }
  };
  state = { phase: "pending" };
  tx.oncomplete = () => {
    switch (state.phase) {
      case "staged": {
        const { value } = state;
        state = { phase: "done" };
        resolve(value);
        return;
      }
      case "pending":
        state = { phase: "done" };
        reject(idbErr(op));
        return;
      case "done":
        return;
      default:
        unreachable(state);
    }
  };
  tx.onabort = () => fail(tx.error);
  tx.onerror = (event) => fail(event?.target?.error ?? tx.error);
  try {
    run(tx.objectStore(idbStoreName), stageResult);
  } catch (err) {
    fail(err);
  }
});
var idbPutRecord = (db, appId, candidate) => idbWriteTx(db, (store, setResult) => {
  setResult(candidate);
  store.put(candidate, appId);
}, "put");
var checkThenAddIdbRecord = (db, idbKey, candidate) => idbWriteTx(db, (store, setResult) => {
  const getReq = store.get(idbKey);
  getReq.onsuccess = () => {
    const found = getReq.result;
    if (found !== void 0) {
      setResult([found, true]);
      return;
    }
    setResult([candidate, false]);
    store.add(candidate, idbKey);
  };
}, "add");
var isValidStoredIdbRecord = async (rec, verifyUserIdKey2, verifyWithP2562) => {
  if (!rec || typeof rec !== "object" || !rec.userId || !rec.signPubJwk || !rec.privateKey || !await verifyUserIdKey2(rec.userId, rec.signPubJwk)) return false;
  try {
    return await verifyWithP2562(await ecdsaSign(rec.privateKey, idbProbeBytes), idbProbeBytes, rec.signPubJwk);
  } catch {
    return false;
  }
};
var withNavigatorLock = async (appId, fn2) => {
  const lockName = `${lockPrefix}${appId}`;
  const run = async () => {
    const db = await openIdentityDb();
    try {
      return await fn2(db);
    } finally {
      db.close();
    }
  };
  const locks = typeof navigator !== "undefined" ? navigator.locks : void 0;
  return typeof locks?.request === "function" ? locks.request(lockName, run) : run();
};
var loadOrCreateIdbIdentity = (idbKey, generateRecord, verifyUserIdKey2, verifyWithP2562) => withNavigatorLock(idbKey, async (db) => {
  const validateOrRepair = async (rec) => await isValidStoredIdbRecord(rec, verifyUserIdKey2, verifyWithP2562) ? rec : idbPutRecord(db, idbKey, await generateRecord());
  const existing = await idbGetRecord(db, idbKey);
  if (existing !== void 0) return buildUserIdentityFromIdbRecord(await validateOrRepair(existing));
  const candidate = await generateRecord();
  const [record, wasExisting] = await checkThenAddIdbRecord(db, idbKey, candidate);
  return buildUserIdentityFromIdbRecord(wasExisting ? await validateOrRepair(record) : record);
});

// node_modules/@trystero-p2p/core/dist/identity.mjs
var base62Radix = 62n;
var userKeyPrefix = `${libId}_uk_`;
var maxCachedSigPayloadBytes = 4096;
var maxSigCacheTotalBytes = 2097152;
var maxSigCacheEntries = 8192;
var keyPairTestPayload = /* @__PURE__ */ encodeBytes(domainTag("identity-self-test", 1));
var userIdMismatchErr = /* @__PURE__ */ mkErr("invalid custom user identity; userId does not match signPubJwk");
var invalidCustomIdentityErr = /* @__PURE__ */ mkErr('invalid custom user identity; use "local", "none", loader, or importUserIdentity()');
var invalidCustomSignatureErr = /* @__PURE__ */ mkErr("invalid custom user identity signature; sign() must return a valid 64-byte IEEE P1363 ECDSA P-256 SHA-256 signature");
var encodeBase62 = (bytes, length) => {
  const modulus = base62Radix ** BigInt(length);
  let val = bytesToBigInt(bytes) % modulus;
  let out = "";
  for (let i = 0; i < length; i++) {
    out = base62Alphabet[Number(val % base62Radix)] + out;
    val /= base62Radix;
  }
  return out;
};
var pubJwkToUncompressedBytes = (pubKeyOrJwk) => {
  let x;
  let y;
  if (typeof pubKeyOrJwk === "string") {
    if (pubKeyOrJwk.length !== 87 || pubKeyOrJwk[43] !== ".") return null;
    x = pubKeyOrJwk.slice(0, 43);
    y = pubKeyOrJwk.slice(44);
  } else {
    if (!pubKeyOrJwk || typeof pubKeyOrJwk !== "object" || pubKeyOrJwk.d !== void 0 || pubKeyOrJwk.kty && pubKeyOrJwk.kty !== "EC" || pubKeyOrJwk.crv && pubKeyOrJwk.crv !== "P-256" || typeof pubKeyOrJwk.x !== "string" || typeof pubKeyOrJwk.y !== "string" || !pubKeyOrJwk.x || !pubKeyOrJwk.y) return null;
    x = pubKeyOrJwk.x;
    y = pubKeyOrJwk.y;
  }
  try {
    const xBytes = fromBase64Url(x);
    const yBytes = fromBase64Url(y);
    if (xBytes.byteLength !== 32 || yBytes.byteLength !== 32 || toBase64Url(xBytes) !== x || toBase64Url(yBytes) !== y) return null;
    const uncompressed = /* @__PURE__ */ new Uint8Array(65);
    uncompressed[0] = 4;
    uncompressed.set(xBytes, 1);
    uncompressed.set(yBytes, 33);
    return uncompressed;
  } catch {
    return null;
  }
};
var makeP256Jwk = (x = "", y = "", crv = "P-256", kty = "EC") => ({
  crv,
  kty,
  x,
  y
});
var toCompactPub = (pubKeyOrJwk) => {
  if (typeof pubKeyOrJwk === "object" && pubKeyOrJwk !== null) {
    const byRef = cleanJwkRecordCache.get(pubKeyOrJwk);
    if (byRef) return byRef.compactPub;
  }
  if (!pubJwkToUncompressedBytes(pubKeyOrJwk)) return null;
  return typeof pubKeyOrJwk === "string" ? pubKeyOrJwk : `${pubKeyOrJwk.x}.${pubKeyOrJwk.y}`;
};
var jwkToCompactPub = (pubKeyOrJwk) => {
  const compact = toCompactPub(pubKeyOrJwk);
  if (!compact) throw invalidP256KeyErr;
  return compact;
};
var compactPubToJwk = (pub) => typeof pub === "string" && pubJwkToUncompressedBytes(pub) ? makeP256Jwk(pub.slice(0, 43), pub.slice(44)) : null;
var resolvedPubKeyCache = /* @__PURE__ */ createBoundedCache();
var cleanJwkRecordCache = /* @__PURE__ */ new WeakMap();
var pendingPubKeyCache = /* @__PURE__ */ new Map();
var getCachedPubKeyRecord = (pubKeyOrJwk) => {
  if (typeof pubKeyOrJwk === "object" && pubKeyOrJwk !== null) {
    const byRef = cleanJwkRecordCache.get(pubKeyOrJwk);
    if (byRef) return byRef;
  }
  const compactPub = toCompactPub(pubKeyOrJwk);
  return compactPub ? resolvedPubKeyCache.get(compactPub) : void 0;
};
var getVerifiedPubKeyRecord = (pubKeyOrJwk, preimportedVerifyKey) => {
  if (typeof pubKeyOrJwk === "object" && pubKeyOrJwk !== null) {
    const byRef = cleanJwkRecordCache.get(pubKeyOrJwk);
    if (byRef) return Promise.resolve(byRef);
  }
  const uncompressed = pubJwkToUncompressedBytes(pubKeyOrJwk);
  if (!uncompressed) return Promise.resolve(null);
  const x = typeof pubKeyOrJwk === "string" ? pubKeyOrJwk.slice(0, 43) : pubKeyOrJwk.x;
  const y = typeof pubKeyOrJwk === "string" ? pubKeyOrJwk.slice(44) : pubKeyOrJwk.y;
  const compactPub = `${x}.${y}`;
  const existing = resolvedPubKeyCache.get(compactPub);
  if (existing) return Promise.resolve(existing);
  const inflight = pendingPubKeyCache.get(compactPub);
  if (inflight) return inflight;
  const p = (async () => {
    try {
      const [verifyKey, peerDigest, userDigest] = await Promise.all([
        preimportedVerifyKey ? Promise.resolve(preimportedVerifyKey) : crypto.subtle.importKey("raw", uncompressed, ecdsaKeyAlgo, false, ["verify"]),
        sha256(`${domainTag("pid", 1)}:${compactPub}`),
        sha256(`${domainTag("uid", 1)}:${compactPub}`)
      ]);
      const cleanJwk = Object.freeze(makeP256Jwk(x, y));
      const record = {
        compactPub,
        cleanJwk,
        verifyKey,
        peerId: encodeBase62(peerDigest, 20),
        userId: encodeBase62(userDigest, 22)
      };
      cleanJwkRecordCache.set(cleanJwk, record);
      resolvedPubKeyCache.set(compactPub, record);
      return record;
    } catch {
      return null;
    } finally {
      pendingPubKeyCache.delete(compactPub);
    }
  })();
  pendingPubKeyCache.set(compactPub, p);
  return p;
};
var isValidUserId = (id) => typeof id === "string" && userIdRegex.test(id);
var createByteBoundedPayloadCache = () => {
  const map = /* @__PURE__ */ new Map();
  let totalBytes = 0;
  return {
    get: (key) => {
      const val = map.get(key);
      if (val !== void 0) {
        map.delete(key);
        map.set(key, val);
      }
      return val;
    },
    set: (key, val) => {
      const prev = map.get(key);
      if (prev !== void 0) {
        totalBytes -= prev.byteLength;
        map.delete(key);
      }
      while (map.size >= maxSigCacheEntries || map.size > 0 && totalBytes + val.byteLength > maxSigCacheTotalBytes) {
        const oldestKey = map.keys().next().value;
        if (oldestKey === void 0) break;
        const oldestVal = map.get(oldestKey);
        if (oldestVal) totalBytes -= oldestVal.byteLength;
        map.delete(oldestKey);
      }
      map.set(key, val);
      totalBytes += val.byteLength;
    }
  };
};
var verifiedSigPayloads = /* @__PURE__ */ createByteBoundedPayloadCache();
var inFlightSigVerifies = /* @__PURE__ */ new Map();
var verifyWithP256 = (sigBytes, payload, pubKeyOrJwk) => {
  if (!sigBytes || sigBytes.byteLength !== 64) return false;
  const cachedRec = getCachedPubKeyRecord(pubKeyOrJwk);
  if (cachedRec && payload.byteLength <= maxCachedSigPayloadBytes) {
    const cached = verifiedSigPayloads.get(`${cachedRec.compactPub}:${toBase64Url(sigBytes)}`);
    if (cached) return bytesMatch(cached, payload);
  }
  return verifyWithP256Async(sigBytes, payload, pubKeyOrJwk, cachedRec);
};
var verifyWithP256Async = async (sigBytes, payload, pubKeyOrJwk, cachedRec) => {
  const rec = cachedRec ?? await getVerifiedPubKeyRecord(pubKeyOrJwk);
  if (!rec) return false;
  if (payload.byteLength > maxCachedSigPayloadBytes) {
    if (!isLowSP256Signature(sigBytes)) return false;
    try {
      return await ecdsaVerify(rec.verifyKey, sigBytes, payload);
    } catch {
      return false;
    }
  }
  const cacheKey = `${rec.compactPub}:${toBase64Url(sigBytes)}`;
  const cached = verifiedSigPayloads.get(cacheKey);
  if (cached) return bytesMatch(cached, payload);
  if (!isLowSP256Signature(sigBytes)) return false;
  const inFlight = inFlightSigVerifies.get(cacheKey);
  if (inFlight && bytesMatch(inFlight[0], payload)) return inFlight[1];
  const snapshot = payload.slice();
  const promise = ecdsaVerify(rec.verifyKey, sigBytes, snapshot).then((ok) => {
    if (ok) {
      verifiedSigPayloads.set(cacheKey, snapshot);
      if (inFlightSigVerifies.get(cacheKey)?.[1] === promise) inFlightSigVerifies.delete(cacheKey);
      return true;
    }
    if (inFlightSigVerifies.get(cacheKey)?.[1] === promise) inFlightSigVerifies.delete(cacheKey);
    return false;
  }, () => {
    if (inFlightSigVerifies.get(cacheKey)?.[1] === promise) inFlightSigVerifies.delete(cacheKey);
    return false;
  });
  inFlightSigVerifies.set(cacheKey, [snapshot, promise]);
  return promise;
};
var verifyIdKey = (id, pubKeyOrJwk, field) => {
  const cached = getCachedPubKeyRecord(pubKeyOrJwk);
  return cached ? cached[field] === id : getVerifiedPubKeyRecord(pubKeyOrJwk).then((rec) => Boolean(rec && rec[field] === id));
};
var verifyPeerIdKey = (peerId, pubKeyOrJwk) => Boolean(peerId && typeof peerId === "string") && verifyIdKey(peerId, pubKeyOrJwk, "peerId");
var verifyUserIdKey = (userId, pubKeyOrJwk) => isValidUserId(userId) && verifyIdKey(userId, pubKeyOrJwk, "userId");
var generateP256KeyMaterial = async (extractable) => {
  const keyPair = await crypto.subtle.generateKey(ecdsaKeyAlgo, extractable, ["sign", "verify"]);
  const rawJwk = await crypto.subtle.exportKey("jwk", extractable ? keyPair.privateKey : keyPair.publicKey);
  const rec = await getVerifiedPubKeyRecord(makeP256Jwk(rawJwk.x, rawJwk.y), keyPair.publicKey);
  if (!rec) throw invalidP256KeyErr;
  return [
    keyPair,
    rawJwk,
    rec
  ];
};
var defaultAppKey = "__default__";
var maxEpochResolveRetries = 8;
var normalizeAppId = (appId) => appId || defaultAppKey;
var appControllers = /* @__PURE__ */ new Map();
var appEndpointCache = /* @__PURE__ */ createBoundedCache();
var runtimeUserIdentityBySlot = /* @__PURE__ */ createBoundedCache();
var getAppController = (appKey) => {
  let ctrl = appControllers.get(appKey);
  if (!ctrl) {
    ctrl = {
      epoch: 0,
      inFlightLoad: null,
      opTail: Promise.resolve()
    };
    appControllers.set(appKey, ctrl);
  }
  return ctrl;
};
var enqueueControllerOp = (ctrl, fn2) => {
  const next = ctrl.opTail.catch(noOp2).then(fn2);
  ctrl.opTail = next.catch(noOp2);
  return next;
};
var nextIdentityClientSeq = 0;
var createIdentityClientId = () => `c${++nextIdentityClientSeq}`;
var slotForAppKey = (appKey, clientId = "", epoch = getAppController(appKey).epoch) => `${clientId}\0${epoch}\0${appKey}`;
var createEndpointIdentity = () => generateP256KeyMaterial(false).then(([keyPair, , rec]) => ({
  peerId: rec.peerId,
  signPrivateKey: keyPair.privateKey,
  signPublicKey: keyPair.publicKey,
  signPubJwk: rec.cleanJwk,
  sign: (payload) => ecdsaSign(keyPair.privateKey, payload)
}));
var getDefaultEndpointIdentity = (appId, clientId) => {
  const appKey = normalizeAppId(appId);
  const slot = slotForAppKey(appKey, clientId);
  const existing = appEndpointCache.get(slot);
  if (existing) return existing;
  const created = createEndpointIdentity();
  created.catch(() => {
    if (appEndpointCache.get(slot) === created) appEndpointCache.delete(slot);
  });
  appEndpointCache.set(slot, created);
  return created;
};
var extractableUserKeys = /* @__PURE__ */ new WeakMap();
var trustedUserIdentities = /* @__PURE__ */ new WeakSet();
var generateNonExtractableIdbRecord = async () => {
  const [keyPair, , rec] = await generateP256KeyMaterial(false);
  return {
    userId: rec.userId,
    signPubJwk: rec.cleanJwk,
    privateKey: keyPair.privateKey
  };
};
var createNonExtractableUserIdentity = () => generateNonExtractableIdbRecord().then((rec) => {
  const id = buildUserIdentityFromIdbRecord(rec);
  trustedUserIdentities.add(id);
  return id;
});
var isUserIdentityObjectStructural = (val) => Boolean(val && typeof val === "object" && typeof val.userId === "string" && isValidUserId(val.userId) && val.signPubJwk && pubJwkToUncompressedBytes(val.signPubJwk) && typeof val.sign === "function");
var withPersistence = (val, persistence, cleanJwk = val.signPubJwk) => {
  const isKnownTrusted = trustedUserIdentities.has(val);
  const wrapped = {
    userId: val.userId,
    signPubJwk: cleanJwk,
    sign: isKnownTrusted ? val.sign : async (payload) => normalizeLowSP256Signature(new Uint8Array(await val.sign(payload))),
    persistence
  };
  const userKey = extractableUserKeys.get(val);
  if (userKey !== void 0) extractableUserKeys.set(wrapped, userKey);
  if (isKnownTrusted) trustedUserIdentities.add(wrapped);
  return wrapped;
};
var coerceCustomUserIdentity = async (val) => {
  if (!isUserIdentityObjectStructural(val)) throw invalidCustomIdentityErr;
  const rec = await getVerifiedPubKeyRecord(val.signPubJwk);
  if (!rec || rec.userId !== val.userId) throw userIdMismatchErr;
  if (!trustedUserIdentities.has(val)) {
    let rawSig;
    try {
      rawSig = new Uint8Array(await val.sign(keyPairTestPayload.slice()));
    } catch (cause) {
      throw mkErr(`custom user identity sign() failed startup check: ${cause instanceof Error ? cause.message : String(cause)}`);
    }
    const normalizedSig = normalizeLowSP256Signature(rawSig);
    if (normalizedSig.byteLength !== 64 || !await ecdsaVerify(rec.verifyKey, normalizedSig, keyPairTestPayload)) throw invalidCustomSignatureErr;
  }
  return withPersistence(val, val.persistence ?? "custom", rec.cleanJwk);
};
var hasIndexedDB = () => {
  try {
    return typeof globalThis !== "undefined" && "indexedDB" in globalThis && Boolean(globalThis.indexedDB);
  } catch {
    return false;
  }
};
var isEphemeralIdentityConfig = (identity2) => identity2 === "none" || (identity2 === void 0 || identity2 === "local") && !hasIndexedDB();
var validateIdentityConfig = (config) => {
  const raw = config?.identity;
  if (raw === void 0 || raw === "none" || raw === "local" || typeof raw === "function") return;
  if (isUserIdentityObjectStructural(raw)) {
    const cached = getCachedPubKeyRecord(raw.signPubJwk);
    if (cached && cached.userId !== raw.userId) throw userIdMismatchErr;
    return;
  }
  throw invalidCustomIdentityErr;
};
var getOrCreateEphemeralIdentity = (appKey, clientId = "", epoch = getAppController(appKey).epoch) => {
  const slot = slotForAppKey(appKey, clientId, epoch);
  const existing = runtimeUserIdentityBySlot.get(slot);
  if (existing) return existing;
  const created = createNonExtractableUserIdentity().then((id) => withPersistence(id, "none"));
  created.catch(() => {
    if (runtimeUserIdentityBySlot.get(slot) === created) runtimeUserIdentityBySlot.delete(slot);
  });
  runtimeUserIdentityBySlot.set(slot, created);
  return created;
};
var epochSupersededErr = /* @__PURE__ */ mkErr("identity epoch superseded by clearUserIdentity");
var startAppLocalLoad = (appKey, ctrl, targetEpoch) => {
  const promise = enqueueControllerOp(ctrl, async () => {
    if (ctrl.epoch !== targetEpoch) throw epochSupersededErr;
    const id = await loadOrCreateIdbIdentity(appKey, generateNonExtractableIdbRecord, verifyUserIdKey, verifyWithP256);
    trustedUserIdentities.add(id);
    return withPersistence(id, "local");
  }).finally(() => {
    if (ctrl.inFlightLoad?.promise === promise) ctrl.inFlightLoad = null;
  });
  ctrl.inFlightLoad = {
    epoch: targetEpoch,
    promise
  };
  return promise;
};
var resolveUserIdentity = async (appId, roomId, config, clientId) => {
  const raw = config?.identity;
  if (typeof raw === "function") return coerceCustomUserIdentity(await raw({
    appId,
    roomId
  }));
  if (raw !== void 0 && raw !== "none" && raw !== "local") return coerceCustomUserIdentity(raw);
  const appKey = normalizeAppId(appId);
  const ctrl = getAppController(appKey);
  if ((raw === "none" || raw === "local" ? raw : hasIndexedDB() ? "local" : "none") === "none") return getOrCreateEphemeralIdentity(appKey, clientId, ctrl.epoch);
  if (!hasIndexedDB()) {
    warn("IndexedDB unavailable; falling back to identity: 'none'");
    return getOrCreateEphemeralIdentity(appKey, clientId, ctrl.epoch);
  }
  for (let attempt = 0; attempt < maxEpochResolveRetries; attempt++) {
    const targetEpoch = ctrl.epoch;
    const loadPromise = ctrl.inFlightLoad?.epoch === targetEpoch ? ctrl.inFlightLoad.promise : startAppLocalLoad(appKey, ctrl, targetEpoch);
    try {
      const resolved = await loadPromise;
      if (ctrl.epoch === targetEpoch) return resolved;
    } catch {
      if (ctrl.epoch !== targetEpoch) continue;
      warn("IndexedDB unavailable; falling back to identity: 'none'");
      return getOrCreateEphemeralIdentity(appKey, clientId, targetEpoch);
    }
  }
  return getOrCreateEphemeralIdentity(appKey, clientId, ctrl.epoch);
};

// node_modules/@trystero-p2p/core/dist/signed-record.mjs
var zeroHlc = [0, 0];
var defaultMaxClockSkewMs = 6e4;
var stateMaxFutureSkewMs = 1e4;
var maxObservedClockDragMs = 5e3;
var maxJsonDepth = 64;
var canonTag = (tag, items, version = 1) => toJson([domainTag(tag, version), ...items]);
var isValidHlc = (v) => Array.isArray(v) && v.length === 2 && isPosSafeInt(v[0]) && typeof v[1] === "number" && Number.isSafeInteger(v[1]) && v[1] >= 0;
var compareHlc = (a, b2) => a[0] - b2[0] || a[1] - b2[1];
var signWith = async (signer, payload) => {
  const bytes = encodeBytes(payload);
  const signature = typeof signer === "function" ? normalizeLowSP256Signature(await signer(bytes)) : await ecdsaSign(signer, bytes);
  return toBase64Url(signature);
};
var verifySig = (pub, payload, sig) => {
  try {
    const res = verifyWithP256(fromBase64Url(sig), encodeBytes(payload), pub);
    return typeof res === "boolean" ? res : res.catch(() => false);
  } catch {
    return false;
  }
};
var canonicalizeAndMeasureJson = (value, maxBytes = Number.POSITIVE_INFINITY) => {
  const seen = /* @__PURE__ */ new Set();
  const walk = (item, depth) => {
    if (depth > maxJsonDepth) return null;
    if (item === null || typeof item === "boolean") return String(item);
    if (typeof item === "number") return Number.isFinite(item) ? toJson(item) : null;
    if (typeof item === "string") return toJson(item);
    if (typeof item !== "object") return null;
    const obj = item;
    if (seen.has(obj)) return null;
    const isArr = Array.isArray(obj);
    if (!isArr) {
      const proto = Object.getPrototypeOf(obj);
      if (proto !== Object.prototype && proto !== null) return null;
    }
    seen.add(obj);
    try {
      if (isArr) {
        const parts2 = [];
        for (let i = 0; i < obj.length; i++) {
          const serialized = walk(obj[i], depth + 1);
          if (serialized === null) return null;
          parts2.push(serialized);
        }
        return `[${parts2.join(",")}]`;
      }
      const record = obj;
      const sortedKeys = keys2(record).sort();
      const parts = [];
      for (let i = 0; i < sortedKeys.length; i++) {
        const key = sortedKeys[i];
        const prop = record[key];
        if (prop === void 0) continue;
        const serialized = walk(prop, depth + 1);
        if (serialized === null) return null;
        parts.push(`${toJson(key)}:${serialized}`);
      }
      return `{${parts.join(",")}}`;
    } finally {
      seen.delete(obj);
    }
  };
  const json = walk(value, 0);
  if (json === null) return 0;
  const bytes = utf8ByteLength(json);
  return bytes > maxBytes ? 1 : [json, bytes];
};
var canonicalizeJson = (value) => {
  const res = canonicalizeAndMeasureJson(value);
  if (!Array.isArray(res)) throw mkErr("value must be valid finite JSON");
  return res[0];
};
var createMonotonicClock = (initial = 0) => {
  let lastWall = initial;
  let lastCounter = 0;
  return {
    peek: () => lastWall,
    observe: (ts, maxForwardMs = maxObservedClockDragMs) => {
      const bounded = Math.min(ts, Date.now() + maxForwardMs);
      if (bounded > lastWall) {
        lastWall = bounded;
        lastCounter = 0;
      }
    },
    next: (minTs = 0) => {
      const now2 = Date.now();
      const target = Math.max(now2, lastWall + 1, minTs);
      const maxGlobal = now2 + maxObservedClockDragMs;
      if (target <= maxGlobal) lastWall = target;
      else if (maxGlobal > lastWall) lastWall = maxGlobal;
      lastCounter = 0;
      return target;
    },
    nextHlc: (ns, minHlc = zeroHlc, maxSkewMs = stateMaxFutureSkewMs) => {
      const now2 = Date.now();
      const targetWall = Math.max(now2, lastWall, minHlc[0]);
      if (targetWall > now2 + maxSkewMs) throw mkErr(`state clock skew exceeded for "${ns}"`);
      const counter = targetWall > lastWall && targetWall > minHlc[0] ? 0 : Math.max(targetWall === lastWall ? lastCounter : -1, targetWall === minHlc[0] ? minHlc[1] : -1) + 1;
      const maxGlobal = now2 + maxObservedClockDragMs;
      if (targetWall <= maxGlobal) {
        lastWall = targetWall;
        lastCounter = counter;
      } else if (maxGlobal > lastWall) {
        lastWall = maxGlobal;
        lastCounter = 0;
      }
      return [targetWall, counter];
    }
  };
};
var createTokenBucketLimiter = (ratePerSec, burst, maxKeys = 512) => {
  const buckets = createBoundedCache(maxKeys);
  return {
    consume: (key, cost = 1) => {
      const now2 = Date.now();
      const cur = buckets.get(key);
      if (!cur) {
        if (burst < cost) return false;
        buckets.set(key, [burst - cost, now2]);
        return true;
      }
      const elapsedSec = Math.max(0, now2 - cur[1]) / 1e3;
      if (elapsedSec > 0) {
        cur[0] = Math.min(burst, cur[0] + elapsedSec * ratePerSec);
        cur[1] = now2;
      }
      if (cur[0] < cost) return false;
      cur[0] -= cost;
      return true;
    },
    delete: (key) => {
      buckets.delete(key);
    },
    clear: () => {
      buckets.clear();
    }
  };
};

// node_modules/@trystero-p2p/core/dist/relay-manager.mjs
var { min: min2 } = Math;
var defaultRetryMs = 3333;
var maxRetryMs = 6e4;
var socketClosedErr = /* @__PURE__ */ mkErr("relay socket closed");
var socketRetryPeriods = /* @__PURE__ */ createBoundedCache(256);
var hasLiveSocket = (s) => s.phase === "connecting" || s.phase === "open";
var isSocketDormant = (s) => s.phase === "backoff-wait" || s.phase === "parked-offline";
var socketControllers = /* @__PURE__ */ new Set();
var socketWakeFns = /* @__PURE__ */ new WeakMap();
var defaultIsRelayClosed = (relay) => Boolean(relay.isClosed);
var relayConnectivity = "auto";
var isRelayOffline = false;
var stopWatchingOnline = null;
var getRelays = (config, defaults, defaultN, deriveFromAppId = false) => config.relayConfig?.urls || (deriveFromAppId ? shuffle(defaults, strToNum(config.appId)) : defaults).slice(0, config.relayConfig?.redundancy ?? defaultN);
var holdRelaySockets = () => {
  isRelayOffline = true;
  socketControllers.forEach((c) => c[0]());
};
var reconnectRelaySockets = () => {
  isRelayOffline = false;
  socketRetryPeriods.clear();
  socketControllers.forEach((c) => c[1]());
};
var attachOnlineWatcher = () => {
  if (stopWatchingOnline || typeof addEventListener !== "function") return;
  const controller = new AbortController();
  const { signal } = controller;
  addEventListener("online", reconnectRelaySockets, { signal });
  addEventListener("offline", holdRelaySockets, { signal });
  if (typeof document !== "undefined" && typeof document.addEventListener === "function") document.addEventListener("visibilitychange", () => {
    if (!isRelayOffline && document.visibilityState === "visible") reconnectRelaySockets();
  }, { signal });
  stopWatchingOnline = () => controller.abort();
};
var detachWebSocket = (socket) => {
  socket.onopen = socket.onclose = socket.onmessage = null;
  socket.close();
};
var makeSocket = (url, onMessage, onReconnect) => {
  const client = {
    url,
    isClosed: false,
    send: noOp2
  };
  const failureWaiters = /* @__PURE__ */ new Set();
  let lifecycle = {
    phase: "parked-offline",
    didOpen: false
  };
  const settleAttempt = (err) => {
    failureWaiters.forEach((w) => w(err));
    failureWaiters.clear();
  };
  const createReadyGate = () => {
    const { promise, resolve, reject } = Promise.withResolvers();
    promise.catch(noOp2);
    Object.defineProperty(promise, socketInitialFailureSymbol, {
      value: () => {
        if (lifecycle.phase === "open" || lifecycle.phase === "closed" || isRelayOffline) return Promise.resolve(null);
        if (lifecycle.phase === "backoff-wait" && lifecycle.attemptFailure) return Promise.resolve(lifecycle.attemptFailure);
        return new Promise((res) => {
          failureWaiters.add(res);
        });
      },
      enumerable: false,
      configurable: true
    });
    return {
      promise,
      resolve,
      reject
    };
  };
  let readyGate = createReadyGate();
  client.ready = readyGate.promise;
  const rotateReadyGateAfterDisconnect = () => {
    readyGate = createReadyGate();
    client.ready = readyGate.promise;
  };
  if (relayConnectivity === "auto") attachOnlineWatcher();
  const getDidOpen = (state) => state.phase === "open" ? true : state.didOpen;
  const init = () => {
    switch (lifecycle.phase) {
      case "closed":
      case "connecting":
      case "open":
        return;
      case "backoff-wait":
        clearTimeout(lifecycle.timer);
        if (isRelayOffline) {
          lifecycle = {
            phase: "parked-offline",
            didOpen: lifecycle.didOpen
          };
          return;
        }
        break;
      case "parked-offline":
        if (isRelayOffline) return;
        break;
      default:
        unreachable(lifecycle);
    }
    const didOpen = lifecycle.didOpen;
    const socket = new WebSocket(url);
    client.socket = socket;
    client.url = socket.url ?? url;
    lifecycle = {
      phase: "connecting",
      socket,
      didOpen
    };
    socket.onclose = () => {
      if (!hasLiveSocket(lifecycle) || lifecycle.socket !== socket) return;
      const wasOpen = lifecycle.phase === "open";
      const nextDidOpen = getDidOpen(lifecycle);
      client.send = noOp2;
      if (wasOpen) rotateReadyGateAfterDisconnect();
      if (isRelayOffline) {
        lifecycle = {
          phase: "parked-offline",
          didOpen: nextDidOpen
        };
        if (!wasOpen) settleAttempt(null);
        return;
      }
      const attemptFailure = wasOpen ? null : mkErr(`failed to connect to relay ${client.url}`);
      if (attemptFailure) settleAttempt(attemptFailure);
      const period = socketRetryPeriods.get(url) ?? defaultRetryMs;
      socketRetryPeriods.set(url, period);
      const timer = setTimeout(init, Math.random() * period);
      socketRetryPeriods.set(url, min2(period * 2, maxRetryMs));
      lifecycle = {
        phase: "backoff-wait",
        didOpen: nextDidOpen,
        timer,
        attemptFailure
      };
    };
    socket.onmessage = (e) => {
      try {
        onMessage(String(e.data));
      } catch {
      }
    };
    socket.onopen = () => {
      if (lifecycle.phase !== "connecting" || lifecycle.socket !== socket) return;
      const isReconnect = lifecycle.didOpen;
      lifecycle = {
        phase: "open",
        socket
      };
      settleAttempt(null);
      readyGate.resolve(client);
      socketRetryPeriods.set(url, defaultRetryMs);
      if (isReconnect) onReconnect?.();
    };
    client.send = (data) => {
      if (socket.readyState === 1) socket.send(data);
    };
  };
  const controller = [() => {
    switch (lifecycle.phase) {
      case "closed":
      case "parked-offline":
        return;
      case "backoff-wait":
        clearTimeout(lifecycle.timer);
        lifecycle = {
          phase: "parked-offline",
          didOpen: lifecycle.didOpen
        };
        settleAttempt(null);
        return;
      case "connecting":
      case "open": {
        const wasOpen = lifecycle.phase === "open";
        const didOpen = getDidOpen(lifecycle);
        const activeSocket = lifecycle.socket;
        client.send = noOp2;
        lifecycle = {
          phase: "parked-offline",
          didOpen
        };
        if (wasOpen) rotateReadyGateAfterDisconnect();
        settleAttempt(null);
        detachWebSocket(activeSocket);
        return;
      }
      default:
        unreachable(lifecycle);
    }
  }, () => {
    if (lifecycle.phase === "closed") return;
    socketRetryPeriods.set(url, defaultRetryMs);
    if (isSocketDormant(lifecycle)) init();
  }];
  socketControllers.add(controller);
  socketWakeFns.set(client, () => {
    if (!isRelayOffline && isSocketDormant(lifecycle)) controller[1]();
  });
  client.close = () => {
    if (lifecycle.phase === "closed") return;
    const prev = lifecycle;
    client.isClosed = true;
    client.send = noOp2;
    lifecycle = { phase: "closed" };
    settleAttempt(null);
    readyGate.reject(socketClosedErr);
    socketControllers.delete(controller);
    socketWakeFns.delete(client);
    socketRetryPeriods.delete(url);
    switch (prev.phase) {
      case "parked-offline":
        break;
      case "backoff-wait":
        clearTimeout(prev.timer);
        break;
      case "connecting":
      case "open":
        detachWebSocket(prev.socket);
        break;
      default:
        unreachable(prev);
    }
  };
  if (!isRelayOffline) init();
  return client;
};
var createRelayScopedStore = () => {
  const store = /* @__PURE__ */ new WeakMap();
  return { forRelay: (relay) => {
    let map = store.get(relay);
    if (!map) {
      map = /* @__PURE__ */ Object.create(null);
      store.set(relay, map);
    }
    return map;
  } };
};
var relayLeaseReleases = /* @__PURE__ */ new WeakMap();
var releaseRelayLease = (leaseTarget) => {
  if (leaseTarget && typeof leaseTarget === "object") {
    const release = relayLeaseReleases.get(leaseTarget);
    if (release) {
      relayLeaseReleases.delete(leaseTarget);
      release();
    }
  }
};
var createRelayManager = (getSocket, closeRelay, isRelayClosed) => {
  const pooledByKey = /* @__PURE__ */ new Map();
  const relayKeys = /* @__PURE__ */ new WeakMap();
  const leaseCounts = /* @__PURE__ */ new WeakMap();
  const closedRelays = /* @__PURE__ */ new WeakSet();
  const checkClosed = isRelayClosed ?? defaultIsRelayClosed;
  const unpool = (relay) => {
    const key = relayKeys.get(relay);
    if (key !== void 0 && pooledByKey.get(key) === relay) pooledByKey.delete(key);
  };
  return {
    register: (key, createRelay) => {
      let relay = pooledByKey.get(key);
      if (relay && checkClosed(relay)) {
        unpool(relay);
        leaseCounts.delete(relay);
        relay = void 0;
      }
      if (!relay) {
        relay = createRelay();
        pooledByKey.set(key, relay);
        relayKeys.set(relay, key);
      } else socketWakeFns.get(relay)?.();
      return relay;
    },
    lease: (relay, readyP) => {
      socketWakeFns.get(relay)?.();
      leaseCounts.set(relay, (leaseCounts.get(relay) ?? 0) + 1);
      const leasedP = Promise.resolve(readyP).then((r) => r);
      leasedP.catch(noOp2);
      const getInitialFailure = readyP[socketInitialFailureSymbol];
      if (typeof getInitialFailure === "function") Object.defineProperty(leasedP, socketInitialFailureSymbol, {
        value: getInitialFailure,
        enumerable: false,
        configurable: true
      });
      let released = false;
      relayLeaseReleases.set(leasedP, () => {
        if (released) return;
        released = true;
        const prev = leaseCounts.get(relay);
        if (!prev || prev <= 0) return;
        if (prev > 1) {
          leaseCounts.set(relay, prev - 1);
          return;
        }
        leaseCounts.delete(relay);
        unpool(relay);
        if (!closedRelays.has(relay) && !checkClosed(relay)) {
          closedRelays.add(relay);
          closeRelay?.(relay);
        }
      });
      return leasedP;
    },
    evict: unpool,
    getSockets: () => fromEntries8([...pooledByKey.entries()].flatMap(([key, relay]) => {
      const socket = checkClosed(relay) ? void 0 : getSocket(relay);
      return socket ? [[key, socket]] : [];
    }))
  };
};

// node_modules/@trystero-p2p/core/dist/data-limits.mjs
var maxActionFrameBytes = 16384;
var maxBulkFrameBytes = 65536;
var maxRoomFrameBytes = 17408;
var pendingDataTimeoutMs = 1e4;
var transferTimeoutMs = 12e4;

// node_modules/@trystero-p2p/core/dist/action-wire.mjs
var inlineKind = 0;
var offerKind = 1;
var chunkKind = 2;
var acceptedKind = 3;
var rejectedKind = 4;
var cancelledKind = 5;
var wideBulkFlag = 64;
var inlineHeaderSize = 36;
var offerHeaderSize = 48;
var controlHeaderSize = 6;
var chunkHeaderSize = 14;
var minChunkSize = maxActionFrameBytes - chunkHeaderSize;
var maxChunkSize = maxBulkFrameBytes - chunkHeaderSize;
var defaultMaxReceiveBytes = 256 * 1024 ** 2;
var maxControlBufferedBytes = 1024 ** 2;
var maxPendingTransfers = 1024;
var maxPendingPerPeer = 64;
var maxDecisions = 128;
var maxDecisionsPerPeer = 8;
var maxPreListenerMessages = 32;
var sizeLimitMsg = "payload exceeds receiver size limit";
var invalidPayloadMsg = invalidActionMsg("payload");
var textFormat = 0;
var jsonFormat = 1;
var binaryFormat = 2;
var bulkPhaseClass = {
  pending: {
    waiting: true,
    reserved: false,
    active: false,
    admitted: false
  },
  deciding: {
    waiting: true,
    reserved: false,
    active: false,
    admitted: false
  },
  queued: {
    waiting: true,
    reserved: false,
    active: false,
    admitted: true
  },
  accepted: {
    waiting: false,
    reserved: true,
    active: true,
    admitted: true
  },
  receiving: {
    waiting: false,
    reserved: true,
    active: true,
    admitted: true
  },
  buffered: {
    waiting: false,
    reserved: true,
    active: false,
    admitted: true
  },
  closed: {
    waiting: false,
    reserved: false,
    active: false,
    admitted: false
  }
};
var isBulkSettled = (s) => s.phase === "failed" || s.phase === "done";
var makeActionError = (kind, message) => {
  const error = Object.assign(mkErr(message), { kind });
  if (kind === "aborted") error.name = "AbortError";
  return error;
};
var throwIfAborted = (signal) => {
  if (signal?.aborted) throw makeActionError("aborted", operationAbortedMsg);
};
var viewOf = (bytes) => new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
var buildControlPacket = (kind, id, size = controlHeaderSize) => {
  const bytes = new Uint8Array(size);
  bytes[0] = 3;
  bytes[1] = kind;
  viewOf(bytes).setUint32(2, id);
  return bytes;
};
var startIdleTimer = (getLast, onTimeout, onReschedule) => {
  const tick = () => {
    const remaining = transferTimeoutMs - (Date.now() - getLast());
    if (remaining > 0) {
      const next = setTimeout(tick, remaining);
      unrefTimer(next);
      onReschedule(next);
    } else onTimeout();
  };
  const initial = setTimeout(tick, transferTimeoutMs);
  unrefTimer(initial);
  return initial;
};
var decodeActionType = (frame) => decodeBytes(frame.subarray(2, 34)).replaceAll("\0", "");
var decideReceive = (decide, settle) => {
  let result;
  try {
    result = decide();
  } catch {
    return settle(false);
  }
  return typeof result === "boolean" ? settle(result) : Promise.resolve(result).then((value) => settle(value === true), () => settle(false));
};
var decodePayload = (bytes, format, copy) => format === binaryFormat ? copy ? bytes.slice() : bytes : format === jsonFormat ? fromJson(decodeBytes(bytes)) : decodeBytes(bytes);
var emitRxProgress = (registration, value, peerId, metadata) => {
  try {
    registration.onProgress(value, peerId, metadata);
  } catch (error) {
    logErr("progress handler", error);
  }
};
var deliverPayload = (registration, data, peerId, metadata) => {
  emitRxProgress(registration, 1, peerId, metadata);
  try {
    registration.receiver?.(data, peerId, metadata);
  } catch (error) {
    logActionHandlerErr(error);
  }
};
var createActionWireManager = ({ resolveTransport, getPeerIds, canReceiveFromPeer, onPeerError, broadcastInline, checkAborted = throwIfAborted, onUnknownType, maxReceiveBytes = defaultMaxReceiveBytes }) => {
  if (!Number.isSafeInteger(maxReceiveBytes) || maxReceiveBytes <= 0) throw posSafeIntErr("maxReceiveBytes");
  const actions = /* @__PURE__ */ new Map();
  const rxActions = /* @__PURE__ */ new Map();
  const outgoing = /* @__PURE__ */ new Map();
  const outgoingInlineQueues = /* @__PURE__ */ new Map();
  const peers = /* @__PURE__ */ new Map();
  const preListenerQueues = /* @__PURE__ */ new Map();
  const waitingBulk = /* @__PURE__ */ new Set();
  const decisions = /* @__PURE__ */ new Map();
  const failedTransports = /* @__PURE__ */ new WeakSet();
  let preListenerSweepTimer = null;
  let nextTransferId = 0;
  let pendingCount = 0;
  let decisionCount = 0;
  let reservedBytes = 0;
  let draining = false;
  let drainDirty = false;
  const disconnectedTransferErr = () => makeActionError("disconnected", peerDisconnectedMsg);
  const invalidFrameMsg = invalidActionMsg("frame");
  const isCurrent = (transfer) => transfer.state.phase !== "closed";
  const payloadLimit = (registration) => Math.min(maxReceiveBytes, registration?.maxPayloadBytes ?? maxReceiveBytes);
  const markDrainDirty = () => {
    if (draining) drainDirty = true;
  };
  const failPeer = (peerId, reason, protocolViolation = true) => {
    const target = resolveTransport(peerId, true);
    if (target && !failedTransports.has(target)) {
      failedTransports.add(target);
      warn(`${reason}; disconnecting peer ${peerId}`);
      onPeerError(peerId, protocolViolation ? mkViolationErr(reason) : mkErr(reason));
    }
  };
  const sendControlFrame = (peerId, target, id, kind, reason = "") => {
    if (!target || !target.isOpen) return;
    const text = encodeBytes(reason).subarray(0, 200);
    const bytes = buildControlPacket(kind, id, controlHeaderSize + text.length);
    bytes.set(text, controlHeaderSize);
    try {
      if (target.bufferedAmount > maxControlBufferedBytes) throw mkErr("control send buffer is full");
      target.sendFrame(bytes, id);
    } catch {
      failPeer(peerId, "unable to send action control", false);
    }
  };
  const sendControl = (peerId, id, kind, reason = "") => {
    sendControlFrame(peerId, resolveTransport(peerId, true), id, kind, reason);
  };
  const notifyRejected = (message, reason, scope, bulkId) => {
    scope?.[3](reason);
    rxActions.get(message.type)?.onReject?.(message.peerId, message.metadata, reason);
    if (bulkId !== void 0) sendControl(message.peerId, bulkId, rejectedKind, reason);
  };
  const rotateWaitingForPeer = (peerId) => {
    for (const queued of Array.from(waitingBulk)) if (queued.message.peerId === peerId) {
      waitingBulk.delete(queued);
      waitingBulk.add(queued);
    }
  };
  const releaseDecisionSlot = (peerId) => {
    decisionCount--;
    const count = (decisions.get(peerId) ?? 1) - 1;
    if (count > 0) decisions.set(peerId, count);
    else decisions.delete(peerId);
  };
  const transitionBulk = (transfer, next) => {
    const from = bulkPhaseClass[transfer.state.phase];
    const to = bulkPhaseClass[next.phase];
    const { peerId, size } = transfer.message;
    const peer = peers.get(peerId);
    if (from.reserved !== to.reserved) {
      reservedBytes += to.reserved ? size : -size;
      if (!to.reserved) markDrainDirty();
    }
    if (from.waiting !== to.waiting) {
      if (to.waiting) waitingBulk.add(transfer);
      else waitingBulk.delete(transfer);
    }
    if (from.active !== to.active && peer) {
      if (to.active) peer.activeBulk = transfer;
      else if (peer.activeBulk === transfer) {
        peer.activeBulk = null;
        rotateWaitingForPeer(peerId);
      }
    }
    transfer.state = next;
    if (next.phase === "buffered") markDrainDirty();
  };
  const releaseTransfer = (transfer) => {
    if (transfer.state.phase === "closed") return false;
    const { peerId } = transfer.message;
    const peer = peers.get(peerId);
    transfer.unbindScopeAbort?.();
    transfer.unbindScopeAbort = null;
    transfer.timer = resetTimer(transfer.timer);
    const admissionController = transfer.controller;
    transfer.controller = null;
    if (transfer.kind === "inline") {
      transfer.state = { phase: "closed" };
      const queue = peer?.inlineQueues.get(transfer.queueKey);
      if (queue) {
        const idx = queue.indexOf(transfer);
        if (idx >= 0) queue.splice(idx, 1);
        if (!queue.length) peer.inlineQueues.delete(transfer.queueKey);
      }
    } else {
      peer?.bulkTransfers.delete(transfer.transferId);
      transitionBulk(transfer, { phase: "closed" });
    }
    if (peer) {
      peer.pendingCount--;
      pendingCount--;
      if (!peer.pendingCount) peers.delete(peerId);
    }
    admissionController?.abort();
    return true;
  };
  const rejectRx = (transfer, reason) => {
    if (!releaseTransfer(transfer)) return;
    notifyRejected(transfer.message, reason, transfer.scope, transfer.kind === "bulk" ? transfer.transferId : void 0);
  };
  const enterDeciding = (transfer) => {
    if (transfer.state.phase !== "pending") return null;
    const { peerId } = transfer.message;
    if (decisionCount >= maxDecisions || (decisions.get(peerId) ?? 0) >= maxDecisionsPerPeer) {
      rejectRx(transfer, "too many pending receive decisions");
      return null;
    }
    const controller = new AbortController();
    transfer.controller = controller;
    decisionCount++;
    decisions.set(peerId, (decisions.get(peerId) ?? 0) + 1);
    if (transfer.kind === "inline") transfer.state = {
      phase: "deciding",
      data: transfer.state.data
    };
    else transitionBulk(transfer, { phase: "deciding" });
    return controller;
  };
  const enterReady = (transfer) => {
    if (transfer.kind === "inline") switch (transfer.state.phase) {
      case "pending":
      case "deciding":
        transfer.state = {
          phase: "ready",
          data: transfer.state.data
        };
        return true;
      case "ready":
        return true;
      case "closed":
        return false;
      default:
        return unreachable(transfer.state);
    }
    switch (transfer.state.phase) {
      case "pending":
      case "deciding":
        transitionBulk(transfer, { phase: "queued" });
        return true;
      case "queued":
      case "accepted":
      case "receiving":
      case "buffered":
        return true;
      case "closed":
        return false;
      default:
        return unreachable(transfer.state);
    }
  };
  const acceptBulk = (transfer) => {
    if (transfer.state.phase !== "queued") return;
    const peer = peers.get(transfer.message.peerId);
    if (!peer || peer.activeBulk !== null || reservedBytes + transfer.message.size > maxReceiveBytes) return;
    transfer.lastSeenAt = Date.now();
    transitionBulk(transfer, { phase: "accepted" });
    sendControl(transfer.message.peerId, transfer.transferId, acceptedKind);
  };
  const beginReceivingChunks = (transfer) => {
    switch (transfer.state.phase) {
      case "receiving":
        return transfer.state;
      case "accepted": {
        const totalSize = transfer.message.size;
        try {
          const nextState = {
            phase: "receiving",
            data: new Uint8Array(totalSize),
            seenChunks: new Uint8Array(Math.ceil(Math.ceil(totalSize / transfer.chunkSize) / 8)),
            offset: 0
          };
          transitionBulk(transfer, nextState);
          return nextState;
        } catch {
          rejectRx(transfer, "unable to allocate receive buffer");
          drain();
          return null;
        }
      }
      case "pending":
      case "deciding":
      case "queued":
      case "buffered":
      case "closed":
        return null;
      default:
        return unreachable(transfer.state);
    }
  };
  const parkCompletedBulk = (transfer) => {
    if (transfer.state.phase !== "receiving") return;
    const { data } = transfer.state;
    transitionBulk(transfer, {
      phase: "buffered",
      data
    });
  };
  const isAdmittedTransfer = (transfer) => transfer.kind === "inline" ? transfer.state.phase === "ready" : bulkPhaseClass[transfer.state.phase].admitted;
  const admit = (transfer, registration) => {
    if (transfer.state.phase !== "pending") return isAdmittedTransfer(transfer);
    if (transfer.message.size > payloadLimit(registration)) {
      rejectRx(transfer, sizeLimitMsg);
      return false;
    }
    const receive = transfer.scope ? transfer.scope[2] : registration.receiveGate;
    if (!receive) {
      if (!registration.receiver) return false;
      return enterReady(transfer);
    }
    const controller = enterDeciding(transfer);
    if (!controller) return false;
    const { peerId } = transfer.message;
    let settled = false;
    const result = decideReceive(() => receive({
      byteLength: transfer.message.size,
      peerId,
      signal: controller.signal,
      ...transfer.message.metadata === void 0 ? {} : { metadata: transfer.message.metadata }
    }), (allow) => {
      if (!settled) {
        settled = true;
        releaseDecisionSlot(peerId);
      }
      if (transfer.state.phase !== "deciding") return false;
      if (allow) return enterReady(transfer);
      rejectRx(transfer, "payload rejected by receiver");
      return false;
    });
    if (typeof result === "boolean") return result;
    result.then(() => drain());
    return false;
  };
  const complete = (transfer, registration, bytes, copyBinary) => {
    let payload;
    try {
      payload = decodePayload(bytes, transfer.message.format, copyBinary);
    } catch {
      releaseTransfer(transfer);
      failPeer(transfer.message.peerId, invalidPayloadMsg);
      return;
    }
    releaseTransfer(transfer);
    deliverPayload(registration, payload, transfer.message.peerId, transfer.message.metadata);
  };
  const tryInline = (transfer) => {
    const registration = rxActions.get(transfer.message.type);
    if (!registration) return;
    if (transfer.state.phase === "pending" && !admit(transfer, registration)) return;
    if (transfer.state.phase !== "ready") return;
    if (registration.receiver) complete(transfer, registration, transfer.state.data, true);
    else if (!transfer.scope) {
      const { data } = transfer.state;
      const { lastSeenAt, message } = transfer;
      releaseTransfer(transfer);
      bufferPreListenerInline(message, data, true, true, lastSeenAt);
    }
  };
  const tryBulk = (transfer) => {
    const registration = rxActions.get(transfer.message.type);
    if (!registration) return;
    switch (transfer.state.phase) {
      case "pending":
        if (admit(transfer, registration) && registration.receiver) acceptBulk(transfer);
        return;
      case "queued":
        if (registration.receiver) acceptBulk(transfer);
        return;
      case "buffered":
        if (registration.receiver) complete(transfer, registration, transfer.state.data, false);
        return;
      case "deciding":
      case "accepted":
      case "receiving":
      case "closed":
        return;
      default:
        unreachable(transfer.state);
    }
  };
  const drainInline = (peerId, queueKey) => {
    const queue = peers.get(peerId)?.inlineQueues.get(queueKey);
    while (queue?.[0]) {
      const head = queue[0];
      tryInline(head);
      if (isCurrent(head)) break;
    }
  };
  const drain = () => {
    if (draining) {
      drainDirty = true;
      return;
    }
    draining = true;
    try {
      do {
        drainDirty = false;
        for (const transfer of waitingBulk) tryBulk(transfer);
        for (const [id, peer] of peers) {
          for (const transfer of peer.bulkTransfers.values()) if (transfer.state.phase === "buffered") tryBulk(transfer);
          for (const key of peer.inlineQueues.keys()) drainInline(id, key);
        }
      } while (drainDirty);
    } finally {
      draining = false;
      drainDirty = false;
    }
  };
  const ensurePreListenerSweepTimer = () => {
    if (!preListenerSweepTimer) {
      preListenerSweepTimer = setTimeout(sweepPreListenerQueues, pendingDataTimeoutMs);
      unrefTimer(preListenerSweepTimer);
    }
  };
  const sweepPreListenerQueues = () => {
    preListenerSweepTimer = resetTimer(preListenerSweepTimer);
    const now2 = Date.now();
    let hasRemaining = false;
    for (const [peerId, byType] of preListenerQueues) {
      for (const [type, ring] of byType) {
        while (ring.length > 0 && now2 - ring[0].receivedAt > 1e4) ring.shift();
        if (ring.length === 0) byType.delete(type);
        else hasRemaining = true;
      }
      if (byType.size === 0) preListenerQueues.delete(peerId);
    }
    if (hasRemaining) ensurePreListenerSweepTimer();
  };
  const bufferPreListenerInline = (message, dataSlice, admitted = false, alreadyOwned = false, receivedAt = Date.now()) => {
    const now2 = Date.now();
    let byType = preListenerQueues.get(message.peerId);
    if (!byType) {
      byType = /* @__PURE__ */ new Map();
      preListenerQueues.set(message.peerId, byType);
    }
    let ring = byType.get(message.type);
    if (!ring) {
      ring = [];
      byType.set(message.type, ring);
    }
    while (ring.length > 0 && now2 - ring[0].receivedAt > 1e4) ring.shift();
    if (ring.length >= maxPreListenerMessages) ring.shift();
    ring.push({
      admitted,
      message,
      data: alreadyOwned ? dataSlice : dataSlice.slice(),
      receivedAt
    });
    ensurePreListenerSweepTimer();
  };
  const createTransferBase = (message, scope) => ({
    message,
    scope,
    unbindScopeAbort: null,
    controller: null,
    lastSeenAt: Date.now(),
    timer: null
  });
  const ensureIdleTimer = (transfer) => {
    if (!isCurrent(transfer) || transfer.timer) return;
    transfer.timer = startIdleTimer(() => transfer.lastSeenAt, () => {
      rejectRx(transfer, "action transfer timed out");
      drain();
    }, (nextTimer) => {
      if (isCurrent(transfer)) transfer.timer = nextTimer;
      else clearTimeout(nextTimer);
    });
  };
  const enqueueTransfer = (transfer, deferTimer = false) => {
    const { peerId } = transfer.message;
    let peer = peers.get(peerId);
    if (pendingCount >= maxPendingTransfers || (peer?.pendingCount ?? 0) >= maxPendingPerPeer) {
      notifyRejected(transfer.message, "too many pending transfers", transfer.scope, transfer.kind === "bulk" ? transfer.transferId : void 0);
      return false;
    }
    if (!peer) {
      peer = {
        bulkTransfers: /* @__PURE__ */ new Map(),
        inlineQueues: /* @__PURE__ */ new Map(),
        activeBulk: null,
        pendingCount: 0
      };
      peers.set(peerId, peer);
    }
    peer.pendingCount++;
    pendingCount++;
    if (transfer.kind === "inline") {
      const queue = peer.inlineQueues.get(transfer.queueKey) ?? [];
      queue.push(transfer);
      peer.inlineQueues.set(transfer.queueKey, queue);
    } else {
      peer.bulkTransfers.set(transfer.transferId, transfer);
      transitionBulk(transfer, { phase: "pending" });
    }
    if (!deferTimer) ensureIdleTimer(transfer);
    if (transfer.scope) {
      const sig = transfer.scope[1];
      const cancel = () => {
        rejectRx(transfer, "receive cancelled");
        drain();
      };
      if (sig.aborted) {
        cancel();
        return false;
      }
      const ac = new AbortController();
      sig.addEventListener("abort", cancel, {
        once: true,
        signal: ac.signal
      });
      transfer.unbindScopeAbort = () => ac.abort();
    }
    return true;
  };
  const flushPreListenerType = (type, registration) => {
    const isFlushable = () => Boolean(registration.receiver || registration.receiveGate);
    if (!isFlushable()) return;
    const now2 = Date.now();
    for (const peerId of Array.from(preListenerQueues.keys())) {
      if (!isFlushable()) break;
      while (isFlushable()) {
        const byType = preListenerQueues.get(peerId);
        const ring = byType?.get(type);
        if (!ring || ring.length === 0) {
          if (byType) {
            byType.delete(type);
            if (byType.size === 0) preListenerQueues.delete(peerId);
          }
          break;
        }
        if (now2 - ring[0].receivedAt > 1e4) {
          ring.shift();
          continue;
        }
        if (ring[0].admitted && !registration.receiver) break;
        const entry = ring.shift();
        if (ring.length === 0) {
          byType.delete(type);
          if (byType.size === 0) preListenerQueues.delete(peerId);
        }
        if (entry.message.size > payloadLimit(registration)) {
          notifyRejected(entry.message, sizeLimitMsg);
          continue;
        }
        if (entry.admitted || registration.receiver && !registration.receiveGate && !peers.get(peerId)?.inlineQueues.has(type)) {
          let payload;
          try {
            payload = decodePayload(entry.data, entry.message.format, false);
          } catch {
            if (byType) {
              byType.delete(type);
              if (byType.size === 0) preListenerQueues.delete(peerId);
            }
            failPeer(peerId, invalidPayloadMsg);
            break;
          }
          deliverPayload(registration, payload, peerId, entry.message.metadata);
        } else {
          const transfer = {
            ...createTransferBase(entry.message),
            kind: "inline",
            queueKey: type,
            state: {
              phase: "pending",
              data: entry.data
            }
          };
          if (enqueueTransfer(transfer, true)) {
            drainInline(peerId, type);
            ensureIdleTimer(transfer);
          }
        }
      }
    }
  };
  const resolveAdmission = (message, bulkId) => {
    const registration = rxActions.get(message.type);
    if (!registration) {
      if (bulkId !== void 0) sendControl(message.peerId, bulkId, rejectedKind, "unregistered action");
      return null;
    }
    const scope = registration.receiveScope?.(message.peerId, message.metadata);
    if (scope === null || scope?.[1].aborted) {
      if (bulkId !== void 0) sendControl(message.peerId, bulkId, rejectedKind, "unexpected response");
      return null;
    }
    if (message.size > payloadLimit(registration)) {
      notifyRejected(message, sizeLimitMsg, scope, bulkId);
      return null;
    }
    return [registration, scope];
  };
  const clearPeer = (peerId) => {
    for (const transfer of outgoing.get(peerId)?.values() ?? []) transfer.fail(disconnectedTransferErr());
    outgoing.delete(peerId);
    outgoingInlineQueues.delete(peerId);
    preListenerQueues.delete(peerId);
    const peer = peers.get(peerId);
    if (peer) {
      for (const transfer of Array.from(peer.bulkTransfers.values())) releaseTransfer(transfer);
      for (const queue of Array.from(peer.inlineQueues.values())) queue.slice().forEach((transfer) => {
        releaseTransfer(transfer);
      });
    }
    drain();
  };
  const raceAbort = (p, signal) => new Promise((resolve, reject) => {
    const onAbort = () => {
      try {
        checkAborted(signal);
      } catch (err) {
        reject(err);
      }
    };
    if (signal.aborted) {
      onAbort();
      return;
    }
    const ac = new AbortController();
    signal.addEventListener("abort", onAbort, {
      once: true,
      signal: ac.signal
    });
    p.then(resolve, reject).finally(() => {
      ac.abort();
    });
  });
  const sendFrameToTransport = async (transport, bytes, check, signal, transferId, isOffer, initialDrain, onBeforeSend, onSendFailed) => {
    check();
    const drainRes = initialDrain ?? transport.waitForDrain(signal);
    if (drainRes !== true) {
      if (!await drainRes) {
        checkAborted(signal);
        throw makeActionError("disconnected", "data channel stopped draining");
      }
      check();
    }
    onBeforeSend?.();
    try {
      transport.sendFrame(bytes, transferId, isOffer);
    } catch {
      const err = disconnectedTransferErr();
      onSendFailed?.(err);
      throw err;
    }
  };
  const sendBulkToPeer = async (peerId, transport, offerFrame, transferId, source, size, metadata, progressCb, signal) => {
    const { promise: permission, resolve: acceptOffer, reject: rejectOffer } = Promise.withResolvers();
    permission.catch(noOp2);
    const transfers = outgoing.get(peerId) ?? /* @__PURE__ */ new Map();
    if (transfers.has(transferId)) throw mkErr("action transfer id in use");
    outgoing.set(peerId, transfers);
    const failTransfer = (error, fromReceiver = false, didSendOfferOverride) => {
      if (isBulkSettled(bulkState)) return;
      let didSendOffer = true;
      if (bulkState.phase === "offering") {
        didSendOffer = bulkState.sent;
        clearTimeout(bulkState.timer);
        bulkState = {
          phase: "failed",
          error,
          fromReceiver,
          didSendOffer: didSendOfferOverride ?? didSendOffer
        };
        rejectOffer(error);
        return;
      }
      bulkState = {
        phase: "failed",
        error,
        fromReceiver,
        didSendOffer: didSendOfferOverride ?? didSendOffer
      };
    };
    let bulkState = {
      phase: "offering",
      sent: false,
      timer: startIdleTimer(() => bulkState.phase === "offering" ? bulkState.lastSeen : 0, () => failTransfer(makeActionError("timeout", "action offer timed out")), (nextTimer) => {
        if (bulkState.phase === "offering") bulkState.timer = nextTimer;
        else clearTimeout(nextTimer);
      }),
      lastSeen: Date.now()
    };
    const currentBulkState = () => bulkState;
    const check = () => {
      if (bulkState.phase === "failed") throw bulkState.error;
      try {
        checkAborted(signal);
        if (!transport.isOpen) throw disconnectedTransferErr();
      } catch (err) {
        failTransfer(err);
        throw err;
      }
    };
    transfers.set(transferId, {
      accept: () => {
        if (bulkState.phase === "offering" && bulkState.sent) {
          clearTimeout(bulkState.timer);
          bulkState = { phase: "streaming" };
          acceptOffer();
          return true;
        }
        return false;
      },
      fail: (error, fromReceiver = false) => {
        failTransfer(error, fromReceiver);
      },
      touch: () => {
        if (bulkState.phase === "offering") bulkState.lastSeen = Date.now();
      }
    });
    const abortCleanup = signal ? new AbortController() : null;
    if (abortCleanup && signal) signal.addEventListener("abort", () => {
      try {
        checkAborted(signal);
      } catch (error) {
        failTransfer(error);
      }
    }, {
      once: true,
      signal: abortCleanup.signal
    });
    try {
      const useWideChunks = (transport.maxBulkFrameBytes ?? 16384) >= maxBulkFrameBytes;
      const txChunkSize = useWideChunks ? maxChunkSize : minChunkSize;
      let peerOfferFrame = offerFrame;
      if (useWideChunks) {
        peerOfferFrame = offerFrame.slice();
        peerOfferFrame[1] = peerOfferFrame[1] | wideBulkFlag;
      }
      await sendFrameToTransport(transport, peerOfferFrame, check, signal, transferId, true, void 0, () => {
        if (bulkState.phase === "offering") bulkState.sent = true;
      }, (err) => {
        failTransfer(err, false, false);
      });
      await permission;
      for (let offset = 0; offset < size; offset += txChunkSize) {
        check();
        const length = Math.min(txChunkSize, size - offset);
        const bytes = buildControlPacket(chunkKind, transferId, chunkHeaderSize + length);
        viewOf(bytes).setFloat64(controlHeaderSize, offset);
        bytes.set(source instanceof Uint8Array ? source.subarray(offset, offset + length) : new Uint8Array(await source.slice(offset, offset + length).arrayBuffer()), chunkHeaderSize);
        await sendFrameToTransport(transport, bytes, check, signal, transferId);
        transfers.forEach((t) => t.touch());
        progressCb?.((offset + length) / size, peerId, metadata);
      }
      check();
      if (currentBulkState().phase === "streaming") bulkState = { phase: "done" };
    } catch (error) {
      failTransfer(error);
      const failedState = currentBulkState();
      if (failedState.phase === "failed" && failedState.didSendOffer && !failedState.fromReceiver && transport.isOpen && transport.bufferedAmount <= maxControlBufferedBytes) sendControlFrame(peerId, transport, transferId, cancelledKind);
      throw failedState.phase === "failed" ? failedState.error : error;
    } finally {
      const finalState = currentBulkState();
      if (finalState.phase === "offering") clearTimeout(finalState.timer);
      abortCleanup?.abort();
      transfers.delete(transferId);
      if (!transfers.size && outgoing.get(peerId) === transfers) outgoing.delete(peerId);
    }
  };
  const handleControlOrChunk = (peerId, bytes, kind, view) => {
    if (bytes.length < controlHeaderSize || (kind === acceptedKind || kind === cancelledKind) && bytes.length !== controlHeaderSize || kind === rejectedKind && bytes.length > 206) {
      failPeer(peerId, invalidActionMsg("control"));
      return;
    }
    const id = view.getUint32(2);
    if (kind === acceptedKind) {
      const transfers = outgoing.get(peerId);
      if (transfers?.get(id)?.accept()) transfers.forEach((t) => t.touch());
      return;
    }
    if (kind === rejectedKind) {
      outgoing.get(peerId)?.get(id)?.fail(makeActionError("rejected", decodeBytes(bytes.subarray(controlHeaderSize))), true);
      return;
    }
    if (kind === cancelledKind) {
      const transfer2 = peers.get(peerId)?.bulkTransfers.get(id);
      if (transfer2) {
        releaseTransfer(transfer2);
        transfer2.scope?.[3]("response cancelled by sender");
      }
      drain();
      return;
    }
    const offset = bytes.length >= chunkHeaderSize ? view.getFloat64(controlHeaderSize) : NaN;
    const chunkData = bytes.subarray(chunkHeaderSize);
    const transfer = peers.get(peerId)?.bulkTransfers.get(id);
    if (!transfer) return;
    const totalSize = transfer.message.size;
    const rxChunkSize = transfer.chunkSize;
    if (!bulkPhaseClass[transfer.state.phase].active || !Number.isSafeInteger(offset) || offset < 0 || offset >= totalSize || offset % rxChunkSize !== 0 || !chunkData.length || chunkData.length !== Math.min(rxChunkSize, totalSize - offset)) {
      failPeer(peerId, invalidActionMsg("chunk"));
      return;
    }
    const rxState = beginReceivingChunks(transfer);
    if (!rxState) return;
    const chunkIdx = offset / rxChunkSize;
    const byteIdx = chunkIdx >>> 3;
    const bitMask = 1 << (chunkIdx & 7);
    if ((rxState.seenChunks[byteIdx] & bitMask) !== 0) {
      failPeer(peerId, invalidActionMsg("chunk"));
      return;
    }
    rxState.seenChunks[byteIdx] |= bitMask;
    rxState.data.set(chunkData, offset);
    rxState.offset += chunkData.length;
    const now2 = Date.now();
    transfer.lastSeenAt = now2;
    for (const queued of waitingBulk) if (queued.state.phase === "queued" && rxActions.get(queued.message.type)?.receiver) queued.lastSeenAt = now2;
    if (rxState.offset === totalSize) {
      const registration = rxActions.get(transfer.message.type);
      if (registration?.receiver) complete(transfer, registration, rxState.data, false);
      else parkCompletedBulk(transfer);
      drain();
    } else {
      const registration = rxActions.get(transfer.message.type);
      if (registration) emitRxProgress(registration, rxState.offset / totalSize, peerId, transfer.message.metadata);
    }
  };
  const makeWireAction = (type, options = {}) => {
    const sendToPending = Boolean(options.sendToPending);
    const receiveWhilePending = Boolean(options.receiveWhilePending);
    const { maxPayloadBytes, receiveScope } = options;
    const cached = actions.get(type);
    if (cached) {
      if (cached.sendToPending !== sendToPending || cached.receiveWhilePending !== receiveWhilePending || cached.maxPayloadBytes !== maxPayloadBytes || cached.receiveScope !== receiveScope) throw actionRedefinedErr(type);
      return cached.action;
    }
    const typeBytes = encodeBytes(type);
    if (!type || type.includes("\0") || typeBytes.length > 32) throw mkErr("action type must be 1\u201332 non-null UTF-8 bytes");
    const registration = {
      ...maxPayloadBytes === void 0 ? {} : { maxPayloadBytes },
      ...receiveScope ? { receiveScope } : {},
      receiver: null,
      receiveGate: null,
      onReject: null,
      onProgress: noOp2
    };
    rxActions.set(type, registration);
    const actionObj = {
      onMessage: (handler) => {
        registration.receiver = handler;
        flushPreListenerType(type, registration);
        drain();
      },
      onReceive: (handler) => {
        registration.receiveGate = handler;
        if (handler) flushPreListenerType(type, registration);
        drain();
      },
      onReject: (handler) => {
        registration.onReject = handler;
      },
      onProgress: (handler) => {
        registration.onProgress = handler;
      },
      send: async (data, targets, metadata, progressCb, signal) => {
        checkAborted(signal);
        if (data === void 0) throw mkErr("action data cannot be undefined");
        const [format, source] = toPayloadSource(data);
        const size = source instanceof Uint8Array ? source.byteLength : source.size;
        const metaJson = metadata === void 0 ? "" : toJson(metadata);
        const metaByteLen = metadata === void 0 ? 0 : utf8ByteLength(metaJson);
        if (metaByteLen > 16384 - offerHeaderSize) throw mkErr("action metadata is too large");
        const isSmall = inlineHeaderSize + metaByteLen + size <= maxActionFrameBytes;
        const transferId = isSmall ? 0 : nextTransferId++ >>> 0;
        const headerSize = isSmall ? inlineHeaderSize : offerHeaderSize;
        const startFrame = new Uint8Array(headerSize + metaByteLen + (isSmall ? size : 0));
        startFrame[0] = 3;
        startFrame[1] = (isSmall ? inlineKind : offerKind) | format << 4;
        startFrame.set(typeBytes, 2);
        const view = viewOf(startFrame);
        view.setUint16(34, metaByteLen);
        if (!isSmall) {
          view.setUint32(36, transferId);
          view.setFloat64(40, size);
        }
        if (metaByteLen > 0) encodeBytesInto(metaJson, startFrame.subarray(headerSize, headerSize + metaByteLen));
        if (isSmall) startFrame.set(source instanceof Uint8Array ? source : new Uint8Array(await source.arrayBuffer()), headerSize + metaByteLen);
        const isExplicitTarget = targets !== void 0 && targets !== null;
        if (!isExplicitTarget && isSmall && !sendToPending && broadcastInline) {
          const bcastResult = broadcastInline(startFrame, (peerId) => progressCb?.(1, peerId, metadata), signal);
          if (typeof bcastResult === "boolean" ? bcastResult : await bcastResult) return;
        }
        const rawIds = isExplicitTarget ? [targets].flat() : getPeerIds(sendToPending);
        const uniqueIds = [...new Set(rawIds)];
        if (isExplicitTarget && uniqueIds.length === 0) throw makeActionError("disconnected", "target peer list must not be empty");
        const resolvedTargets = [];
        for (const peerId of uniqueIds) {
          const transport = resolveTransport(peerId, sendToPending);
          if (!transport || !transport.isOpen) {
            if (isExplicitTarget) throw makeActionError("disconnected", noActivePeerMsg(peerId));
            continue;
          }
          resolvedTargets.push([peerId, transport]);
        }
        const pendingPromises = [];
        const pushPending = (p) => {
          p.catch(noOp2);
          pendingPromises.push(p);
        };
        for (const [peerId, transport] of resolvedTargets) if (isSmall) {
          checkAborted(signal);
          const prevQueue = outgoingInlineQueues.get(peerId);
          const drainRes = prevQueue ? void 0 : transport.waitForDrain(signal);
          if (drainRes === true) {
            try {
              transport.sendFrame(startFrame);
            } catch {
              throw disconnectedTransferErr();
            }
            progressCb?.(1, peerId, metadata);
            continue;
          }
          const task = (async () => {
            await prevQueue;
            await sendFrameToTransport(transport, startFrame, () => {
              checkAborted(signal);
              if (!transport.isOpen) throw disconnectedTransferErr();
            }, signal, void 0, void 0, drainRes);
            progressCb?.(1, peerId, metadata);
          })();
          const tail = task.catch(noOp2).finally(() => {
            if (outgoingInlineQueues.get(peerId) === tail) outgoingInlineQueues.delete(peerId);
          });
          outgoingInlineQueues.set(peerId, tail);
          pushPending(prevQueue && signal ? raceAbort(task, signal) : task);
        } else pushPending(sendBulkToPeer(peerId, transport, startFrame, transferId, source, size, metadata, progressCb, signal));
        if (pendingPromises.length > 0) await all2(pendingPromises);
      }
    };
    actions.set(type, {
      sendToPending,
      receiveWhilePending,
      maxPayloadBytes,
      receiveScope,
      action: actionObj
    });
    return actionObj;
  };
  const handleData = (peerId, data) => {
    if (data.byteLength < 2 || data.byteLength > 65536) {
      failPeer(peerId, invalidFrameMsg);
      return;
    }
    const bytes = new Uint8Array(data);
    if (bytes[0] !== 3) {
      failPeer(peerId, "incompatible action protocol version");
      return;
    }
    const kind = bytes[1] & 15;
    const format = bytes[1] >>> 4 & 3;
    const flags = bytes[1] >>> 6;
    const view = viewOf(bytes);
    if (kind > cancelledKind || format > binaryFormat || flags > (kind === offerKind ? 1 : 0) || kind > offerKind && format !== textFormat || kind !== chunkKind && bytes.length > 16384) {
      failPeer(peerId, invalidFrameMsg);
      return;
    }
    if (kind >= chunkKind) {
      handleControlOrChunk(peerId, bytes, kind, view);
      return;
    }
    const headerSize = kind === inlineKind ? inlineHeaderSize : offerHeaderSize;
    if (bytes.length < headerSize) {
      failPeer(peerId, invalidActionMsg("header"));
      return;
    }
    const type = decodeActionType(bytes);
    let registered = actions.get(type);
    if (!registered && onUnknownType) {
      onUnknownType(type);
      registered = actions.get(type);
    }
    if (!canReceiveFromPeer(peerId, Boolean(registered?.receiveWhilePending))) return;
    const metaLength = view.getUint16(34);
    const payloadIndex = headerSize + metaLength;
    const size = kind === inlineKind ? bytes.length - payloadIndex : view.getFloat64(40);
    const transferId = kind === offerKind ? view.getUint32(36) : 0;
    if (!type || payloadIndex > bytes.length || !Number.isSafeInteger(size) || size < 0 || kind === offerKind && (size === 0 || payloadIndex !== bytes.length)) {
      failPeer(peerId, invalidActionMsg("proposal"));
      return;
    }
    let metadata;
    try {
      if (metaLength) metadata = fromJson(decodeBytes(bytes.subarray(headerSize, payloadIndex)));
    } catch {
      failPeer(peerId, invalidActionMsg("metadata"));
      return;
    }
    const message = {
      peerId,
      type,
      format,
      size,
      metadata
    };
    if (kind === inlineKind) {
      const dataSlice = bytes.subarray(payloadIndex);
      const resolved2 = resolveAdmission(message);
      if (!resolved2) return;
      const [registration, scope] = resolved2;
      const queueKey = scope ? `${type}\0${scope[0]}` : type;
      const hasGate = Boolean(scope ? scope[2] : registration.receiveGate);
      if (registration.receiver && !hasGate && !peers.get(peerId)?.inlineQueues.has(queueKey)) {
        let payload;
        try {
          payload = decodePayload(dataSlice, format, true);
        } catch {
          failPeer(peerId, invalidPayloadMsg);
          return;
        }
        deliverPayload(registration, payload, peerId, metadata);
        return;
      }
      if (!registration.receiver && !hasGate && !peers.get(peerId)?.inlineQueues.has(queueKey)) {
        bufferPreListenerInline(message, dataSlice);
        return;
      }
      const transfer2 = {
        ...createTransferBase(message, scope),
        kind: "inline",
        queueKey,
        state: {
          phase: "pending",
          data: dataSlice.slice()
        }
      };
      if (enqueueTransfer(transfer2, true)) {
        drainInline(peerId, queueKey);
        ensureIdleTimer(transfer2);
      }
      return;
    }
    if (peers.get(peerId)?.bulkTransfers.has(transferId)) {
      failPeer(peerId, "duplicate action offer");
      return;
    }
    const resolved = resolveAdmission(message, transferId);
    if (!resolved) return;
    const transfer = {
      ...createTransferBase(message, resolved[1]),
      kind: "bulk",
      transferId,
      chunkSize: flags === 1 ? maxChunkSize : minChunkSize,
      state: { phase: "closed" }
    };
    if (enqueueTransfer(transfer)) drain();
  };
  return {
    makeWireAction,
    handleData,
    clearPeer
  };
};

// node_modules/@trystero-p2p/core/dist/peer-transport.mjs
var backpressureWaitTimeoutMs = 1e4;
var waitForBufferedAmountLow = (channel, signal, timeoutMs = backpressureWaitTimeoutMs) => {
  if (signal?.aborted) return false;
  if (channel.readyState !== "open" || channel.bufferedAmount <= (channel.bufferedAmountLowThreshold ?? 0)) return channel.readyState === "open";
  return new Promise((res) => {
    let settled = false;
    let timeout = null;
    const abortCleanup = new AbortController();
    const onBufferLow = () => finish(true);
    const onCloseOrError = () => finish(false);
    const toggleChannel = (op) => {
      channel[op]("bufferedamountlow", onBufferLow);
      channel[op]("close", onCloseOrError);
      channel[op]("error", onCloseOrError);
    };
    const finish = (didDrain) => {
      if (settled) return;
      settled = true;
      toggleChannel("removeEventListener");
      abortCleanup.abort();
      timeout = resetTimer(timeout);
      res(didDrain);
    };
    timeout = setTimeout(() => finish(false), timeoutMs);
    unrefTimer(timeout);
    toggleChannel("addEventListener");
    signal?.addEventListener("abort", onCloseOrError, {
      once: true,
      signal: abortCleanup.signal
    });
    if (channel.readyState !== "open" || signal?.aborted) {
      finish(false);
      return;
    }
    if (channel.bufferedAmount <= (channel.bufferedAmountLowThreshold ?? 0)) finish(true);
  });
};
var destroyAfterFlush = (peer, graceMs = 40, capMs = 150, onDone) => {
  if (peer.isDead) {
    onDone?.();
    return noOp2;
  }
  peer.setHandlers({
    connect: noOp2,
    data: noOp2,
    stream: noOp2,
    close: noOp2,
    error: noOp2
  });
  const channel = peer.channel;
  if (!channel || channel.readyState !== "open") {
    peer.destroy();
    onDone?.();
    return noOp2;
  }
  const hasEventTarget = typeof channel.addEventListener === "function";
  let state;
  const finish = () => {
    switch (state.phase) {
      case "done":
        return;
      case "grace-hold":
        resetTimer(state.graceTimer);
        resetTimer(state.capTimer);
        break;
      case "draining":
        resetTimer(state.capTimer);
        break;
      default:
        unreachable(state);
    }
    state = { phase: "done" };
    if (hasEventTarget) {
      channel.removeEventListener("bufferedamountlow", maybeFinish);
      channel.removeEventListener("close", finish);
      channel.removeEventListener("error", finish);
    }
    peer.destroy();
    onDone?.();
  };
  const isBufferDrained = () => channel.readyState !== "open" || typeof channel.bufferedAmount !== "number" || channel.bufferedAmount <= 0;
  const maybeFinish = () => {
    if (state.phase === "draining" && isBufferDrained()) finish();
  };
  const capTimer = setTimeout(finish, Math.max(graceMs, capMs));
  unrefTimer(capTimer);
  if (graceMs > 0) {
    const graceTimer = setTimeout(() => {
      if (state.phase === "grace-hold") {
        state = {
          phase: "draining",
          capTimer: state.capTimer
        };
        maybeFinish();
      }
    }, graceMs);
    unrefTimer(graceTimer);
    state = {
      phase: "grace-hold",
      graceTimer,
      capTimer
    };
  } else state = {
    phase: "draining",
    capTimer
  };
  if (hasEventTarget) {
    try {
      channel.bufferedAmountLowThreshold = 0;
    } catch {
    }
    channel.addEventListener("bufferedamountlow", maybeFinish);
    channel.addEventListener("close", finish);
    channel.addEventListener("error", finish);
  }
  if (graceMs <= 0) maybeFinish();
  return finish;
};
var createDirectPeerTransport = (peer, isCurrent) => ({
  get isOpen() {
    const channelState = peer.channel?.readyState;
    return (!isCurrent || isCurrent()) && !peer.isDead && channelState !== "closing" && channelState !== "closed";
  },
  get bufferedAmount() {
    return typeof peer.channel?.bufferedAmount === "number" ? peer.channel.bufferedAmount : 0;
  },
  get maxBulkFrameBytes() {
    const sctpMax = peer.connection?.sctp?.maxMessageSize;
    return typeof sctpMax === "number" && Number.isFinite(sctpMax) && sctpMax >= 65536 ? maxBulkFrameBytes : maxActionFrameBytes;
  },
  sendFrame: (bytes) => {
    peer.sendData(bytes);
  },
  waitForDrain: (signal) => {
    if (signal?.aborted || isCurrent && !isCurrent() || peer.isDead) return false;
    if (!peer.channel) return true;
    return waitForBufferedAmountLow(peer.channel, signal);
  },
  close: () => peer.destroy()
});

// node_modules/@trystero-p2p/core/dist/signal-handler.mjs
var signalKeys = [
  "offer",
  "answer",
  "candidate"
];
var maxSignalMessageChars = 131072;
var maxSignalOfferIdChars = 64;
var maxSignalSdpChars = 65536;
var maxSignalCandidateChars = 4096;
var maxTrackedSignalPeers = 256;
var decryptErrDedupeTtlMs = 6e4;
var signalPeerIdPattern = /^[0-9A-Za-z]{20}$/;
var signalIdPattern = /^[\w.~:!-]{1,64}$/;
var buildSignalAad = (type, peerId, offerId) => `${type}|${peerId}|${offerId}`;
var isValidSignalId = (value, maxLen) => typeof value === "string" && value.length > 0 && value.length <= maxLen && signalIdPattern.test(value);
var isValidSignalPeerId = (value) => typeof value === "string" && signalPeerIdPattern.test(value);
var isValidSignalOfferId = (value) => isValidSignalId(value, maxSignalOfferIdChars);
var toPayload = (msg) => {
  if (typeof msg === "string") {
    if (msg.length > maxSignalMessageChars) return null;
    try {
      const parsed = fromJson(msg);
      return isObj(parsed) ? parsed : null;
    } catch {
      return null;
    }
  }
  return isObj(msg) ? msg : null;
};
var getString = (payload, key) => typeof payload[key] === "string" && payload[key] ? payload[key] : void 0;
var isPeerHandle = (value) => Boolean(value && typeof value === "object" && typeof value.signal === "function" && typeof value.destroy === "function" && typeof value.setHandlers === "function");
var parseSignalEnvelope = (msg) => {
  const payload = toPayload(msg);
  if (!payload) return null;
  const isRawString = typeof msg === "string";
  const hasSignalContent = signalKeys.some((k) => k in payload);
  if ("peerId" in payload && !isValidSignalPeerId(payload["peerId"]) || (hasSignalContent || payload["offerId"] !== void 0) && !isValidSignalOfferId(payload["offerId"]) || signalKeys.some((k) => {
    if (!(k in payload)) return false;
    const val = payload[k];
    return typeof val !== "string" || val === "" || val.length > (k === "candidate" ? maxSignalCandidateChars : maxSignalSdpChars);
  }) || "peer" in payload && (isRawString || payload["peer"] !== void 0 && !isPeerHandle(payload["peer"]))) return null;
  return [
    getString(payload, "peerId") ?? "",
    getString(payload, "offer"),
    getString(payload, "answer"),
    getString(payload, "candidate"),
    getString(payload, "offerId"),
    isPeerHandle(payload["peer"]) ? payload["peer"] : void 0
  ];
};
var hasTurnServer = (config) => hasIceUrl([...config.turnConfig ?? [], ...config.rtcConfig?.iceServers ?? []], /^turns?:/i);
var isDeadConnState = (s) => s === "closed" || s === "failed";
var getConnectedPeerHealth = (peer) => {
  const { connection: pc, channel: ch } = peer;
  return peer.isDead || isDeadConnState(pc.connectionState) || isDeadConnState(pc.iceConnectionState) || ch?.readyState === "closing" || ch?.readyState === "closed" ? "stale" : !ch || ch.readyState !== "open" ? "transient" : "live";
};
var offerPostAnswerTtlMs = 23333;
var offerTtl = 57333;
var offerIdSize = 12;
var disconnectedPeerGraceMs = 7533;
var answeringTtlMs = 23333;
var isSlotAnnounceable = (slot) => !slot || slot.phase === "exhausted";
var hasCandidateSender = (slot) => slot?.phase === "retrying" || slot?.phase === "exhausted";
var clearRelaySlots = (slots) => {
  for (let i = 0; i < slots.length; i++) {
    const slot = slots[i];
    if (slot?.phase === "retrying") resetTimer(slot.retryTimer);
    slots[i] = void 0;
  }
  slots.length = 0;
};
var freezeRelayRetriesKeepSenders = (slots) => {
  for (let i = 0; i < slots.length; i++) {
    const slot = slots[i];
    if (!slot) continue;
    switch (slot.phase) {
      case "reserved":
        slots[i] = void 0;
        break;
      case "retrying":
        resetTimer(slot.retryTimer);
        slots[i] = {
          phase: "exhausted",
          sendCandidate: slot.sendCandidate
        };
        break;
      case "exhausted":
        break;
      default:
        unreachable(slot);
    }
  }
};
var clearOfferRelaySlot = (state, relayId) => {
  const current = state.relaySlots[relayId];
  if (!current) return;
  if (current.phase === "retrying") resetTimer(current.retryTimer);
  state.relaySlots[relayId] = void 0;
};
var clearOfferRelayIfReserved = (state, relayId) => {
  if (state?.relaySlots[relayId]?.phase === "reserved") state.relaySlots[relayId] = void 0;
};
var hasLiveOutboundOffer = (state, peer, offerId) => (state.outbound.phase === "advertising" || state.outbound.phase === "answered") && (!peer || state.outbound.peer === peer) && (offerId === void 0 || state.outbound.offerId === offerId);
var hasOutboundActivity = (state) => {
  switch (state.outbound.phase) {
    case "idle":
      return state.relaySlots.some(Boolean);
    case "allocating":
    case "advertising":
    case "answered":
      return true;
    default:
      return unreachable(state.outbound);
  }
};
var countPendingPeerConnections = (peerStates, excludePeerId) => {
  let count = 0;
  for (const [id, s] of peerStates) {
    if (id === excludePeerId || s.connection.phase === "connected") continue;
    if (s.outbound.phase === "allocating" || hasLiveOutboundOffer(s) && !s.outbound.peer.isDead) count++;
    if (s.inbound.phase === "answering" && !s.inbound.peer.isDead) count++;
  }
  return count;
};
var isPeerStateIdle = (s) => s.connection.phase === "disconnected" && s.inbound.phase === "idle" && !hasOutboundActivity(s);
var prunePeerStates = (peerStates) => {
  for (const [peerId, s] of peerStates) if (isPeerStateIdle(s)) peerStates.delete(peerId);
};
var counterAnnounceTimestamps = /* @__PURE__ */ new WeakMap();
var destroyAlive = (peer) => {
  if (peer && !peer.isDead) peer.destroy();
};
var resetAnsweringState = (state) => {
  counterAnnounceTimestamps.delete(state);
  if (state.inbound.phase === "answering") resetTimer(state.inbound.expiryTimer);
  state.inbound = { phase: "idle" };
};
var clearAnswering = (state, peer) => {
  if (state.inbound.phase === "answering" && state.inbound.peer === peer) {
    resetAnsweringState(state);
    if (state.connectedPeer !== peer) destroyAlive(peer);
  }
};
var markPeerConnected = (state, physical) => {
  if (state.inbound.phase === "answering" && state.inbound.peer !== physical) destroyAlive(state.inbound.peer);
  resetAnsweringState(state);
  state.connection = {
    phase: "connected",
    peer: physical,
    unhealthySince: null
  };
};
var detachConnectedPeer = (state, physical) => {
  if (state?.connection.phase === "connected" && state.connection.peer === physical) state.connection = { phase: "disconnected" };
};
var clearConnectedPeer = (state) => {
  if (state.connection.phase !== "connected") return;
  const { peer } = state.connection;
  state.connection = { phase: "disconnected" };
  destroyAlive(peer);
};
var resetOfferState = (state) => {
  counterAnnounceTimestamps.delete(state);
  clearRelaySlots(state.relaySlots);
  switch (state.outbound.phase) {
    case "idle":
    case "allocating":
      break;
    case "advertising":
    case "answered":
      resetTimer(state.outbound.expiryTimer);
      if (state.outbound.peer !== state.connectedPeer) destroyAlive(state.outbound.peer);
      break;
    default:
      unreachable(state.outbound);
  }
  state.outbound = { phase: "idle" };
  state.didReportFailure = false;
};
var createPeerState = () => ({
  outbound: { phase: "idle" },
  inbound: { phase: "idle" },
  connection: { phase: "disconnected" },
  relaySlots: [],
  didReportFailure: false,
  get offerPeer() {
    return hasLiveOutboundOffer(this) ? this.outbound.peer : null;
  },
  get answeringPeer() {
    return this.inbound.phase === "answering" ? this.inbound.peer : null;
  },
  get connectedPeer() {
    return this.connection.phase === "connected" ? this.connection.peer : null;
  }
});
var getState = (peerStates, peerId) => {
  const existing = peerStates.get(peerId);
  if (existing) return existing;
  if (peerStates.size >= maxTrackedSignalPeers) {
    let evictKey;
    let fallbackKey;
    for (const [k, s] of peerStates) {
      if (isPeerStateIdle(s)) {
        evictKey = k;
        break;
      }
      if (fallbackKey === void 0 && s.connection.phase === "disconnected") fallbackKey = k;
    }
    const targetKey = evictKey ?? fallbackKey;
    if (targetKey !== void 0) {
      const evicted = peerStates.get(targetKey);
      if (evicted) {
        destroyAlive(evicted.answeringPeer);
        resetOfferState(evicted);
        resetAnsweringState(evicted);
      }
      peerStates.delete(targetKey);
    }
  }
  const created = createPeerState();
  peerStates.set(peerId, created);
  return created;
};
var createSignalHandler = (ctx) => {
  const { appId, getRoomId, config, peerStates, getRootTopicPlaintext, rootTopicP, selfTopicP, toPlain, toCipher, isLeaving, onError, checkoutOffers, claimLeasedOffer, reclaimLeasedOffer, encryptOffer, initPeer: initPeerFn, connectPeer, disconnectPeer, announceIntervals, announceIntervalMs: announceIntervalMs2, getSelfIdNow, selfIdP, onPeerDiscovered, shouldConnectPeer } = ctx;
  const relaySignalPeers = [];
  const recentDecryptErrors = createBoundedCache(512);
  const dialBackoffs = createBoundedCache(512);
  const inFlightOfferDecrypts = /* @__PURE__ */ new Map();
  const getSelfId = () => selfIdP;
  const peerTopicOf = (peerId) => hashTopic(topicPath(getRootTopicPlaintext(), peerId));
  const atPendingCap = (peerId) => countPendingPeerConnections(peerStates, peerId) >= 64;
  const reportSdpFailure = (state, peerId) => {
    if (isLeaving() || state.connection.phase === "connected" || state.didReportFailure) return;
    state.didReportFailure = true;
    const turnConfigured = hasTurnServer(config);
    onError?.({
      code: "peer-connect-failed",
      peerId,
      turnConfigured,
      message: `could not connect to peer ${peerId} after exchanging SDP; ${turnConfigured ? "verify TURN server URLs and credentials" : "configure TURN via turnConfig or rtcConfig.iceServers"}`,
      appId,
      roomId: getRoomId()
    });
  };
  const reportDecryptErr = (peerId, stage, cause) => {
    const key = `${peerId}:${stage}`;
    const now2 = Date.now();
    const prev = recentDecryptErrors.get(key);
    if (prev !== void 0 && now2 - prev < decryptErrDedupeTtlMs) return;
    recentDecryptErrors.set(key, now2);
    onError?.({
      code: "decrypt-failed",
      peerId,
      stage,
      message: `failed to decrypt ${stage} (incorrect password or corrupted signal)`,
      appId,
      roomId: getRoomId(),
      cause
    });
  };
  const createAnsweringExpiryTimer = (peerId, peer) => {
    const timer = setTimeout(() => {
      const current = peerStates.get(peerId);
      if (!current || current.connection.phase === "connected" || current.inbound.phase !== "answering" || current.inbound.peer !== peer) return;
      if (current.inbound.didSendAnswer) reportSdpFailure(current, peerId);
      clearAnswering(current, peer);
      prunePeerStates(peerStates);
    }, answeringTtlMs);
    unrefTimer(timer);
    return timer;
  };
  const createOfferExpiryTimer = (peerId, offerId, ttlMs = offerTtl) => {
    const timer = setTimeout(() => {
      const current = peerStates.get(peerId);
      if (!current || current.connection.phase === "connected" || !hasLiveOutboundOffer(current, void 0, offerId)) return;
      if (current.outbound.phase === "answered") reportSdpFailure(current, peerId);
      resetOfferState(current);
      prunePeerStates(peerStates);
    }, ttlMs);
    unrefTimer(timer);
    return timer;
  };
  const bindOfferPeerHandlers = (state, peerId, peer, onSignal) => {
    const onClosedOrError = () => {
      if (state.offerPeer === peer && state.connection.phase !== "connected") {
        if (state.outbound.phase === "answered") reportSdpFailure(state, peerId);
        resetOfferState(state);
      }
      disconnectPeer(peer, peerId);
      prunePeerStates(peerStates);
    };
    peer.setHandlers({
      connect: () => {
        dialBackoffs.delete(peerId);
        connectPeer(peer, peerId);
      },
      ...onSignal ? { signal: onSignal } : {},
      close: onClosedOrError,
      error: onClosedOrError
    });
  };
  const ensureOffer = (state, peerId) => {
    switch (state.outbound.phase) {
      case "advertising":
        return Promise.resolve([
          state.outbound.peer,
          state.outbound.offerSdp,
          state.outbound.offerId
        ]);
      case "allocating":
        return state.outbound.promise;
      case "answered":
        return Promise.resolve(null);
      case "idle":
        break;
      default:
        return unreachable(state.outbound);
    }
    if (atPendingCap(peerId)) return Promise.resolve(null);
    const isAllocCanceled = () => isLeaving() || state.outbound.phase !== "allocating" || state.outbound.promise !== pending;
    const allocateOffer = async () => {
      const localSelfId = getSelfIdNow() ?? await getSelfId();
      let firstOffer;
      try {
        firstOffer = (await checkoutOffers(1, false, (peer2, oid) => encryptOffer(peer2, localSelfId, oid), offerIdSize))[0];
      } catch (error) {
        if (isAllocCanceled()) return null;
        throw error;
      }
      if (!firstOffer) {
        if (isAllocCanceled()) return null;
        throw mkErr("failed to allocate offer peer");
      }
      const { peer, offer } = firstOffer;
      const offerId = firstOffer.offerId || genId(offerIdSize);
      if (isAllocCanceled()) {
        peer.destroy();
        return null;
      }
      const bufferedCandidates = [];
      const expiryTimer = createOfferExpiryTimer(peerId, offerId);
      state.didReportFailure = false;
      state.outbound = {
        phase: "advertising",
        peer,
        offerId,
        offerSdp: offer,
        expiryTimer,
        bufferedCandidates
      };
      bindOfferPeerHandlers(state, peerId, peer, (signal) => {
        if (state.connection.phase !== "connected" && hasLiveOutboundOffer(state, peer, offerId)) {
          state.outbound.bufferedCandidates.push(signal);
          for (const slot of state.relaySlots) if (hasCandidateSender(slot)) slot.sendCandidate(signal);
        }
      });
      return [
        peer,
        offer,
        offerId
      ];
    };
    const pending = allocateOffer().finally(() => {
      if (state.outbound.phase === "allocating" && state.outbound.promise === pending) state.outbound = { phase: "idle" };
    });
    state.outbound = {
      phase: "allocating",
      promise: pending
    };
    return pending;
  };
  const transitionOutboundToAnswered = (state, peerId, peer, offerId) => {
    let bufferedCandidates = [];
    if (hasLiveOutboundOffer(state)) {
      resetTimer(state.outbound.expiryTimer);
      if (state.outbound.peer === peer && state.outbound.offerId === offerId) {
        bufferedCandidates = state.outbound.bufferedCandidates;
        freezeRelayRetriesKeepSenders(state.relaySlots);
      } else {
        clearRelaySlots(state.relaySlots);
        if (state.connectedPeer !== state.outbound.peer) destroyAlive(state.outbound.peer);
      }
    } else clearRelaySlots(state.relaySlots);
    state.outbound = {
      phase: "answered",
      peer,
      offerId,
      expiryTimer: createOfferExpiryTimer(peerId, offerId, offerPostAnswerTtlMs),
      bufferedCandidates
    };
  };
  const handleAnnouncement = async (relayId, peerId, signalPeer, retryAttempt = 0) => {
    const state = peerStates.get(peerId);
    if (!state || state.connection.phase === "connected" || state.inbound.phase !== "idle" || state.outbound.phase === "answered") {
      clearOfferRelayIfReserved(state, relayId);
      return;
    }
    if (state.relaySlots[relayId]?.phase !== "reserved") return;
    let peerTopic;
    let offerInfo;
    let localSelfId;
    try {
      [peerTopic, offerInfo, localSelfId] = await all2([
        peerTopicOf(peerId),
        ensureOffer(state, peerId),
        getSelfId()
      ]);
    } catch (err) {
      clearOfferRelayIfReserved(state, relayId);
      prunePeerStates(peerStates);
      throw err;
    }
    if (!offerInfo) {
      clearOfferRelayIfReserved(state, relayId);
      return;
    }
    if (isLeaving()) {
      resetOfferState(state);
      return;
    }
    const isStateConnected = (s) => s.connection.phase === "connected";
    if (isStateConnected(state) || state.inbound.phase !== "idle" || state.outbound.phase !== "advertising" || state.relaySlots[relayId]?.phase !== "reserved") {
      clearOfferRelayIfReserved(state, relayId);
      return;
    }
    const [offerPeer, offerSdp, offerId] = offerInfo;
    const sendCandidate = (signal) => {
      if (isLeaving() || state.connection.phase === "connected" || !hasLiveOutboundOffer(state, offerPeer, offerId) || signal.type !== "candidate") return;
      toCipher(signal, localSelfId, offerId).then((enc) => {
        if (!isLeaving() && state.connection.phase !== "connected" && hasLiveOutboundOffer(state, offerPeer, offerId)) signalPeer(peerTopic, toJson({
          peerId: localSelfId,
          offerId,
          candidate: enc.sdp
        }));
      }).catch(noOp2);
    };
    const retryTimer = setTimeout(() => {
      if (retryAttempt >= 2 || isLeaving() || state.connection.phase === "connected" || state.inbound.phase !== "idle" || state.outbound.phase !== "advertising" || state.outbound.peer !== offerPeer || state.outbound.offerId !== offerId) {
        const cur = peerStates.get(peerId);
        if (cur && cur.connection.phase !== "connected") {
          if (retryAttempt >= 2 && hasLiveOutboundOffer(cur, offerPeer, offerId)) cur.relaySlots[relayId] = {
            phase: "exhausted",
            sendCandidate
          };
          else clearOfferRelaySlot(cur, relayId);
          prunePeerStates(peerStates);
        }
        return;
      }
      state.relaySlots[relayId] = { phase: "reserved" };
      handleAnnouncement(relayId, peerId, signalPeer, retryAttempt + 1).catch((err) => {
        if (!isLeaving()) logErr("signal", err);
      });
    }, retryAttempt === 0 && announceIntervals[relayId] === void 0 ? 2e3 : (announceIntervals[relayId] ?? announceIntervalMs2) * 0.9);
    unrefTimer(retryTimer);
    signalPeer(peerTopic, toJson({
      peerId: localSelfId,
      offerId,
      offer: offerSdp
    }));
    state.relaySlots[relayId] = {
      phase: "retrying",
      retryTimer,
      sendCandidate
    };
    state.outbound.bufferedCandidates.forEach(sendCandidate);
  };
  const replayExistingAnswerIfMatch = async (state, relayId, peerId, offer, offerId, signalPeer) => {
    if (state.inbound.phase !== "answering" || state.inbound.peer.isDead || state.inbound.replay.offer !== offer || state.inbound.replay.offerId !== offerId) return;
    const { replay } = state.inbound;
    const lastSentAt = replay.lastSentAt[relayId];
    if (lastSentAt !== void 0 && Date.now() - lastSentAt < 1e3) return;
    replay.lastSentAt[relayId] = Date.now();
    const peerTopic = await peerTopicOf(peerId);
    if (!isLeaving() && state.connection.phase !== "connected" && state.inbound.phase === "answering" && state.inbound.replay === replay) {
      const send = (message) => {
        signalPeer(peerTopic, message);
      };
      replay.relays[relayId] = send;
      replay.messages.forEach(send);
    }
  };
  const decryptOfferDeduped = (peerId, offer, offerId) => {
    const key = `${peerId}|${offerId}|${offer}`;
    const existing = inFlightOfferDecrypts.get(key);
    if (existing) return existing;
    const task = toPlain({
      type: "offer",
      sdp: offer
    }, peerId, offerId).catch((err) => {
      reportDecryptErr(peerId, "offer", err);
      return null;
    }).finally(() => {
      inFlightOfferDecrypts.delete(key);
    });
    inFlightOfferDecrypts.set(key, task);
    return task;
  };
  const handleOffer = async (relayId, peerId, offer, offerId, signalPeer) => {
    if (!offerId) return;
    const localSelfId = getSelfIdNow() ?? await getSelfId();
    if (shouldConnectPeer && !shouldConnectPeer(peerId, "inbound")) return;
    const existingState = peerStates.get(peerId);
    if (existingState && (existingState.inbound.phase === "answering" || existingState.outbound.phase === "answered")) return replayExistingAnswerIfMatch(existingState, relayId, peerId, offer, offerId, signalPeer);
    if (existingState && hasOutboundActivity(existingState) && localSelfId < peerId) return;
    if (atPendingCap(peerId)) return;
    const plainOffer = await decryptOfferDeduped(peerId, offer, offerId);
    if (!plainOffer || isLeaving()) return;
    const state = getState(peerStates, peerId);
    if (state.connection.phase === "connected") return;
    if (state.inbound.phase === "answering" || state.outbound.phase === "answered") return replayExistingAnswerIfMatch(state, relayId, peerId, offer, offerId, signalPeer);
    if (hasOutboundActivity(state)) {
      if (localSelfId < peerId) return;
      resetOfferState(state);
    }
    if (atPendingCap(peerId)) {
      prunePeerStates(peerStates);
      return;
    }
    const answerPeer = initPeerFn(false, config);
    const replay = {
      offer,
      offerId,
      messages: [],
      lastSentAt: [],
      relays: []
    };
    replay.lastSentAt[relayId] = Date.now();
    const expiryTimer = createAnsweringExpiryTimer(peerId, answerPeer);
    let preAnswerCandidates = [];
    state.didReportFailure = false;
    state.inbound = {
      phase: "answering",
      peer: answerPeer,
      offerId,
      expiryTimer,
      didSendAnswer: false,
      replay
    };
    const isActiveAnswering = (s) => !isLeaving() && s.inbound.phase === "answering" && s.inbound.peer === answerPeer && !answerPeer.isDead;
    const onClosedOrError = () => {
      if (state.inbound.phase === "answering" && state.inbound.peer === answerPeer && state.connection.phase !== "connected" && state.inbound.didSendAnswer) reportSdpFailure(state, peerId);
      clearAnswering(state, answerPeer);
      disconnectPeer(answerPeer, peerId);
      prunePeerStates(peerStates);
    };
    answerPeer.setHandlers({
      connect: () => {
        dialBackoffs.delete(peerId);
        connectPeer(answerPeer, peerId);
      },
      close: onClosedOrError,
      error: onClosedOrError
    });
    if (answerPeer.isDead) {
      clearAnswering(state, answerPeer);
      prunePeerStates(peerStates);
      return;
    }
    const peerTopic = await peerTopicOf(peerId);
    if (!isActiveAnswering(state) || state.inbound.replay !== replay) return;
    replay.relays[relayId] = (message) => {
      signalPeer(peerTopic, message);
    };
    let publishQueue = Promise.resolve();
    const enqueueEncryptedPublish = (signal) => {
      publishQueue = publishQueue.then(async () => {
        const enc = await toCipher(signal, localSelfId, offerId);
        if (!isActiveAnswering(state)) return;
        const isAnswer = signal.type === "answer";
        const message = toJson({
          peerId: localSelfId,
          offerId,
          ...isAnswer ? { answer: enc.sdp } : { candidate: enc.sdp }
        });
        const now2 = Date.now();
        replay.messages.push(message);
        replay.relays.forEach((send, id) => {
          if (send) {
            replay.lastSentAt[id] = now2;
            send(message);
          }
        });
        if (isAnswer && preAnswerCandidates) {
          state.inbound.didSendAnswer = true;
          const queued = preAnswerCandidates;
          preAnswerCandidates = null;
          queued.forEach(enqueueEncryptedPublish);
        }
      }).catch(noOp2);
    };
    answerPeer.setHandlers({ signal: (signal) => {
      if (!isActiveAnswering(state) || signal.type !== "answer" && signal.type !== "candidate") return;
      if (signal.type === "candidate" && preAnswerCandidates) preAnswerCandidates.push(signal);
      else enqueueEncryptedPublish(signal);
    } });
    await answerPeer.signal(plainOffer);
  };
  const handleCandidate = async (peerId, candidate, offerId, peer) => {
    if (!offerId) return;
    const state = peerStates.get(peerId);
    if (!peer && !state?.offerPeer && !state?.answeringPeer) return;
    let plainCandidate;
    try {
      plainCandidate = await toPlain({
        type: candidateType,
        sdp: candidate
      }, peerId, offerId);
    } catch {
      return;
    }
    const currentState = peerStates.get(peerId);
    const targetPeer = peer && !peer.isDead ? peer : currentState && hasLiveOutboundOffer(currentState, void 0, offerId) ? currentState.outbound.peer : currentState?.inbound.phase === "answering" && currentState.inbound.offerId === offerId ? currentState.inbound.peer : null;
    if (targetPeer && !targetPeer.isDead) targetPeer.signal(plainCandidate);
  };
  const handleAnswer = async (peerId, answer, offerId, peer) => {
    if (!offerId) return;
    if (shouldConnectPeer && !shouldConnectPeer(peerId, peer ? "outbound" : "inbound")) {
      if (peer) {
        reclaimLeasedOffer(peer);
        destroyAlive(peer);
      } else {
        const currentState = peerStates.get(peerId);
        if (currentState && hasLiveOutboundOffer(currentState, void 0, offerId)) resetOfferState(currentState);
      }
      return;
    }
    const localSelfId = getSelfIdNow() ?? await getSelfId();
    let plainAnswer;
    try {
      plainAnswer = await toPlain({
        type: "answer",
        sdp: answer
      }, peerId, offerId);
    } catch (err) {
      if (peer) {
        reclaimLeasedOffer(peer);
        destroyAlive(peer);
      }
      reportDecryptErr(peerId, "answer", err);
      return;
    }
    if (peer) {
      if (!claimLeasedOffer(peer) || peer.isDead) {
        destroyAlive(peer);
        return;
      }
      const state2 = getState(peerStates, peerId);
      if (state2.connection.phase === "connected" || state2.outbound.phase === "answered" || state2.inbound.phase === "answering" && !state2.inbound.peer.isDead && localSelfId > peerId) {
        peer.destroy();
        return;
      }
      if (state2.inbound.phase === "answering") clearAnswering(state2, state2.inbound.peer);
      resetOfferState(state2);
      transitionOutboundToAnswered(state2, peerId, peer, offerId);
      bindOfferPeerHandlers(state2, peerId, peer);
      peer.signal(plainAnswer);
      return;
    }
    const state = peerStates.get(peerId);
    if (!state || state.outbound.phase !== "advertising" || state.outbound.offerId !== offerId || state.outbound.peer.isDead) return;
    const offerPeer = state.outbound.peer;
    transitionOutboundToAnswered(state, peerId, offerPeer, offerId);
    offerPeer.signal(plainAnswer);
  };
  const sendDirectPing = (peerId, localSelfId, state, signalPeer) => peerTopicOf(peerId).then((peerSelfTopic) => {
    if (!isLeaving() && state.connection.phase !== "connected" && state.inbound.phase === "idle" && state.outbound.phase !== "answered") signalPeer(peerSelfTopic, toJson({ peerId: localSelfId }));
  });
  return {
    handleMessage: (relayId) => async (topic, msg, signalPeer) => {
      try {
        if (isLeaving()) return;
        relaySignalPeers[relayId] = signalPeer;
        const parsed = parseSignalEnvelope(msg);
        if (!parsed) return;
        const [peerId, offer, answer, candidate, offerId, peer] = parsed;
        const knownSelfId = getSelfIdNow();
        if (!peerId || knownSelfId && peerId === knownSelfId) return;
        const [rootTopic, selfTopic, localSelfId] = await all2([
          rootTopicP,
          selfTopicP,
          getSelfId()
        ]);
        if (peerId === localSelfId || isLeaving() || topic !== rootTopic && topic !== selfTopic) return;
        onPeerDiscovered?.(peerId, relayId, signalPeer);
        const state = peerStates.get(peerId);
        if (state?.connection.phase === "connected") {
          const health = getConnectedPeerHealth(state.connection.peer);
          if (health === "live") {
            state.connection.unhealthySince = null;
            return;
          }
          if (health === "stale") clearConnectedPeer(state);
          else {
            const nowMs = Date.now();
            if (nowMs - (state.connection.unhealthySince ??= nowMs) < disconnectedPeerGraceMs) return;
            clearConnectedPeer(state);
          }
        }
        if (!offer && !answer && !candidate) {
          if (shouldConnectPeer && !shouldConnectPeer(peerId, "outbound") || !peerStates.has(peerId) && atPendingCap(peerId)) return;
          const announceState = getState(peerStates, peerId);
          if (announceState.inbound.phase !== "idle" || announceState.connection.phase === "connected" || announceState.outbound.phase === "answered") return;
          if (localSelfId >= peerId && !announceState.offerPeer) {
            let lastSentByRelay = counterAnnounceTimestamps.get(announceState);
            if (!lastSentByRelay) {
              lastSentByRelay = [];
              counterAnnounceTimestamps.set(announceState, lastSentByRelay);
            }
            const lastSentAt = lastSentByRelay[relayId];
            if (lastSentAt !== void 0 && Date.now() - lastSentAt < 1e3) return;
            lastSentByRelay[relayId] = Date.now();
            await sendDirectPing(peerId, localSelfId, announceState, signalPeer);
            return;
          }
          if (isSlotAnnounceable(announceState.relaySlots[relayId])) {
            announceState.relaySlots[relayId] = { phase: "reserved" };
            await handleAnnouncement(relayId, peerId, signalPeer);
          }
          return;
        }
        if (offer) {
          await handleOffer(relayId, peerId, offer, offerId, signalPeer);
          return;
        }
        if (candidate) {
          await handleCandidate(peerId, candidate, offerId, peer);
          return;
        }
        if (answer) await handleAnswer(peerId, answer, offerId, peer);
      } catch (err) {
        if (!isLeaving()) logErr("signal", err);
      }
    },
    dialPeer: (peerId) => {
      if (!isValidSignalPeerId(peerId)) return;
      getSelfId().then((localSelfId) => {
        if (isLeaving() || !peerId || peerId === localSelfId || shouldConnectPeer && !shouldConnectPeer(peerId, "outbound") || !peerStates.has(peerId) && atPendingCap(peerId)) return;
        const state = getState(peerStates, peerId);
        if (state.connection.phase === "connected" || state.inbound.phase !== "idle" || state.outbound.phase !== "idle" || !relaySignalPeers.some(Boolean)) return;
        const now2 = Date.now();
        const backoff = dialBackoffs.get(peerId);
        if (backoff && now2 < backoff[1]) return;
        const attempts = (backoff?.[0] ?? 0) + 1;
        dialBackoffs.set(peerId, [attempts, now2 + Math.min(6e4, 2e3 * 2 ** (attempts - 1))]);
        relaySignalPeers.forEach((signalPeer, relayId) => {
          if (!signalPeer) return;
          if (localSelfId < peerId) {
            if (state.outbound.phase !== "answered" && isSlotAnnounceable(state.relaySlots[relayId])) {
              state.relaySlots[relayId] = { phase: "reserved" };
              handleAnnouncement(relayId, peerId, signalPeer).catch((err) => {
                if (!isLeaving()) logErr("signal", err);
              });
            }
          } else sendDirectPing(peerId, localSelfId, state, signalPeer).catch(noOp2);
        });
      }).catch((err) => {
        if (!isLeaving()) logErr("signal", err);
      });
    }
  };
};

// node_modules/@trystero-p2p/core/dist/offer-manager.mjs
var offerLeaseTtlMs = 18e4;
var defaultOfferIdSize = 20;
var offerRoomLeftErr = /* @__PURE__ */ mkErr("room left while preparing offer");
var createOfferManager = (makeOffer) => {
  const leaseStates = /* @__PURE__ */ new WeakMap();
  const activeLeases = /* @__PURE__ */ new Set();
  let destroyed = false;
  const closeLease = (peer) => {
    const entry = leaseStates.get(peer);
    if (entry?.phase === "leased") resetTimer(entry.timer);
    activeLeases.delete(peer);
    leaseStates.set(peer, { phase: "closed" });
    peer.destroy();
  };
  const claimLeased = (peer) => {
    if (destroyed || peer.isDead) return false;
    const entry = leaseStates.get(peer);
    if (!entry) return true;
    switch (entry.phase) {
      case "leased":
        resetTimer(entry.timer);
        activeLeases.delete(peer);
        leaseStates.set(peer, { phase: "claimed" });
        return true;
      case "claimed":
        return true;
      case "closed":
        return false;
      default:
        return unreachable(entry);
    }
  };
  const reclaimLeased = (peer) => {
    if (leaseStates.get(peer)?.phase === "leased") closeLease(peer);
  };
  const checkout = (n, leaseOffers, encryptOffer, offerIdSize2 = defaultOfferIdSize) => {
    const toRecord = async (didRetry = false) => {
      if (destroyed) throw offerRoomLeftErr;
      const peer = makeOffer();
      const offerId = genId(offerIdSize2);
      try {
        const offer = await encryptOffer(peer, offerId);
        if (destroyed) throw offerRoomLeftErr;
        if (leaseOffers) {
          const timer = setTimeout(() => {
            if (leaseStates.get(peer)?.phase === "leased") closeLease(peer);
          }, offerLeaseTtlMs);
          unrefTimer(timer);
          leaseStates.set(peer, {
            phase: "leased",
            timer
          });
          activeLeases.add(peer);
          return {
            peer,
            offer,
            offerId,
            claim: () => {
              claimLeased(peer);
            },
            reclaim: () => reclaimLeased(peer)
          };
        }
        return {
          peer,
          offer,
          offerId
        };
      } catch (error) {
        peer.destroy();
        if (!didRetry && !destroyed) return toRecord(true);
        throw error;
      }
    };
    return all2(alloc(n, () => toRecord()));
  };
  return {
    checkout,
    getOffers: (n, encryptOffer) => checkout(n, true, encryptOffer),
    claimLeased,
    reclaimLeased,
    destroy: () => {
      if (destroyed) return;
      destroyed = true;
      for (const peer of Array.from(activeLeases)) closeLease(peer);
    }
  };
};

// node_modules/@trystero-p2p/core/dist/peer.mjs
var iceTimeout = 15e3;
var iceCandidateSettleMs = 150;
var disconnectedCloseDelayMs = 5e3;
var iceCandidateEvent = "icecandidate";
var iceStateEvent = "icegatheringstatechange";
var iceConnectionStateEvent = "iceconnectionstatechange";
var offerType = "offer";
var answerType = "answer";
var outOfRangePattern = /out of range/i;
var maxPendingRemoteCandidates = 128;
var maxRemoteCandidateSdpLength = 8192;
var peer_default = (initiator, config) => {
  const { trickleIce, rtcConfig, rtcPolyfill, turnConfig } = config;
  const iceServers = [...rtcConfig?.iceServers ?? defaultIceServers, ...turnConfig ?? []];
  const pc = new (rtcPolyfill ?? RTCPeerConnection)({
    ...rtcConfig,
    iceServers
  });
  let connectHandler;
  let closeHandler;
  let errorHandler;
  const pendingIceGathering = /* @__PURE__ */ new Set();
  const shouldTrickleIce = trickleIce !== false;
  const pendingRemoteCandidates = [];
  let activeCandidateFlush = null;
  const streamSenders = /* @__PURE__ */ new WeakMap();
  const trackSender = (stream, sender) => {
    let senders = streamSenders.get(stream);
    if (!senders) {
      senders = /* @__PURE__ */ new Set();
      streamSenders.set(stream, senders);
    }
    senders.add(sender);
  };
  let lifecycle = { phase: "open" };
  let negotiation = { phase: "idle" };
  let offerGeneration = 0;
  let dataState = { phase: "unbound-idle" };
  let signalHandler;
  const pendingSignals = [];
  let streamHandler;
  const pendingStreams = [];
  let dataChannel = null;
  let settledOffer;
  let resolveInitialOffer = null;
  const initialOfferP = initiator ? new Promise((resolve) => {
    resolveInitialOffer = resolve;
  }) : void 0;
  const settleInitialOffer = (signal) => {
    if (resolveInitialOffer) {
      const resolve = resolveInitialOffer;
      resolveInitialOffer = null;
      settledOffer = signal;
      resolve(signal);
    }
  };
  const clearDisconnectedGrace = () => {
    if (lifecycle.phase === "disconnected-grace") {
      resetTimer(lifecycle.timer);
      lifecycle = { phase: "open" };
    }
  };
  const emitClose = () => {
    if (lifecycle.phase === "closed") return;
    if (lifecycle.phase === "disconnected-grace") resetTimer(lifecycle.timer);
    lifecycle = { phase: "closed" };
    offerGeneration += 1;
    negotiation = { phase: "idle" };
    settleInitialOffer();
    if (dataState.phase === "unbound-buffering") {
      resetTimer(dataState.deadlineTimer);
      dataState.queue.length = 0;
    }
    dataState = { phase: "closed" };
    signalHandler = void 0;
    pendingSignals.length = 0;
    streamHandler = void 0;
    pendingStreams.length = 0;
    pendingRemoteCandidates.length = 0;
    pendingIceGathering.forEach((finish) => finish());
    closeHandler?.();
  };
  const isClosed = () => {
    if (lifecycle.phase !== "closed" && pc.connectionState === "closed") emitClose();
    return lifecycle.phase === "closed";
  };
  const emitSignal = (signal) => {
    if (isClosed()) return;
    if (signal.type === offerType) {
      const wasInitialOfferPending = resolveInitialOffer !== null;
      settleInitialOffer(signal);
      if (wasInitialOfferPending && !signalHandler && !pc.remoteDescription) return;
    }
    if (signalHandler) signalHandler(signal);
    else pendingSignals.push(signal);
  };
  const appendSignalHandler = (handler) => {
    if (isClosed()) return;
    if (signalHandler) {
      const prev = signalHandler;
      signalHandler = (sig) => {
        prev(sig);
        handler(sig);
      };
      return;
    }
    signalHandler = handler;
    for (const queued of pendingSignals.splice(0)) {
      if (isClosed() || !signalHandler) break;
      signalHandler(queued);
    }
  };
  const localDescriptionSignal = (peerConnection) => ({
    type: peerConnection.localDescription?.type ?? offerType,
    sdp: peerConnection.localDescription?.sdp ?? ""
  });
  const getRemoteUfrag = () => pc.remoteDescription?.sdp?.match(/a=ice-ufrag:(\S+)/)?.[1] ?? null;
  const canApplyRemoteCandidate = (candidate) => {
    if (!pc.remoteDescription) return false;
    const remoteMLineCount = (pc.remoteDescription.sdp?.match(/^m=/gm) ?? []).length;
    if (typeof candidate.sdpMLineIndex === "number" && remoteMLineCount > 0 && candidate.sdpMLineIndex >= remoteMLineCount) return false;
    const remoteUfrag = getRemoteUfrag();
    return !(remoteUfrag && candidate.usernameFragment && candidate.usernameFragment !== remoteUfrag);
  };
  const addIceCandidateSafe = async (candidate) => {
    try {
      await pc.addIceCandidate(candidate);
      return true;
    } catch (err) {
      if (err instanceof Error && outOfRangePattern.test(err.message) && typeof candidate.sdpMLineIndex === "number") return false;
      throw err;
    }
  };
  const queueRemoteCandidate = (candidate) => {
    if (isClosed()) return;
    if (pendingRemoteCandidates.length >= maxPendingRemoteCandidates) pendingRemoteCandidates.shift();
    pendingRemoteCandidates.push(candidate);
  };
  const flushPendingRemoteCandidates = async () => {
    if (isClosed() || !pc.remoteDescription) return;
    if (activeCandidateFlush) {
      await activeCandidateFlush;
      if (isClosed() || !pc.remoteDescription) return;
    }
    if (!pendingRemoteCandidates.length) return;
    const runFlush = (async () => {
      const stillPending = [];
      try {
        while (!isClosed() && pc.remoteDescription && pendingRemoteCandidates.length > 0) {
          const remoteUfrag = getRemoteUfrag();
          for (const candidate of pendingRemoteCandidates.splice(0)) {
            if (isClosed()) return;
            if (remoteUfrag && candidate.usernameFragment && candidate.usernameFragment !== remoteUfrag) continue;
            if (!canApplyRemoteCandidate(candidate) || !await addIceCandidateSafe(candidate)) stillPending.push(candidate);
          }
        }
      } finally {
        if (!isClosed() && stillPending.length > 0) {
          const tail = pendingRemoteCandidates.splice(0);
          for (const item of [...stillPending, ...tail]) queueRemoteCandidate(item);
        }
        activeCandidateFlush = null;
      }
    })();
    activeCandidateFlush = runFlush;
    await runFlush;
  };
  const addRemoteCandidate = async (candidate) => {
    if (activeCandidateFlush || !canApplyRemoteCandidate(candidate)) {
      queueRemoteCandidate(candidate);
      return;
    }
    if (!await addIceCandidateSafe(candidate)) queueRemoteCandidate(candidate);
  };
  const setupDataChannel = (channel) => {
    channel.binaryType = "arraybuffer";
    channel.bufferedAmountLowThreshold = 65535;
    const failData = () => {
      warn("excessive pre-handler data; disconnecting peer");
      channel.close();
      pc.close();
      emitClose();
    };
    channel.onmessage = (e) => {
      if (dataChannel !== channel || dataState.phase === "closed") return;
      const data = e.data;
      const maxFrameBytes = dataState.phase === "bound" ? maxBulkFrameBytes : maxRoomFrameBytes;
      if (!(data instanceof ArrayBuffer) && !ArrayBuffer.isView(data) || data.byteLength > maxFrameBytes) {
        failData();
        return;
      }
      switch (dataState.phase) {
        case "bound":
          dataState.handler(data);
          break;
        case "unbound-idle": {
          const deadlineTimer = setTimeout(failData, pendingDataTimeoutMs);
          unrefTimer(deadlineTimer);
          dataState = {
            phase: "unbound-buffering",
            queue: [data],
            deadlineTimer
          };
          break;
        }
        case "unbound-buffering":
          if (dataState.queue.length >= 64) {
            failData();
            return;
          }
          dataState.queue.push(data);
          break;
        default:
          unreachable(dataState);
      }
    };
    channel.onopen = () => {
      if (dataChannel === channel && !isClosed()) connectHandler?.();
    };
    channel.onclose = () => {
      if (dataChannel === channel) emitClose();
    };
    channel.onerror = ({ error }) => {
      if (dataChannel !== channel || isClosed() || error?.errorDetail === "sctp-failure" && (error.sctpCauseCode === 12 || /^User-Initiated Abort\b/.test(error.message))) return;
      errorHandler?.(toError(error, "data channel error"));
    };
  };
  const expectsTurnCandidate = hasIceUrl(iceServers, /^turns?:/i);
  const expectsStunCandidate = !expectsTurnCandidate && hasIceUrl(iceServers, /^stuns?:/i);
  const targetCandidatePattern = expectsTurnCandidate ? /\btyp relay\b/ : expectsStunCandidate ? /\btyp (?:srflx|relay|prflx)\b/ : /\btyp (?:host|srflx|relay|prflx)\b/;
  const waitForIceGathering = async (peerConnection) => {
    await new Promise((resolve) => {
      let done = false;
      let settleTimeout = null;
      const finish = () => {
        if (done) return;
        done = true;
        resetTimer(timeout);
        resetTimer(settleTimeout);
        peerConnection.removeEventListener(iceStateEvent, checkState);
        peerConnection.removeEventListener(iceCandidateEvent, onCandidate);
        pendingIceGathering.delete(finish);
        resolve();
      };
      const scheduleSettle = (candidateLine = "") => {
        if (done) return;
        const sdp = `${peerConnection.localDescription?.sdp ?? ""}
${candidateLine}`;
        if (targetCandidatePattern.test(sdp)) {
          resetTimer(settleTimeout);
          settleTimeout = setTimeout(finish, iceCandidateSettleMs);
          unrefTimer(settleTimeout);
        }
      };
      const checkState = () => {
        if (peerConnection.iceGatheringState === "complete" || isClosed()) finish();
        else scheduleSettle();
      };
      const onCandidate = (event) => {
        const { candidate } = event;
        if (candidate) scheduleSettle(candidate.candidate);
        else finish();
      };
      const timeout = setTimeout(finish, iceTimeout);
      unrefTimer(timeout);
      pendingIceGathering.add(finish);
      peerConnection.addEventListener(iceStateEvent, checkState);
      peerConnection.addEventListener(iceCandidateEvent, onCandidate);
      checkState();
    });
    return localDescriptionSignal(peerConnection);
  };
  const readLocalDescription = () => shouldTrickleIce ? localDescriptionSignal(pc) : waitForIceGathering(pc);
  const emitLocalDescriptionSignal = async (expectedGen) => {
    const signal = await readLocalDescription();
    if (isClosed() || expectedGen !== void 0 && offerGeneration !== expectedGen) return;
    emitSignal(signal);
    return signal;
  };
  if (initiator) {
    dataChannel = pc.createDataChannel("data");
    setupDataChannel(dataChannel);
  } else pc.ondatachannel = ({ channel }) => {
    if (dataChannel && dataChannel !== channel) {
      dataChannel.onopen = dataChannel.onclose = dataChannel.onmessage = dataChannel.onerror = null;
      dataChannel.close();
    }
    dataChannel = channel;
    setupDataChannel(channel);
  };
  const createOffer = async () => {
    if (isClosed() || negotiation.phase !== "idle" || pc.signalingState !== "stable") {
      if (isClosed()) settleInitialOffer();
      return;
    }
    const gen = ++offerGeneration;
    negotiation = {
      phase: "making-offer",
      gen
    };
    try {
      await pc.setLocalDescription();
      if (isClosed() || offerGeneration !== gen) return;
      return await emitLocalDescriptionSignal(gen);
    } catch (err) {
      if (offerGeneration !== gen) return;
      settleInitialOffer();
      errorHandler?.(toError(err, "failed to create local offer"));
    } finally {
      if (negotiation.phase === "making-offer" && negotiation.gen === gen) negotiation = { phase: "idle" };
    }
  };
  pc.onnegotiationneeded = () => {
    createOffer();
  };
  pc.onicecandidate = ({ candidate }) => {
    if (!shouldTrickleIce || !candidate || isClosed()) return;
    const candidatePayload = typeof candidate.toJSON === "function" ? candidate.toJSON() : {
      candidate: candidate.candidate,
      sdpMid: candidate.sdpMid,
      sdpMLineIndex: candidate.sdpMLineIndex,
      usernameFragment: candidate.usernameFragment
    };
    emitSignal({
      type: candidateType,
      sdp: JSON.stringify(candidatePayload)
    });
  };
  const isDisconnectedState = () => pc.connectionState === "disconnected" || pc.iceConnectionState === "disconnected";
  const handleConnectionStateChange = () => {
    if (lifecycle.phase === "closed") return;
    const cs = pc.connectionState;
    const is6 = pc.iceConnectionState;
    if (cs === "failed" || cs === "closed" || is6 === "failed" || is6 === "closed") {
      emitClose();
      return;
    }
    if (cs === "connected" || cs === "connecting" || is6 === "connected" || is6 === "completed" || is6 === "checking") {
      clearDisconnectedGrace();
      return;
    }
    if (isDisconnectedState() && lifecycle.phase === "open") {
      const timer = setTimeout(() => {
        if (lifecycle.phase !== "disconnected-grace") return;
        lifecycle = { phase: "open" };
        if (isDisconnectedState()) emitClose();
      }, disconnectedCloseDelayMs);
      unrefTimer(timer);
      lifecycle = {
        phase: "disconnected-grace",
        timer
      };
    }
  };
  pc.onconnectionstatechange = handleConnectionStateChange;
  pc.addEventListener(iceConnectionStateEvent, handleConnectionStateChange);
  pc.ontrack = (e) => {
    const stream = e.streams[0];
    if (stream && !isClosed()) {
      if (streamHandler) streamHandler(stream);
      else pendingStreams.push(stream);
    }
  };
  if (initiator) queueMicrotask(() => {
    if (!isClosed() && negotiation.phase === "idle" && pc.signalingState === "stable" && !pc.localDescription) pc.onnegotiationneeded?.(new Event("negotiationneeded"));
  });
  return {
    connection: pc,
    get channel() {
      return dataChannel;
    },
    get isDead() {
      return isClosed();
    },
    getOffer: async () => {
      if (!initiator) return;
      if (resolveInitialOffer !== null) return initialOfferP;
      if (settledOffer && !pc.remoteDescription) return settledOffer;
      return pc.localDescription?.type === offerType ? readLocalDescription() : settledOffer;
    },
    async signal(sdp) {
      if (isClosed()) return;
      if (sdp.type === "candidate") {
        if (sdp.sdp.length > maxRemoteCandidateSdpLength) return;
        try {
          const candidate = JSON.parse(sdp.sdp);
          if (candidate && typeof candidate === "object") await addRemoteCandidate(candidate);
        } catch (err) {
          errorHandler?.(toError(err, "failed to parse remote candidate"));
        }
        return;
      }
      if (dataChannel?.readyState === "open" && !sdp.sdp?.includes("a=rtpmap")) return;
      try {
        const rtcSdp = { ...sdp };
        if (sdp.type === offerType) {
          const isCollision = negotiation.phase === "making-offer" || pc.signalingState !== "stable" && negotiation.phase !== "applying-remote-answer";
          if (isCollision && initiator) return;
          offerGeneration += 1;
          if (negotiation.phase === "making-offer") negotiation = { phase: "idle" };
          if (isCollision && pc.signalingState !== "stable") await all2([pc.setLocalDescription({ type: "rollback" }), pc.setRemoteDescription(rtcSdp)]);
          else await pc.setRemoteDescription(rtcSdp);
          await flushPendingRemoteCandidates();
          await pc.setLocalDescription();
          return await emitLocalDescriptionSignal();
        }
        if (sdp.type === answerType) {
          negotiation = { phase: "applying-remote-answer" };
          try {
            await pc.setRemoteDescription(rtcSdp);
            await flushPendingRemoteCandidates();
          } finally {
            if (negotiation.phase === "applying-remote-answer") negotiation = { phase: "idle" };
          }
        }
      } catch (err) {
        if (!isClosed()) errorHandler?.(toError(err, "failed to apply remote signal"));
      }
    },
    sendData: (data) => {
      if (isClosed() || !dataChannel || dataChannel.readyState === "closing" || dataChannel.readyState === "closed") throw mkErr(peerDisconnectedMsg);
      dataChannel.send(data);
    },
    destroy: () => {
      clearDisconnectedGrace();
      settleInitialOffer();
      dataChannel?.close();
      if (pc.connectionState !== "closed") pc.close();
      emitClose();
    },
    setHandlers: (newHandlers) => {
      if ("connect" in newHandlers) connectHandler = newHandlers.connect;
      if ("close" in newHandlers) closeHandler = newHandlers.close;
      if ("error" in newHandlers) errorHandler = newHandlers.error;
      if ("data" in newHandlers && dataState.phase !== "closed") {
        const nextDataHandler = newHandlers.data;
        if (nextDataHandler) {
          let queuedData = [];
          if (dataState.phase === "unbound-buffering") {
            resetTimer(dataState.deadlineTimer);
            queuedData = dataState.queue.splice(0);
          }
          dataState = {
            phase: "bound",
            handler: nextDataHandler
          };
          for (const frame of queuedData) {
            if (dataState.phase !== "bound") break;
            dataState.handler(frame);
          }
        } else {
          if (dataState.phase === "unbound-buffering") resetTimer(dataState.deadlineTimer);
          dataState = { phase: "unbound-idle" };
        }
      }
      if (newHandlers.signal) appendSignalHandler(newHandlers.signal);
      if ("stream" in newHandlers && !isClosed()) {
        streamHandler = newHandlers.stream;
        if (streamHandler) for (const stream of pendingStreams.splice(0)) {
          if (isClosed() || !streamHandler) break;
          streamHandler(stream);
        }
      }
    },
    addStream: (stream) => {
      stream.getTracks().forEach((track) => {
        const sender = pc.addTrack(track, stream);
        if (sender) trackSender(stream, sender);
      });
    },
    removeStream: (stream) => {
      const senders = streamSenders.get(stream);
      if (senders) {
        streamSenders.delete(stream);
        senders.forEach((sender) => pc.removeTrack(sender));
        return;
      }
      const tracks = stream.getTracks();
      pc.getSenders().forEach((sender) => {
        if (sender.track && tracks.includes(sender.track)) pc.removeTrack(sender);
      });
    },
    addTrack: (track, stream) => {
      const sender = pc.addTrack(track, stream);
      if (sender && stream) trackSender(stream, sender);
    },
    removeTrack: (track, stream) => {
      const sender = pc.getSenders().find((s) => s.track === track);
      if (sender) {
        if (stream) streamSenders.get(stream)?.delete(sender);
        pc.removeTrack(sender);
      }
    },
    replaceTrack: (oldTrack, newTrack) => {
      const sender = pc.getSenders().find((s) => s.track === oldTrack);
      if (sender) return sender.replaceTrack(newTrack);
    }
  };
};
var defaultIceServers = [...alloc(3, (_, i) => `stun:stun${i || ""}.l.google.com:19302`), "stun:stun.cloudflare.com:3478"].map((url) => ({ urls: url }));

// node_modules/@trystero-p2p/core/dist/actions.mjs
var maxConcurrentRequestsPerPeer = 64;
var requestFailedMsg = "request failed";
var getEnvelopeRecord = (metadata) => isObj(metadata) && typeof metadata["r"] === "string" ? metadata : null;
var getRequestMetadata = (metadata) => {
  const record = getEnvelopeRecord(metadata);
  return record ? [record.r, Object.hasOwn(record, "m") ? record.m : void 0] : null;
};
var getResponseMetadata = (metadata) => {
  const record = getEnvelopeRecord(metadata);
  return record ? [record.r, typeof record.e === "string" ? record.e : void 0] : null;
};
var withMetadata = (context, metadata) => metadata === void 0 ? context : {
  ...context,
  metadata
};
var wrapAuthMetadata = (cert, userMetadata) => cert ? {
  [authMetaKey]: cert,
  ...userMetadata === void 0 ? {} : { m: userMetadata }
} : userMetadata;
var extractAuthMetadata = (wireMeta) => {
  if (isObj(wireMeta) && authMetaKey in wireMeta) {
    const rawCert = wireMeta[authMetaKey];
    return [validateRoleCertificateShape(rawCert) ? rawCert : void 0, Object.hasOwn(wireMeta, "m") ? wireMeta["m"] : void 0];
  }
  return [void 0, wireMeta];
};
var normalizeRequiredRoles = (roles2) => {
  if (roles2 === void 0) return [];
  const list = [roles2].flat().filter(Boolean);
  if (list.length === 0) throw mkErr("action roles must contain at least one non-empty role name");
  return [...new Set(list)].sort();
};
var sameSortedRoles = (a, b2) => a.length === b2.length && a.every((role, idx) => role === b2[idx]);
var createActionManager = (deps) => {
  const resolveTransport = deps.getTransport;
  const userIdOf = (peerId) => deps.getPeerUserId ? deps.getPeerUserId(peerId) : peerId;
  const rolesOf = (peerId) => deps.getPeerRoles ? [...deps.getPeerRoles(peerId)] : [];
  const hasActivePeer = (peerId) => Boolean(resolveTransport(peerId, false)?.isOpen);
  const publicActions = /* @__PURE__ */ Object.create(null);
  const internalActions = /* @__PURE__ */ new Map();
  const requestWaiters = /* @__PURE__ */ new Map();
  const activeRequestControllers = /* @__PURE__ */ new Map();
  const { makeWireAction, handleData, clearPeer: clearWirePeer } = createActionWireManager({
    resolveTransport,
    getPeerIds: deps.getPeerIds,
    canReceiveFromPeer: deps.canReceiveFromPeer,
    onPeerError: deps.onPeerError,
    ...deps.broadcastInline ? { broadcastInline: deps.broadcastInline } : {},
    ...deps.onUnknownType ? { onUnknownType: deps.onUnknownType } : {},
    ...deps.maxReceiveBytes === void 0 ? {} : { maxReceiveBytes: deps.maxReceiveBytes }
  });
  const toProgressBridge = (handler, metadata) => handler ? (progress, peerId) => {
    const res = handler(progress, withMetadata({
      peerId,
      userId: userIdOf(peerId)
    }, metadata));
    if (res && typeof res.then === "function") Promise.resolve(res).catch((err) => logErr("progress handler", err));
  } : void 0;
  const makeInternalAction = (type, options = {}) => {
    const wireType = type.startsWith("@_") ? type : `${"@_"}${type}`;
    const sendToPending = Boolean(options.sendToPending);
    const wireAction = makeWireAction(wireType, options);
    const existing = internalActions.get(wireType);
    if (existing) return existing;
    const [subProgress, emitProgress, , hasProgressListeners] = createEventEmitter("progress handler");
    const [subMessage, emitMessage] = createEventEmitter("internal action handler", (active) => {
      wireAction.onMessage(active ? (payload, peerId, metadata) => {
        emitMessage(payload, withMetadata({
          peerId,
          userId: userIdOf(peerId)
        }, metadata));
      } : null);
    });
    const [setReceiveGate, getReceiveGate] = initSingleHandler("onReceive", (handler) => {
      wireAction.onReceive(handler ? (ctx) => handler(withMetadata({
        peerId: ctx.peerId,
        userId: userIdOf(ctx.peerId),
        byteLength: ctx.byteLength,
        signal: ctx.signal
      }, ctx.metadata)) : null);
    });
    wireAction.onProgress((progress, peerId, metadata) => {
      if (hasProgressListeners()) emitProgress(progress, withMetadata({
        peerId,
        userId: userIdOf(peerId)
      }, metadata));
    });
    const action = lockMethods({
      send: (data, sendOpts = {}) => wireAction.send(data, deps.resolveSendTarget ? deps.resolveSendTarget(sendOpts.target, sendToPending) : sendOpts.target, sendOpts.metadata, toProgressBridge(sendOpts.onProgress, sendOpts.metadata), sendOpts.signal),
      onMessage: (handler, listenerOpts) => subMessage(handler, listenerOpts),
      onReceiveProgress: (handler, listenerOpts) => subProgress(handler, listenerOpts),
      onReceive: (handler, listenerOpts) => setReceiveGate(handler ?? getReceiveGate(), listenerOpts)
    }, [
      "onMessage",
      "onReceive",
      "onReceiveProgress"
    ]);
    internalActions.set(wireType, action);
    return action;
  };
  const closeWaiter = (waiter) => {
    const prev = waiter.state;
    switch (prev.phase) {
      case "done":
        return false;
      case "preparing":
        waiter.state = { phase: "done" };
        requestWaiters.delete(waiter.requestId);
        prev.controller.abort();
        return true;
      case "active":
        waiter.state = { phase: "done" };
        resetTimer(prev.timer);
        requestWaiters.delete(waiter.requestId);
        prev.controller.abort();
        return true;
      default:
        return unreachable(prev);
    }
  };
  const isWaiterSettled = (waiter) => waiter.state.phase === "done";
  const activateWaiter = (waiter, timeoutMs) => {
    if (waiter.state.phase !== "preparing") return false;
    let timer = null;
    if (timeoutMs !== void 0) {
      timer = setTimeout(() => {
        if (waiter.state.phase === "active") waiter.reject(makeActionError("timeout", "request timed out"));
      }, timeoutMs);
      unrefTimer(timer);
    }
    waiter.state = {
      phase: "active",
      controller: waiter.state.controller,
      timer
    };
    return true;
  };
  const clearPeer = (id, error) => {
    clearWirePeer(id);
    const controllers = activeRequestControllers.get(id);
    if (controllers) {
      activeRequestControllers.delete(id);
      controllers.forEach((controller) => controller.abort());
    }
    const disconnectedErr = makeActionError("disconnected", toErrorMessage(error, peerDisconnectedMsg));
    for (const waiter of Array.from(requestWaiters.values())) {
      if (waiter.peerId !== id) continue;
      switch (waiter.state.phase) {
        case "preparing":
        case "active":
          waiter.reject(disconnectedErr);
          break;
        case "done":
          break;
        default:
          unreachable(waiter.state);
      }
    }
  };
  const matchResponseWaiter = (peerId, metadata) => {
    const parsed = getResponseMetadata(metadata);
    const waiter = parsed ? requestWaiters.get(parsed[0]) : void 0;
    return parsed && waiter && waiter.state.phase === "active" && waiter.peerId === peerId ? [parsed, waiter] : null;
  };
  const responseAction = makeWireAction(`${"@_"}response`, { receiveScope: (peerId, metadata) => {
    const matched = matchResponseWaiter(peerId, metadata);
    if (!matched) return null;
    const [parsed, waiter] = matched;
    if (waiter.state.phase !== "active") return null;
    const receive = parsed[1] === void 0 ? waiter.getReceive() : null;
    return [
      parsed[0],
      waiter.state.controller.signal,
      receive ? (context) => receive({
        byteLength: context.byteLength,
        peerId: context.peerId,
        userId: userIdOf(context.peerId),
        kind: "response",
        signal: context.signal,
        roles: rolesOf(context.peerId)
      }) : null,
      (reason) => {
        waiter.reject(makeActionError("rejected", reason));
      }
    ];
  } });
  responseAction.onProgress((progress, id, metadata) => {
    const matched = matchResponseWaiter(id, metadata);
    if (matched && matched[0][1] === void 0) matched[1].emitReceiveProgress(progress, {
      peerId: id,
      userId: userIdOf(id)
    });
  });
  responseAction.onMessage((payload, id, metadata) => {
    const matched = matchResponseWaiter(id, metadata);
    if (!matched) return;
    const [parsed, waiter] = matched;
    if (parsed[1] !== void 0) waiter.reject(makeActionError("rejected", parsed[1]));
    else waiter.resolve(payload);
  });
  const makeActionCore = (type, config, internal) => {
    if (!internal && type.startsWith("@_")) throw mkErr(`action namespace "${type}" is reserved for internal protocol use`);
    if (config && ("onMessage" in config || "onRequest" in config || "onReceive" in config || "onReceiveProgress" in config)) throw mkErr("makeAction config does not accept event handlers; subscribe via action.on*(fn)");
    const kind = config?.kind ?? "message";
    const requiredRoles = normalizeRequiredRoles(config?.roles);
    const hasRoleGuard = requiredRoles.length > 0;
    const existing = publicActions[type];
    if (existing) {
      if (existing.kind !== kind || existing.internal !== internal || !sameSortedRoles(existing.requiredRoles, requiredRoles)) throw actionRedefinedErr(type);
      return existing.action;
    }
    if (hasRoleGuard) deps.registerActionAuthority?.(type, requiredRoles);
    const rawAction = makeWireAction(type);
    const [subProgress, emitProgress, clearProgress, hasProgressListeners] = createEventEmitter("progress handler");
    const extractWireMeta = (metadata) => extractAuthMetadata(kind === "request" ? getRequestMetadata(metadata)?.[1] : metadata);
    const resolveReqPeer = (target) => (deps.resolveRequestTarget ? deps.resolveRequestTarget(target, false) : target) ?? target;
    const buildPeerContext = (peerId, userMeta) => withMetadata({
      peerId,
      userId: userIdOf(peerId),
      roles: rolesOf(peerId)
    }, userMeta);
    const buildGateContext = (context, userMeta) => ({
      ...buildPeerContext(context.peerId, userMeta),
      byteLength: context.byteLength,
      signal: context.signal,
      kind
    });
    const syncReceiveGate = () => {
      if (!Boolean(getReceiveGate()) && !hasRoleGuard) {
        rawAction.onReceive(null);
        return;
      }
      rawAction.onReceive((context) => {
        const [inlineCert, userMeta] = extractWireMeta(context.metadata);
        if (!hasRoleGuard) {
          const gate = getReceiveGate();
          return gate ? gate(buildGateContext(context, userMeta)) : true;
        }
        if (!deps.authorizePeerAction) return false;
        const authRes = deps.authorizePeerAction(context.peerId, requiredRoles, inlineCert);
        const afterAuth = (allowed) => {
          if (!allowed) return false;
          const gate = getReceiveGate();
          return gate ? gate(buildGateContext(context, userMeta)) : true;
        };
        return typeof authRes === "boolean" ? afterAuth(authRes) : authRes.then(afterAuth, () => false);
      });
    };
    const [setReceiveGate, getReceiveGate, clearReceiveGate] = initSingleHandler("onReceive", () => syncReceiveGate());
    syncReceiveGate();
    rawAction.onProgress((progress, peerId, metadata) => {
      if (hasProgressListeners()) {
        const [, userMeta] = extractWireMeta(metadata);
        emitProgress(progress, withMetadata({
          peerId,
          userId: userIdOf(peerId)
        }, userMeta));
      }
    });
    const prepareSendMeta = async (userMeta) => {
      if (!hasRoleGuard) return userMeta;
      if (!deps.getLocalActionCert) throw mkErr(`${insufficientAuthPrefix} for action "${type}": requires [${requiredRoles.join(", ")}]`);
      const cert = await deps.getLocalActionCert(requiredRoles, type);
      return wrapAuthMetadata(cert, userMeta);
    };
    if (kind === "message") {
      const receiveMessage = (payload, peerId, metadata) => {
        if (hasRoleGuard && (!deps.authorizePeerAction || deps.authorizePeerAction(peerId, requiredRoles) !== true)) return;
        const [, userMeta] = extractAuthMetadata(metadata);
        emitMessage(payload, buildPeerContext(peerId, userMeta));
      };
      const [subMessage, emitMessage, clearMessage] = createEventEmitter("action handler", (active) => rawAction.onMessage(active ? receiveMessage : null));
      const action = lockMethods({
        send: async (data, options = {}) => {
          throwIfAborted(options.signal);
          const wireMetadata = hasRoleGuard ? await prepareSendMeta(options.metadata) : options.metadata;
          await rawAction.send(data, deps.resolveSendTarget ? deps.resolveSendTarget(options.target, false) : options.target, wireMetadata, toProgressBridge(options.onProgress, options.metadata), options.signal);
        },
        onMessage: (handler, options) => subMessage(handler, options),
        onReceive: (handler, options) => setReceiveGate(handler, options),
        onReceiveProgress: (handler, options) => subProgress(handler, options)
      }, [
        "onMessage",
        "onReceive",
        "onReceiveProgress"
      ]);
      publicActions[type] = {
        kind,
        requiredRoles,
        action,
        internal,
        clear: () => {
          clearMessage();
          clearReceiveGate();
          clearProgress();
        }
      };
      return action;
    }
    rawAction.onReject((peerId, metadata, reason) => {
      const parsed = getRequestMetadata(metadata);
      if (parsed) responseAction.send(null, peerId, {
        r: parsed[0],
        e: reason
      }).catch(noOp2);
    });
    const receiveRequest = (payload, peerId, metadata) => {
      const parsed = getRequestMetadata(metadata);
      if (!parsed) return;
      const requestId = parsed[0];
      let peerControllers = activeRequestControllers.get(peerId);
      if ((peerControllers?.size ?? 0) >= maxConcurrentRequestsPerPeer) {
        responseAction.send(null, peerId, {
          r: requestId,
          e: "too many concurrent requests"
        }).catch(noOp2);
        return;
      }
      const controller = new AbortController();
      if (!peerControllers) {
        peerControllers = /* @__PURE__ */ new Set();
        activeRequestControllers.set(peerId, peerControllers);
      }
      peerControllers.add(controller);
      const runHandler = async () => {
        if (hasRoleGuard && (!deps.authorizePeerAction || await deps.authorizePeerAction(peerId, requiredRoles) !== true)) throw mkErr(`${insufficientAuthPrefix} for request`);
        const handler = getRequestGate();
        if (!handler) throw mkErr("no active request handler");
        const [, userMeta] = extractAuthMetadata(parsed[1]);
        const response = await handler(payload, {
          ...buildPeerContext(peerId, userMeta),
          signal: controller.signal
        });
        if (response === void 0) throw mkErr("request handler returned undefined");
        return response;
      };
      runHandler().then((response) => controller.signal.aborted ? void 0 : responseAction.send(response, peerId, { r: requestId }, void 0, controller.signal), (error) => controller.signal.aborted ? void 0 : responseAction.send(null, peerId, {
        r: requestId,
        e: toErrorMessage(error, requestFailedMsg).slice(0, 512)
      }, void 0, controller.signal)).catch(noOp2).finally(() => {
        const set = activeRequestControllers.get(peerId);
        set?.delete(controller);
        if (set && !set.size) activeRequestControllers.delete(peerId);
        controller.abort();
      });
    };
    const [setRequestGate, getRequestGate, clearRequestGate] = initSingleHandler("onRequest", (handler) => rawAction.onMessage(handler ? receiveRequest : null));
    const requestToResolvedPeer = async (data, resolvedTarget, displayTarget, options) => {
      const { metadata, onProgress, signal, timeoutMs } = options;
      throwIfAborted(signal);
      if (!hasActivePeer(resolvedTarget)) throw makeActionError("disconnected", noActivePeerMsg(displayTarget));
      const requestId = crypto.randomUUID();
      const controller = new AbortController();
      const { promise: responsePromise, resolve, reject } = Promise.withResolvers();
      responsePromise.catch(noOp2);
      const waiter = {
        requestId,
        peerId: resolvedTarget,
        state: {
          phase: "preparing",
          controller
        },
        getReceive: getReceiveGate,
        emitReceiveProgress: emitProgress,
        resolve: (payload) => {
          if (closeWaiter(waiter)) resolve(payload);
        },
        reject: (err) => {
          if (closeWaiter(waiter)) reject(err);
        }
      };
      requestWaiters.set(requestId, waiter);
      if (signal) {
        const rejectAsAborted = () => {
          waiter.reject(makeActionError("aborted", operationAbortedMsg));
        };
        if (signal.aborted) rejectAsAborted();
        else signal.addEventListener("abort", rejectAsAborted, {
          once: true,
          signal: controller.signal
        });
      }
      if (isWaiterSettled(waiter)) return await responsePromise;
      let innerMeta = metadata;
      if (hasRoleGuard) {
        try {
          innerMeta = await prepareSendMeta(metadata);
        } catch (err) {
          waiter.reject(toError(err, requestFailedMsg));
          return await responsePromise;
        }
        if (isWaiterSettled(waiter)) return await responsePromise;
        if (!hasActivePeer(resolvedTarget)) {
          waiter.reject(makeActionError("disconnected", noActivePeerMsg(displayTarget)));
          return await responsePromise;
        }
      }
      if (!activateWaiter(waiter, timeoutMs)) return await responsePromise;
      try {
        const sendSignal = signal ? AbortSignal.any([controller.signal, signal]) : controller.signal;
        rawAction.send(data, resolvedTarget, innerMeta === void 0 ? { r: requestId } : {
          r: requestId,
          m: innerMeta
        }, toProgressBridge(onProgress, metadata), sendSignal).catch((err) => {
          waiter.reject(toError(err, requestFailedMsg));
        });
        return await responsePromise;
      } finally {
        waiter.reject(makeActionError("aborted", operationAbortedMsg));
      }
    };
    const requestOne = (data, options) => {
      const { target, ...rest } = options;
      return requestToResolvedPeer(data, resolveReqPeer(target), target, rest);
    };
    const lockedAction = lockMethods({
      request: requestOne,
      requestMany: async (data, options) => {
        const { targets, onResult, ...requestOptions } = options;
        throwIfAborted(requestOptions.signal);
        return all2(targets.map(async (target) => {
          const resolvedTarget = resolveReqPeer(target);
          const base = {
            peerId: resolvedTarget,
            userId: userIdOf(resolvedTarget) || target
          };
          let result;
          try {
            result = {
              ...base,
              status: "fulfilled",
              value: await requestToResolvedPeer(data, resolvedTarget, target, requestOptions)
            };
          } catch (err) {
            const error = toError(err, requestFailedMsg);
            if (error.kind === "aborted" || !error.kind) throw error;
            result = error.kind === "timeout" || error.kind === "disconnected" ? {
              ...base,
              status: error.kind
            } : {
              ...base,
              status: "rejected",
              error
            };
          }
          onResult?.(result);
          return result;
        }));
      },
      onRequest: (handler, options) => setRequestGate(handler, options),
      onReceive: (handler, options) => setReceiveGate(handler, options),
      onReceiveProgress: (handler, options) => subProgress(handler, options)
    }, [
      "onRequest",
      "onReceive",
      "onReceiveProgress"
    ]);
    publicActions[type] = {
      kind,
      requiredRoles,
      action: lockedAction,
      internal,
      clear: () => {
        clearRequestGate();
        clearReceiveGate();
        clearProgress();
      }
    };
    return lockedAction;
  };
  return {
    makeAction: ((type, config) => makeActionCore(type, config, false)),
    makeInternalAction,
    makeInternalRequestAction: (type) => {
      const wireType = type.startsWith("@_") ? type : `${"@_"}${type}`;
      return makeActionCore(wireType, { kind: "request" }, true);
    },
    handleData,
    clearPeer,
    clearListeners: () => {
      values4(publicActions).forEach((entry) => {
        if (!entry.internal) entry.clear();
      });
    }
  };
};

// node_modules/@trystero-p2p/core/dist/handshake.mjs
var peerIdentityErr = /* @__PURE__ */ mkErr("peer identity verification failed");
var handshakeDisconnectErr = /* @__PURE__ */ mkErr("peer disconnected during handshake");
var defaultHandshakeTimeoutMs = 1e4;
var maxBufferedHandshakeMessages = 16;
var hsStepKey = `__${libId}_id`;
var hsDomain = /* @__PURE__ */ domainTag("id-hs", 2);
var extractDtlsFingerprints = (sdp) => {
  if (!sdp || typeof sdp !== "string") return [];
  const matches = sdp.matchAll(/^a=fingerprint:([^\r\n]+)$/gm);
  const set = /* @__PURE__ */ new Set();
  for (const m of matches) {
    const val = m[1]?.trim().toLowerCase();
    if (val) set.add(val);
  }
  return [...set].sort();
};
var parseAndVerifyPeerIdentityClaims = async (raw, expectedStep, remotePeerId, expectedRemoteDtls, localDtls = []) => {
  if (!raw || typeof raw !== "object") throw peerIdentityErr;
  const msg = raw;
  if (msg[hsStepKey] !== expectedStep || typeof msg.n !== "string" || msg.n.length < 16 || !Array.isArray(msg.dtls) || !isStr(msg.uid) || typeof msg.pk !== "string" || typeof msg.uk !== "string" || expectedStep === 2 && (typeof msg.ps !== "string" || typeof msg.us !== "string")) throw peerIdentityErr;
  const dtls = msg.dtls.filter((x) => typeof x === "string");
  if (expectedRemoteDtls.length > 0 && expectedRemoteDtls.join(",") !== dtls.join(",") || localDtls.length > 0 && dtls.length === 0) throw mkErr("DTLS fingerprint mismatch");
  const peerPubJwk = compactPubToJwk(msg.pk);
  const userPubJwk = compactPubToJwk(msg.uk);
  if (!peerPubJwk || !userPubJwk) throw peerIdentityErr;
  const [peerOk, userOk] = await all2([verifyPeerIdKey(remotePeerId, peerPubJwk), verifyUserIdKey(msg.uid, userPubJwk)]);
  if (!peerOk || !userOk) throw peerIdentityErr;
  return [
    msg.n,
    dtls,
    msg.uid,
    peerPubJwk,
    userPubJwk,
    typeof msg.ps === "string" ? msg.ps : void 0,
    typeof msg.us === "string" ? msg.us : void 0
  ];
};
var verifyTranscriptDualSignatures = async (transcriptBytes, peerSigB64, userSigB64, peerPubJwk, userPubJwk) => {
  const [peerOk, userOk] = await all2([verifyWithP256(fromBase64Url(peerSigB64), transcriptBytes, peerPubJwk), verifyWithP256(fromBase64Url(userSigB64), transcriptBytes, userPubJwk)]);
  if (!peerOk || !userOk) throw peerIdentityErr;
};
var createIdentityHandshake = (deps) => {
  const { endpointIdentityP, appId, roomId, getUserIdentity, onVerified } = deps;
  const signTranscript = async (transcriptBytes, localUser) => {
    const localEndpoint = await endpointIdentityP;
    const [psBytes, usBytes] = await all2([localEndpoint.sign(transcriptBytes), localUser.sign(transcriptBytes)]);
    return {
      ps: toBase64Url(psBytes),
      us: toBase64Url(new Uint8Array(usBytes))
    };
  };
  const encodeTranscript = (resolvedRoomId, initPeerId, respPeerId, initNonce, respNonce, initDtls, respDtls, initUid, respUid) => encodeBytes(toJson([
    hsDomain,
    appId,
    resolvedRoomId,
    initPeerId,
    respPeerId,
    initNonce,
    respNonce,
    initDtls,
    respDtls,
    initUid,
    respUid
  ]));
  const run = async (remotePeerId, send, receive, isInitiator, peerHandle) => {
    const [resolvedRoomId, localUser, localEndpoint] = await all2([
      roomId,
      getUserIdentity(),
      endpointIdentityP
    ]);
    const effectiveSelfId = localEndpoint.peerId;
    const peer = peerHandle ?? deps.getPeerHandle?.(remotePeerId);
    const localDtls = extractDtlsFingerprints(peer?.connection?.localDescription?.sdp);
    const remoteDtls = extractDtlsFingerprints(peer?.connection?.remoteDescription?.sdp);
    if (peer?.connection && (!localDtls.length || !remoteDtls.length)) throw mkErr("DTLS fingerprint missing");
    const sendClaims = (step, n, extra) => send({
      [hsStepKey]: step,
      n,
      dtls: localDtls,
      uid: localUser.userId,
      pk: jwkToCompactPub(localEndpoint.signPubJwk),
      uk: jwkToCompactPub(localUser.signPubJwk),
      ...extra
    });
    const verifyStep = (raw, step) => parseAndVerifyPeerIdentityClaims(raw, step, remotePeerId, remoteDtls, localDtls);
    const resolveRemoteDtls = (claimed) => remoteDtls.length > 0 ? remoteDtls : claimed;
    const toVerified = (userId, peerPubKey, userPubKey) => ({
      userId,
      peerPubKey,
      userPubKey
    });
    if (isInitiator) {
      const initNonce = crypto.randomUUID();
      await sendClaims(1, initNonce);
      const { data: step2 } = await receive();
      const [rNonce, rDtls, rUid, rPeerPub, rUserPub, rPs, rUs] = await verifyStep(step2, 2);
      const transcriptBytes2 = encodeTranscript(resolvedRoomId, effectiveSelfId, remotePeerId, initNonce, rNonce, localDtls, resolveRemoteDtls(rDtls), localUser.userId, rUid);
      await verifyTranscriptDualSignatures(transcriptBytes2, rPs, rUs, rPeerPub, rUserPub);
      const sigs = await signTranscript(transcriptBytes2, localUser);
      const sendStep3 = () => send({
        [hsStepKey]: 3,
        ...sigs
      });
      const verified2 = toVerified(rUid, rPeerPub, rUserPub);
      try {
        onVerified?.(remotePeerId, verified2, peer);
      } catch (err) {
        if (err === peerBannedErr) await sendStep3();
        throw err;
      }
      await sendStep3();
      return verified2;
    }
    const { data: step1 } = await receive();
    const [iNonce, iDtls, iUid, iPeerPub, iUserPub] = await verifyStep(step1, 1);
    const respNonce = crypto.randomUUID();
    const transcriptBytes = encodeTranscript(resolvedRoomId, remotePeerId, effectiveSelfId, iNonce, respNonce, resolveRemoteDtls(iDtls), localDtls, iUid, localUser.userId);
    await sendClaims(2, respNonce, await signTranscript(transcriptBytes, localUser));
    const { data: step3 } = await receive();
    if (!step3 || typeof step3 !== "object") throw peerIdentityErr;
    const msg3 = step3;
    if (msg3[hsStepKey] !== 3 || typeof msg3.ps !== "string" || typeof msg3.us !== "string") throw peerIdentityErr;
    await verifyTranscriptDualSignatures(transcriptBytes, msg3.ps, msg3.us, iPeerPub, iUserPub);
    const verified = toVerified(iUid, iPeerPub, iUserPub);
    onVerified?.(remotePeerId, verified, peer);
    return verified;
  };
  return { run };
};
var clearQueue = (queue, error) => {
  queue.messages.length = 0;
  for (const [, reject] of queue.waiters.splice(0)) reject(error);
};
var clearEntryTimer = (entry) => {
  if ("timer" in entry) resetTimer(entry.timer);
};
var createHandshakeManager = (deps) => {
  const { selfIdP, onPeerHandshake, onHandshakeError, deferResponderReady, sendHandshakeData, sendHandshakeReady, onLocalHandshakePassed, acquireAdmissionSlot, beforeSendHandshakeReady, onActivate, onFailure } = deps;
  const peerStates = /* @__PURE__ */ new Map();
  const getCurrentPending = (id, peer) => {
    const entry = peerStates.get(id);
    if (!entry || entry.phase === "active" || peer && entry.peer !== peer) return;
    return entry;
  };
  const activatePeer = (id, entry) => {
    clearEntryTimer(entry);
    peerStates.set(id, {
      phase: "active",
      peer: entry.peer
    });
    onActivate(id, entry.peer);
  };
  const failPeerHandshake = (id, peer, reason) => {
    const entry = peerStates.get(id);
    if (!entry || entry.peer !== peer) return;
    clearEntryTimer(entry);
    onHandshakeError?.(id, reason);
    onFailure(id, peer, reason);
  };
  const beginPreparingReady = (id, peer, timer, remoteReady) => {
    if (!acquireAdmissionSlot(id, peer)) return;
    const current = getCurrentPending(id, peer);
    if (!current) return;
    const nextRemoteReady = remoteReady || current.phase === "awaiting-remote-ready" || "remoteReady" in current && current.remoteReady;
    peerStates.set(id, {
      phase: "preparing-ready",
      peer,
      timer,
      remoteReady: nextRemoteReady
    });
    const finishReady = (payload) => {
      const preparing = peerStates.get(id);
      if (!preparing || preparing.phase !== "preparing-ready" || preparing.peer !== peer) return;
      const isRemoteReady = preparing.remoteReady;
      if (isRemoteReady) {
        clearEntryTimer(preparing);
        peerStates.set(id, {
          phase: "active",
          peer
        });
      } else peerStates.set(id, {
        phase: "awaiting-peer-ready",
        peer,
        timer: preparing.timer
      });
      sendHandshakeReady(payload || "", id).catch((err) => failPeerHandshake(id, peer, mkErr(`handshake ready send failed: ${toErrorMessage(err, "send failed")}`)));
      if (isRemoteReady) onActivate(id, peer);
    };
    let prep;
    try {
      prep = beforeSendHandshakeReady(id, peer);
    } catch {
      prep = void 0;
    }
    if (prep) {
      prep.then(finishReady, () => finishReady());
      return;
    }
    finishReady();
  };
  const clearPeerInternal = (id, error) => {
    const entry = peerStates.get(id);
    if (!entry) return;
    clearEntryTimer(entry);
    if ("queue" in entry) clearQueue(entry.queue, error);
    peerStates.delete(id);
  };
  return {
    addPeer: (id, peer) => {
      if (peerStates.has(id)) clearPeerInternal(id, handshakeDisconnectErr);
      peerStates.set(id, {
        phase: "added",
        peer,
        queue: {
          messages: [],
          waiters: []
        },
        remoteReady: false
      });
    },
    clearPeer: clearPeerInternal,
    canReceiveFromPeer: (id, receiveWhilePending) => {
      const entry = peerStates.get(id);
      return Boolean(entry && (entry.phase === "active" || receiveWhilePending));
    },
    start: (id, peer) => {
      const existing = peerStates.get(id);
      if (!existing || existing.phase !== "added" || existing.peer !== peer) return;
      const timer = setTimeout(() => failPeerHandshake(id, peer, mkErr(`handshake timed out after ${defaultHandshakeTimeoutMs}ms`)), defaultHandshakeTimeoutMs);
      unrefTimer(timer);
      peerStates.set(id, {
        phase: "running-steps",
        peer,
        timer,
        role: "resolving",
        queue: existing.queue,
        remoteReady: existing.remoteReady
      });
      const sendHandshake = async (data, metadata) => {
        if (peerStates.get(id)?.peer !== peer) throw handshakeDisconnectErr;
        await sendHandshakeData(data, id, metadata);
      };
      const receiveHandshake = () => new Promise((resolve, reject) => {
        const current = peerStates.get(id);
        if (!current || current.peer !== peer || current.phase !== "running-steps") {
          reject(handshakeDisconnectErr);
          return;
        }
        const buffered = current.queue.messages.shift();
        if (buffered) {
          resolve(buffered);
          return;
        }
        current.queue.waiters.push([resolve, reject]);
      });
      selfIdP.then((effectiveSelfId) => {
        const isInitiator = effectiveSelfId < id;
        const current = peerStates.get(id);
        if (current?.phase === "running-steps" && current.peer === peer) peerStates.set(id, {
          ...current,
          role: isInitiator ? "initiator" : "responder"
        });
        return onPeerHandshake(id, sendHandshake, receiveHandshake, isInitiator, peer);
      }).then(() => {
        const current = peerStates.get(id);
        if (!current || current.phase !== "running-steps" || current.peer !== peer) return;
        clearQueue(current.queue, handshakeDisconnectErr);
        if (!onLocalHandshakePassed(id, peer)) return;
        const latest = peerStates.get(id);
        if (!latest || latest.phase !== "running-steps" || latest.peer !== peer) return;
        if (deferResponderReady && latest.role === "responder" && !latest.remoteReady) {
          peerStates.set(id, {
            phase: "awaiting-remote-ready",
            peer,
            timer: latest.timer
          });
          return;
        }
        beginPreparingReady(id, peer, latest.timer, latest.remoteReady);
      }).catch((err) => failPeerHandshake(id, peer, toError(err, "handshake failed")));
    },
    receiveData: (data, id, metadata) => {
      const entry = peerStates.get(id);
      if (!entry || !("queue" in entry)) return;
      const payload = metadata === void 0 ? { data } : {
        data,
        metadata
      };
      const waiter = entry.queue.waiters.shift();
      if (waiter) {
        waiter[0](payload);
        return;
      }
      if (entry.queue.messages.length >= maxBufferedHandshakeMessages) {
        failPeerHandshake(id, entry.peer, mkErr("too many pending handshake messages"));
        return;
      }
      entry.queue.messages.push(payload);
    },
    receiveReady: (id) => {
      const entry = peerStates.get(id);
      if (!entry || entry.phase === "active") return;
      switch (entry.phase) {
        case "added":
        case "running-steps":
        case "preparing-ready":
          peerStates.set(id, {
            ...entry,
            remoteReady: true
          });
          return;
        case "awaiting-remote-ready":
          beginPreparingReady(id, entry.peer, entry.timer, true);
          return;
        case "awaiting-peer-ready":
          activatePeer(id, entry);
          return;
        default:
          unreachable(entry);
      }
    },
    getPeer: (id) => peerStates.get(id)?.peer
  };
};

// node_modules/@trystero-p2p/core/dist/media.mjs
var isStreamTracked = (entry) => entry?.phase === "waiting" || entry?.phase === "active";
var toParsedMediaMeta = (value) => {
  if (!isObj(value) || typeof value["k"] !== "string") return null;
  const rawTrackCount = value["t"];
  const hasMetadata = Object.hasOwn(value, "m");
  return {
    key: value["k"],
    streamId: typeof value["s"] === "string" ? value["s"] : void 0,
    expectedTrackCount: typeof rawTrackCount === "number" && Number.isInteger(rawTrackCount) && rawTrackCount >= 0 ? rawTrackCount : void 0,
    hasMetadata,
    metadata: hasMetadata ? value["m"] : void 0
  };
};
var tracksOf = (stream) => stream?.getTracks?.() ?? [];
var streamIdOf = (stream) => typeof stream.id === "string" ? stream.id : void 0;
var waitingForTracks = (expectedCount, currentTracks) => expectedCount !== void 0 && expectedCount > 0 && currentTracks.length < expectedCount;
var bindTargetEvent = (target, event, listener, cleanups) => {
  if (typeof target.addEventListener === "function" && typeof target.removeEventListener === "function") {
    target.addEventListener(event, listener);
    cleanups.push(() => {
      target.removeEventListener?.(event, listener);
    });
  }
};
var makeStreamKeyGetter = () => {
  const localStreamKeys = /* @__PURE__ */ new WeakMap();
  return (stream) => {
    let key = localStreamKeys.get(stream);
    if (!key) {
      key = crypto.randomUUID();
      localStreamKeys.set(stream, key);
    }
    return key;
  };
};
var createMediaIdentityCache = () => {
  const remoteStreamsByKey = /* @__PURE__ */ new Map();
  const remoteStreamsById = /* @__PURE__ */ new Map();
  const remoteStreamKeys = /* @__PURE__ */ new WeakMap();
  return {
    getStreamKey: makeStreamKeyGetter(),
    rememberRemoteStream: (key, stream, streamId) => {
      const previous = remoteStreamKeys.get(stream);
      if (previous !== void 0 && remoteStreamsByKey.get(previous) === stream) remoteStreamsByKey.delete(previous);
      remoteStreamKeys.set(stream, key);
      remoteStreamsByKey.set(key, stream);
      if (streamId) remoteStreamsById.set(streamId, stream);
    },
    getRemoteStream: (key, streamId) => remoteStreamsByKey.get(key) ?? (streamId ? remoteStreamsById.get(streamId) : void 0),
    hasRemoteMedia: () => remoteStreamsByKey.size > 0,
    clearRemote: () => {
      remoteStreamsByKey.clear();
      remoteStreamsById.clear();
    }
  };
};
var findWaitingStream = (peerState, streamId) => {
  for (const [stream, record] of peerState.streams) if (record.phase === "waiting" && (!streamId || stream.id === streamId)) return stream;
};
var countWaitingStreams = (peerState) => {
  let count = 0;
  for (const record of peerState.streams.values()) if (record.phase === "waiting") count++;
  return count;
};
var createMediaManager = ({ iterate, isActive, preparePeer, getPeerUserId, onPeerError, onPeerMediaPinChange }) => {
  const peerRemoteMedia = /* @__PURE__ */ new Map();
  const peerLocalMedia = /* @__PURE__ */ new Map();
  const [subStream, emitStreamEvt, clearStreamEvt] = createEventEmitter("peer stream handler");
  const getLocalStreamKey = makeStreamKeyGetter();
  const localStreamMetas = /* @__PURE__ */ new WeakMap();
  const localStreamRawTracks = /* @__PURE__ */ new WeakMap();
  const globalReplacedTracks = /* @__PURE__ */ new WeakMap();
  let nextLocalSyncGen = 0;
  const ensurePeerRemoteMedia = (id) => {
    let state = peerRemoteMedia.get(id);
    if (!state) {
      state = {
        identityCache: createMediaIdentityCache(),
        metaQueue: [],
        streams: /* @__PURE__ */ new Map()
      };
      peerRemoteMedia.set(id, state);
    }
    return state;
  };
  const ensurePeerLocalMedia = (id) => {
    let state = peerLocalMedia.get(id);
    if (!state) {
      state = { streams: /* @__PURE__ */ new Map() };
      peerLocalMedia.set(id, state);
    }
    return state;
  };
  const hasActiveRemoteMediaForPeer = (id) => {
    const remote = peerRemoteMedia.get(id);
    if (!remote) return false;
    for (const record of remote.streams.values()) if (record.phase === "active") return true;
    return false;
  };
  const hasSyncedLocalMediaForPeer = (id) => Boolean(peerLocalMedia.get(id)?.streams.size);
  const updatePeerPin = (id) => {
    onPeerMediaPinChange?.(id, hasActiveRemoteMediaForPeer(id) || hasSyncedLocalMediaForPeer(id));
  };
  const getMediaPeer = async (id, directPeer) => {
    const mediaPeer = directPeer ?? (preparePeer ? await preparePeer(id) : void 0);
    if (!mediaPeer) throw peerDisconnectedErr;
    return mediaPeer;
  };
  const resolveTrack = (track) => {
    let current = track;
    const seen = /* @__PURE__ */ new Set();
    while (!seen.has(current)) {
      const next = globalReplacedTracks.get(current);
      if (!next) break;
      seen.add(current);
      current = next;
    }
    return current;
  };
  const resolveStreamTracks = (stream) => {
    const rawTracks = tracksOf(stream);
    const prevRaw = localStreamRawTracks.get(stream);
    if (prevRaw) {
      for (const track of rawTracks) if (!prevRaw.has(track)) globalReplacedTracks.delete(track);
    }
    localStreamRawTracks.set(stream, new Set(rawTracks));
    return rawTracks.map(resolveTrack);
  };
  const isRemoteStreamActive = (stream, hadTracks) => {
    if ("active" in stream && stream.active === false) return false;
    const tracks = stream.getTracks?.();
    if (!tracks) return true;
    if (hadTracks && tracks.length === 0) return false;
    return tracks.length === 0 || !tracks.every((t) => t?.readyState === "ended");
  };
  const deactivateRemoteStream = (id, peerState, stream, entry) => {
    if (peerState.streams.get(stream) !== entry) return;
    entry.cleanup();
    peerState.streams.set(stream, {
      phase: "inactive",
      key: entry.key
    });
    updatePeerPin(id);
  };
  const deactivateAllPeerRemoteStreams = (peerState) => {
    for (const [stream, record] of Array.from(peerState.streams.entries())) switch (record.phase) {
      case "waiting":
        record.cleanup();
        peerState.streams.delete(stream);
        break;
      case "active":
        record.cleanup();
        peerState.streams.set(stream, {
          phase: "inactive",
          key: record.key
        });
        break;
      case "inactive":
        break;
      default:
        unreachable(record);
    }
  };
  const toMediaCtx = (id, hasMetadata, metadata) => {
    const userId = getPeerUserId ? getPeerUserId(id) : id;
    return hasMetadata && metadata !== void 0 ? {
      peerId: id,
      userId,
      metadata
    } : {
      peerId: id,
      userId
    };
  };
  const matchQueuedMetaForStream = (peerState, stream) => {
    if (!peerState.metaQueue.length) return null;
    const streamId = streamIdOf(stream);
    const index = streamId ? peerState.metaQueue.findIndex((meta) => !meta.streamId || meta.streamId === streamId) : 0;
    if (index < 0) return null;
    const candidate = peerState.metaQueue[index];
    if (waitingForTracks(candidate.expectedTrackCount, tracksOf(stream))) return null;
    peerState.metaQueue.splice(index, 1);
    return candidate;
  };
  const tryPromoteStreamFromQueuedMeta = (id, stream) => {
    if (!isActive(id)) return false;
    const peerState = peerRemoteMedia.get(id);
    if (!peerState) return false;
    const matched = matchQueuedMetaForStream(peerState, stream);
    if (!matched) return false;
    activateRemoteStream(id, peerState, matched.key, stream, matched.hasMetadata, matched.metadata);
    return true;
  };
  const ensureWaitingStream = (id, peerState, stream) => {
    const existing = peerState.streams.get(stream);
    if (isStreamTracked(existing)) return;
    if (countWaitingStreams(peerState) >= 64) return;
    const cleanups = [];
    bindTargetEvent(stream, "addtrack", () => {
      tryPromoteStreamFromQueuedMeta(id, stream);
    }, cleanups);
    peerState.streams.set(stream, {
      phase: "waiting",
      cleanup: () => {
        while (cleanups.length > 0) cleanups.pop()();
      }
    });
  };
  const activateRemoteStream = (id, peerState, key, stream, hasMetadata, metadata) => {
    if (!isActive(id)) return;
    peerState.identityCache.rememberRemoteStream(key, stream, streamIdOf(stream));
    const prev = peerState.streams.get(stream);
    if (isStreamTracked(prev)) prev.cleanup();
    const curTracks = tracksOf(stream);
    let hadTracks = Boolean(prev?.phase === "active" && prev.hadTracks || curTracks.length > 0);
    if (!isRemoteStreamActive(stream, hadTracks)) {
      peerState.streams.set(stream, {
        phase: "inactive",
        key
      });
      if (prev?.phase === "active") updatePeerPin(id);
      return;
    }
    const metaSig = hasMetadata && metadata !== void 0 ? `m:${toJson(metadata)}` : "";
    const prevEmittedSig = prev?.phase === "active" ? prev.emittedSig : void 0;
    const cleanups = [];
    const observedTracks = /* @__PURE__ */ new Set();
    const cleanup = () => {
      while (cleanups.length > 0) cleanups.pop()();
    };
    let currentEntry = {
      phase: "active",
      key,
      hasMetadata,
      metadata,
      emittedSig: metaSig,
      hadTracks,
      cleanup
    };
    const pruneIfInactive = () => {
      if (!isRemoteStreamActive(stream, hadTracks)) deactivateRemoteStream(id, peerState, stream, currentEntry);
    };
    const observeTrack = (track) => {
      if (!track || observedTracks.has(track)) return;
      observedTracks.add(track);
      if (!hadTracks) {
        hadTracks = true;
        if (peerState.streams.get(stream) === currentEntry) {
          currentEntry = {
            ...currentEntry,
            hadTracks: true
          };
          peerState.streams.set(stream, currentEntry);
        }
      }
      bindTargetEvent(track, "ended", pruneIfInactive, cleanups);
    };
    const onDynamicTrackAdded = () => {
      if (peerState.streams.get(stream) !== currentEntry) return;
      for (const track of tracksOf(stream)) observeTrack(track);
      if (!tryPromoteStreamFromQueuedMeta(id, stream)) pruneIfInactive();
    };
    bindTargetEvent(stream, "removetrack", pruneIfInactive, cleanups);
    bindTargetEvent(stream, "inactive", pruneIfInactive, cleanups);
    bindTargetEvent(stream, "addtrack", onDynamicTrackAdded, cleanups);
    for (const track of curTracks) observeTrack(track);
    currentEntry = {
      ...currentEntry,
      hadTracks
    };
    peerState.streams.set(stream, currentEntry);
    updatePeerPin(id);
    if (prevEmittedSig !== metaSig) emitStreamEvt(stream, toMediaCtx(id, hasMetadata, metadata));
  };
  return {
    addStream: async (stream, options, sendMeta) => {
      const key = getLocalStreamKey(stream);
      const metadata = Object.hasOwn(options, "metadata") ? (localStreamMetas.set(stream, options.metadata), options.metadata) : localStreamMetas.get(stream);
      const initialEffectiveTracks = resolveStreamTracks(stream);
      await all2(iterate(options.target, async (id, directPeer) => {
        const opGen = ++nextLocalSyncGen;
        const peerLocal = ensurePeerLocalMedia(id);
        const prevEntry = peerLocal.streams.get(stream);
        peerLocal.streams.set(stream, prevEntry?.phase === "synced" ? {
          phase: "synced",
          syncGen: opGen,
          appliedTracks: prevEntry.appliedTracks
        } : {
          phase: "syncing-initial",
          syncGen: opGen
        });
        updatePeerPin(id);
        const rollbackInitialIfCurrent = () => {
          const curLocal = peerLocalMedia.get(id);
          const cur = curLocal?.streams.get(stream);
          if (cur?.syncGen === opGen && cur.phase === "syncing-initial") {
            curLocal.streams.delete(stream);
            if (!curLocal.streams.size) peerLocalMedia.delete(id);
            updatePeerPin(id);
          }
        };
        let mediaPeer;
        try {
          mediaPeer = await getMediaPeer(id, directPeer);
        } catch (err) {
          rollbackInitialIfCurrent();
          throw err;
        }
        if (peerLocalMedia.get(id)?.streams.get(stream)?.syncGen !== opGen) return;
        try {
          await sendMeta({
            k: key,
            s: stream.id,
            ...initialEffectiveTracks.length > 0 ? { t: initialEffectiveTracks.length } : {},
            ...metadata === void 0 ? {} : { m: metadata }
          }, { target: id });
        } catch (err) {
          rollbackInitialIfCurrent();
          throw err;
        }
        const current = peerLocalMedia.get(id)?.streams.get(stream);
        if (!current || current.syncGen !== opGen) return;
        const latestRawTracks = tracksOf(stream);
        const latestEffectiveTracks = latestRawTracks.map(resolveTrack);
        switch (current.phase) {
          case "syncing-initial":
            peerLocalMedia.get(id)?.streams.set(stream, {
              phase: "synced",
              syncGen: opGen,
              appliedTracks: new Set(latestEffectiveTracks)
            });
            if (latestEffectiveTracks.length !== latestRawTracks.length || latestEffectiveTracks.some((track, index) => track !== latestRawTracks[index])) latestEffectiveTracks.forEach((track) => mediaPeer.addTrack(track, stream));
            else mediaPeer.addStream(stream);
            return;
          case "synced": {
            const nextSet = new Set(latestEffectiveTracks);
            for (const prevTrack of current.appliedTracks.difference(nextSet)) {
              mediaPeer.removeTrack(prevTrack, stream);
              current.appliedTracks.delete(prevTrack);
            }
            for (const nextTrack of nextSet.difference(current.appliedTracks)) {
              mediaPeer.addTrack(nextTrack, stream);
              current.appliedTracks.add(nextTrack);
            }
            return;
          }
          default:
            unreachable(current);
        }
      }));
    },
    removeStream: (stream, target) => {
      if (!target) {
        localStreamMetas.delete(stream);
        localStreamRawTracks.delete(stream);
      }
      iterate(target, (id, directPeer) => {
        const peerLocal = peerLocalMedia.get(id);
        const prevEntry = peerLocal?.streams.get(stream);
        if (peerLocal) {
          peerLocal.streams.delete(stream);
          if (!peerLocal.streams.size) peerLocalMedia.delete(id);
        }
        updatePeerPin(id);
        if (!directPeer || prevEntry?.phase === "syncing-initial") return;
        directPeer.removeStream(stream);
        if (prevEntry?.phase === "synced") for (const track of prevEntry.appliedTracks.difference(new Set(tracksOf(stream)))) directPeer.removeTrack(track, stream);
      });
    },
    replaceTrack: async (oldTrack, newTrack, target) => {
      globalReplacedTracks.set(oldTrack, newTrack);
      globalReplacedTracks.delete(newTrack);
      await all2(iterate(target, async (id, directPeer) => {
        const peerLocal = peerLocalMedia.get(id);
        let hasMatchingStream = false;
        if (peerLocal) {
          for (const [stream, streamEntry] of peerLocal.streams.entries()) if (streamEntry.phase === "synced" && streamEntry.appliedTracks.has(oldTrack)) {
            streamEntry.appliedTracks.delete(oldTrack);
            streamEntry.appliedTracks.add(newTrack);
            hasMatchingStream = true;
          } else if (streamEntry.phase === "syncing-initial" && tracksOf(stream).some((raw) => raw === oldTrack || resolveTrack(raw) === newTrack)) hasMatchingStream = true;
        }
        if (!hasMatchingStream && !directPeer) return;
        await (await getMediaPeer(id, directPeer)).replaceTrack(oldTrack, newTrack);
      }));
    },
    receiveStreamMeta: (meta, id) => {
      if (!isActive(id)) return;
      const parsed = toParsedMediaMeta(meta);
      if (!parsed) return;
      const peerState = ensurePeerRemoteMedia(id);
      const waitingStream = findWaitingStream(peerState, parsed.streamId);
      const candidateStream = waitingStream ?? peerState.identityCache.getRemoteStream(parsed.key, parsed.streamId);
      const candidateTracks = tracksOf(candidateStream);
      if (candidateStream && (waitingStream !== void 0 || candidateTracks.length > 0) && !waitingForTracks(parsed.expectedTrackCount, candidateTracks)) {
        const staleMetaIdx = peerState.metaQueue.findIndex((item) => item.key === parsed.key);
        if (staleMetaIdx >= 0) peerState.metaQueue.splice(staleMetaIdx, 1);
        activateRemoteStream(id, peerState, parsed.key, candidateStream, parsed.hasMetadata, parsed.metadata);
        return;
      }
      if (candidateStream && waitingForTracks(parsed.expectedTrackCount, candidateTracks)) ensureWaitingStream(id, peerState, candidateStream);
      const existingIdx = peerState.metaQueue.findIndex((item) => item.key === parsed.key);
      if (existingIdx >= 0) {
        peerState.metaQueue[existingIdx] = parsed;
        return;
      }
      if (peerState.metaQueue.length >= 64) {
        warn("too many pending stream metadata messages");
        onPeerError(id, mkErr("too many pending media metadata messages"));
        return;
      }
      peerState.metaQueue.push(parsed);
    },
    receiveRemoteStream: (id, stream) => {
      if (!isActive(id)) return;
      const peerState = ensurePeerRemoteMedia(id);
      const matched = matchQueuedMetaForStream(peerState, stream);
      if (matched) {
        activateRemoteStream(id, peerState, matched.key, stream, matched.hasMetadata, matched.metadata);
        return;
      }
      ensureWaitingStream(id, peerState, stream);
    },
    clearPeer: (id) => {
      const remote = peerRemoteMedia.get(id);
      if (remote) {
        deactivateAllPeerRemoteStreams(remote);
        peerRemoteMedia.delete(id);
      }
      peerLocalMedia.delete(id);
      onPeerMediaPinChange?.(id, false);
    },
    clearListeners: () => {
      clearStreamEvt();
      for (const [id, peerState] of peerRemoteMedia) {
        deactivateAllPeerRemoteStreams(peerState);
        updatePeerPin(id);
      }
    },
    onPeerStream: (handler, options) => subStream(handler, options, () => {
      const items = [];
      for (const [id, peerState] of peerRemoteMedia) {
        if (!isActive(id)) {
          deactivateAllPeerRemoteStreams(peerState);
          updatePeerPin(id);
          continue;
        }
        for (const [stream, record] of Array.from(peerState.streams.entries())) {
          if (record.phase !== "active") continue;
          if (!isRemoteStreamActive(stream, record.hadTracks)) {
            deactivateRemoteStream(id, peerState, stream, record);
            continue;
          }
          items.push([stream, toMediaCtx(id, record.hasMetadata, record.metadata)]);
        }
      }
      return items;
    })
  };
};

// node_modules/@trystero-p2p/core/dist/state.mjs
var defaultMaxStateBytes = 16384;
var maxAllowedStateBytes = 65536;
var maxUserStateBytesPerUser = 65536;
var minSlotBroadcastIntervalMs = 40;
var maxLiveRecordsPerSec = 60;
var maxLiveRecordBurst = 120;
var maxSyncRecordsPerBatch = 1024;
var maxPullPages = 16;
var maxSyncChunkBytes = 184320;
var maxHandshakeStateBytes = 61440;
var handshakeStateDeadlineMs = 400;
var offlineStagingTtlMs = 5e3;
var maxFlushRetries = 8;
var tombstoneBytes = 32;
var allowedRecordKeys = /* @__PURE__ */ new Set([
  "v",
  "k",
  "appId",
  "roomId",
  "ns",
  "hlc",
  "peerId",
  "userId",
  "pub",
  "val",
  "del",
  "cert",
  "sig"
]);
var stateRecordPayload = (record, canonVal) => canonTag("state", [
  record.v,
  record.k,
  record.appId,
  record.roomId,
  record.ns,
  record.hlc,
  record.peerId,
  record.userId,
  record.pub,
  record.del === true ? null : canonVal ?? canonicalizeJson(record.val),
  record.del === true ? 1 : 0,
  record.cert?.sig ?? ""
]);
var validateAndMeasureRecord = (raw, maxBytes = Number.POSITIVE_INFINITY) => {
  if (!isObj(raw) || keys2(raw).some((k) => !allowedRecordKeys.has(k))) return null;
  if (raw["v"] !== 1 || raw["k"] !== "s" && raw["k"] !== "u" || !isStr(raw["appId"]) || !isStr(raw["roomId"]) || !isStr(raw["ns"]) || raw["ns"].length > 256 || !isValidHlc(raw["hlc"]) || !isValidSignalPeerId(raw["peerId"]) || !isValidUserId(raw["userId"]) || typeof raw["pub"] !== "string" || !compactPubToJwk(raw["pub"]) || !isValidSig(raw["sig"]) || raw["cert"] !== void 0 && !validateRoleCertificateShape(raw["cert"])) return null;
  if (raw["del"] !== void 0) return raw["del"] === true && raw["k"] === "u" && raw["val"] === void 0 ? {
    rec: raw,
    bytes: tombstoneBytes,
    canonVal: void 0
  } : null;
  if (!("val" in raw) || raw["val"] === void 0) return null;
  const measured = canonicalizeAndMeasureJson(raw["val"], maxBytes);
  return Array.isArray(measured) ? {
    rec: raw,
    bytes: measured[1],
    canonVal: measured[0]
  } : null;
};
var signStateRecord = async (signer, pubJwk, params, canonVal) => {
  const hlc = typeof params.hlc === "number" ? [params.hlc, 0] : params.hlc ?? [Date.now(), 0];
  const base = {
    v: 1,
    appId: params.appId,
    roomId: params.roomId,
    ns: params.ns,
    hlc,
    peerId: params.peerId,
    userId: params.userId,
    pub: jwkToCompactPub(pubJwk),
    ...params.cert ? { cert: params.cert } : {}
  };
  const unsigned = params.del === true ? {
    ...base,
    k: "u",
    del: true
  } : {
    ...base,
    k: params.kind ?? "s",
    val: params.val
  };
  const sig = await signWith(signer, stateRecordPayload(unsigned, canonVal));
  return {
    ...unsigned,
    sig
  };
};
var compareStateRecords = (a, b2) => compareHlc(a.hlc, b2.hlc) || cmpStr(a.userId, b2.userId) || cmpStr(a.peerId, b2.peerId) || cmpStr(a.sig, b2.sig);
var maxHlc = (a, b2) => compareHlc(a, b2) >= 0 ? a : b2;
var toWireRecord = (rec, includePub) => ({
  v: rec.v,
  k: rec.k,
  ns: rec.ns,
  hlc: rec.hlc,
  peerId: rec.peerId,
  userId: rec.userId,
  ...includePub ? { pub: rec.pub } : {},
  ...rec.del === true ? { del: true } : { val: rec.val },
  ...rec.cert !== void 0 ? { cert: rec.cert } : {},
  sig: rec.sig
});
var fromWireRecord = (raw, appId, roomId, pubMap) => {
  if (!isObj(raw) || "appId" in raw || "roomId" in raw) return null;
  const uid = raw["userId"];
  const pub = raw["pub"] === void 0 && isStr(uid) ? pubMap?.[uid] : raw["pub"];
  return {
    ...raw,
    appId,
    roomId,
    pub
  };
};
var validateSlotArgs = (ns, initialValue, maxBytes, rolesOpt, rolesLoaded, defaultClosed, fnName, roleLabel) => {
  if (!isStr(ns) || ns.length > 256) throw mkErr(`${fnName} requires a non-empty namespace string`);
  const measuredInit = canonicalizeAndMeasureJson(initialValue === void 0 ? null : initialValue);
  if (!Array.isArray(measuredInit)) throw mkErr(`state "${ns}" initialValue must be valid JSON`);
  const initVal = fromJson(measuredInit[0]);
  if (maxBytes !== void 0 && (!isPosSafeInt(maxBytes) || maxBytes > maxAllowedStateBytes)) throw mkErr(`state "${ns}" maxBytes must be a positive integer <= ${maxAllowedStateBytes}`);
  if (rolesOpt !== void 0 && !rolesLoaded) throw requiresRolesErr(roleLabel);
  let reqRoles = null;
  if (rolesLoaded) {
    if (rolesOpt === void 0) reqRoles = defaultClosed ? ["admin"] : null;
    else {
      const raw = [rolesOpt].flat();
      if (!raw.includes("*")) {
        const list = raw.filter(Boolean);
        if (!list.length) throw mkErr(`${roleLabel} roles must not be empty; use "*" for open`);
        reqRoles = list;
      }
    }
  }
  return [
    initVal,
    maxBytes ?? defaultMaxStateBytes,
    reqRoles
  ];
};
var getLiveEntry = (slot, key) => {
  const entry = slot.entries.get(key);
  return entry && !entry.rec.del ? entry : void 0;
};
var estimateWireRecordBytes = (wire) => encodeBytes(toJson(wire)).byteLength + 120;
var sig8 = (rec) => rec.sig.slice(0, 8);
var quotaErr = (ns) => mkErr(`state "${ns}" exceeds user quota`);
var createStateManager = ({ appId, getRoomId, getSelfId, getLocalUserId, ensureReady, hasRolesPlugin, getRolesProvider, getScaleProvider, isPeerActive, isPeerPendingHandshake, isDirectPeer, getDirectPeerIds, isUserOnline, getKnownPeerUserId, isPeerBanned, getPeerRoles, makeInternalAction, onInvalidRecord }) => {
  const slots = /* @__PURE__ */ new Map();
  const liveRateLimiter = createTokenBucketLimiter(maxLiveRecordsPerSec, maxLiveRecordBurst, 512);
  const [hitSyncQuota] = createWindowCounter(512, 96);
  const [hitFwdSyncQuota] = createWindowCounter(512, 96);
  const stagedHandshake = /* @__PURE__ */ new Map();
  const sentHandshakeSigs = /* @__PURE__ */ new Map();
  const pendingOfflineUserRecs = createBoundedCache(128);
  const onlineEpoch = /* @__PURE__ */ new Map();
  const activeOnlineUsers = /* @__PURE__ */ new Set();
  const pendingJoinWaiters = /* @__PURE__ */ new Map();
  const clock = createMonotonicClock();
  let destroyed = false;
  const isDestroyed = () => destroyed;
  const isPeerLiveOrPending = (peerId) => isPeerActive(peerId) || Boolean(isPeerPendingHandshake?.(peerId));
  const getOnlineEpoch = (uid) => onlineEpoch.get(uid) ?? 0;
  const bumpOnlineEpoch = (uid) => {
    if (!uid) return;
    const next = getOnlineEpoch(uid) + 1;
    if (!onlineEpoch.has(uid) && onlineEpoch.size >= 4096) {
      for (const k of onlineEpoch.keys()) if (!activeOnlineUsers.has(k) && !isUserOnline(k)) {
        onlineEpoch.delete(k);
        break;
      }
    }
    onlineEpoch.set(uid, next);
  };
  const setUserPresence = (userId, online) => {
    if (isDestroyed() || !userId) return;
    if (online) {
      if (!activeOnlineUsers.has(userId)) {
        activeOnlineUsers.add(userId);
        bumpOnlineEpoch(userId);
      }
    } else if (activeOnlineUsers.delete(userId)) bumpOnlineEpoch(userId);
  };
  const setSlotOptimistic = (slot, next) => {
    slot.optimistic = next;
    slot.snapshot = null;
  };
  const clearSlotOptimistic = (slot) => {
    if (slot.optimistic !== null) {
      slot.optimistic = null;
      slot.snapshot = null;
    }
  };
  const enqueuePendingOp = (slot, fields) => {
    const { promise, resolve, reject } = Promise.withResolvers();
    slot.ops.push({
      ...fields,
      promise,
      resolve,
      reject
    });
    flushSlot(slot);
    return promise;
  };
  const isScaleActive = () => Boolean(getScaleProvider?.());
  const resolvePendingJoin = (peerId, ok) => {
    const waiter = pendingJoinWaiters.get(peerId);
    if (waiter) {
      pendingJoinWaiters.delete(peerId);
      waiter.resolve(ok);
    }
  };
  const waitPeerReady = (peerId) => {
    if (!isPeerPendingHandshake?.(peerId)) return isPeerActive(peerId) ? null : false;
    let waiter = pendingJoinWaiters.get(peerId);
    if (!waiter) {
      const { promise, resolve } = Promise.withResolvers();
      waiter = {
        promise,
        resolve,
        count: 0
      };
      pendingJoinWaiters.set(peerId, waiter);
    }
    if (waiter.count >= 8) return false;
    waiter.count++;
    return waiter.promise;
  };
  const readyRoomForPeer = async (peerId, waitP) => {
    if (waitP && !await waitP) return null;
    let roomId;
    try {
      ({ roomId } = await ensureReady());
    } catch {
      return null;
    }
    return isDestroyed() || !isPeerActive(peerId) || isPeerBanned(peerId) ? null : roomId;
  };
  const withinUserQuota = (uid, target, nextBytes) => {
    let count = 0;
    let bytes = nextBytes;
    for (const slot of slots.values()) {
      if (slot.kind !== "u" || slot === target) continue;
      if (slot.optimistic && uid === getLocalUserId()) {
        count++;
        bytes += slot.optimistic.bytes;
        continue;
      }
      const entry = uid ? slot.entries.get(uid) : void 0;
      if (entry) {
        count++;
        bytes += entry.bytes;
      }
    }
    return count < 32 && bytes <= maxUserStateBytesPerUser;
  };
  const mkCtxBase = (prev, peerId, userId, roles2, timestamp) => ({
    prev,
    peerId,
    userId,
    roles: [...roles2],
    timestamp
  });
  const toSharedCtx = (rec, prev, roles2) => mkCtxBase(prev, rec.peerId, rec.userId, roles2, rec.hlc[0]);
  const toUserCtx = (rec, prev, roles2, removed, ts = rec.hlc[0], online = isUserOnline(rec.userId)) => {
    const localUid = getLocalUserId();
    return {
      ...mkCtxBase(prev, rec.peerId, rec.userId, roles2, ts),
      self: Boolean(localUid && rec.userId === localUid),
      online,
      removed
    };
  };
  const isRecordAuthorizedNow = (rec, reqRoles) => {
    if (isPeerBanned(rec.userId)) return false;
    if (!reqRoles) return true;
    const rp = getRolesProvider();
    if (!rp) return false;
    const active = rp.getPeerRoles(rec.userId);
    if (rec.cert) return reqRoles.some((r) => rec.cert.roles.includes(r) && active.includes(r));
    return reqRoles.some((r) => active.includes(r));
  };
  const evictEntry = (slot, key, entry, now2, roles2) => {
    slot.entries.delete(key);
    slot.snapshot = null;
    if (slot.kind === "s") slot.emit(slot.initialValue, mkCtxBase(entry.value, getSelfId(), entry.rec.userId, roles2, now2));
    else if (!entry.rec.del) slot.emit(void 0, toUserCtx(entry.rec, entry.value, roles2, true, now2, false));
  };
  const stateAction = makeInternalAction ? makeInternalAction("state", {
    receiveWhilePending: true,
    maxPayloadBytes: 262144
  }) : null;
  const sendState = (msg, targets) => {
    if (stateAction) stateAction.send(msg, targets === void 0 ? void 0 : { target: targets }).catch(noOp2);
  };
  const broadcastLiveRecord = (rec) => {
    sendState({
      t: "rec",
      r: toWireRecord(rec, true)
    });
  };
  const verifyParsedRecord = async ({ rec, bytes, canonVal }, reqRoles, fromPeerId) => {
    const roomId = getRoomId();
    if (rec.appId !== appId || rec.roomId !== roomId || rec.cert && rec.cert.subUserId !== rec.userId) return "invalid";
    const signer = await getVerifiedPubKeyRecord(rec.pub);
    if (!signer || signer.userId !== rec.userId) return "invalid";
    if (!await verifySig(rec.pub, stateRecordPayload(rec, canonVal), rec.sig)) return "invalid";
    const now2 = Date.now();
    const existingWall = slots.get(`${rec.k}:${rec.ns}`)?.entries.get(rec.k === "s" ? "" : rec.userId)?.rec.hlc[0] ?? 0;
    const maxFutureWall = Math.min(now2 + defaultMaxClockSkewMs, Math.max(now2 + stateMaxFutureSkewMs, rec.cert ? rec.cert.iat + stateMaxFutureSkewMs : 0, existingWall));
    if (rec.hlc[0] > maxFutureWall || rec.cert && rec.hlc[0] < rec.cert.iat) return "drop";
    if (isPeerBanned(rec.userId)) return "drop";
    const rp = getRolesProvider();
    if (rp) {
      const roleRes = await rp.verifyStateRecordRoles(rec, reqRoles, fromPeerId);
      if (!roleRes.valid) return "drop";
      clock.observe(rec.hlc[0]);
      return {
        rec,
        roles: roleRes.roles,
        bytes
      };
    }
    if (reqRoles && reqRoles.length > 0) return "drop";
    clock.observe(rec.hlc[0]);
    return {
      rec,
      roles: [],
      bytes
    };
  };
  const stageOfflineUserRecord = (slot, rec, roles2, bytes) => {
    if (bytes > slot.maxBytes) return;
    const now2 = Date.now();
    let byNs = pendingOfflineUserRecs.get(rec.userId);
    if (!byNs) {
      byNs = /* @__PURE__ */ new Map();
      pendingOfflineUserRecs.set(rec.userId, byNs);
    } else if (!byNs.has(slot.namespace) && byNs.size >= 32) return;
    const prev = byNs.get(slot.namespace);
    if (prev && now2 - prev.seenAt < offlineStagingTtlMs && compareStateRecords(rec, prev.rec) <= 0) return;
    let totalBytes = bytes;
    for (const [ns, entry] of byNs) if (ns !== slot.namespace) totalBytes += entry.bytes;
    if (totalBytes > maxUserStateBytesPerUser) return;
    byNs.set(slot.namespace, {
      slot,
      rec,
      roles: [...roles2],
      bytes,
      seenAt: now2
    });
  };
  const commitEntry = (slot, rec, roles2, bytes, skipValidate = false, allowStageOffline = false, silentCommit = false) => {
    if (isDestroyed()) return null;
    const key = slot.kind === "s" ? "" : rec.userId;
    if (slot.kind === "u" && !isUserOnline(key)) {
      if (allowStageOffline) stageOfflineUserRecord(slot, rec, roles2, bytes);
      return null;
    }
    const curRaw = slot.entries.get(key);
    if (curRaw && compareStateRecords(rec, curRaw.rec) <= 0) return null;
    const curLive = curRaw && !curRaw.rec.del ? curRaw : void 0;
    const prevVal = curLive ? curLive.value : slot.initialValue;
    const isLocalTarget = slot.kind === "s" || getLocalUserId() !== "" && rec.userId === getLocalUserId();
    const suppressForPendingOptimistic = !skipValidate && isLocalTarget && slot.optimistic !== null && (slot.ops.length > 0 || slot.flushState.phase === "stepping" && compareHlc(rec.hlc, slot.flushState.signingHlc ?? [slot.optimistic.timestamp, 0]) <= 0) && rec.hlc[0] <= Date.now() + 1e4;
    if (rec.del) {
      if (slot.kind !== "u" || !withinUserQuota(key, slot, bytes)) return null;
      const next2 = {
        rec,
        value: slot.initialValue,
        prev: prevVal,
        roles: [...roles2],
        bytes
      };
      slot.entries.set(key, next2);
      if (suppressForPendingOptimistic) {
        slot.optimistic.prev = slot.initialValue;
        return next2;
      }
      if (!skipValidate && isLocalTarget) clearSlotOptimistic(slot);
      slot.snapshot = null;
      if (!silentCommit && curLive) slot.emit(void 0, toUserCtx(rec, prevVal, roles2, true));
      return next2;
    }
    if (bytes > slot.maxBytes || slot.kind === "u" && !withinUserQuota(key, slot, bytes)) return null;
    const nextVal = rec.val;
    const next = {
      rec,
      value: nextVal,
      prev: prevVal,
      roles: [...roles2],
      bytes
    };
    if (slot.kind === "s") {
      const emitPrev2 = !skipValidate && slot.optimistic !== null && !suppressForPendingOptimistic ? slot.optimistic.value : prevVal;
      const ctx2 = toSharedCtx(rec, prevVal, roles2);
      if (!skipValidate && slot.validate) {
        let valid = false;
        try {
          valid = slot.validate(nextVal, ctx2);
        } catch {
          valid = false;
        }
        if (!valid) return null;
      }
      slot.entries.set(key, next);
      if (suppressForPendingOptimistic) {
        slot.optimistic.prev = nextVal;
        return next;
      }
      if (!skipValidate) clearSlotOptimistic(slot);
      slot.snapshot = null;
      if (!silentCommit) slot.emit(nextVal, emitPrev2 === prevVal ? ctx2 : toSharedCtx(rec, emitPrev2, roles2));
      return next;
    }
    const emitPrev = !skipValidate && isLocalTarget && slot.optimistic !== null && !suppressForPendingOptimistic ? slot.optimistic.value : prevVal;
    const ctx = toUserCtx(rec, prevVal, roles2, false);
    if (!skipValidate && slot.validate) {
      let valid = false;
      try {
        valid = slot.validate(nextVal, ctx);
      } catch {
        valid = false;
      }
      if (!valid) return null;
    }
    slot.entries.set(key, next);
    if (suppressForPendingOptimistic) {
      slot.optimistic.prev = nextVal;
      return next;
    }
    if (!skipValidate && isLocalTarget) clearSlotOptimistic(slot);
    slot.snapshot = null;
    if (!silentCommit) slot.emit(nextVal, emitPrev === prevVal ? ctx : toUserCtx(rec, emitPrev, roles2, false));
    return next;
  };
  const captureUserIngress = (uid) => ({
    startedOnline: isUserOnline(uid),
    startEpoch: getOnlineEpoch(uid)
  });
  const applyIncoming = async (rawRec, fromPeerId, allowStageOffline = false, ingressSnapshot) => {
    if (isDestroyed()) return null;
    const parsed = validateAndMeasureRecord(rawRec, maxAllowedStateBytes);
    if (!parsed) {
      onInvalidRecord?.(fromPeerId);
      return null;
    }
    if (isPeerBanned(parsed.rec.userId)) return null;
    const slot = slots.get(`${parsed.rec.k}:${parsed.rec.ns}`);
    if (!slot) return null;
    if (!parsed.rec.del && parsed.bytes > slot.maxBytes) return null;
    const entryKey = slot.kind === "s" ? "" : parsed.rec.userId;
    const { startedOnline, startEpoch } = slot.kind === "u" ? ingressSnapshot ?? captureUserIngress(entryKey) : {
      startedOnline: true,
      startEpoch: 0
    };
    if (slot.kind === "s" || startedOnline) {
      const curRaw = slot.entries.get(entryKey);
      if (curRaw && compareStateRecords(parsed.rec, curRaw.rec) <= 0) return null;
      if (!withinUserQuota(entryKey, slot, parsed.bytes) && slot.kind === "u") return null;
    }
    const verified = await verifyParsedRecord(parsed, slot.requiredRoles, fromPeerId);
    if (isDestroyed()) return null;
    if (verified === "invalid") {
      onInvalidRecord?.(fromPeerId);
      return null;
    }
    if (verified === "drop" || isPeerBanned(verified.rec.userId)) return null;
    if (slot.kind === "u") {
      const curEpoch = getOnlineEpoch(entryKey);
      if (startedOnline) {
        if (curEpoch !== startEpoch) return null;
      } else {
        const joinedOnceWithoutLeaving = isUserOnline(entryKey) && curEpoch === startEpoch + 1;
        if (curEpoch !== startEpoch && !joinedOnceWithoutLeaving) return null;
      }
    }
    return commitEntry(slot, verified.rec, verified.roles, verified.bytes, false, allowStageOffline && !startedOnline && getOnlineEpoch(entryKey) === startEpoch);
  };
  const getAuthorizedEntriesSorted = () => {
    const list = [];
    for (const slot of slots.values()) for (const [entryKey, entry] of slot.entries) {
      if (slot.kind === "u" && !isUserOnline(entryKey)) continue;
      if (isRecordAuthorizedNow(entry.rec, slot.requiredRoles)) list.push([slot.kind === "s" ? `s:${slot.namespace}` : `u:${slot.namespace}\0${entryKey}`, entry]);
    }
    list.sort((a, b2) => cmpStr(a[0], b2[0]));
    return list;
  };
  const buildDigestMap = (cursor) => {
    const digest = {};
    let count = 0;
    for (const [dKey, entry] of getAuthorizedEntriesSorted()) {
      if (cursor !== void 0 && cmpStr(dKey, cursor) <= 0) continue;
      if (count >= maxSyncRecordsPerBatch) break;
      digest[dKey] = [entry.rec.hlc, sig8(entry.rec)];
      count++;
    }
    return digest;
  };
  const sendSyncBatches = (peerId, records, nextCursor, forwarded = false) => {
    if (!stateAction || isDestroyed() || !isPeerActive(peerId)) return;
    const sendSyncMsg = (p, r, includeCursor) => sendState({
      t: "sync",
      p,
      r,
      ...includeCursor && nextCursor ? { n: nextCursor } : {},
      ...forwarded ? { f: 1 } : {}
    }, peerId);
    if (!records.length) {
      if (!forwarded) sendSyncMsg({}, [], true);
      return;
    }
    const chunks = [];
    let curP = {};
    let curR = [];
    let curBytes = 0;
    for (const rec of records) {
      const wire = toWireRecord(rec, false);
      const est = estimateWireRecordBytes(wire);
      if (curR.length > 0 && curBytes + est > maxSyncChunkBytes) {
        chunks.push([curP, curR]);
        curP = {};
        curR = [];
        curBytes = 0;
      }
      curP[rec.userId] = rec.pub;
      curR.push(wire);
      curBytes += est;
    }
    if (curR.length > 0) chunks.push([curP, curR]);
    chunks.forEach(([p, r], i) => {
      sendSyncMsg(p, r, i === chunks.length - 1);
    });
  };
  const forwardAppliedToDirectOthers = (records, excludePeerId) => {
    if (!stateAction || !records.length || !isScaleActive()) return;
    for (const pid of getDirectPeerIds()) if (pid !== excludePeerId && !isPeerBanned(pid)) sendSyncBatches(pid, records, void 0, true);
  };
  const isDirectSendable = (peerId) => isDirectPeer(peerId) && !isPeerBanned(peerId);
  const antiEntropy = createAntiEntropySync({
    maxPages: maxPullPages,
    canSync: () => Boolean(stateAction) && slots.size > 0,
    getDirectPeers: getDirectPeerIds,
    isPeerSendable: isDirectSendable,
    sendPull: async (peerId, cursor) => {
      if (!stateAction || isDestroyed() || !isDirectSendable(peerId)) return;
      const msg = {
        t: "pull",
        d: buildDigestMap(cursor),
        ...cursor !== void 0 ? { c: cursor } : {}
      };
      await stateAction.send(msg, { target: peerId });
    }
  });
  if (stateAction) {
    const runWhenReady = (peerId, fn2) => {
      const waitP = waitPeerReady(peerId);
      if (waitP === false) return;
      readyRoomForPeer(peerId, waitP).then((rid) => rid !== null ? fn2(rid) : void 0).catch(noOp2);
    };
    stateAction.onMessage((raw, { peerId: fromPeerId }) => {
      if (isDestroyed() || isPeerBanned(fromPeerId) || !isObj(raw)) return;
      const msg = raw;
      if (msg.t === "rec") {
        if (!liveRateLimiter.consume(fromPeerId)) return;
        const rawUid = isObj(msg.r) && isStr(msg.r["userId"]) ? msg.r["userId"] : void 0;
        const ingress = rawUid ? captureUserIngress(rawUid) : void 0;
        runWhenReady(fromPeerId, async (roomId) => {
          const rec = fromWireRecord(msg.r, appId, roomId);
          if (!rec) {
            onInvalidRecord?.(fromPeerId);
            return;
          }
          if (isDirectPeer(fromPeerId) && rec.peerId === fromPeerId) {
            const knownUid = getKnownPeerUserId(fromPeerId);
            if (knownUid && knownUid !== rec.userId) {
              onInvalidRecord?.(fromPeerId);
              return;
            }
          }
          await applyIncoming(rec, fromPeerId, true, ingress);
        });
        return;
      }
      if (msg.t === "pull") {
        if (hitSyncQuota(fromPeerId) || !isObj(msg.d)) return;
        if (!isValidSyncCursor(msg.c)) {
          onInvalidRecord?.(fromPeerId);
          return;
        }
        const dEntries = entries9(msg.d);
        if (dEntries.length > maxSyncRecordsPerBatch) {
          onInvalidRecord?.(fromPeerId);
          return;
        }
        const remoteDigest = /* @__PURE__ */ new Map();
        for (const [k, v] of dEntries) {
          if (!Array.isArray(v) || v.length !== 2 || !isValidHlc(v[0]) || typeof v[1] !== "string" || v[1].length > 16) {
            onInvalidRecord?.(fromPeerId);
            return;
          }
          remoteDigest.set(k, [v[0], v[1]]);
        }
        const cursor = msg.c;
        runWhenReady(fromPeerId, () => {
          const afterCursor = getAuthorizedEntriesSorted().filter(([k]) => cursor === void 0 || cmpStr(k, cursor) > 0);
          const page = afterCursor.slice(0, maxSyncRecordsPerBatch);
          const nextCursor = afterCursor.length > maxSyncRecordsPerBatch ? page[page.length - 1][0] : void 0;
          const isNewerDigest = (hA, sA, hB, sB) => {
            const cmp = compareHlc(hA, hB);
            return cmp > 0 || cmp === 0 && sA !== sB;
          };
          const toSend = [];
          for (const [k, entry] of page) {
            const localRec = entry.rec;
            const rem = remoteDigest.get(k);
            if (!rem || isNewerDigest(localRec.hlc, sig8(localRec), rem[0], rem[1])) toSend.push(localRec);
          }
          sendSyncBatches(fromPeerId, toSend, nextCursor);
          if (cursor === void 0 && !antiEntropy.isPullInFlight(fromPeerId)) for (const [k, rem] of remoteDigest) {
            let slot;
            let entryKey = "";
            if (k.startsWith("s:")) {
              const candidate = slots.get(k);
              if (candidate?.kind === "s") slot = candidate;
            } else if (k.startsWith("u:")) {
              const sep = k.indexOf("\0");
              if (sep > 2) {
                const uid = k.slice(sep + 1);
                const candidate = slots.get(k.slice(0, sep));
                if (candidate?.kind === "u" && isUserOnline(uid)) {
                  slot = candidate;
                  entryKey = uid;
                }
              }
            }
            if (!slot) continue;
            const localEntry = slot.entries.get(entryKey);
            const validLocal = localEntry && isRecordAuthorizedNow(localEntry.rec, slot.requiredRoles) ? localEntry.rec : void 0;
            if (!validLocal || isNewerDigest(rem[0], rem[1], validLocal.hlc, sig8(validLocal))) {
              antiEntropy.pullPeer(fromPeerId, true);
              break;
            }
          }
        });
        return;
      }
      if (msg.t === "sync") {
        if (msg.f && !isScaleActive() || (msg.f ? hitFwdSyncQuota : hitSyncQuota)(fromPeerId) || !isObj(msg.p) || !Array.isArray(msg.r)) return;
        if (msg.r.length > maxSyncRecordsPerBatch || !isValidSyncCursor(msg.n)) {
          onInvalidRecord?.(fromPeerId);
          return;
        }
        if (!msg.f) antiEntropy.onSyncPage(fromPeerId, msg.n);
        const pubMap = msg.p;
        const ingressByUid = /* @__PURE__ */ new Map();
        for (const wireRec of msg.r) if (isObj(wireRec) && wireRec["k"] === "u" && isStr(wireRec["userId"])) {
          const uid = wireRec["userId"];
          if (!ingressByUid.has(uid)) ingressByUid.set(uid, captureUserIngress(uid));
        }
        runWhenReady(fromPeerId, async (roomId) => {
          const newlyApplied = [];
          for (const wireRec of msg.r) {
            if (isDestroyed() || isPeerBanned(fromPeerId)) return;
            const fullRec = fromWireRecord(wireRec, appId, roomId, pubMap);
            if (!fullRec) {
              onInvalidRecord?.(fromPeerId);
              return;
            }
            const applied = await applyIncoming(fullRec, fromPeerId, true, fullRec.k === "u" ? ingressByUid.get(fullRec.userId) : void 0);
            if (applied) newlyApplied.push(applied.rec);
          }
          forwardAppliedToDirectOthers(newlyApplied, fromPeerId);
        });
      }
    });
  }
  const obtainWriteAuth = async (reqRoles, ns, uid) => {
    const rp = getRolesProvider();
    if (rp) {
      const res = await rp.getStateWriteCert(reqRoles, ns);
      return [res.cert, res.roles];
    }
    if (reqRoles && reqRoles.length > 0) throw mkErr(`${insufficientAuthPrefix} to update state "${ns}": requires [${reqRoles.join(", ")}]`);
    return [null, [...getPeerRoles(uid)]];
  };
  const resolveOps = (ops) => {
    for (const op of ops) op.resolve();
  };
  const rejectOps = (ops, err) => {
    for (const op of ops) op.reject(err);
  };
  const rollbackOptimisticIfIdle = (slot, uid) => {
    if (!slot.optimistic || slot.ops.length > 0) return;
    const prevOpt = slot.optimistic;
    clearSlotOptimistic(slot);
    const now2 = Date.now();
    const selfId = getSelfId();
    const roles2 = uid ? [...getPeerRoles(uid)] : [];
    if (slot.kind === "s") {
      const curVal = slot.entries.get("")?.value ?? slot.initialValue;
      if (curVal !== prevOpt.value) slot.emit(curVal, mkCtxBase(prevOpt.value, selfId, uid, roles2, now2));
    } else {
      const curLive = uid ? getLiveEntry(slot, uid) : void 0;
      if (curLive) {
        if (prevOpt.del || curLive.value !== prevOpt.value) slot.emit(curLive.value, {
          ...mkCtxBase(prevOpt.del ? slot.initialValue : prevOpt.value, selfId, uid, roles2, now2),
          self: true,
          online: true,
          removed: false
        });
      } else if (!prevOpt.del) slot.emit(void 0, {
        ...mkCtxBase(prevOpt.value, selfId, uid, roles2, now2),
        self: true,
        online: true,
        removed: true
      });
    }
  };
  const settleAbortedOrFailedBatch = (slot, ops, err, uid) => {
    if (isDestroyed()) {
      resolveOps(ops);
      return;
    }
    rollbackOptimisticIfIdle(slot, uid);
    rejectOps(ops, err);
  };
  const measureErr = (slot, cand, code) => code === 1 && Array.isArray(canonicalizeAndMeasureJson(cand)) ? mkErr(`state "${slot.namespace}" exceeds maxBytes (${slot.maxBytes})`) : mkErr(`state "${slot.namespace}" value must contain only finite JSON numbers`);
  const flushSlot = (slot) => {
    switch (slot.flushState.phase) {
      case "pacing":
      case "stepping":
        return slot.flushState.flushPromise;
      case "idle":
        break;
      default:
        return unreachable(slot.flushState);
    }
    const { promise: flushPromise, resolve: doneFlush } = Promise.withResolvers();
    (async () => {
      try {
        while (!isDestroyed() && slot.ops.length > 0) {
          if (!(slot.ops.some((op) => Boolean(op.urgent)) || !Number.isFinite(slot.lastBroadcastAt) || isDestroyed())) {
            const waitMs = Math.min(minSlotBroadcastIntervalMs, minSlotBroadcastIntervalMs - (performance.now() - slot.lastBroadcastAt));
            if (waitMs > 0) await new Promise((resolve) => {
              let finished = false;
              const finish = () => {
                if (finished) return;
                finished = true;
                clearTimeout(timer);
                resolve();
              };
              const timer = setTimeout(finish, waitMs);
              unrefTimer(timer);
              slot.flushState = {
                phase: "pacing",
                flushPromise,
                wake: finish
              };
            });
          }
          if (isDestroyed() || slot.ops.length === 0) break;
          const { promise: stepPromise, resolve: doneStep } = Promise.withResolvers();
          const stepState = {
            phase: "stepping",
            flushPromise,
            stepPromise,
            signingHlc: null,
            activeOps: []
          };
          slot.flushState = stepState;
          try {
            let readySelfId;
            let readyUser;
            let readyRoomId;
            let authCert;
            let authRoles;
            try {
              ({ selfId: readySelfId, user: readyUser, roomId: readyRoomId } = await ensureReady());
              if (isDestroyed()) {
                resolveOps(slot.ops.splice(0));
                break;
              }
              [authCert, authRoles] = await obtainWriteAuth(slot.requiredRoles, slot.namespace, readyUser.userId);
            } catch (err) {
              settleAbortedOrFailedBatch(slot, slot.ops.splice(0), err, getLocalUserId());
              continue;
            }
            if (isDestroyed()) {
              resolveOps(slot.ops.splice(0));
              break;
            }
            if (authCert) clock.observe(authCert.iat);
            let remainingOps = slot.ops.splice(0);
            if (!remainingOps.length) continue;
            stepState.activeOps.push(...remainingOps);
            const uid = readyUser.userId;
            const entryKey = slot.kind === "s" ? "" : uid;
            for (let attempt = 0; attempt < maxFlushRetries && remainingOps.length > 0; attempt++) {
              if (isDestroyed()) {
                resolveOps(remainingOps);
                remainingOps = [];
                break;
              }
              const curRaw = slot.entries.get(entryKey);
              const curLive = curRaw && !curRaw.rec.del ? curRaw : void 0;
              let simVal = curLive ? curLive.value : slot.initialValue;
              let finalMode = null;
              let finalBytes = 0;
              let finalCanonJson;
              const accepted = [];
              const minHlcVal = maxHlc(curRaw?.rec.hlc ?? zeroHlc, [authCert?.iat ?? 0, 0]);
              const tentativeTs = Math.max(Date.now(), clock.peek(), minHlcVal[0]);
              for (const op of remainingOps) {
                const baseUnchanged = curRaw?.rec.sig === op.baseSig;
                if (op.optimisticGen !== void 0 && (baseUnchanged || !op.updater)) {
                  if (op.del) {
                    simVal = slot.initialValue;
                    finalMode = "del";
                    finalBytes = op.prevalidatedBytes ?? tombstoneBytes;
                    finalCanonJson = void 0;
                  } else {
                    simVal = op.next;
                    finalMode = "set";
                    finalBytes = op.prevalidatedBytes ?? 0;
                    finalCanonJson = op.prevalidatedJson;
                  }
                  accepted.push(op);
                  continue;
                }
                if (op.del) {
                  if (!withinUserQuota(uid, slot, tombstoneBytes)) {
                    op.reject(quotaErr(slot.namespace));
                    continue;
                  }
                  simVal = slot.initialValue;
                  finalMode = "del";
                  finalBytes = tombstoneBytes;
                  finalCanonJson = void 0;
                  accepted.push(op);
                  continue;
                }
                const fnOrVal = op.updater ?? op.next;
                let cand;
                try {
                  cand = typeof fnOrVal === "function" ? fnOrVal(simVal) : fnOrVal;
                } catch (err) {
                  op.reject(err);
                  continue;
                }
                const measured = canonicalizeAndMeasureJson(cand, slot.maxBytes);
                if (typeof measured === "number") {
                  op.reject(measureErr(slot, cand, measured));
                  continue;
                }
                const [json, bytes] = measured;
                cand = fromJson(json);
                if (slot.kind === "u" && !withinUserQuota(uid, slot, bytes)) {
                  op.reject(quotaErr(slot.namespace));
                  continue;
                }
                if (slot.validate) {
                  const baseCtx = mkCtxBase(simVal, readySelfId, uid, authRoles, tentativeTs);
                  let isValid = false;
                  try {
                    isValid = slot.kind === "s" ? slot.validate(cand, baseCtx) : slot.validate(cand, {
                      ...baseCtx,
                      self: true,
                      online: true,
                      removed: false
                    });
                  } catch (err) {
                    op.reject(err);
                    continue;
                  }
                  if (!isValid) {
                    op.reject(mkErr(`state validation failed for "${slot.namespace}"`));
                    continue;
                  }
                }
                simVal = cand;
                finalMode = "set";
                finalBytes = bytes;
                finalCanonJson = json;
                accepted.push(op);
              }
              if (!accepted.length || !finalMode) {
                remainingOps = [];
                break;
              }
              const allowedSkewMs = Math.min(defaultMaxClockSkewMs, Math.max(stateMaxFutureSkewMs, authCert ? authCert.iat - Date.now() + 1e3 : 0, curRaw ? curRaw.rec.hlc[0] - Date.now() + 1e3 : 0));
              let rec;
              try {
                const nextHlcVal = clock.nextHlc(slot.namespace, minHlcVal, allowedSkewMs);
                stepState.signingHlc = nextHlcVal;
                rec = await signStateRecord(readyUser.sign, readyUser.signPubJwk, {
                  kind: slot.kind,
                  appId,
                  roomId: readyRoomId,
                  ns: slot.namespace,
                  hlc: nextHlcVal,
                  peerId: readySelfId,
                  userId: uid,
                  ...finalMode === "del" ? { del: true } : { val: simVal },
                  cert: authCert
                }, finalCanonJson);
              } catch (err) {
                settleAbortedOrFailedBatch(slot, accepted, err, uid);
                remainingOps = [];
                break;
              } finally {
                stepState.signingHlc = null;
              }
              if (isDestroyed()) {
                clearSlotOptimistic(slot);
                resolveOps(accepted);
                remainingOps = [];
                break;
              }
              if (!isRecordAuthorizedNow(rec, slot.requiredRoles)) {
                rollbackOptimisticIfIdle(slot, uid);
                rejectOps(accepted, mkErr(`${insufficientAuthPrefix} to update state "${slot.namespace}"`));
                remainingOps = [];
                break;
              }
              const latestRaw = slot.entries.get(entryKey);
              if (latestRaw && compareStateRecords(rec, latestRaw.rec) <= 0) {
                clock.observe(latestRaw.rec.hlc[0]);
                if (accepted.some((op) => Boolean(op.updater))) {
                  remainingOps = accepted;
                  continue;
                }
                rollbackOptimisticIfIdle(slot, uid);
                resolveOps(accepted);
                remainingOps = [];
                break;
              }
              const lastGen = accepted[accepted.length - 1]?.optimisticGen;
              const wasCurrentOptimistic = lastGen !== void 0 && slot.optimistic?.gen === lastGen;
              const wasStaleOptimistic = lastGen !== void 0 && slot.optimistic !== null && slot.optimistic.gen > lastGen;
              if (wasCurrentOptimistic) clearSlotOptimistic(slot);
              if (commitEntry(slot, rec, authRoles, finalBytes, true, false, wasCurrentOptimistic || wasStaleOptimistic)) {
                slot.lastBroadcastAt = performance.now();
                broadcastLiveRecord(rec);
              }
              resolveOps(accepted);
              remainingOps = [];
              break;
            }
            if (remainingOps.length > 0) settleAbortedOrFailedBatch(slot, remainingOps, mkErr(`concurrent state contention exceeded for "${slot.namespace}"`), uid);
          } finally {
            stepState.activeOps.length = 0;
            doneStep();
          }
        }
      } finally {
        slot.flushState = { phase: "idle" };
        doneFlush();
      }
    })();
    return flushPromise;
  };
  const getEffectiveLocalValue = (slot) => {
    if (slot.optimistic) return slot.optimistic.del ? slot.initialValue : slot.optimistic.value;
    if (slot.kind === "s") return slot.entries.get("")?.value ?? slot.initialValue;
    const uid = getLocalUserId();
    return uid ? getLiveEntry(slot, uid)?.value ?? slot.initialValue : slot.initialValue;
  };
  const resolveOptimisticMode = (slot) => {
    if (isDestroyed()) return "noop";
    const localUid = getLocalUserId();
    if (!localUid) return "defer";
    if (isPeerBanned(localUid)) return mkErr(`${insufficientAuthPrefix} to update state "${slot.namespace}"`);
    if (slot.requiredRoles === null || slot.requiredRoles.length === 0) return "sync";
    const rp = getRolesProvider();
    if (!rp) return hasRolesPlugin() ? "defer" : mkErr(`${insufficientAuthPrefix} to update state "${slot.namespace}": requires [${slot.requiredRoles.join(", ")}]`);
    if (!rp.isAuthorityResolved()) return "defer";
    const held = rp.getPeerRoles(localUid);
    if (!slot.requiredRoles.some((r) => held.includes(r))) return mkErr(`${insufficientAuthPrefix} to update state "${slot.namespace}": requires [${slot.requiredRoles.join(", ")}]`);
    return "sync";
  };
  const enqueueSlotOp = (slot, del, next) => {
    const mode = resolveOptimisticMode(slot);
    if (mode === "noop") return Promise.resolve();
    if (mode instanceof Error) return Promise.reject(mode);
    if (mode === "defer") return enqueuePendingOp(slot, {
      del,
      next
    });
    const localUid = getLocalUserId();
    const selfId = getSelfId();
    const roles2 = localUid ? [...getPeerRoles(localUid)] : [];
    const prevVal = getEffectiveLocalValue(slot);
    const now2 = Math.max(Date.now(), clock.peek());
    if (del) {
      if (!withinUserQuota(localUid, slot, tombstoneBytes)) return Promise.reject(quotaErr(slot.namespace));
      const wasLive = slot.optimistic ? !slot.optimistic.del : Boolean(localUid && getLiveEntry(slot, localUid));
      const gen2 = ++slot.optGen;
      setSlotOptimistic(slot, {
        gen: gen2,
        del: true,
        value: slot.initialValue,
        prev: prevVal,
        bytes: tombstoneBytes,
        timestamp: now2
      });
      if (wasLive && slot.kind === "u") slot.emit(void 0, {
        ...mkCtxBase(prevVal, selfId, localUid, roles2, now2),
        self: true,
        online: true,
        removed: true
      });
      return enqueuePendingOp(slot, {
        del: true,
        next: void 0,
        optimisticGen: gen2,
        prevalidatedBytes: tombstoneBytes
      });
    }
    let cand;
    try {
      cand = typeof next === "function" ? next(prevVal) : next;
    } catch (err) {
      return Promise.reject(err);
    }
    const measured = canonicalizeAndMeasureJson(cand, slot.maxBytes);
    if (typeof measured === "number") return Promise.reject(measureErr(slot, cand, measured));
    const [json, bytes] = measured;
    cand = fromJson(json);
    if (slot.kind === "u" && !withinUserQuota(localUid, slot, bytes)) return Promise.reject(quotaErr(slot.namespace));
    const baseCtx = mkCtxBase(prevVal, selfId, localUid, roles2, now2);
    if (slot.validate) {
      let isValid = false;
      try {
        isValid = slot.kind === "s" ? slot.validate(cand, baseCtx) : slot.validate(cand, {
          ...baseCtx,
          self: true,
          online: true,
          removed: false
        });
      } catch (err) {
        return Promise.reject(err);
      }
      if (!isValid) return Promise.reject(mkErr(`state validation failed for "${slot.namespace}"`));
    }
    const gen = ++slot.optGen;
    setSlotOptimistic(slot, {
      gen,
      del: false,
      value: cand,
      prev: prevVal,
      bytes,
      timestamp: now2
    });
    if (slot.kind === "s") slot.emit(cand, baseCtx);
    else slot.emit(cand, {
      ...baseCtx,
      self: true,
      online: true,
      removed: false
    });
    const curEntryKey = slot.kind === "s" ? "" : localUid;
    const baseSig = slot.entries.get(curEntryKey)?.rec.sig;
    return enqueuePendingOp(slot, {
      del: false,
      next: cand,
      ...typeof next === "function" ? { updater: next } : {},
      ...baseSig !== void 0 ? { baseSig } : {},
      optimisticGen: gen,
      prevalidatedJson: json,
      prevalidatedBytes: bytes
    });
  };
  const createSlotBase = (namespace, initialValue, requiredRoles, maxBytes, clearListeners) => ({
    namespace,
    initialValue,
    requiredRoles,
    maxBytes,
    entries: /* @__PURE__ */ new Map(),
    optimistic: null,
    optGen: 0,
    snapshot: null,
    clearListeners,
    api: null,
    ops: [],
    flushState: { phase: "idle" },
    lastBroadcastAt: -Infinity
  });
  const registerSlot = (mapKey, slot, api) => {
    slot.api = api;
    if (!isDestroyed()) {
      slots.set(mapKey, slot);
      antiEntropy.scheduleRepull();
    }
    return api;
  };
  const makeState = ((namespace, initialValue, config) => {
    const mapKey = `s:${namespace}`;
    const existing = slots.get(mapKey);
    if (existing) return existing.api;
    const [initVal, maxBytes, reqRoles] = validateSlotArgs(namespace, initialValue, config?.maxBytes, config?.roles, hasRolesPlugin() || Boolean(getRolesProvider()), true, "makeState", "state role gating");
    const [subEmitter, emitEmitter, clearEmitter] = createEventEmitter("state handler");
    const validate = config?.validate;
    const slot = {
      ...createSlotBase(namespace, initVal, reqRoles, maxBytes, clearEmitter),
      kind: "s",
      ...validate ? { validate } : {},
      emit: emitEmitter
    };
    const currentMeta = () => {
      if (slot.optimistic) {
        const uid = getLocalUserId();
        return mkCtxBase(slot.optimistic.prev, getSelfId(), uid, uid ? [...getPeerRoles(uid)] : [], slot.optimistic.timestamp);
      }
      const entry = slot.entries.get("");
      return entry ? toSharedCtx(entry.rec, entry.prev, entry.roles) : null;
    };
    return registerSlot(mapKey, slot, lockMethods({
      get: () => getEffectiveLocalValue(slot),
      set: (next) => enqueueSlotOp(slot, false, next),
      getMeta: currentMeta,
      onChange: (handler, options) => subEmitter(handler, options, () => {
        const meta = currentMeta();
        return meta ? [[getEffectiveLocalValue(slot), meta]] : [];
      })
    }, ["onChange"]));
  });
  const makeUserState = ((namespace, initialValue, config) => {
    const mapKey = `u:${namespace}`;
    const existing = slots.get(mapKey);
    if (existing) return existing.api;
    const [initVal, maxBytes, reqRoles] = validateSlotArgs(namespace, initialValue, config?.maxBytes, config?.roles, hasRolesPlugin() || Boolean(getRolesProvider()), false, "makeUserState", "user state role gating");
    const [subEmitter, emitEmitter, clearEmitter] = createEventEmitter("user state handler");
    const validate = config?.validate;
    const slot = {
      ...createSlotBase(namespace, initVal, reqRoles, maxBytes, clearEmitter),
      kind: "u",
      ...validate ? { validate } : {},
      emit: emitEmitter
    };
    const resolveTarget = (args) => {
      const localUid = getLocalUserId();
      if (args.length === 0) return [true, localUid || void 0];
      const id = args[0];
      if (!id) return [false, void 0];
      const selfId = getSelfId();
      if (selfId !== "" && id === selfId || localUid !== "" && id === localUid) return [true, localUid || void 0];
      const mapped = getLiveEntry(slot, id) ? id : getKnownPeerUserId(id) ?? id;
      return [localUid !== "" && mapped === localUid, mapped];
    };
    const localOptMeta = () => {
      if (!slot.optimistic || slot.optimistic.del) return null;
      const uid = getLocalUserId();
      return {
        ...mkCtxBase(slot.optimistic.prev, getSelfId(), uid, uid ? [...getPeerRoles(uid)] : [], slot.optimistic.timestamp),
        self: true,
        online: true,
        removed: false
      };
    };
    return registerSlot(mapKey, slot, lockMethods({
      get: (...args) => {
        const [isSelf, uid] = resolveTarget(args);
        if (isSelf && slot.optimistic) return slot.optimistic.del ? slot.initialValue : slot.optimistic.value;
        return uid !== void 0 ? getLiveEntry(slot, uid)?.value ?? slot.initialValue : slot.initialValue;
      },
      getAll: () => {
        if (!slot.snapshot) {
          const out = {};
          for (const [uid, entry] of slot.entries) if (!entry.rec.del) out[uid] = entry.value;
          const localUid = getLocalUserId();
          if (slot.optimistic && localUid) {
            if (slot.optimistic.del) delete out[localUid];
            else out[localUid] = slot.optimistic.value;
          }
          slot.snapshot = Object.freeze(out);
        }
        return slot.snapshot;
      },
      has: (...args) => {
        const [isSelf, uid] = resolveTarget(args);
        if (isSelf && slot.optimistic) return !slot.optimistic.del;
        return Boolean(uid !== void 0 && getLiveEntry(slot, uid));
      },
      set: (next) => enqueueSlotOp(slot, false, next),
      clear: () => enqueueSlotOp(slot, true),
      getMeta: (...args) => {
        const [isSelf, uid] = resolveTarget(args);
        if (isSelf && slot.optimistic) return localOptMeta();
        const entry = uid ? getLiveEntry(slot, uid) : void 0;
        return entry ? toUserCtx(entry.rec, entry.prev, entry.roles, false) : null;
      },
      onChange: (handler, options) => subEmitter(handler, options, () => {
        const items = [];
        const localUid = getLocalUserId();
        let includedLocalOpt = false;
        for (const [uid, entry] of slot.entries) {
          if (slot.optimistic && localUid && uid === localUid) {
            includedLocalOpt = true;
            const optMeta = localOptMeta();
            if (optMeta) items.push([slot.optimistic.value, optMeta]);
            continue;
          }
          if (!entry.rec.del) items.push([entry.value, toUserCtx(entry.rec, entry.prev, entry.roles, false)]);
        }
        if (slot.optimistic && !includedLocalOpt) {
          const optMeta = localOptMeta();
          if (optMeta) items.push([slot.optimistic.value, optMeta]);
        }
        return items;
      })
    }, ["onChange"]));
  });
  const prepareHandshakeReady = (peerId) => {
    if (isDestroyed() || !isPeerLiveOrPending(peerId) || isPeerBanned(peerId)) return;
    const localUid = getLocalUserId();
    let hasUserWork = false;
    for (const slot of slots.values()) if (slot.kind === "u" && (slot.flushState.phase !== "idle" || slot.ops.length > 0 || Boolean(localUid && getLiveEntry(slot, localUid)))) {
      hasUserWork = true;
      break;
    }
    if (!hasUserWork) return;
    return (async () => {
      try {
        const steps = [];
        for (const slot of slots.values()) {
          if (slot.kind !== "u") continue;
          const hasQueuedOps = slot.ops.length > 0;
          if (hasQueuedOps) for (const op of slot.ops) {
            op.urgent = true;
            steps.push(op.promise.then(noOp2, noOp2));
          }
          switch (slot.flushState.phase) {
            case "pacing":
              if (hasQueuedOps) slot.flushState.wake();
              break;
            case "idle":
              if (hasQueuedOps) flushSlot(slot);
              break;
            case "stepping":
              if (!hasQueuedOps) steps.push(slot.flushState.stepPromise);
              break;
            default:
              unreachable(slot.flushState);
          }
        }
        if (steps.length > 0) {
          let timer;
          await Promise.race([Promise.allSettled(steps), new Promise((r2) => {
            timer = setTimeout(r2, handshakeStateDeadlineMs);
            unrefTimer(timer);
          })]);
          if (timer !== void 0) clearTimeout(timer);
        }
        const uid = getLocalUserId();
        if (!uid || isDestroyed() || !isPeerLiveOrPending(peerId) || isPeerBanned(peerId)) return;
        const p = {};
        const r = [];
        const sentSigs = /* @__PURE__ */ new Set();
        let usedBytes = 0;
        for (const slot of slots.values()) {
          if (slot.kind !== "u") continue;
          const entry = getLiveEntry(slot, uid);
          if (!entry) continue;
          const wire = toWireRecord(entry.rec, false);
          const est = estimateWireRecordBytes(wire);
          if (usedBytes + est > maxHandshakeStateBytes) continue;
          p[entry.rec.userId] = entry.rec.pub;
          r.push(wire);
          sentSigs.add(entry.rec.sig);
          usedBytes += est;
        }
        if (sentSigs.size > 0) sentHandshakeSigs.set(peerId, sentSigs);
        return r.length > 0 ? {
          ok: true,
          p,
          r
        } : void 0;
      } catch {
        return;
      }
    })();
  };
  const shouldAbortStaging = (peerId) => isDestroyed() || !isPeerLiveOrPending(peerId) || isPeerBanned(peerId);
  const stageHandshakeUserState = async (fromPeerId, payload, onReady) => {
    try {
      const badShape = !isObj(payload.p) || !Array.isArray(payload.r) || payload.r.length > 32;
      if (shouldAbortStaging(fromPeerId) || badShape) {
        if (!isDestroyed() && badShape) onInvalidRecord?.(fromPeerId);
        return;
      }
      let roomId;
      try {
        ({ roomId } = await ensureReady());
      } catch {
        return;
      }
      if (shouldAbortStaging(fromPeerId)) return;
      const pubMap = payload.p;
      const knownUid = getKnownPeerUserId(fromPeerId);
      const staged = [];
      let totalBytes = 0;
      const now2 = Date.now();
      for (const wireRec of payload.r) {
        if (shouldAbortStaging(fromPeerId)) return;
        const rec = fromWireRecord(wireRec, appId, roomId, pubMap);
        const parsed = rec && rec.k === "u" ? validateAndMeasureRecord(rec, maxAllowedStateBytes) : null;
        if (!parsed || knownUid && parsed.rec.userId !== knownUid) {
          onInvalidRecord?.(fromPeerId);
          return;
        }
        const slot = slots.get(`u:${parsed.rec.ns}`);
        if (!slot || slot.kind !== "u") continue;
        if (parsed.bytes > slot.maxBytes) continue;
        const res = await verifyParsedRecord(parsed, slot.requiredRoles, fromPeerId);
        if (shouldAbortStaging(fromPeerId)) return;
        if (res === "invalid") {
          onInvalidRecord?.(fromPeerId);
          return;
        }
        if (res === "drop") continue;
        totalBytes += res.bytes;
        if (totalBytes > maxUserStateBytesPerUser) return;
        staged.push({
          slot,
          rec: res.rec,
          roles: res.roles,
          bytes: res.bytes,
          seenAt: now2
        });
      }
      if (!shouldAbortStaging(fromPeerId) && staged.length > 0) stagedHandshake.set(fromPeerId, staged);
    } finally {
      onReady?.();
    }
  };
  const sendLocalRecordsToPeer = (peerId, alreadySent) => {
    const localUid = getLocalUserId();
    if (!localUid || !stateAction || isDestroyed()) return;
    const localRecords = [];
    for (const slot of slots.values()) {
      const entry = slot.entries.get(slot.kind === "s" ? "" : localUid);
      if (entry && entry.rec.userId === localUid && !alreadySent?.has(entry.rec.sig) && isRecordAuthorizedNow(entry.rec, slot.requiredRoles)) localRecords.push(entry.rec);
    }
    if (localRecords.length === 0) return;
    if (isScaleActive()) sendSyncBatches(peerId, localRecords, void 0, true);
    else for (const rec of localRecords) sendState({
      t: "rec",
      r: toWireRecord(rec, true)
    }, peerId);
  };
  const onPeerJoined = (peerId, userId, isDirect) => {
    if (isDestroyed()) return;
    const alreadySent = sentHandshakeSigs.get(peerId);
    sentHandshakeSigs.delete(peerId);
    const staged = stagedHandshake.get(peerId);
    if (staged) {
      stagedHandshake.delete(peerId);
      const appliedHandshake = [];
      for (const item of staged) if (item.rec.userId === userId) {
        const entry = commitEntry(item.slot, item.rec, item.roles, item.bytes);
        if (entry) appliedHandshake.push(entry.rec);
      } else onInvalidRecord?.(peerId);
      forwardAppliedToDirectOthers(appliedHandshake, peerId);
    }
    const stagedOffline = pendingOfflineUserRecs.get(userId);
    if (stagedOffline) {
      pendingOfflineUserRecs.delete(userId);
      const now2 = Date.now();
      const appliedOffline = [];
      for (const item of stagedOffline.values()) if (now2 - item.seenAt < offlineStagingTtlMs && slots.get(`u:${item.slot.namespace}`) === item.slot && isRecordAuthorizedNow(item.rec, item.slot.requiredRoles)) {
        const entry = commitEntry(item.slot, item.rec, item.roles, item.bytes);
        if (entry) appliedOffline.push(entry.rec);
      }
      forwardAppliedToDirectOthers(appliedOffline, peerId);
    }
    resolvePendingJoin(peerId, true);
    if (isDirect && stateAction && slots.size > 0) {
      sendLocalRecordsToPeer(peerId, alreadySent);
      antiEntropy.onPeerJoined(peerId, isScaleActive());
    }
  };
  const clearPeer = (peerId) => {
    stagedHandshake.delete(peerId);
    sentHandshakeSigs.delete(peerId);
    liveRateLimiter.delete(peerId);
    resolvePendingJoin(peerId, false);
    antiEntropy.onPeerDisconnected(peerId);
  };
  const onPeerDisconnected = (peerId) => {
    clearPeer(peerId);
  };
  const onUserLeft = (userId) => {
    if (isDestroyed() || isUserOnline(userId)) return;
    pendingOfflineUserRecs.delete(userId);
    const now2 = Date.now();
    for (const slot of slots.values()) if (slot.kind === "u") {
      const entry = slot.entries.get(userId);
      if (entry) evictEntry(slot, userId, entry, now2, [...entry.roles]);
    }
  };
  const purgeBannedUser = (bannedUid) => {
    if (isDestroyed()) return;
    setUserPresence(bannedUid, false);
    pendingOfflineUserRecs.delete(bannedUid);
    const localUid = getLocalUserId();
    const now2 = Date.now();
    let evictedShared = false;
    for (const slot of slots.values()) {
      if (localUid && bannedUid === localUid) clearSlotOptimistic(slot);
      const key = slot.kind === "s" ? "" : bannedUid;
      const entry = slot.entries.get(key);
      if (entry && (slot.kind === "u" || entry.rec.userId === bannedUid)) {
        evictEntry(slot, key, entry, now2, []);
        if (slot.kind === "s") evictedShared = true;
      }
    }
    if (evictedShared) antiEntropy.scheduleRepull();
  };
  const destroy = () => {
    if (destroyed) return;
    destroyed = true;
    antiEntropy.destroy();
    stagedHandshake.clear();
    sentHandshakeSigs.clear();
    pendingOfflineUserRecs.clear();
    activeOnlineUsers.clear();
    onlineEpoch.clear();
    liveRateLimiter.clear();
    pendingJoinWaiters.forEach((waiter) => waiter.resolve(false));
    pendingJoinWaiters.clear();
    slots.forEach((slot) => {
      clearSlotOptimistic(slot);
      const queuedOps = slot.ops.splice(0);
      let inFlightOps = [];
      switch (slot.flushState.phase) {
        case "pacing":
          slot.flushState.wake();
          slot.flushState = { phase: "idle" };
          break;
        case "stepping":
          inFlightOps = slot.flushState.activeOps.splice(0);
          break;
        case "idle":
          break;
        default:
          unreachable(slot.flushState);
      }
      resolveOps(inFlightOps);
      resolveOps(queuedOps);
      slot.clearListeners();
    });
  };
  return {
    makeState,
    makeUserState,
    verifyAndApplyStateRecord: async (rec, fromPeerId) => Boolean(await applyIncoming(rec, fromPeerId)),
    prepareHandshakeReady,
    stageHandshakeUserState,
    setUserPresence,
    onPeerJoined,
    onPeerDisconnected,
    onUserLeft,
    purgeBannedUser,
    clearPeer,
    destroy
  };
};

// node_modules/@trystero-p2p/core/dist/room.mjs
var leaveFlushGraceMs = 50;
var unloadEvent = "beforeunload";
var beforeUnloadRoomCleanups = /* @__PURE__ */ new Set();
var frozenEmptyRoles = Object.freeze([]);
var cleanupActiveRoomsOnBeforeUnload = () => beforeUnloadRoomCleanups.forEach((cleanup) => cleanup());
var registerBeforeUnloadCleanup = (cleanup) => {
  beforeUnloadRoomCleanups.add(cleanup);
  if (beforeUnloadRoomCleanups.size === 1) addEventListener(unloadEvent, cleanupActiveRoomsOnBeforeUnload);
  return () => {
    beforeUnloadRoomCleanups.delete(cleanup);
    if (!beforeUnloadRoomCleanups.size) removeEventListener(unloadEvent, cleanupActiveRoomsOnBeforeUnload);
  };
};
var isPromiseLike = (val) => Boolean(val && typeof val === "object" && typeof val.then === "function");
var extractPluginSlots = (use, initialRoomId, identity2) => {
  if (use !== void 0 && !Array.isArray(use)) throw mkErr("use must be an array of room plugins");
  let rolesSlot = null;
  let scaleSlot = null;
  for (const item of use ?? []) {
    const slot = item && typeof item === "object" ? item[pluginSlotSymbol] : void 0;
    if (!slot) throw mkErr("invalid plugin in use[]; expected roles() or scale()");
    if (slot.kind === "roles") {
      if (rolesSlot) throw mkErr('duplicate plugin "roles" in use[]');
      rolesSlot = slot;
    } else {
      if (scaleSlot) throw mkErr('duplicate plugin "scale" in use[]');
      scaleSlot = slot;
    }
  }
  if (!rolesSlot && selfCertifyingRoomRegex.test(initialRoomId)) throw selfCertRoomRolesErr;
  if (rolesSlot?.selfAsAdmin && isEphemeralIdentityConfig(identity2)) warnEphemeralAdmin();
  return [rolesSlot, scaleSlot];
};
var isRoomLeavingOrLeft = (state) => state.phase === "leaving" || state.phase === "left";
var isPendingDirectSession = (session) => session.phase === "direct-pending" || session.phase === "virtual-upgrading";
var hasVirtualSession = (session) => session.phase === "virtual-only" || session.phase === "virtual-upgrading";
var createRoomWithBridge = (onPeer, onPeerLeave, onSelfLeave, roomOptions = {}) => {
  const { endpointIdentity, clientId, appId = "", roomId: initialRoomId = "", password = "", maxUsers, identity: identity2, maxReceiveBytes, onBeforeLeave } = roomOptions;
  if (maxUsers !== void 0 && !isPosSafeInt(maxUsers)) throw posSafeIntErr("maxUsers");
  if (identity2 !== void 0) validateIdentityConfig({ identity: identity2 });
  const [rolesSlot, scaleSlot] = extractPluginSlots(roomOptions.use, initialRoomId, identity2);
  const hasRolesPlugin = Boolean(rolesSlot);
  const syncEndpoint = endpointIdentity && !isPromiseLike(endpointIdentity) ? endpointIdentity : void 0;
  const effectiveClientId = clientId ?? (syncEndpoint ? syncEndpoint.peerId : createIdentityClientId());
  let localSelfId = syncEndpoint ? syncEndpoint.peerId : "";
  let localUserId = "";
  let roomLifecycle = { phase: "active" };
  let didReportSetupError = false;
  let effectiveRoomId = initialRoomId;
  let rolesProvider = null;
  let scaleProvider = null;
  let cachedUsersSnapshot = null;
  const getLocalSelfId = () => localSelfId;
  const getLocalUserId = () => localUserId;
  const isLeavingOrLeft = () => isRoomLeavingOrLeft(roomLifecycle);
  const canAcceptPeers = () => roomLifecycle.phase === "active";
  const invalidateUsersSnapshot = () => {
    cachedUsersSnapshot = null;
  };
  const pendingFlushDestroys = /* @__PURE__ */ new Set();
  const cleanups = [];
  const mkEv = (name) => {
    const [sub, emit, clear] = createEventEmitter(name);
    cleanups.push(clear);
    return [sub, emit];
  };
  const [subPeerActivated, emitPeerActivated] = mkEv("onPeerActivated");
  const [subPeerDeactivated, emitPeerDeactivated] = mkEv("onPeerDeactivated");
  const [subRoomIdChanged, emitRoomIdChanged] = mkEv("onRoomIdChanged");
  const [subLeave, emitLeave] = mkEv("onLeave");
  const [subPeerJoin, emitPeerJoin] = mkEv("onPeerJoin");
  const [subPeerLeave, emitPeerLeave] = mkEv("onPeerLeave");
  const [subUserJoin, emitUserJoin] = mkEv("onUserJoin");
  const [subUserLeave, emitUserLeave] = mkEv("onUserLeave");
  const [subError, emitError] = mkEv("onError");
  const emitRoomError = (error) => {
    if (!isLeavingOrLeft()) emitError({
      ...error,
      appId,
      roomId: effectiveRoomId
    });
  };
  const failSetup = (error) => {
    if (didReportSetupError || roomLifecycle.phase !== "active") return;
    didReportSetupError = true;
    roomLifecycle = { phase: "setup-failed" };
    queueMicrotask(() => {
      emitRoomError(error);
      leave();
    });
  };
  const localEndpointP = (endpointIdentity ? Promise.resolve(endpointIdentity) : getDefaultEndpointIdentity(appId, effectiveClientId)).then((ep) => {
    localSelfId = ep.peerId;
    return ep;
  }, (err) => {
    failSetup({
      code: "identity-failed",
      message: toErrorMessage(err, "endpoint identity resolution failed"),
      cause: err
    });
    throw err;
  });
  localEndpointP.catch(noOp2);
  const localSelfIdP = localSelfId ? Promise.resolve(localSelfId) : localEndpointP.then((ep) => ep.peerId);
  localSelfIdP.catch(noOp2);
  const setEffectiveRoomId = (rid) => {
    if (rid && rid !== effectiveRoomId) {
      effectiveRoomId = rid;
      emitRoomIdChanged(rid);
    }
  };
  const peerEntries = /* @__PURE__ */ new Map();
  const resolvedUserIdentityP = resolveUserIdentity(appId, initialRoomId, identity2 === void 0 ? void 0 : { identity: identity2 }, effectiveClientId).then((resolvedId) => {
    localUserId = resolvedId.userId;
    if (!isLeavingOrLeft()) stateMgr?.setUserPresence(localUserId, true);
    invalidateUsersSnapshot();
    return resolvedId;
  }, (err) => {
    failSetup({
      code: "identity-failed",
      message: toErrorMessage(err, "identity resolution failed"),
      cause: err
    });
    throw err;
  });
  resolvedUserIdentityP.catch(noOp2);
  const effectiveRoomIdP = rolesSlot?.selfAsAdmin && !selfCertifyingRoomRegex.test(initialRoomId) ? resolvedUserIdentityP.then((u) => {
    const rid = formatSelfCertifyingRoomId(initialRoomId, u.userId);
    if (!isLeavingOrLeft()) setEffectiveRoomId(rid);
    return rid;
  }) : void 0;
  effectiveRoomIdP?.catch(noOp2);
  const isActiveEntry = (entry) => Boolean(entry && entry.session.phase !== "direct-pending");
  const hasSessionEntry = (entry, includePending) => includePending ? Boolean(entry) : isActiveEntry(entry);
  const isEntryVerified = (entry) => entry.session.phase === "direct-active" || isPendingDirectSession(entry.session) && entry.session.verified;
  const getPeerUserId = (id) => {
    const selfId = getLocalSelfId();
    return selfId && id === selfId ? getLocalUserId() : peerEntries.get(id)?.userId ?? scaleProvider?.getPeerUserId(id) ?? id;
  };
  const getKnownPeerUserId = (id) => {
    const selfId = getLocalSelfId();
    return selfId && id === selfId ? getLocalUserId() || void 0 : peerEntries.get(id)?.userId ?? scaleProvider?.getPeerUserId(id);
  };
  const countActivePeersForUser = (uid, excludePeerId) => {
    let count = 0;
    for (const [pid, entry] of peerEntries) if (pid !== excludePeerId && isActiveEntry(entry) && getPeerUserId(pid) === uid) count++;
    return count;
  };
  const reconcileUserChangeOnActiveEntry = (peerId, entry, nextUid) => {
    const prevEmitted = entry.emittedUserId;
    if (!prevEmitted || prevEmitted === nextUid) {
      entry.emittedUserId = nextUid;
      if (!prevEmitted && !isLeavingOrLeft()) stateMgr?.setUserPresence(nextUid, true);
      return;
    }
    const localUid = getLocalUserId();
    const wasLastForPrev = countActivePeersForUser(prevEmitted, peerId) === 0;
    const isFirstForNext = countActivePeersForUser(nextUid, peerId) === 0;
    entry.emittedUserId = nextUid;
    if (!isLeavingOrLeft()) {
      if (wasLastForPrev && (!localUid || prevEmitted !== localUid)) {
        emitUserLeave({
          userId: prevEmitted,
          peerId
        });
        stateMgr?.setUserPresence(prevEmitted, false);
        stateMgr?.onUserLeft(prevEmitted);
      }
      if (isFirstForNext && (!localUid || nextUid !== localUid)) {
        stateMgr?.setUserPresence(nextUid, true);
        stateMgr?.onPeerJoined(peerId, nextUid, isDirectPeer(peerId));
        emitUserJoin({
          userId: nextUid,
          peerId,
          roles: getPeerRoles(peerId)
        });
      }
    }
  };
  const setPeerUserId = (id, uid) => {
    if (!uid) return;
    const entry = peerEntries.get(id);
    if (!entry || isEntryVerified(entry)) return;
    if (entry.userId !== uid) {
      entry.userId = uid;
      invalidateUsersSnapshot();
      if (isActiveEntry(entry)) reconcileUserChangeOnActiveEntry(id, entry, uid);
    }
  };
  const isDirectPeer = (id) => peerEntries.get(id)?.session.phase === "direct-active";
  const isPeerActive = (id) => isActiveEntry(peerEntries.get(id));
  const hasAnyPeer = (id) => peerEntries.has(id);
  const getDirectPeer = (id, includePending = false) => {
    const session = peerEntries.get(id)?.session;
    if (!session || session.phase === "virtual-only") return;
    if (session.phase === "direct-active") return session.peer;
    return includePending ? session.peer : void 0;
  };
  const getPeerIds = (includePending = false) => {
    const ids = [];
    for (const [id, entry] of peerEntries) if (hasSessionEntry(entry, includePending)) ids.push(id);
    return ids;
  };
  const getDirectPeerEntries = (activeOnly = true) => {
    const list = [];
    for (const id of peerEntries.keys()) {
      const peer = getDirectPeer(id, !activeOnly);
      if (peer) list.push([id, peer]);
    }
    return list;
  };
  const getDirectPeerIds = (activeOnly = true) => getDirectPeerEntries(activeOnly).map((pair) => pair[0]);
  const resetDirectSessionOnEntry = (id, entry) => {
    delete entry.deferredReady;
    switch (entry.session.phase) {
      case "virtual-upgrading":
        entry.session = {
          phase: "virtual-only",
          virtual: entry.session.virtual
        };
        invalidateUsersSnapshot();
        return;
      case "direct-pending":
      case "direct-active":
        peerEntries.delete(id);
        invalidateUsersSnapshot();
        return;
      case "virtual-only":
        return;
      default:
        unreachable(entry.session);
    }
  };
  const findPeersForUser = (uid, includePending) => {
    const matching = [];
    for (const [pid, entry] of peerEntries) if (hasSessionEntry(entry, includePending) && getPeerUserId(pid) === uid) matching.push(pid);
    return matching;
  };
  const getUserPeerIds = (uid) => {
    const active = findPeersForUser(uid, false);
    return active.length ? active : findPeersForUser(uid, true);
  };
  const resolveSendTarget = (targets, includePending = false) => {
    if (!targets) return;
    const resolved = [];
    const seen = /* @__PURE__ */ new Set();
    const addPeer = (pid) => {
      if (!seen.has(pid)) {
        seen.add(pid);
        resolved.push(pid);
      }
    };
    for (const id of Array.isArray(targets) ? targets : [targets]) if (hasSessionEntry(peerEntries.get(id), includePending)) addPeer(id);
    else {
      const matched = findPeersForUser(id, includePending);
      if (matched.length) matched.forEach(addPeer);
      else addPeer(id);
    }
    return resolved;
  };
  const resolveRequestTarget = (target, includePending = false) => hasSessionEntry(peerEntries.get(target), includePending) ? target : findPeersForUser(target, includePending).sort((a, b2) => {
    const aDirect = isDirectPeer(a);
    return aDirect !== isDirectPeer(b2) ? aDirect ? -1 : 1 : cmpStr(a, b2);
  })[0];
  const isPeerBanned = (id) => Boolean(id && rolesProvider?.isPeerBanned(id));
  const getPeerRoles = (id = getLocalSelfId()) => rolesProvider?.getPeerRoles(id) ?? frozenEmptyRoles;
  let stateMgr = null;
  const emitActivatedEvents = (peerId, uid, isFirstForUser) => {
    if (isLeavingOrLeft()) return;
    const localUid = getLocalUserId();
    if (isFirstForUser && (!localUid || uid !== localUid)) stateMgr?.setUserPresence(uid, true);
    stateMgr?.onPeerJoined(peerId, uid, isDirectPeer(peerId));
    const roles2 = getPeerRoles(peerId);
    emitPeerJoin({
      peerId,
      userId: uid,
      roles: roles2
    });
    if (isFirstForUser && (!localUid || uid !== localUid)) emitUserJoin({
      userId: uid,
      peerId,
      roles: roles2
    });
  };
  const emitDeactivatedEvents = (peerId, wasActive, isLastForUser, uid) => {
    if (!wasActive) return;
    const localUid = getLocalUserId();
    stateMgr?.onPeerDisconnected(peerId);
    emitPeerDeactivated(peerId);
    if (!isLeavingOrLeft()) {
      emitPeerLeave({
        peerId,
        userId: uid
      });
      if (isLastForUser && (!localUid || uid !== localUid)) {
        emitUserLeave({
          userId: uid,
          peerId
        });
        stateMgr?.setUserPresence(uid, false);
        stateMgr?.onUserLeft(uid);
      }
    }
  };
  let unregisterBeforeUnloadCleanup = noOp2;
  const iterate = (targets, f) => {
    const resolvedTargets = resolveSendTarget(targets);
    return (resolvedTargets ? Array.isArray(resolvedTargets) ? resolvedTargets : [resolvedTargets] : getPeerIds(false)).flatMap((id) => {
      if (!isPeerActive(id)) {
        warnNoPeer(id);
        return [];
      }
      return [Promise.resolve(f(id, getDirectPeer(id, false)))];
    });
  };
  const scheduleFlushDestroy = (peer) => {
    let completed = false;
    const finishNow = () => {
      cancel();
    };
    const cancel = destroyAfterFlush(peer, 40, 150, () => {
      completed = true;
      pendingFlushDestroys.delete(finishNow);
    });
    if (!completed) pendingFlushDestroys.add(finishNow);
  };
  const kickPeer = (id, peer, reason) => {
    const cur = getDirectPeer(id, true);
    if (cur && (!peer || cur === peer || reason === peerBannedErr)) leaveAction.send("", { target: id }).catch(noOp2);
    exitPeer(id, peer, reason);
  };
  const reportPeerError = (id, error) => {
    if (error !== peerBannedErr) emitRoomError({
      code: "peer-error",
      peerId: id,
      message: toErrorMessage(error, "peer error"),
      cause: error
    });
  };
  const onPeerError = (id, error) => {
    if (hasAnyPeer(id)) reportPeerError(id, error);
    kickPeer(id, void 0, error);
  };
  const mediaManager = createMediaManager({
    iterate,
    isActive: isPeerActive,
    onPeerError,
    preparePeer: (id) => {
      const direct = getDirectPeer(id, false);
      return direct ? Promise.resolve(direct) : scaleProvider ? scaleProvider.prepareMediaPeer(id) : Promise.reject(peerDisconnectedErr);
    },
    getPeerUserId,
    onPeerMediaPinChange: (id, pinned) => {
      scaleProvider?.setPeerMediaPinned(id, pinned);
    }
  });
  const getEntryTransport = (id, includePending) => {
    const session = peerEntries.get(id)?.session;
    if (!session) return;
    switch (session.phase) {
      case "direct-active":
        return session.transport;
      case "direct-pending":
        return includePending ? session.transport : void 0;
      case "virtual-upgrading":
        return includePending ? session.transport : session.virtual;
      case "virtual-only":
        return session.virtual;
      default:
        return unreachable(session);
    }
  };
  const { makeAction, makeInternalAction, makeInternalRequestAction, handleData, clearPeer: clearActionPeer, clearListeners: clearActionListeners } = createActionManager({
    getPeerIds,
    canReceiveFromPeer: (id, receiveWhilePending) => !isPeerBanned(id) && (isPeerActive(id) || hs.canReceiveFromPeer(id, receiveWhilePending)),
    onPeerError,
    getTransport: getEntryTransport,
    broadcastInline: (frame, onProgress, signal) => scaleProvider ? scaleProvider.broadcastInline(frame, onProgress, signal) : false,
    registerActionAuthority: (namespace, roles2) => {
      if (!rolesProvider) throw requiresRolesErr("action role gating");
      scaleProvider?.registerActionAuthority(namespace, roles2);
    },
    getLocalActionCert: (requiredRoles, namespace) => rolesProvider ? rolesProvider.getLocalActionCert(requiredRoles, namespace) : Promise.resolve(null),
    authorizePeerAction: (peerId, requiredRoles, inlineCert) => rolesProvider ? rolesProvider.authorizePeerAction(peerId, requiredRoles, inlineCert) : false,
    getPeerRoles: (peerId) => getPeerRoles(peerId),
    getPeerUserId,
    resolveSendTarget,
    resolveRequestTarget,
    onUnknownType: (type) => {
      if (type === "@_state" && !isLeavingOrLeft()) ensureStateManager();
    },
    ...maxReceiveBytes === void 0 ? {} : { maxReceiveBytes }
  });
  const awaitSelfState = async () => {
    await roomReadyP;
    return [await resolvedUserIdentityP, await rolesProvider?.getAuthorityInfo()];
  };
  const [hitStatePenalty, resetStatePenalty] = createWindowCounter(512, 8);
  const ensureStateManager = () => {
    if (!stateMgr) {
      const created = createStateManager({
        appId,
        getRoomId: () => effectiveRoomId,
        getSelfId: getLocalSelfId,
        getLocalUserId,
        ensureReady: async () => {
          const [user, info] = await awaitSelfState();
          return {
            selfId: getLocalSelfId(),
            user,
            roomId: info?.roomId ?? effectiveRoomId
          };
        },
        hasRolesPlugin: () => hasRolesPlugin,
        getRolesProvider: () => rolesProvider,
        getScaleProvider: () => scaleProvider,
        isPeerActive,
        isPeerPendingHandshake: (peerId) => Boolean(hs.getPeer(peerId) && !isDirectPeer(peerId)),
        isDirectPeer,
        getDirectPeerIds: () => getDirectPeerIds(true),
        isUserOnline: (uid) => {
          const localUid = getLocalUserId();
          return Boolean(localUid && uid === localUid || countActivePeersForUser(uid) > 0);
        },
        getKnownPeerUserId,
        isPeerBanned: (peerOrUserId) => Boolean(peerOrUserId && isPeerBanned(peerOrUserId)),
        getPeerRoles: (peerOrUserId) => getPeerRoles(peerOrUserId),
        makeInternalAction,
        onInvalidRecord: (fromPeerId) => {
          const selfId = getLocalSelfId();
          if (!fromPeerId || fromPeerId === selfId) return;
          if (hitStatePenalty(fromPeerId)) {
            resetStatePenalty(fromPeerId);
            onPeerError(fromPeerId, mkViolationErr("excessive invalid state records"));
          }
        }
      });
      if (isLeavingOrLeft()) created.destroy();
      else {
        if (localUserId) created.setUserPresence(localUserId, true);
        for (const [pid, entry] of peerEntries) if (isActiveEntry(entry)) created.setUserPresence(getPeerUserId(pid), true);
      }
      stateMgr = created;
    }
    return stateMgr;
  };
  const removePeerEntry = (id) => {
    const entry = peerEntries.get(id);
    if (!entry) return [
      false,
      false,
      getPeerUserId(id),
      void 0
    ];
    const wasActive = isActiveEntry(entry);
    const uid = entry.emittedUserId ?? entry.userId ?? scaleProvider?.getPeerUserId(id) ?? id;
    const directPeer = entry.session.phase === "virtual-only" ? void 0 : entry.session.peer;
    const virtualTransport = hasVirtualSession(entry.session) ? entry.session.virtual : null;
    peerEntries.delete(id);
    virtualTransport?.close?.();
    const isLast = wasActive && countActivePeersForUser(uid, id) === 0;
    if (wasActive) invalidateUsersSnapshot();
    return [
      wasActive,
      isLast,
      uid,
      directPeer
    ];
  };
  const clearSubsystems = (id, err) => {
    stateMgr?.clearPeer(id);
    clearActionPeer(id, err);
    mediaManager.clearPeer(id);
  };
  const exitPeer = (id, peer, reason) => {
    const err = reason === void 0 ? peerDisconnectedErr : toError(reason, peerDisconnectedMsg);
    const banned = err === peerBannedErr;
    const currentDirect = getDirectPeer(id, true);
    if (peer) {
      if (currentDirect !== peer) {
        if (banned) {
          scaleProvider?.markPeerBanned(id);
          if (!hasAnyPeer(id)) return;
        } else return;
      }
    } else if (!hasAnyPeer(id)) {
      if (banned) scaleProvider?.markPeerBanned(id);
      return;
    }
    const existingEntry = peerEntries.get(id);
    if (!banned && currentDirect && existingEntry?.session.phase === "virtual-upgrading") {
      clearPendingPeer(id, err);
      stateMgr?.clearPeer(id);
      resetDirectSessionOnEntry(id, existingEntry);
      currentDirect.destroy();
      scaleProvider?.removeDirectPeer(id, currentDirect, err);
      onPeerLeave(id, false);
      return;
    }
    if (banned) scaleProvider?.markPeerBanned(id);
    clearPendingPeer(id, err);
    clearSubsystems(id, err);
    const [wasActive, isLast, uid, directPeer] = removePeerEntry(id);
    emitDeactivatedEvents(id, wasActive, isLast, uid);
    if (directPeer) {
      if ((banned || reason === roomFullErr) && !isLeavingOrLeft()) scheduleFlushDestroy(directPeer);
      else directPeer.destroy();
      scaleProvider?.removeDirectPeer(id, directPeer, err);
      onPeerLeave(id, !banned && reason !== roomFullErr);
    } else if (wasActive) scaleProvider?.removeDirectPeer(id, void 0, err);
  };
  const leave = () => {
    if (isRoomLeavingOrLeft(roomLifecycle)) return roomLifecycle.promise;
    const { promise, resolve, reject } = Promise.withResolvers();
    roomLifecycle = {
      phase: "leaving",
      promise
    };
    (async () => {
      onBeforeLeave?.();
      reservedAdmissionUsers.clear();
      for (const id of getPeerIds(true)) hs.clearPeer(id, roomLeftErr);
      emitLeave();
      const leaveTargets = scaleProvider ? getDirectPeerIds(false).filter((id) => {
        const session = peerEntries.get(id)?.session;
        return session && session.phase !== "virtual-only" && session.transport.isOpen;
      }) : void 0;
      const hasOpenPeers = peerEntries.size > 0 && (!leaveTargets || leaveTargets.length > 0);
      const controller = new AbortController();
      if (hasOpenPeers) leaveAction.send("", {
        ...leaveTargets ? { target: leaveTargets } : {},
        signal: controller.signal
      }).catch(noOp2);
      if (scaleProvider) await scaleProvider.announceLeave();
      if (hasOpenPeers) await new Promise((res) => {
        setTimeout(res, leaveFlushGraceMs);
      });
      controller.abort();
      try {
        scaleProvider?.destroy();
        for (const flushNow of pendingFlushDestroys) flushNow();
        pendingFlushDestroys.clear();
        const allPeerIds = getPeerIds(true);
        for (const id of allPeerIds) {
          const cur = peerEntries.get(id);
          if (!cur) continue;
          const direct = cur.session.phase === "virtual-only" ? null : cur.session.peer;
          const virtual = hasVirtualSession(cur.session) ? cur.session.virtual : null;
          peerEntries.delete(id);
          direct?.destroy();
          virtual?.close?.();
        }
        peerEntries.clear();
        invalidateUsersSnapshot();
        for (const id of allPeerIds) clearSubsystems(id, roomLeftErr);
      } finally {
        roomLifecycle = {
          phase: "left",
          promise
        };
        for (const fn2 of [
          ...cleanups,
          mediaManager.clearListeners,
          clearActionListeners,
          () => stateMgr?.destroy()
        ]) fn2();
        try {
          unregisterBeforeUnloadCleanup();
        } finally {
          onSelfLeave();
        }
      }
    })().then(resolve, reject);
    return promise;
  };
  const pingAction = makeInternalRequestAction("ping");
  pingAction.onRequest(() => "");
  const signalAction = makeInternalAction("signal");
  const streamMetaAction = makeInternalAction("stream", { maxPayloadBytes: 65536 });
  const leaveAction = makeInternalAction("leave", {
    sendToPending: true,
    receiveWhilePending: true
  });
  const handshakeDataAction = makeInternalAction("hsdata", {
    sendToPending: true,
    receiveWhilePending: true,
    maxPayloadBytes: 65536
  });
  const handshakeReadyAction = makeInternalAction("hsready", {
    sendToPending: true,
    receiveWhilePending: true,
    maxPayloadBytes: 131072
  });
  const reservedAdmissionUsers = /* @__PURE__ */ new Map();
  const rejectedFullPeerUsers = createBoundedCache(256);
  const getUsersSet = (includeReserved = false, excludePeerId) => {
    const users = /* @__PURE__ */ new Set([getLocalUserId()]);
    for (const [pid, entry] of peerEntries) if (isActiveEntry(entry)) users.add(getPeerUserId(pid));
    if (includeReserved) {
      for (const [pid, uid] of reservedAdmissionUsers) if (pid !== excludePeerId) users.add(uid);
    }
    return users;
  };
  const isFullForPeer = (id, includeReserved = false) => {
    if (maxUsers === void 0 || isPeerActive(id)) return false;
    const users = getUsersSet(includeReserved, id);
    const candidateUid = peerEntries.get(id)?.userId ?? scaleProvider?.getPeerUserId(id) ?? rejectedFullPeerUsers.get(id) ?? id;
    return !users.has(candidateUid) && users.size >= maxUsers;
  };
  const canConnectPeer = (peerId) => {
    const knownUid = peerEntries.get(peerId)?.userId ?? scaleProvider?.getPeerUserId(peerId) ?? rejectedFullPeerUsers.get(peerId);
    return !isPeerBanned(getLocalSelfId()) && !isPeerBanned(peerId) && !(knownUid !== void 0 && isFullForPeer(peerId, true));
  };
  const rejectPeer = (id, peer, err) => {
    if (getDirectPeer(id, true) !== peer) return;
    const isBan = err === peerBannedMsg;
    const errObj = isBan ? peerBannedErr : roomFullErr;
    if (isBan) scaleProvider?.markPeerBanned(id);
    else {
      const knownUid = peerEntries.get(id)?.userId ?? scaleProvider?.getPeerUserId(id);
      if (knownUid) rejectedFullPeerUsers.set(id, knownUid);
    }
    const banReason = isBan ? rolesProvider?.getBanReason(getPeerUserId(id)) ?? rolesProvider?.getBanReason(id) : void 0;
    hs.clearPeer(id, errObj);
    stateMgr?.clearPeer(id);
    reservedAdmissionUsers.delete(id);
    handshakeReadyAction.send({
      ok: false,
      err,
      ...banReason !== void 0 ? { reason: banReason } : {}
    }, { target: id }).catch(noOp2).finally(() => {
      if (getDirectPeer(id, true) !== peer) return;
      exitPeer(id, peer, errObj);
    });
  };
  const tryAdmitPeer = (id, peer) => {
    if (isPeerBanned(id)) {
      rejectPeer(id, peer, peerBannedMsg);
      return false;
    }
    if (maxUsers === void 0 || isPeerActive(id)) return true;
    if (isFullForPeer(id, true)) {
      rejectPeer(id, peer, roomFullMsg);
      return false;
    }
    reservedAdmissionUsers.set(id, getPeerUserId(id));
    return true;
  };
  const clearPendingPeer = (id, reason) => {
    hs.clearPeer(id, reason);
    reservedAdmissionUsers.delete(id);
  };
  const deliverHandshakeReady = (data, id) => {
    if (data && typeof data === "object" && data.ok === true) {
      if (hs.getPeer(id) && !isDirectPeer(id) && !isPeerBanned(id) && !isFullForPeer(id)) {
        ensureStateManager().stageHandshakeUserState(id, data, () => {
          if (!isLeavingOrLeft() && hs.getPeer(id)) processHandshakeReady("", id);
        });
        return;
      }
      processHandshakeReady("", id);
      return;
    }
    processHandshakeReady(data, id);
  };
  const onPeerIdentityVerified = (peerId, verified, peer) => {
    if (peer && getDirectPeer(peerId, true) !== peer) return;
    const entry = peerEntries.get(peerId);
    if (!entry || !isPendingDirectSession(entry.session)) return;
    entry.userId = verified.userId;
    invalidateUsersSnapshot();
    if (isPeerBanned(peerId) || isPeerBanned(verified.userId)) {
      scaleProvider?.markPeerBanned(peerId);
      throw peerBannedErr;
    }
    const deferredReady = entry.deferredReady;
    delete entry.deferredReady;
    entry.session = {
      ...entry.session,
      verified: true
    };
    scaleProvider?.setPeerSignPublicKey(peerId, verified.peerPubKey);
    if (deferredReady !== void 0) queueMicrotask(() => {
      const cur = peerEntries.get(peerId);
      if (cur && isEntryVerified(cur) && (!peer || getDirectPeer(peerId, true) === peer)) deliverHandshakeReady(deferredReady, peerId);
    });
  };
  const internalKernel = {
    get selfId() {
      return getLocalSelfId();
    },
    appId,
    initialRoomId,
    password,
    ...maxUsers === void 0 ? {} : { maxUsers },
    getRoomId: () => effectiveRoomId,
    setEffectiveRoomId,
    getLocalEndpointIdentity: () => localEndpointP,
    getLocalUserIdentity: () => resolvedUserIdentityP,
    getPeerUserId,
    getKnownPeerUserId,
    getUserPeerIds,
    setPeerUserId,
    getActivePeerIds: () => getPeerIds(false),
    getDirectActivePeerIds: () => getDirectPeerIds(true),
    getAllPeerIds: () => getPeerIds(true),
    isPeerActive,
    getPeerHandle: getDirectPeer,
    kickPeer: (peerId, reason) => kickPeer(peerId, void 0, reason),
    emitError: emitRoomError,
    makeInternalAction,
    deliverRawData: (originPeerId, data) => {
      if (isPeerBanned(originPeerId)) return;
      handleData(originPeerId, data);
    },
    getRolesProvider: () => rolesProvider,
    getScaleProvider: () => scaleProvider,
    activateVirtualPeer: (peerId, transport) => {
      if (!canAcceptPeers() || isPeerBanned(peerId) || isFullForPeer(peerId, true)) {
        transport.close?.();
        return false;
      }
      if (isDirectPeer(peerId)) {
        transport.close?.();
        return true;
      }
      const existing = peerEntries.get(peerId);
      const wasActive = isActiveEntry(existing);
      const uid = existing?.userId ?? scaleProvider?.getPeerUserId(peerId) ?? peerId;
      const isFirst = !wasActive && countActivePeersForUser(uid, peerId) === 0;
      if (!existing) peerEntries.set(peerId, {
        session: {
          phase: "virtual-only",
          virtual: transport
        },
        userId: uid,
        emittedUserId: uid
      });
      else {
        existing.userId = uid;
        switch (existing.session.phase) {
          case "virtual-only":
            if (existing.session.virtual !== transport) existing.session.virtual.close?.();
            existing.session = {
              phase: "virtual-only",
              virtual: transport
            };
            break;
          case "virtual-upgrading":
            if (existing.session.virtual !== transport) existing.session.virtual.close?.();
            existing.session = {
              ...existing.session,
              virtual: transport
            };
            break;
          case "direct-pending":
            existing.session = {
              phase: "virtual-upgrading",
              virtual: transport,
              peer: existing.session.peer,
              transport: existing.session.transport,
              verified: existing.session.verified
            };
            existing.emittedUserId = uid;
            break;
          case "direct-active":
            break;
          default:
            unreachable(existing.session);
        }
      }
      invalidateUsersSnapshot();
      if (!wasActive) emitActivatedEvents(peerId, uid, isFirst);
      return true;
    },
    deactivateVirtualPeer: (peerId, reason) => {
      if (isDirectPeer(peerId)) return;
      const entry = peerEntries.get(peerId);
      if (!entry || !hasVirtualSession(entry.session)) return;
      const err = toError(reason, peerDisconnectedMsg);
      const uid = entry.emittedUserId ?? entry.userId ?? scaleProvider?.getPeerUserId(peerId) ?? peerId;
      const vt = entry.session.virtual;
      if (entry.session.phase === "virtual-upgrading") {
        entry.session = {
          phase: "direct-pending",
          peer: entry.session.peer,
          transport: entry.session.transport,
          verified: entry.session.verified
        };
        delete entry.emittedUserId;
      } else peerEntries.delete(peerId);
      vt.close?.();
      const isLast = countActivePeersForUser(uid, peerId) === 0;
      invalidateUsersSnapshot();
      if (!hasAnyPeer(peerId)) clearSubsystems(peerId, err);
      emitDeactivatedEvents(peerId, true, isLast, uid);
    },
    purgeBannedUserState: (userId) => {
      stateMgr?.purgeBannedUser(userId);
    },
    onRolesChanged: invalidateUsersSnapshot,
    onPeerActivated: (cb, options) => subPeerActivated(cb, options, () => getDirectPeerEntries(true)),
    onPeerDeactivated: subPeerDeactivated,
    onRoomIdChanged: subRoomIdChanged,
    onLeave: subLeave
  };
  const identityHandshake = createIdentityHandshake({
    endpointIdentityP: localEndpointP,
    appId,
    roomId: effectiveRoomIdP ?? initialRoomId,
    getUserIdentity: () => resolvedUserIdentityP,
    onVerified: onPeerIdentityVerified
  });
  const hs = createHandshakeManager({
    selfIdP: localSelfIdP,
    onPeerHandshake: identityHandshake.run,
    onHandshakeError: (peerId, reason) => {
      if (reason === peerBannedErr || isPeerBanned(peerId)) return;
      emitRoomError({
        code: "handshake-failed",
        peerId,
        message: toErrorMessage(reason, "handshake failed"),
        cause: reason
      });
    },
    deferResponderReady: maxUsers !== void 0,
    sendHandshakeData: (data, peerId, metadata) => handshakeDataAction.send(data, {
      target: peerId,
      ...metadata === void 0 ? {} : { metadata }
    }),
    sendHandshakeReady: (data, peerId) => handshakeReadyAction.send(data, { target: peerId }),
    onLocalHandshakePassed: (id, peer) => {
      if (isPeerBanned(id)) {
        rejectPeer(id, peer, peerBannedMsg);
        return false;
      }
      if (isFullForPeer(id)) {
        rejectPeer(id, peer, roomFullMsg);
        return false;
      }
      return true;
    },
    acquireAdmissionSlot: (id, peer) => {
      if (getDirectPeer(id, true) !== peer || isLeavingOrLeft()) return false;
      return tryAdmitPeer(id, peer);
    },
    beforeSendHandshakeReady: (id, peer) => getDirectPeer(id, true) === peer && !isPeerBanned(id) && stateMgr ? stateMgr.prepareHandshakeReady(id) : void 0,
    onActivate: (id, peer) => {
      if (isPeerBanned(id)) {
        reservedAdmissionUsers.delete(id);
        kickPeer(id, peer, peerBannedErr);
        return;
      }
      if (isFullForPeer(id)) {
        rejectPeer(id, peer, roomFullMsg);
        return;
      }
      const entry = peerEntries.get(id);
      reservedAdmissionUsers.delete(id);
      if (!entry || !isPendingDirectSession(entry.session) || entry.session.peer !== peer) return;
      const wasActive = entry.session.phase === "virtual-upgrading";
      const prevVirtual = entry.session.phase === "virtual-upgrading" ? entry.session.virtual : null;
      const uid = entry.userId ?? id;
      entry.userId = uid;
      delete entry.deferredReady;
      const isFirst = !wasActive && countActivePeersForUser(uid, id) === 0;
      entry.session = {
        phase: "direct-active",
        peer,
        transport: entry.session.transport
      };
      prevVirtual?.close?.();
      invalidateUsersSnapshot();
      scaleProvider?.addDirectPeer(id, peer);
      emitPeerActivated(id, peer);
      peer.setHandlers({ signal: (sdp) => {
        if (getDirectPeer(id, false) === peer) signalAction.send(sdp, { target: id }).catch(noOp2);
      } });
      if (!wasActive) {
        entry.emittedUserId = uid;
        emitActivatedEvents(id, uid, isFirst);
      } else {
        reconcileUserChangeOnActiveEntry(id, entry, uid);
        stateMgr?.onPeerJoined(id, uid, true);
      }
    },
    onFailure: (id, peer, reason) => {
      reservedAdmissionUsers.delete(id);
      if (reason === peerBannedErr) {
        rejectPeer(id, peer, peerBannedMsg);
        return;
      }
      kickPeer(id, peer, reason);
    }
  });
  let rolesApi;
  let scaleApi;
  let pluginSetupFailure = null;
  if (rolesSlot) try {
    const res = rolesSlot.setup(internalKernel, effectiveRoomIdP);
    rolesProvider = res.provider;
    rolesApi = res.api;
  } catch (err) {
    pluginSetupFailure = { error: err };
    failSetup({
      code: "plugin-failed",
      plugin: "roles",
      message: toErrorMessage(err, "roles setup failed"),
      cause: err
    });
  }
  if (scaleSlot && !pluginSetupFailure) try {
    const res = scaleSlot.setup(internalKernel);
    scaleProvider = res.provider;
    scaleApi = res.api;
  } catch (err) {
    pluginSetupFailure = { error: err };
    failSetup({
      code: "plugin-failed",
      plugin: "scale",
      message: toErrorMessage(err, "scale setup failed"),
      cause: err
    });
  }
  const roomReadyP = pluginSetupFailure ? Promise.reject(pluginSetupFailure.error) : all2([
    localEndpointP,
    resolvedUserIdentityP,
    ...effectiveRoomIdP ? [effectiveRoomIdP] : []
  ]).then(noOp2);
  roomReadyP.catch(noOp2);
  if (scaleProvider && !pluginSetupFailure) ensureStateManager();
  const processHandshakeReady = (data, id) => {
    if (isLeavingOrLeft()) return;
    if (data && typeof data === "object" && data.ok === false) {
      if (!hs.getPeer(id) || isDirectPeer(id)) return;
      if (data.err === "room full") {
        hs.clearPeer(id, roomFullErr);
        emitRoomError({
          code: "room-full",
          peerId: id,
          message: roomFullMsg
        });
        exitPeer(id, getDirectPeer(id, true), roomFullErr);
        return;
      }
      if (data.err === "peer banned") {
        const reason = typeof data.reason === "string" && data.reason.length <= 512 ? data.reason : void 0;
        hs.clearPeer(id, peerBannedErr);
        emitRoomError(mkBannedErr(reason, id));
        kickPeer(id, getDirectPeer(id, true), peerBannedErr);
        return;
      }
    }
    hs.receiveReady(id);
  };
  signalAction.onMessage((sdp, { peerId: id }) => {
    getDirectPeer(id, false)?.signal(sdp);
  });
  streamMetaAction.onMessage((meta, { peerId: id }) => {
    mediaManager.receiveStreamMeta(meta, id);
  });
  leaveAction.onMessage((_, { peerId: id }) => exitPeer(id, void 0, peerLeftRoomErr));
  handshakeDataAction.onMessage((data, { peerId: id, metadata }) => {
    if (!isLeavingOrLeft()) hs.receiveData(data, id, metadata);
  });
  handshakeReadyAction.onMessage((data, { peerId: id }) => {
    if (isLeavingOrLeft()) return;
    const entry = peerEntries.get(id);
    if (!entry || !isEntryVerified(entry)) {
      if (entry && isPendingDirectSession(entry.session) && !entry.session.verified && hs.getPeer(id)) entry.deferredReady = data;
      return;
    }
    deliverHandshakeReady(data, id);
  });
  onPeer((peer, id) => {
    if (!canAcceptPeers()) {
      peer.destroy();
      return;
    }
    if (!canConnectPeer(id)) {
      peer.destroy();
      return;
    }
    const existing = peerEntries.get(id);
    if (existing) switch (existing.session.phase) {
      case "virtual-only":
        stateMgr?.clearPeer(id);
        break;
      case "direct-pending":
      case "virtual-upgrading": {
        const existingDirect = existing.session.peer;
        if (existingDirect === peer) return;
        const replacedErr = mkErr("peer replaced");
        existingDirect.destroy();
        clearPendingPeer(id, replacedErr);
        stateMgr?.clearPeer(id);
        const ex = peerEntries.get(id);
        if (ex && getDirectPeer(id, true) === existingDirect) resetDirectSessionOnEntry(id, ex);
        break;
      }
      case "direct-active": {
        const existingDirect = existing.session.peer;
        if (existingDirect === peer) return;
        const replacedErr = mkErr("peer replaced");
        existingDirect.destroy();
        clearPendingPeer(id, replacedErr);
        const [wasActive, isLast, uid] = removePeerEntry(id);
        clearSubsystems(id, replacedErr);
        emitDeactivatedEvents(id, wasActive, isLast, uid);
        scaleProvider?.removeDirectPeer(id, existingDirect, replacedErr);
        break;
      }
      default:
        unreachable(existing.session);
    }
    const transport = createDirectPeerTransport(peer, () => {
      const curSession = peerEntries.get(id)?.session;
      return Boolean(curSession && curSession.phase !== "virtual-only" && curSession.transport === transport);
    });
    const existingEntry = peerEntries.get(id);
    if (existingEntry?.session.phase === "virtual-only") {
      delete existingEntry.deferredReady;
      existingEntry.session = {
        phase: "virtual-upgrading",
        virtual: existingEntry.session.virtual,
        peer,
        transport,
        verified: false
      };
    } else peerEntries.set(id, { session: {
      phase: "direct-pending",
      peer,
      transport,
      verified: false
    } });
    hs.addPeer(id, peer);
    peer.setHandlers({
      data: (d) => {
        if (getDirectPeer(id, true) === peer && !isPeerBanned(id)) {
          if (!scaleProvider?.handleFrame(id, d)) handleData(id, d);
        }
      },
      stream: (stream) => {
        if (!isPeerBanned(id)) mediaManager.receiveRemoteStream(id, stream);
      },
      close: () => exitPeer(id, peer, peerDisconnectedErr),
      error: (err) => {
        logErr("peer", err);
        if (getDirectPeer(id, true) === peer) reportPeerError(id, err);
        exitPeer(id, peer, err);
      }
    });
    hs.start(id, peer);
  });
  if (isBrowser) unregisterBeforeUnloadCleanup = registerBeforeUnloadCleanup(() => {
    leave().catch(noOp2);
  });
  const roomInstance = {
    ready: roomReadyP,
    makeAction,
    makeState: ((namespace, initialValue, config) => ensureStateManager().makeState(namespace, initialValue, config)),
    makeUserState: ((namespace, initialValue, config) => ensureStateManager().makeUserState(namespace, initialValue, config)),
    leave,
    ping: async (target) => {
      const start = Date.now();
      await pingAction.request("", { target });
      return Date.now() - start;
    },
    getSelf: async () => {
      const [user, info] = await awaitSelfState();
      return {
        peerId: getLocalSelfId(),
        userId: user.userId,
        identityPersistence: user.persistence ?? "none",
        roomId: info?.roomId ?? effectiveRoomId,
        baseRoomId: info?.baseRoomId ?? initialRoomId,
        isAdmin: info?.isAdmin ?? false,
        roles: info?.roles ?? []
      };
    },
    getPeers: () => fromEntries8(getPeerIds(false).map((id) => {
      const directPeer = getDirectPeer(id, false);
      const direct = Boolean(directPeer);
      return [id, {
        userId: getPeerUserId(id),
        connection: directPeer ? directPeer.connection : null,
        direct,
        hops: direct ? 1 : scaleProvider?.getRoute(id)?.hops ?? 2,
        roles: [...getPeerRoles(id)]
      }];
    })),
    getUsers: () => {
      if (cachedUsersSnapshot) return cachedUsersSnapshot;
      const localUid = getLocalUserId();
      const raw = {};
      for (const peerId of getPeerIds(false)) {
        const userId = getPeerUserId(peerId);
        if (localUid && userId === localUid) continue;
        (raw[userId] ??= {
          peerIds: [],
          roles: getPeerRoles(userId)
        }).peerIds.push(peerId);
      }
      const frozen = {};
      for (const [uid, info] of entries9(raw)) frozen[uid] = Object.freeze({
        peerIds: Object.freeze(info.peerIds),
        roles: Object.isFrozen(info.roles) ? info.roles : Object.freeze([...info.roles])
      });
      cachedUsersSnapshot = Object.freeze(frozen);
      return cachedUsersSnapshot;
    },
    addStream: (stream, options = {}) => mediaManager.addStream(stream, options, streamMetaAction.send),
    removeStream: (stream, options = {}) => {
      mediaManager.removeStream(stream, options.target);
    },
    replaceTrack: (oldTrack, newTrack, options = {}) => mediaManager.replaceTrack(oldTrack, newTrack, options.target),
    ...rolesApi,
    ...scaleApi,
    onPeerJoin: (handler, options) => subPeerJoin(handler, options, () => getPeerIds(false).map((peerId) => [{
      peerId,
      userId: getPeerUserId(peerId),
      roles: [...getPeerRoles(peerId)]
    }])),
    onPeerLeave: subPeerLeave,
    onUserJoin: (handler, options) => subUserJoin(handler, options, () => {
      const localUid = getLocalUserId();
      const items = [];
      const seenUsers = /* @__PURE__ */ new Set();
      for (const peerId of getPeerIds(false)) {
        const userId = getPeerUserId(peerId);
        if ((!localUid || userId !== localUid) && !seenUsers.has(userId)) {
          seenUsers.add(userId);
          items.push([{
            userId,
            peerId,
            roles: [...getPeerRoles(peerId)]
          }]);
        }
      }
      return items;
    }),
    onUserLeave: subUserLeave,
    onPeerStream: mediaManager.onPeerStream,
    onError: subError
  };
  lockMethods(roomInstance, [
    "onPeerJoin",
    "onPeerLeave",
    "onUserJoin",
    "onUserLeave",
    "onPeerStream",
    "onError",
    ...rolesApi ? ["onRoleChange"] : []
  ]);
  return [roomInstance, {
    localEndpointP,
    effectiveRoomIdP,
    hasSetupFailed: () => didReportSetupError,
    getScaleProvider: () => scaleProvider,
    setOnScaleTargetsChanged: (cb) => {
      scaleProvider?.setOnTargetsChanged(cb);
    },
    canConnectPeer,
    emitError: (err) => {
      if (!isLeavingOrLeft()) emitError(err);
    }
  }];
};

// node_modules/@trystero-p2p/core/dist/strategy.mjs
var announceIntervalMs = 5333;
var announceWarmupIntervalsMs = [
  233,
  533,
  1333
];
var mergeDefaultConfig = (defaults, overrides) => {
  const merged = { ...defaults };
  for (const [k, v] of entries9(overrides)) if (v !== void 0) merged[k] = v;
  return merged;
};
var getOrCreateAppMap = (map, appId) => {
  let appMap = map.get(appId);
  if (!appMap) {
    appMap = /* @__PURE__ */ new Map();
    map.set(appId, appMap);
  }
  return appMap;
};
var strategy_default = ({ defaultConfig, init, subscribe, announce }) => {
  const clientId = createIdentityClientId();
  const roomRegistry = /* @__PURE__ */ new Map();
  return ((config, roomId, ...extra) => {
    if (!config) throw mkErr("config map required");
    if (extra.length > 0 && extra[0] !== void 0) throw mkErr("joinRoom takes 2 arguments; register error listeners via room.onError(fn)");
    const effectiveConfig = defaultConfig ? mergeDefaultConfig(defaultConfig, config) : config;
    const { appId } = effectiveConfig;
    if (!appId) throw requiredErr("appId");
    if (!roomId) throw requiredErr("roomId");
    if (effectiveConfig.maxReceiveBytes !== void 0 && !isPosSafeInt(effectiveConfig.maxReceiveBytes)) throw posSafeIntErr("maxReceiveBytes");
    if (effectiveConfig.maxUsers !== void 0 && !isPosSafeInt(effectiveConfig.maxUsers)) throw posSafeIntErr("maxUsers");
    validateIdentityConfig(effectiveConfig);
    const existingSlot = roomRegistry.get(appId)?.get(roomId);
    if (existingSlot?.phase === "occupied") throw mkErr(`already joined room "${roomId}" for appId "${appId}"`);
    if (existingSlot?.phase === "leaving") existingSlot.finalizeCleanup();
    let roomState = { phase: "active" };
    let relayHealthState = "unconfirmed";
    let effectiveRoomId = roomId;
    let resolvedSelfId;
    let onPeerConnect = noOp2;
    let reannounceAfterDisconnect = noOp2;
    let stopRelays = noOp2;
    const isRoomInactive = () => roomState.phase !== "active";
    const peerStates = /* @__PURE__ */ new Map();
    const announceIntervals = [];
    const topicFor = (rid) => topicPath(libName, appId, rid);
    const deleteRegistrySlotMatching = (predicate) => {
      const appMap = roomRegistry.get(appId);
      if (!appMap) return;
      const initialSlot = appMap.get(roomId);
      if (initialSlot && predicate(initialSlot)) appMap.delete(roomId);
      if (effectiveRoomId !== roomId) {
        const effectiveSlot = appMap.get(effectiveRoomId);
        if (effectiveSlot && predicate(effectiveSlot)) appMap.delete(effectiveRoomId);
      }
      if (appMap.size === 0) roomRegistry.delete(appId);
    };
    const cleanupRoom = () => {
      if (roomState.phase === "left") return;
      roomState = {
        phase: "left",
        relaysStopped: false
      };
      onPeerConnect = noOp2;
      deleteRegistrySlotMatching((slot) => slot.phase === "occupied" && slot.room === joinedRoom || slot.phase === "leaving" && slot.finalizeCleanup === cleanupRoom);
      for (const state of peerStates.values()) {
        if (state.connectedPeer && !state.connectedPeer.isDead) state.connectedPeer.destroy();
        if (state.answeringPeer && !state.answeringPeer.isDead) state.answeringPeer.destroy();
        resetOfferState(state);
        resetAnsweringState(state);
        state.connection = { phase: "disconnected" };
      }
      peerStates.clear();
      stopRelays();
    };
    const cancelAllAnnounceTimers = (slots) => {
      for (const slot of slots) if (slot.announce.phase === "active") slot.announce.timer = resetTimer(slot.announce.timer);
    };
    let relaySlots = [];
    const [joinedRoom, bridge] = createRoomWithBridge((f) => {
      onPeerConnect = f;
    }, (id, shouldReannounce = true) => {
      if (roomState.phase === "left") return;
      const state = peerStates.get(id);
      if (state?.connectedPeer) detachConnectedPeer(state, state.connectedPeer);
      prunePeerStates(peerStates);
      if (shouldReannounce) reannounceAfterDisconnect();
    }, cleanupRoom, {
      clientId,
      appId,
      roomId,
      ...effectiveConfig.password === void 0 ? {} : { password: effectiveConfig.password },
      ...effectiveConfig.maxUsers === void 0 ? {} : { maxUsers: effectiveConfig.maxUsers },
      ...effectiveConfig.use === void 0 ? {} : { use: effectiveConfig.use },
      ...effectiveConfig.identity === void 0 ? {} : { identity: effectiveConfig.identity },
      ...effectiveConfig.maxReceiveBytes === void 0 ? {} : { maxReceiveBytes: effectiveConfig.maxReceiveBytes },
      onBeforeLeave: () => {
        if (roomState.phase === "active") roomState = { phase: "leaving-flush" };
        cancelAllAnnounceTimers(relaySlots);
        const appSlots = getOrCreateAppMap(roomRegistry, appId);
        const leavingSlot = {
          phase: "leaving",
          finalizeCleanup: cleanupRoom
        };
        const curInitial = appSlots.get(roomId);
        if (!curInitial || curInitial.phase !== "occupied" || curInitial.room === joinedRoom) appSlots.set(roomId, leavingSlot);
        if (effectiveRoomId !== roomId) {
          const curEffective = appSlots.get(effectiveRoomId);
          if (!curEffective || curEffective.phase !== "occupied" || curEffective.room === joinedRoom) appSlots.set(effectiveRoomId, leavingSlot);
        }
      }
    });
    try {
      const selfIdP = bridge.localEndpointP.then((ep) => ep.peerId);
      selfIdP.catch(noOp2);
      const emitError = (error) => {
        if (roomState.phase !== "left") bridge.emitError(error);
      };
      const strategyContext = {
        config: effectiveConfig,
        appId,
        roomId,
        peerId: ""
      };
      const effectiveRoomIdP = bridge.effectiveRoomIdP?.then((rid) => {
        effectiveRoomId = rid;
        strategyContext.roomId = rid;
        if (rid !== roomId && roomState.phase === "active") {
          const appSlots = getOrCreateAppMap(roomRegistry, appId);
          const existingEffective = appSlots.get(rid);
          if (existingEffective?.phase === "leaving") existingEffective.finalizeCleanup();
          if (!appSlots.has(rid)) appSlots.set(rid, {
            phase: "occupied",
            room: joinedRoom
          });
        }
        return rid;
      });
      effectiveRoomIdP?.catch(noOp2);
      const whenRoomId = (fn2) => {
        const p = effectiveRoomIdP ? effectiveRoomIdP.then(fn2) : fn2(roomId);
        p.catch(noOp2);
        return p;
      };
      const rootTopicP = whenRoomId((rid) => hashTopic(topicFor(rid)));
      const selfTopicP = all2([effectiveRoomIdP ?? Promise.resolve(roomId), selfIdP]).then(([rid, peerId]) => {
        resolvedSelfId = peerId;
        strategyContext.peerId = peerId;
        return hashTopic(topicPath(topicFor(rid), peerId));
      });
      selfTopicP.catch(noOp2);
      const key = whenRoomId((rid) => genKey(effectiveConfig.password ?? "", appId, rid));
      const withKey = (f) => async (signal, peerId, offerId) => ({
        type: signal.type,
        sdp: await f(key, signal.sdp, buildSignalAad(signal.type, peerId, offerId))
      });
      const toPlain = withKey(decrypt);
      const toCipher = withKey(encrypt);
      let disconnectReannounceEnabled = false;
      let disconnectReannounceQueued = false;
      const { checkout: checkoutOffers, getOffers, claimLeased: claimLeasedOffer, reclaimLeased: reclaimLeasedOffer, destroy: destroyOffers } = createOfferManager(() => peer_default(true, effectiveConfig));
      const encryptOffer = async (peer, peerId, offerId) => {
        const plainOffer = await peer.getOffer();
        if (!plainOffer || plainOffer.type !== "offer") throw mkErr("failed to get offer for peer");
        return (await toCipher(plainOffer, peerId, offerId)).sdp;
      };
      const connectPeer = (peer, peerId) => {
        if (isRoomInactive()) {
          peer.destroy();
          return;
        }
        const state = getState(peerStates, peerId);
        if (state.connectedPeer && state.connectedPeer !== peer) {
          if (getConnectedPeerHealth(state.connectedPeer) !== "stale") {
            peer.destroy();
            return;
          }
          clearConnectedPeer(state);
        }
        markPeerConnected(state, peer);
        onPeerConnect(peer, peerId);
        resetOfferState(state);
        if (peer.isDead && state.connectedPeer === peer) {
          detachConnectedPeer(state, peer);
          prunePeerStates(peerStates);
        }
      };
      const isPassive = Boolean(effectiveConfig.passive);
      let syncOverlayNeighbors = noOp2;
      let requeueAnnounce = noOp2;
      reannounceAfterDisconnect = () => {
        syncOverlayNeighbors();
        if (isPassive || !disconnectReannounceEnabled || disconnectReannounceQueued) return;
        disconnectReannounceQueued = true;
        queueMicrotask(() => {
          disconnectReannounceQueued = false;
          if (roomState.phase === "active") requeueAnnounce();
        });
      };
      const disconnectPeer = (peer, peerId) => {
        if (roomState.phase === "left") return;
        const state = peerStates.get(peerId);
        if (state?.connectedPeer === peer) {
          clearConnectedPeer(state);
          prunePeerStates(peerStates);
          reannounceAfterDisconnect();
        }
      };
      const { handleMessage, dialPeer } = createSignalHandler({
        appId,
        getRoomId: () => effectiveRoomId,
        config: effectiveConfig,
        peerStates,
        getRootTopicPlaintext: () => topicFor(effectiveRoomId),
        rootTopicP,
        selfTopicP,
        toPlain,
        toCipher,
        isLeaving: isRoomInactive,
        onError: emitError,
        checkoutOffers,
        claimLeasedOffer,
        reclaimLeasedOffer,
        encryptOffer,
        initPeer: peer_default,
        connectPeer,
        disconnectPeer,
        announceIntervals,
        announceIntervalMs,
        getSelfIdNow: () => resolvedSelfId,
        selfIdP,
        onPeerDiscovered: (peerId) => {
          if (bridge.canConnectPeer(peerId) && bridge.getScaleProvider()?.notePeerDiscovered(peerId)) syncOverlayNeighbors();
        },
        shouldConnectPeer: (peerId, direction) => bridge.canConnectPeer(peerId) && (bridge.getScaleProvider()?.shouldConnectPeer(peerId, direction) ?? true)
      });
      syncOverlayNeighbors = () => {
        const scaleProvider = bridge.getScaleProvider();
        if (isRoomInactive() || isPassive || !scaleProvider) return;
        for (const targetId of scaleProvider.getTargetNeighbors()) dialPeer(targetId);
      };
      const initRes = init(effectiveConfig);
      relaySlots = (Array.isArray(initRes) ? initRes : [initRes]).map((rawItem) => {
        const relayP = Promise.resolve(rawItem);
        relayP.catch(noOp2);
        return {
          rawItem,
          relayP,
          leaseReleased: false,
          subscription: { phase: "booting" },
          announce: { phase: "waiting" },
          gen: 0,
          intervalMs: announceIntervalMs,
          attempts: 0,
          errors: 0,
          initial: "pending"
        };
      });
      const releaseSlotLease = (slot) => {
        if (!slot.leaseReleased) {
          slot.leaseReleased = true;
          releaseRelayLease(slot.rawItem);
        }
      };
      stopRelays = () => {
        if (roomState.phase === "left" && roomState.relaysStopped) return;
        roomState = {
          phase: "left",
          relaysStopped: true
        };
        cancelAllAnnounceTimers(relaySlots);
        for (const slot of relaySlots) {
          const prevSub = slot.subscription;
          slot.subscription = { phase: "closed" };
          slot.gen += 1;
          slot.announce = { phase: "closed" };
          if (prevSub.phase === "subscribed") prevSub.unsub();
          if (prevSub.phase !== "subscribing") releaseSlotLease(slot);
        }
        destroyOffers();
      };
      const totalRelays = relaySlots.length;
      const reportAllRelaysFailed = (cause) => {
        if (relayHealthState === "error-reported" || bridge.hasSetupFailed() || isRoomInactive()) return;
        relayHealthState = "error-reported";
        queueMicrotask(() => {
          if (!isRoomInactive() && !bridge.hasSetupFailed()) emitError({
            code: "relay-failed",
            message: toErrorMessage(cause, "all signaling relays failed"),
            appId,
            roomId: effectiveRoomId,
            ...cause !== void 0 ? { cause } : {}
          });
        });
      };
      const maybeReportAllBootFailed = (err) => {
        if (relayHealthState === "unconfirmed" && totalRelays > 0 && relaySlots.every((s) => s.subscription.phase === "boot-failed")) reportAllRelaysFailed(err);
      };
      const markRelayBootFailed = (slot, err) => {
        switch (slot.subscription.phase) {
          case "booting":
          case "subscribing":
            slot.subscription = { phase: "boot-failed" };
            maybeReportAllBootFailed(err);
            return;
          case "subscribed":
          case "closed":
          case "boot-failed":
            return;
          default:
            unreachable(slot.subscription);
        }
      };
      relaySlots.forEach((slot) => {
        const getInitialFailure = slot.relayP[socketInitialFailureSymbol];
        if (typeof getInitialFailure === "function") getInitialFailure().then((err) => {
          if (err) markRelayBootFailed(slot, err);
        });
      });
      const unsubFns = relaySlots.map(async (slot, i) => {
        let rootTopic;
        let selfTopic;
        try {
          [rootTopic, selfTopic] = await all2([rootTopicP, selfTopicP]);
        } catch {
          slot.subscription = { phase: "closed" };
          releaseSlotLease(slot);
          return noOp2;
        }
        if (isRoomInactive()) {
          slot.subscription = { phase: "closed" };
          releaseSlotLease(slot);
          return noOp2;
        }
        let relay;
        try {
          relay = await slot.relayP;
        } catch (err) {
          markRelayBootFailed(slot, err);
          releaseSlotLease(slot);
          return noOp2;
        }
        if (isRoomInactive()) {
          slot.subscription = { phase: "closed" };
          releaseSlotLease(slot);
          return noOp2;
        }
        slot.subscription = { phase: "subscribing" };
        try {
          const unsub = await subscribe(relay, rootTopic, selfTopic, handleMessage(i), (n) => selfIdP.then((sid) => getOffers(n, (peer, offerId) => encryptOffer(peer, sid, offerId))), strategyContext);
          const isClosedAfterAwait = (s) => s.subscription.phase === "closed";
          if (isRoomInactive() || isClosedAfterAwait(slot)) {
            unsub();
            slot.subscription = { phase: "closed" };
            releaseSlotLease(slot);
            return noOp2;
          }
          slot.subscription = {
            phase: "subscribed",
            unsub
          };
          if (relayHealthState === "unconfirmed") relayHealthState = "healthy";
          return unsub;
        } catch (err) {
          slot.subscription = { phase: "boot-failed" };
          releaseSlotLease(slot);
          maybeReportAllBootFailed(err);
          return noOp2;
        }
      });
      if (!isPassive) all2([rootTopicP, selfTopicP]).then(([rootTopic, selfTopic]) => {
        if (isRoomInactive()) return;
        const isSlotActive = (slot, gen) => !isRoomInactive() && slot.announce.phase === "active" && slot.gen === gen;
        const queueAnnounce = async (relay, slot, i, gen) => {
          if (!isSlotActive(slot, gen)) return;
          let announceResult = void 0;
          const isInitial = slot.initial === "pending";
          try {
            announceResult = await announce(relay, rootTopic, selfTopic, strategyContext);
            slot.errors = 0;
            if (isInitial) slot.initial = "succeeded";
          } catch (error) {
            if (isRoomInactive() || slot.announce.phase === "closed") return;
            if (slot.errors === 0 && effectiveConfig.relayConfig?.warnOnRelayFailure !== false) warn(`announce failed - ${toErrorMessage(error, "")}`);
            slot.errors += 1;
            if (isInitial) {
              slot.initial = "failed";
              const anyInitialSucceeded = relaySlots.some((s) => s.initial === "succeeded");
              const allSettledOrBootFailed = totalRelays > 0 && relaySlots.every((s) => s.subscription.phase === "boot-failed" || s.announce.phase !== "waiting" && s.initial !== "pending");
              if (!anyInitialSucceeded && allSettledOrBootFailed) reportAllRelaysFailed(error);
            }
          }
          if (!isSlotActive(slot, gen)) return;
          if (typeof announceResult === "number") {
            announceIntervals[i] = announceResult;
            slot.intervalMs = announceResult;
          } else if (typeof announceResult === "object" && announceResult !== null) {
            if ("stopAnnouncing" in announceResult) {
              slot.announce = { phase: "closed" };
              return;
            }
            slot.intervalMs = announceResult.nextAnnounceMs;
            disconnectReannounceEnabled ||= announceResult.reannounceOnDisconnect === true;
          }
          const attempt = slot.attempts++;
          const warmupDelay = announceWarmupIntervalsMs[attempt] ?? (attempt === 3 && typeof announceResult === "object" ? announceIntervalMs : void 0);
          const delayMs = typeof warmupDelay === "number" ? Math.min(slot.intervalMs, warmupDelay) : slot.intervalMs;
          const timer = setTimeout(() => {
            if (slot.announce.phase === "active" && slot.announce.timer === timer) slot.announce.timer = null;
            queueAnnounce(relay, slot, i, gen);
          }, delayMs);
          unrefTimer(timer);
          if (slot.announce.phase === "active") slot.announce.timer = timer;
          else clearTimeout(timer);
        };
        requeueAnnounce = () => {
          cancelAllAnnounceTimers(relaySlots);
          relaySlots.forEach((slot, i) => {
            if (slot.subscription.phase !== "subscribed" || slot.announce.phase === "closed") return;
            const nextGen = ++slot.gen;
            slot.attempts = 0;
            slot.announce = {
              phase: "active",
              timer: null
            };
            slot.relayP.then((relay) => {
              if (relay && isSlotActive(slot, nextGen)) queueAnnounce(relay, slot, i, nextGen);
            }, noOp2);
          });
        };
        unsubFns.forEach((didSub, i) => {
          const slot = relaySlots[i];
          if (!slot) return;
          didSub.then((cleanup) => {
            if (isRoomInactive() || cleanup === noOp2 || slot.announce.phase !== "waiting") return;
            const { gen } = slot;
            slot.announce = {
              phase: "active",
              timer: null
            };
            slot.relayP.then((relay) => {
              if (relay && isSlotActive(slot, gen)) queueAnnounce(relay, slot, i, gen);
            }, noOp2);
          }, noOp2);
        });
      }, noOp2);
      bridge.setOnScaleTargetsChanged((targetIds) => {
        if (!isRoomInactive() && !isPassive) for (const targetId of targetIds) dialPeer(targetId);
      });
      getOrCreateAppMap(roomRegistry, appId).set(roomId, {
        phase: "occupied",
        room: joinedRoom
      });
      return joinedRoom;
    } catch (err) {
      roomState = {
        phase: "left",
        relaysStopped: false
      };
      stopRelays();
      joinedRoom.leave().catch(noOp2);
      throw err;
    }
  });
};

// node_modules/@trystero-p2p/core/dist/topic-strategy.mjs
var defaultSteadyAnnounceIntervalMs = 6e4;
var makeTopicContext = (context, kind, rootTopic, selfTopic) => ({
  kind,
  appId: context.appId,
  roomId: context.roomId,
  rootTopic,
  selfTopic,
  peerId: context.peerId
});
var topic_strategy_default = ({ defaultConfig, steadyAnnounceIntervalMs: steadyAnnounceIntervalMs2 = defaultSteadyAnnounceIntervalMs, reannounceOnDisconnect = true, init, subscribeTopic, publishTopic }) => strategy_default({
  ...defaultConfig === void 0 ? {} : { defaultConfig },
  init,
  subscribe: async (relay, rootTopic, selfTopic, onMessage, _getOffers, context) => {
    let closed = false;
    const signalPeer = (peerTopic, signal) => {
      if (closed) return;
      try {
        Promise.resolve(publishTopic(relay, peerTopic, signal, makeTopicContext(context, "signal", rootTopic, selfTopic))).catch(noOp2);
      } catch {
      }
    };
    const forwardMessage = (topic, msg) => {
      if (!closed) return onMessage(topic, msg, signalPeer);
    };
    const selfCleanup = await subscribeTopic(relay, selfTopic, forwardMessage, makeTopicContext(context, "self", rootTopic, selfTopic));
    let rootCleanup;
    try {
      rootCleanup = await subscribeTopic(relay, rootTopic, forwardMessage, makeTopicContext(context, "root", rootTopic, selfTopic));
    } catch (err) {
      closed = true;
      selfCleanup();
      throw err;
    }
    return () => {
      if (closed) return;
      closed = true;
      selfCleanup();
      rootCleanup();
    };
  },
  announce: async (relay, rootTopic, selfTopic, context) => {
    const result = await publishTopic(relay, rootTopic, { peerId: context.peerId }, makeTopicContext(context, "announce", rootTopic, selfTopic));
    if (typeof result === "number") return result;
    if (typeof result === "object" && result !== null) {
      if ("stopAnnouncing" in result) return result;
      return {
        nextAnnounceMs: result.nextAnnounceMs ?? steadyAnnounceIntervalMs2,
        reannounceOnDisconnect: result.reannounceOnDisconnect ?? reannounceOnDisconnect
      };
    }
    return {
      nextAnnounceMs: steadyAnnounceIntervalMs2,
      reannounceOnDisconnect
    };
  }
});

// node_modules/@noble/secp256k1/index.js
var freeze17 = Object.freeze;
var P = 0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2fn;
var N = 0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n;
var Gx = 0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798n;
var Gy = 0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8n;
var secp256k1_CURVE = freeze17({
  p: P,
  n: N,
  h: 1n,
  a: 0n,
  b: 7n,
  Gx,
  Gy
});
var L = 32;
var isBytes = (a) => {
  return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array" && a.BYTES_PER_ELEMENT === 1;
};
var abytes = (value, length, title = "") => {
  if (isBytes(value) && (length === void 0 || value.length === length))
    return value;
  const bytes = isBytes(value);
  const ofLen = length !== void 0 ? ` of length ${length}` : "";
  const got = bytes ? `length=${value.length}` : `type=${typeof value}`;
  const message = (title ? `"${title}" ` : "") + "expected Uint8Array" + ofLen + ", got " + got;
  if (!bytes)
    throw new TypeError(message);
  throw new RangeError(message);
};
var abool = (value, title) => {
  if (typeof value !== "boolean")
    throw new TypeError(`"${title}" expected boolean, got type=${typeof value}`);
  return value;
};
var cloneBytes = (value) => Uint8Array.from(value);
var snapshotBytes = (value, title, length) => cloneBytes(abytes(value, length, title));
var padh = (n, pad) => n.toString(16).padStart(pad, "0");
var hexes = /* @__PURE__ */ Array.from({ length: 256 }, (_, i) => padh(i, 2));
var bytesToHex = (bytes) => {
  const batch = [];
  let hex = "";
  for (const byte of abytes(bytes)) {
    batch.push(hexes[byte]);
    if (batch.length === 4096) {
      hex += batch.join("");
      batch.length = 0;
    }
  }
  return hex + batch.join("");
};
var hexToBytes = (hex) => {
  const e = "hex invalid";
  if (typeof hex !== "string")
    throw new TypeError(e);
  if (hex.length % 2 || !/^[\da-f]*$/i.test(hex))
    throw new RangeError(e);
  const array = new Uint8Array(hex.length / 2);
  for (let ai = 0, hi = 0; ai < array.length; ai++, hi += 2) {
    const n1 = hex.charCodeAt(hi);
    const n2 = hex.charCodeAt(hi + 1);
    array[ai] = ((n1 & 15) + (n1 >> 6) * 9) * 16 + (n2 & 15) + (n2 >> 6) * 9;
  }
  return array;
};
var subtle = () => {
  const s = globalThis?.crypto?.subtle;
  if (s)
    return s;
  throw new Error("crypto.subtle must be defined, consider polyfill");
};
var concatBytes = (...arrays) => {
  let sum = 0;
  for (const a of arrays)
    sum += abytes(a).length;
  const res = new Uint8Array(sum);
  let pad = 0;
  for (const a of arrays) {
    res.set(a, pad);
    pad += a.length;
  }
  return res;
};
var randomBytes = (len = L) => {
  if (typeof len !== "number")
    throw new TypeError('"len" expected number, got ' + typeof len);
  if (!Number.isSafeInteger(len) || len < 0)
    throw new RangeError('"len" expected non-negative safe integer, got ' + len);
  const c = globalThis?.crypto;
  if (typeof c?.getRandomValues !== "function")
    throw new Error("crypto.getRandomValues must be defined, consider polyfill");
  return c.getRandomValues(new Uint8Array(len));
};
var big = BigInt;
var arange = (n, min3, max2, msg = "bad number: out of range") => {
  if (typeof n !== "bigint")
    throw new TypeError("bad number: expected bigint, got " + typeof n);
  if (min3 <= n && n < max2)
    return n;
  throw new RangeError(msg);
};
var M = (a, b2 = P) => (a %= b2) >= 0n ? a : b2 + a;
var modN = (a) => M(a, N);
var invert = (number, modulo) => {
  if (number === 0n)
    throw new Error("invert: expected non-zero number");
  if (modulo <= 1n)
    throw new Error("invert: expected modulus > 1, got " + modulo);
  let a = M(number, modulo);
  let b2 = modulo;
  let x = 0n, u = 1n;
  while (a !== 0n) {
    const q13 = b2 / a;
    const r = b2 - a * q13;
    const m = x - u * q13;
    b2 = a, a = r, x = u, u = m;
  }
  const gcd = b2;
  if (gcd !== 1n)
    throw new Error("invert: does not exist");
  return M(x, modulo);
};
var _hash = (name) => {
  const fn2 = hashes[name];
  if (typeof fn2 !== "function")
    throw new Error("hashes." + name + " not set");
  return fn2;
};
var callHash = (name, a, b2) => abytes(_hash(name)(a, b2), L, "digest");
var callHashAsync = async (name, a, b2) => abytes(await _hash(name)(a, b2), L, "digest");
var apoint = (p) => {
  if (p instanceof Point)
    return p;
  throw new TypeError("Point expected");
};
var E_BADPOINT = "bad point: not on curve";
var koblitz = (x) => M(M(x * x) * x + 7n);
var FpIsValid = (n) => arange(n, 0n, P);
var FpIsValidNot0 = (n) => arange(n, 1n, P);
var FnIsValidNot0 = (n) => arange(n, 1n, N);
var isEven = (y) => !(y & 1n);
var getPrefix = (y) => Uint8Array.of(isEven(y) ? 2 : 3);
var lift_x = (x) => {
  const c = koblitz(FpIsValidNot0(x));
  let r = 1n;
  for (let num = c, e = (P + 1n) / 4n; e > 0n; e >>= 1n) {
    if (e & 1n)
      r = r * num % P;
    num = num * num % P;
  }
  if (M(r * r) !== c)
    throw new Error("sqrt invalid");
  return new Point(x, isEven(r) ? r : M(-r), 1n);
};
var Point = class _Point {
  static BASE;
  static ZERO;
  X;
  Y;
  Z;
  constructor(X6, Y, Z) {
    this.X = FpIsValid(X6);
    this.Y = FpIsValidNot0(Y);
    this.Z = FpIsValid(Z);
    freeze17(this);
  }
  /** Returns the shared curve metadata object by reference.
   * It is readonly only at type level, and mutating it won't retarget arithmetic,
   * which already uses module-load snapshots. */
  static CURVE() {
    return secp256k1_CURVE;
  }
  /** Create 3d xyz point from 2d xy. (0, 0) => (0, 1, 0), not (0, 0, 1) */
  static fromAffine(ap) {
    const { x, y } = ap;
    return x === 0n && y === 0n ? I : new _Point(x, y, 1n);
  }
  /** Convert Uint8Array or hex string to Point. */
  static fromBytes(bytes) {
    abytes(bytes);
    const length = bytes.length;
    const head = bytes[0];
    const x = sliceBytesNumBE(bytes, 1, 33);
    try {
      if (length === 33 && (head === 2 || head === 3)) {
        const p = lift_x(x);
        return head === 3 ? p.negate() : p;
      }
      if (length === 65 && head === 4)
        return new _Point(x, sliceBytesNumBE(bytes, 33, 65), 1n).assertValidity();
    } catch (error) {
      throw new Error(E_BADPOINT);
    }
    throw new Error(E_BADPOINT);
  }
  static fromHex(hex) {
    return _Point.fromBytes(hexToBytes(hex));
  }
  get x() {
    return this.toAffine().x;
  }
  get y() {
    return this.toAffine().y;
  }
  /** Equality check: compare points P&Q. */
  equals(other) {
    const { X: X1, Y: Y1, Z: Z1 } = this;
    const { X: X22, Y: Y2, Z: Z2 } = apoint(other);
    return M(X1 * Z2) === M(X22 * Z1) && M(Y1 * Z2) === M(Y2 * Z1);
  }
  is0() {
    return this.Z === 0n;
  }
  /** Flip point over y coordinate. */
  negate() {
    return new _Point(this.X, M(-this.Y), this.Z);
  }
  /** Point doubling: P+P, complete formula. */
  double() {
    return this.add(this);
  }
  /**
   * Point addition: P+Q, complete, exception-free formula
   * (Renes-Costello-Batina, algo 1 of [2015/1060](https://eprint.iacr.org/2015/1060)).
   * Cost: `12M + 0S + 3*a + 3*b3 + 23add`.
   */
  // prettier-ignore
  add(other) {
    const { X: X1, Y: Y1, Z: Z1 } = this;
    const { X: X22, Y: Y2, Z: Z2 } = apoint(other);
    const a = 0n;
    const b2 = 7n;
    let X32 = 0n, Y3 = 0n, Z3 = 0n;
    const b3 = M(b2 * 3n);
    let t0 = M(X1 * X22), t1 = M(Y1 * Y2), t2 = M(Z1 * Z2), t3 = M(X1 + Y1);
    let t4 = M(X22 + Y2);
    t3 = M(t3 * t4);
    t4 = M(t0 + t1);
    t3 = M(t3 - t4);
    t4 = M(X1 + Z1);
    let t5 = M(X22 + Z2);
    t4 = M(t4 * t5);
    t5 = M(t0 + t2);
    t4 = M(t4 - t5);
    t5 = M(Y1 + Z1);
    X32 = M(Y2 + Z2);
    t5 = M(t5 * X32);
    X32 = M(t1 + t2);
    t5 = M(t5 - X32);
    Z3 = M(a * t4);
    X32 = M(b3 * t2);
    Z3 = M(X32 + Z3);
    X32 = M(t1 - Z3);
    Z3 = M(t1 + Z3);
    Y3 = M(X32 * Z3);
    t1 = M(t0 + t0);
    t1 = M(t1 + t0);
    t2 = M(a * t2);
    t4 = M(b3 * t4);
    t1 = M(t1 + t2);
    t2 = M(t0 - t2);
    t2 = M(a * t2);
    t4 = M(t4 + t2);
    t0 = M(t1 * t4);
    Y3 = M(Y3 + t0);
    t0 = M(t5 * t4);
    X32 = M(t3 * X32);
    X32 = M(X32 - t0);
    t0 = M(t3 * t1);
    Z3 = M(t5 * Z3);
    Z3 = M(Z3 + t0);
    return new _Point(X32, Y3, Z3);
  }
  subtract(other) {
    return this.add(apoint(other).negate());
  }
  /**
   * Point-by-scalar multiplication. Scalar must be in range 1 <= n < CURVE.n.
   * Uses {@link wNAF} for base point.
   * Uses fake point to mitigate leakage shape in JS, not as a hard constant-time guarantee.
   * @param n scalar by which point is multiplied
   * @param safe safe mode guards against timing attacks; unsafe mode is faster
   */
  multiply(n, safe = true) {
    abool(safe, "safe");
    if (!safe && n === 0n)
      return I;
    FnIsValidNot0(n);
    if (n === 1n)
      return this;
    if (this.equals(G))
      return wNAF(n).p;
    let p = I;
    let f = I;
    let d = this;
    for (let i = 0; safe ? i < 256 : n > 0n; i++) {
      if (n & 1n)
        p = p.add(d);
      else if (safe)
        f = f.add(d);
      d = d.double();
      n >>= 1n;
    }
    return p;
  }
  multiplyUnsafe(scalar) {
    return this.multiply(scalar, false);
  }
  /** Convert point to 2d xy affine point. (X, Y, Z) ∋ (x=X/Z, y=Y/Z) */
  toAffine() {
    const { X: x, Y: y, Z: z } = this;
    if (z === 0n)
      return { x: 0n, y: 0n };
    if (z === 1n)
      return { x, y };
    const iz = invert(z, P);
    if (M(z * iz) !== 1n)
      throw new Error("inverse invalid");
    return { x: M(x * iz), y: M(y * iz) };
  }
  /** Checks if the point is valid and on-curve. */
  assertValidity() {
    if (this.is0())
      throw new RangeError("bad point: ZERO");
    const { x, y } = this.toAffine();
    FpIsValidNot0(x);
    FpIsValidNot0(y);
    if (M(y * y) !== koblitz(x))
      throw new RangeError(E_BADPOINT);
    return this;
  }
  /** Converts point to 33/65-byte Uint8Array. */
  toBytes(isCompressed = true) {
    abool(isCompressed, "isCompressed");
    const { x, y } = this.assertValidity().toAffine();
    const x32b = numTo32b(x);
    if (isCompressed)
      return concatBytes(getPrefix(y), x32b);
    return concatBytes(Uint8Array.of(4), x32b, numTo32b(y));
  }
  toHex(isCompressed) {
    return bytesToHex(this.toBytes(isCompressed));
  }
};
var G = new Point(Gx, Gy, 1n);
var I = new Point(0n, 1n, 0n);
Point.BASE = G;
Point.ZERO = I;
var doubleScalarMulUns = (R, u1, u2) => {
  return G.multiply(u1, false).add(R.multiply(u2, false)).assertValidity();
};
var bytesToNumBE = (b2) => big("0x" + (bytesToHex(b2) || "0"));
var sliceBytesNumBE = (b2, from, to) => bytesToNumBE(b2.subarray(from, to));
var numTo32b = (num) => hexToBytes(padh(arange(num, 0n, 2n ** 256n), L * 2));
var secretKeyToScalar = (secretKey) => {
  const num = bytesToNumBE(abytes(secretKey, L, "secret key"));
  return arange(num, 1n, N, "invalid secret key: outside of range");
};
var _sha = "SHA-256";
var hashes = {
  hmacSha256Async: async (key, message) => {
    abytes(key, void 0, "key");
    const s = subtle();
    const m = snapshotBytes(message, "message");
    try {
      const algo2 = { name: "HMAC", hash: _sha, length: key.length * 8 };
      const k = await s.importKey("raw", key, algo2, false, ["sign"]);
      return new Uint8Array(await s.sign("HMAC", k, m));
    } finally {
      m.fill(0);
    }
  },
  hmacSha256: void 0,
  sha256Async: async (msg) => new Uint8Array(await subtle().digest(_sha, abytes(msg, void 0, "message"))),
  sha256: void 0
};
var randomSecretKey = (seed) => {
  seed = seed === void 0 ? randomBytes(48) : seed;
  abytes(seed);
  if (seed.length < 48 || seed.length > 1024)
    throw new RangeError("expected 48-1024b");
  const num = M(bytesToNumBE(seed), N - 1n);
  return numTo32b(num + 1n);
};
var createKeygen = (getPublicKey) => (seed) => {
  const secretKey = randomSecretKey(seed);
  return { secretKey, publicKey: getPublicKey(secretKey) };
};
var getTag3 = (tag) => Uint8Array.from("BIP0340/" + tag, (c) => c.charCodeAt(0));
var taggedHash = (tag, ...messages) => {
  const tagH = callHash("sha256", getTag3(tag));
  return callHash("sha256", concatBytes(tagH, tagH, ...messages));
};
var taggedHashAsync = (tag, ...messages) => callHashAsync("sha256Async", getTag3(tag)).then((tagH) => callHashAsync("sha256Async", concatBytes(tagH, tagH, ...messages)));
var extpubSchnorr = (priv) => {
  const d_ = secretKeyToScalar(priv);
  const p = G.multiply(d_);
  const { x, y } = p.assertValidity().toAffine();
  const d = isEven(y) ? d_ : modN(-d_);
  const px = numTo32b(x);
  return { d, px };
};
var bytesModN = (bytes) => modN(bytesToNumBE(bytes));
var challenge = (...args) => bytesModN(taggedHash("challenge", ...args));
var challengeAsync = async (...args) => bytesModN(await taggedHashAsync("challenge", ...args));
var pubSchnorr = (secretKey) => {
  return extpubSchnorr(secretKey).px;
};
var keygenSchnorr = /* @__PURE__ */ createKeygen(pubSchnorr);
var prepSigSchnorr = (message, secretKey, auxRand) => {
  const m = snapshotBytes(message, "message");
  const { px, d } = extpubSchnorr(secretKey);
  return { m, px, d, a: snapshotBytes(auxRand, "auxRand", L) };
};
var extractK = (rand) => {
  const k_ = bytesModN(rand);
  if (k_ === 0n)
    throw new Error("sign failed: k is zero");
  const { px, d } = extpubSchnorr(numTo32b(k_));
  return { rx: px, k: d };
};
var createSigSchnorr = (k, px, e, d) => {
  return concatBytes(px, numTo32b(modN(k + e * d)));
};
var E_INVSIG = "invalid signature produced";
var signSchnorr = (message, secretKey, auxRand = randomBytes(L)) => {
  const { m, px, d, a } = prepSigSchnorr(message, secretKey, auxRand);
  const t = numTo32b(d ^ bytesToNumBE(taggedHash("aux", a)));
  const { rx, k } = extractK(taggedHash("nonce", t, px, m));
  const sig = createSigSchnorr(k, rx, challenge(rx, px, m), d);
  if (!verifySchnorr(sig, m, px))
    throw new Error(E_INVSIG);
  return sig;
};
var signSchnorrAsync = async (message, secretKey, auxRand = randomBytes(L)) => {
  const { m, px, d, a } = prepSigSchnorr(message, secretKey, auxRand);
  const t = numTo32b(d ^ bytesToNumBE(await taggedHashAsync("aux", a)));
  const { rx, k } = extractK(await taggedHashAsync("nonce", t, px, m));
  const sig = createSigSchnorr(k, rx, await challengeAsync(rx, px, m), d);
  if (!await verifySchnorrAsync(sig, m, px))
    throw new Error(E_INVSIG);
  return sig;
};
var callSyncAsyncFn = (res, later) => {
  return res instanceof Promise ? res.then(later) : later(res);
};
var _verifSchnorr = (signature, message, publicKey, challengeFn) => {
  const sig = abytes(signature, 64, "signature");
  const msg = abytes(message, void 0, "message");
  const pub = abytes(publicKey, L, "publicKey");
  let P_;
  let r;
  let s;
  let chalInput;
  try {
    const x = bytesToNumBE(pub);
    P_ = lift_x(x);
    r = FpIsValidNot0(sliceBytesNumBE(sig, 0, L));
    s = FnIsValidNot0(sliceBytesNumBE(sig, L, 64));
    chalInput = concatBytes(numTo32b(r), pub, msg);
  } catch (error) {
    return false;
  }
  return callSyncAsyncFn(challengeFn(chalInput), (e) => {
    try {
      const { x, y } = doubleScalarMulUns(P_, s, modN(-e)).toAffine();
      if (!isEven(y) || x !== r)
        return false;
      return true;
    } catch (error) {
      return false;
    }
  });
};
var verifySchnorr = (s, m, p) => _verifSchnorr(s, m, p, challenge);
var verifySchnorrAsync = async (s, m, p) => _verifSchnorr(s, m, p, challengeAsync);
var schnorr = /* @__PURE__ */ freeze17({
  keygen: keygenSchnorr,
  getPublicKey: pubSchnorr,
  sign: signSchnorr,
  verify: verifySchnorr,
  signAsync: signSchnorrAsync,
  verifyAsync: verifySchnorrAsync
});
var precompute = () => {
  const points = [];
  let p = G;
  let b2 = p;
  for (let w = 0; w < 33; w++) {
    b2 = p;
    points.push(b2);
    for (let i = 1; i < 128; i++) {
      b2 = b2.add(p);
      points.push(b2);
    }
    p = b2.double();
  }
  return points;
};
var Gpows = void 0;
var ctneg = (cnd, p) => {
  const n = p.negate();
  return cnd ? n : p;
};
var wNAF = (n) => {
  const comp = Gpows || (Gpows = precompute());
  let p = I;
  let f = G;
  for (let w = 0; w < 33; w++) {
    let wbits = Number(n & 255n);
    n >>= 8n;
    if (wbits > 128) {
      wbits -= 256;
      n += 1n;
    }
    const off = w * 128;
    const offP = off + Math.abs(wbits) - 1;
    const isOddW = w % 2 !== 0;
    const isNeg = wbits < 0;
    if (wbits === 0) {
      f = f.add(ctneg(isOddW, comp[off]));
    } else {
      p = p.add(ctneg(isNeg, comp[offP]));
    }
  }
  if (n !== 0n)
    throw new Error("invalid wnaf");
  return { p, f };
};

// node_modules/@trystero-p2p/nostr/dist/protocol.mjs
var eventMsgType = "EVENT";
var subscribeClockSkewSeconds = 60;
var nativeToHex = Uint8Array.prototype.toHex;
var toHex = typeof nativeToHex === "function" ? (bytes) => nativeToHex.call(bytes) : (bytes) => Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
var now = () => Math.floor(Date.now() / 1e3);
var subscribeSince = () => Math.max(0, now() - subscribeClockSkewSeconds);
var createSigner = () => {
  const { secretKey, publicKey } = schnorr.keygen();
  return {
    secretKey,
    pubkey: toHex(publicKey)
  };
};
var topicToKind = (topic) => {
  let h = 2166136261;
  for (let i = 0; i < topic.length; i++) h = Math.imul(h ^ topic.charCodeAt(i), 16777619);
  return (h >>> 0) % 1e4 + 2e4;
};
var createEvent = async (topic, content, signer) => {
  const payload = {
    kind: topicToKind(topic),
    tags: [["x", topic]],
    created_at: now(),
    content,
    pubkey: signer.pubkey
  };
  const id = new Uint8Array(await crypto.subtle.digest("SHA-256", encodeBytes(toJson([
    0,
    payload.pubkey,
    payload.created_at,
    payload.kind,
    payload.tags,
    payload.content
  ]))));
  return toJson([eventMsgType, {
    ...payload,
    id: toHex(id),
    sig: toHex(await schnorr.signAsync(id, signer.secretKey))
  }]);
};

// node_modules/@trystero-p2p/nostr/dist/index.mjs
var unreachable2 = (x) => {
  throw mkErr(`unreachable: ${String(x)}`);
};
var cancelTimer = (timer) => {
  if (timer !== null) clearTimeout(timer);
  return null;
};
var relayManager = /* @__PURE__ */ createRelayManager((client) => client.socket, (client) => {
  cleanupClientBatcher(client);
  client.close?.();
});
var defaultRedundancy = 5;
var maxTopicsPerSubscription = 250;
var steadyAnnounceIntervalMs = 6e4;
var maxRelayBackoffMs = 9e5;
var subscriptionRetryMs = 5333;
var roomSigners = /* @__PURE__ */ new Map();
var relayHealth = /* @__PURE__ */ new WeakMap();
var announcementMessages = /* @__PURE__ */ createRelayScopedStore();
var batchers = /* @__PURE__ */ new WeakMap();
var getRoomKey = (rootTopic, selfTopic) => `${rootTopic}\0${selfTopic}`;
var getRoomSigner = (key) => {
  const entry = roomSigners.get(key);
  if (!entry) return createSigner();
  return entry.signer ??= createSigner();
};
var getRelayHealth = (client) => {
  const state = relayHealth.get(client);
  if (!state) return { phase: "healthy" };
  if (state.phase === "cooldown" && Date.now() >= state.untilMs) {
    const next = {
      phase: "probation",
      lastDelayMs: state.delayMs
    };
    relayHealth.set(client, next);
    return next;
  }
  return state;
};
var backoffRelay = (client) => {
  const current = getRelayHealth(client);
  switch (current.phase) {
    case "retired":
      return maxRelayBackoffMs;
    case "healthy": {
      const delayMs = steadyAnnounceIntervalMs;
      relayHealth.set(client, {
        phase: "cooldown",
        delayMs,
        untilMs: Date.now() + delayMs
      });
      return delayMs;
    }
    case "cooldown":
    case "probation": {
      const prevDelay = current.phase === "cooldown" ? current.delayMs : current.lastDelayMs;
      const delayMs = Math.min(Math.max(steadyAnnounceIntervalMs, prevDelay * 2), maxRelayBackoffMs);
      relayHealth.set(client, {
        phase: "cooldown",
        delayMs,
        untilMs: Date.now() + delayMs
      });
      return delayMs;
    }
    default:
      return unreachable2(current);
  }
};
var acknowledgeRelaySuccess = (client) => {
  if (getRelayHealth(client).phase === "probation") relayHealth.set(client, { phase: "healthy" });
};
var getRelayCooldownMs = (client) => {
  const current = getRelayHealth(client);
  return current.phase === "cooldown" ? Math.max(0, current.untilMs - Date.now()) : 0;
};
var nextAnnounce = (nextAnnounceMs) => ({ nextAnnounceMs });
var stopAnnouncing = { stopAnnouncing: true };
var retireRelay = (client) => {
  if (getRelayHealth(client).phase === "retired") return false;
  relayHealth.set(client, { phase: "retired" });
  relayManager.evict(client);
  cleanupClientBatcher(client);
  client.close?.();
  return true;
};
var resolveBatchFlush = (batcher) => {
  batcher.flushWaiters.forEach((resolve) => resolve());
  batcher.flushWaiters.clear();
};
var cleanupClientBatcher = (client) => {
  const batcher = batchers.get(client);
  if (!batcher) return;
  batcher.flushTimer = cancelTimer(batcher.flushTimer);
  batcher.retryTimer = cancelTimer(batcher.retryTimer);
  batcher.sync = { phase: "unsynced" };
  resolveBatchFlush(batcher);
  batchers.delete(client);
};
var batchAdd = (client, topic, handler) => {
  let batcher = batchers.get(client);
  if (!batcher) {
    batcher = {
      subIds: [],
      topics: /* @__PURE__ */ new Map(),
      flushTimer: null,
      flushWaiters: /* @__PURE__ */ new Set(),
      sync: { phase: "unsynced" },
      retryTimer: null,
      retryMs: subscriptionRetryMs
    };
    batchers.set(client, batcher);
  }
  let handlers = batcher.topics.get(topic);
  const isNewTopic = !handlers;
  if (!handlers) {
    handlers = /* @__PURE__ */ new Set();
    batcher.topics.set(topic, handlers);
  }
  handlers.add(handler);
  if (isNewTopic || batcher.sync.phase === "unsynced") scheduleBatchFlush(client, batcher);
};
var batchRemove = (client, topic, handler) => {
  const batcher = batchers.get(client);
  if (!batcher) return false;
  const handlers = batcher.topics.get(topic);
  if (!handlers || !handlers.delete(handler)) return false;
  if (handlers.size > 0) return true;
  batcher.topics.delete(topic);
  delete announcementMessages.forRelay(client)[topic];
  if (batcher.topics.size === 0) {
    batcher.subIds.forEach((subId) => client.send(toJson(["CLOSE", subId])));
    cleanupClientBatcher(client);
    return true;
  }
  scheduleBatchFlush(client, batcher);
  return true;
};
var scheduleBatchFlush = (client, batcher) => {
  if (batcher.flushTimer !== null) return;
  batcher.flushTimer = setTimeout(() => {
    batcher.flushTimer = null;
    try {
      flushBatch(client);
    } finally {
      resolveBatchFlush(batcher);
    }
  }, 0);
};
var waitForBatchFlush = (client) => {
  const batcher = batchers.get(client);
  if (!batcher || batcher.flushTimer === null) return Promise.resolve();
  return new Promise((resolve) => {
    batcher.flushWaiters.add(resolve);
  });
};
var flushBatch = (client) => {
  const batcher = batchers.get(client);
  if (!batcher || batcher.topics.size === 0) return;
  batcher.flushTimer = cancelTimer(batcher.flushTimer);
  batcher.retryTimer = cancelTimer(batcher.retryTimer);
  const topics = [...batcher.topics.keys()];
  const chunks = [];
  const since = subscribeSince();
  for (let i = 0; i < topics.length; i += maxTopicsPerSubscription) chunks.push(topics.slice(i, i + maxTopicsPerSubscription));
  while (batcher.subIds.length > chunks.length) {
    const subId = batcher.subIds.pop();
    if (subId) client.send(toJson(["CLOSE", subId]));
  }
  const pendingSubIds = /* @__PURE__ */ new Set();
  const requestedAt = Date.now();
  chunks.forEach((chunk, i) => {
    const subId = batcher.subIds[i] ??= genId(64);
    pendingSubIds.add(subId);
    client.send(toJson([
      "REQ",
      subId,
      {
        kinds: [...new Set(chunk.map(topicToKind))],
        since,
        ["#x"]: chunk
      }
    ]));
  });
  batcher.sync = {
    phase: "awaiting-eose",
    pendingSubIds,
    requestedAt
  };
  resolveBatchFlush(batcher);
};
var resubscribeOnReconnect = (client) => {
  const batcher = batchers.get(client);
  if (batcher && batcher.topics.size > 0 && !client.isClosed) {
    if (getRelayCooldownMs(client) > 0) {
      retrySubscription(client, true);
      return;
    }
    flushBatch(client);
    replayAnnouncements(client);
  }
};
var replayAnnouncements = (client) => {
  Object.entries(announcementMessages.forRelay(client)).forEach(([topic, { payload, getSigner }]) => {
    publishMessage(client, topic, payload, true, getSigner);
  });
};
var getPublishBlockedResult = (client, isAnnouncement) => {
  const health = getRelayHealth(client);
  if (health.phase === "retired" || client.isClosed) return isAnnouncement ? stopAnnouncing : void 0;
  const remaining = health.phase === "cooldown" ? Math.max(0, health.untilMs - Date.now()) : 0;
  if (remaining > 0 || client.socket?.readyState !== 1) return isAnnouncement ? nextAnnounce(Math.max(steadyAnnounceIntervalMs, remaining)) : void 0;
  return null;
};
var publishMessage = async (client, topic, payload, isAnnouncement, getSigner) => {
  const preBlocked = getPublishBlockedResult(client, isAnnouncement);
  if (preBlocked !== null) return preBlocked;
  const event = await createEvent(topic, isAnnouncement ? toJson({
    ...fromJson(payload),
    nonce: genId(8)
  }) : payload, getSigner());
  const postBlocked = getPublishBlockedResult(client, isAnnouncement);
  if (postBlocked !== null) return postBlocked;
  if (isAnnouncement && !batchers.get(client)?.topics.has(topic)) return nextAnnounce(steadyAnnounceIntervalMs);
  client.send(event);
  return isAnnouncement ? nextAnnounce(steadyAnnounceIntervalMs) : void 0;
};
var retrySubscription = (client, rateLimited) => {
  const batcher = batchers.get(client);
  if (!batcher || batcher.topics.size === 0 || client.isClosed) return;
  if (batcher.retryTimer !== null && !rateLimited) return;
  const delay = rateLimited ? getRelayCooldownMs(client) : batcher.retryMs;
  batcher.retryMs = Math.min(batcher.retryMs * 2, steadyAnnounceIntervalMs);
  if (batcher.sync.phase === "synced") batcher.sync = { phase: "unsynced" };
  batcher.retryTimer = cancelTimer(batcher.retryTimer);
  batcher.retryTimer = setTimeout(() => {
    batcher.retryTimer = null;
    resubscribeOnReconnect(client);
  }, Math.max(delay, subscriptionRetryMs));
  unrefTimer(batcher.retryTimer);
};
var joinRoom = /* @__PURE__ */ topic_strategy_default({
  init: (config) => getRelays(config, defaultRelayUrls, defaultRedundancy, true).map((url) => {
    const client = relayManager.register(url, () => {
      const created = makeSocket(url, (data) => {
        const parsed = fromJson(data);
        if (!Array.isArray(parsed)) return;
        const [msgType, subId, payload, relayMsg] = parsed;
        if (msgType !== "EVENT") {
          if (msgType === "CLOSED" && !batchers.get(created)?.subIds.includes(subId)) return;
          const prefix = `${libName}: relay failure from ${created.url} - `;
          const rejectionReason = msgType === "CLOSED" && typeof payload === "string" ? payload : relayMsg;
          const didRejectEvent = msgType === "OK" && payload === false;
          const isRateLimited = (didRejectEvent || msgType === "CLOSED") && rejectionReason?.startsWith("rate-limited:");
          const isDuplicate = didRejectEvent && rejectionReason?.startsWith("duplicate:");
          const isTerminalRejection = rejectionReason && /^(blocked|restricted|auth-required|pow):/.test(rejectionReason);
          if (msgType === "OK" && payload === true) acknowledgeRelaySuccess(created);
          if ((didRejectEvent || msgType === "CLOSED") && isTerminalRejection && !retireRelay(created)) return;
          if (isRateLimited) backoffRelay(created);
          else if (msgType === "EOSE") {
            const batcher = batchers.get(created);
            if (batcher && batcher.sync.phase === "awaiting-eose" && batcher.sync.pendingSubIds.delete(subId) && batcher.sync.pendingSubIds.size === 0) {
              const { requestedAt } = batcher.sync;
              batcher.retryTimer = cancelTimer(batcher.retryTimer);
              batcher.retryMs = subscriptionRetryMs;
              batcher.sync = { phase: "synced" };
              if (Date.now() - requestedAt >= 1e3) replayAnnouncements(created);
            }
          }
          if (msgType === "CLOSED" && !isTerminalRejection) retrySubscription(created, Boolean(isRateLimited));
          if (!isDuplicate && config.relayConfig?.warnOnRelayFailure !== false) {
            if (msgType === "NOTICE") console.warn(prefix + subId);
            else if (didRejectEvent || msgType === "CLOSED") console.warn(prefix + rejectionReason);
          }
          return;
        }
        if (payload && typeof payload === "object" && "content" in payload) {
          const batcher = batchers.get(created);
          if (batcher?.subIds.includes(subId) && payload.tags) {
            const topicTag = payload.tags.find((t) => Array.isArray(t) && t[0] === "x");
            if (topicTag?.[1]) {
              const matchedTopic = topicTag[1];
              batcher.topics.get(matchedTopic)?.forEach((handler) => {
                handler(matchedTopic, payload.content);
              });
            }
          }
        }
      }, () => resubscribeOnReconnect(created));
      return created;
    });
    return relayManager.lease(client, client.ready);
  }),
  subscribeTopic: (client, topic, onMessage, context) => {
    const key = getRoomKey(context.rootTopic, context.selfTopic);
    const existingSigner = roomSigners.get(key);
    if (existingSigner) existingSigner.refs += 1;
    else roomSigners.set(key, {
      refs: 1,
      signer: null
    });
    let released = false;
    const handler = (receivedTopic, data) => void onMessage(receivedTopic, data);
    batchAdd(client, topic, handler);
    const cleanup = () => {
      if (released) return;
      released = true;
      const entry = roomSigners.get(key);
      if (entry) {
        if (entry.refs <= 1) roomSigners.delete(key);
        else entry.refs -= 1;
      }
      batchRemove(client, topic, handler);
    };
    return context.kind === "root" ? waitForBatchFlush(client).then(() => cleanup) : cleanup;
  },
  publishTopic: (client, topic, msg, { kind, rootTopic, selfTopic }) => {
    const payload = typeof msg === "string" ? msg : toJson(msg);
    const key = getRoomKey(rootTopic, selfTopic);
    const getSigner = () => getRoomSigner(key);
    if (kind === "announce" && batchers.get(client)?.topics.has(topic)) announcementMessages.forRelay(client)[topic] = {
      payload,
      getSigner
    };
    return publishMessage(client, topic, payload, kind === "announce", getSigner);
  }
});
var defaultRelayUrls = [
  "wss://bucket.coracle.social",
  "wss://fanfares.nostr1.com",
  "wss://no.str.cr",
  "wss://nostr-01.yakihonne.com",
  "wss://nostr-pub.wellorder.net",
  "wss://nostr.azzamo.net",
  "wss://nostr.chaima.info",
  "wss://nostr.data.haus",
  "wss://nostr.hifish.org",
  "wss://nostr.liberty.fans",
  "wss://nostr.overmind.lol",
  "wss://nostr.sathoarder.com",
  "wss://nostrelay.circum.space",
  "wss://relay.angor.io",
  "wss://relay.ditto.pub",
  "wss://relay.dwadziesciajeden.pl",
  "wss://relay.fundstr.me",
  "wss://relay.guggero.org",
  "wss://relay.masize.com",
  "wss://relay.minibolt.info",
  "wss://relay.mostro.network",
  "wss://relay.nostr.com",
  "wss://relay.nostr.net",
  "wss://relay.nostrhub.fr",
  "wss://relay.notoshi.win",
  "wss://relay.primal.net",
  "wss://relay.snort.social",
  "wss://relay.wavlake.com",
  "wss://soloco.nl",
  "wss://yabu.me"
];

// src/peer.js
function join(roomName, { appId = "sw-site-peer", bootstrap, ...config } = {}) {
  const room = joinRoom({ appId, ...config }, roomName);
  const wire = room.makeAction("captp");
  const sessions = /* @__PURE__ */ new Map();
  const listeners = /* @__PURE__ */ new Set();
  const leaveListeners = /* @__PURE__ */ new Set();
  function sessionFor(peerId, userId) {
    let session = sessions.get(peerId);
    if (!session) {
      const offer = typeof bootstrap === "function" ? bootstrap({ peerId, userId }) : bootstrap;
      const { dispatch, getBootstrap, abort } = makeCapTP(
        `peer:${peerId}`,
        (message) => {
          wire.send(message, { target: peerId }).catch((error) => console.warn("[peer] send failed", error));
        },
        offer
      );
      session = { peerId, userId, remote: getBootstrap(), dispatch, abort };
      sessions.set(peerId, session);
      for (const listener of listeners) listener(session);
    }
    return session;
  }
  const kinds = /* @__PURE__ */ new Map();
  function openDatagrams(kind, label, peerId) {
    if (kind.channels.has(peerId)) return;
    const connection = room.getPeers()[peerId]?.connection;
    if (!connection) return;
    try {
      const channel = connection.createDataChannel(`datagram:${label}`, {
        negotiated: true,
        id: kind.id,
        ordered: false,
        maxRetransmits: 0
      });
      channel.onmessage = ({ data }) => {
        const session = sessions.get(peerId);
        const message = JSON.parse(data);
        for (const listener of kind.listeners) listener(message, { peerId, userId: session?.userId });
      };
      kind.channels.set(peerId, channel);
    } catch (error) {
      console.warn("[peer] no datagram channel to", peerId, error);
    }
  }
  function datagrams(label, { id }) {
    let kind = kinds.get(label);
    if (!kind) {
      kind = { id, listeners: /* @__PURE__ */ new Set(), channels: /* @__PURE__ */ new Map(), relay: room.makeAction(`dg:${label}`.slice(0, 12)) };
      kind.relay.onMessage((message, { peerId, userId }) => {
        for (const listener of kind.listeners) listener(message, { peerId, userId });
      });
      kinds.set(label, kind);
      for (const peerId of sessions.keys()) openDatagrams(kind, label, peerId);
    }
    return {
      // To everyone, or to one peer with { target: peerId }. Never throws, never waits.
      send(message, { target } = {}) {
        const text = JSON.stringify(message);
        for (const peerId of target ? [target] : sessions.keys()) {
          const channel = kind.channels.get(peerId);
          if (channel?.readyState === "open") channel.send(text);
          else if (!channel) kind.relay.send(message, { target: peerId }).catch(() => {
          });
        }
      },
      // How each peer is reached: 'open' (lossy channel), 'connecting', or 'relayed'.
      paths: () => Object.fromEntries([...sessions.keys()].map((peerId) => [peerId, kind.channels.get(peerId)?.readyState ?? "relayed"])),
      onMessage(listener) {
        kind.listeners.add(listener);
        return () => kind.listeners.delete(listener);
      }
    };
  }
  room.onPeerJoin(({ peerId, userId }) => {
    sessionFor(peerId, userId);
    for (const [label, kind] of kinds) openDatagrams(kind, label, peerId);
  });
  wire.onMessage((message, { peerId, userId }) => sessionFor(peerId, userId).dispatch(message));
  room.onPeerLeave(({ peerId }) => {
    const session = sessions.get(peerId);
    if (!session) return;
    session.abort(Error("The peer left the room."));
    sessions.delete(peerId);
    for (const kind of kinds.values()) {
      kind.channels.get(peerId)?.close();
      kind.channels.delete(peerId);
    }
    for (const listener of leaveListeners) listener(session);
  });
  return {
    room,
    // Calls back for every peer, those already here and those who arrive later,
    // with { peerId, userId, remote } where remote is their bootstrap object.
    onPeer(listener) {
      listeners.add(listener);
      for (const session of sessions.values()) listener(session);
      return () => listeners.delete(listener);
    },
    // Calls back with the same { peerId, userId, remote } when a peer leaves.
    onLeave(listener) {
      leaveListeners.add(listener);
      return () => leaveListeners.delete(listener);
    },
    peers: () => [...sessions.values()],
    datagrams,
    async leave() {
      for (const session of sessions.values()) session.abort(Error("Left the room."));
      sessions.clear();
      await room.leave();
    }
  };
}
function makeFs(directory = "/") {
  const root = new URL(directory.endsWith("/") ? directory : `${directory}/`, location.href);
  const at = (path) => {
    const url = new URL(String(path).replace(/^\/+/, ""), root);
    if (url.origin !== root.origin || !url.pathname.startsWith(root.pathname)) {
      throw Error(`${path} is outside ${root.pathname}`);
    }
    return url;
  };
  const check = (response, path) => {
    if (!response.ok) throw Error(`${path}: HTTP ${response.status}`);
    return response;
  };
  return Far("fs", {
    async read(path) {
      return check(await fetch(at(path)), path).text();
    },
    async write(path, text) {
      check(await fetch(at(path), { method: "PUT", body: String(text) }), path);
    },
    async remove(path) {
      check(await fetch(at(path), { method: "DELETE" }), path);
    }
  });
}
function readOnly(fs) {
  return Far("read-only fs", { read: (path) => E(fs).read(path) });
}
function file(fs, path) {
  return Far(`file ${path}`, {
    read: () => E(fs).read(path),
    write: (text) => E(fs).write(path, text)
  });
}
function revocable(target) {
  let live = true;
  const methods2 = {};
  for (const name of Reflect.ownKeys(target)) {
    if (typeof name !== "string" || typeof target[name] !== "function") continue;
    methods2[name] = (...args) => {
      if (!live) throw Error("This access was revoked.");
      return E(target)[name](...args);
    };
  }
  return {
    facet: Far("revocable", methods2),
    revoke() {
      live = false;
    }
  };
}
var logUrl = (rest = "") => new URL(`@log${rest}`, new URL(".", import.meta.url));
var logPost = async (rest, body) => (await fetch(logUrl(rest), { method: "POST", body: JSON.stringify(body) })).json();
var localLog = async () => (await fetch(logUrl())).json();
function logFacet() {
  const watchers = /* @__PURE__ */ new Set();
  addEventListener("log-change", () => {
    for (const watcher of watchers) {
      E(watcher).changed().catch(() => watchers.delete(watcher));
    }
  });
  return Far("log", {
    ids: async () => (await localLog()).events.map((event) => event.id),
    head: async () => (await localLog()).head,
    author: async () => (await localLog()).author,
    events: (ids) => logPost("/export", { ids }),
    // watcher.changed() is called whenever this log changes.
    watch(watcher) {
      watchers.add(watcher);
    }
  });
}
async function pullLog(remoteLog) {
  const have = new Set((await localLog()).events.map((event) => event.id));
  let missing2 = (await E(remoteLog).ids()).filter((id) => !have.has(id));
  const added = [];
  const rejected = [];
  while (missing2.length) {
    const orphans = [];
    const before = added.length;
    for (let i = 0; i < missing2.length; i += 20) {
      const result = await logPost("/events", await E(remoteLog).events(missing2.slice(i, i + 20)));
      added.push(...result.added);
      for (const item of result.rejected) {
        if (item.reason === "parent unknown") orphans.push(item.id);
        else rejected.push(item);
      }
    }
    if (added.length === before) {
      rejected.push(...orphans.map((id) => ({ id, reason: "parent unknown" })));
      break;
    }
    missing2 = orphans;
  }
  return { added, rejected };
}
function followLogs(session, { logOf = (remote) => E(remote).log(), onPull } = {}) {
  return session.onPeer(async ({ peerId, userId, remote }) => {
    try {
      const remoteLog = await logOf(remote);
      let running = Promise.resolve();
      const pull = () => {
        running = running.then(async () => {
          const result = await pullLog(remoteLog);
          const [author, head] = await Promise.all([
            E(remoteLog).author().catch(() => void 0),
            // a peer on an older version
            E(remoteLog).head()
          ]);
          onPull?.({ peerId, userId, author, head, ...result });
        }).catch((error) => console.warn("[peer] log pull failed", error));
        return running;
      };
      await E(remoteLog).watch(Far("watcher", { changed: () => void pull() }));
      await pull();
      const timer = setInterval(pull, 15e3);
      session.onLeave((gone) => gone.remote === remote && clearInterval(timer));
    } catch (error) {
      console.warn("[peer] could not follow a log", error);
    }
  });
}
export {
  E,
  Far,
  file,
  followLogs,
  join,
  logFacet,
  makeFs,
  pullLog,
  readOnly,
  revocable
};
/*! Bundled license information:

@noble/secp256k1/index.js:
  (*! noble-secp256k1 - MIT License (c) 2019 Paul Miller (paulmillr.com) *)
*/
