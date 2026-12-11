"use strict";
(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };

  // src/index.ts
  var require_index = __commonJS({
    "src/index.ts"() {
      document.getElementById("app").textContent = "Optimizing Build tools Demo!";
    }
  });
  require_index();
})();
