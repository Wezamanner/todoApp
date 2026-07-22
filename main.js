/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/style.css"
/*!*************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/style.css ***!
  \*************************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `*{\r\n    padding: 0;\r\n    margin: 0;\r\n    box-sizing: border-box;\r\n}\r\n:root{\r\nbackground: linear-gradient(to right, #232526, #414345);\r\ncolor: white;\r\n}\r\nbody{\r\n    display: grid;\r\n    grid-template-columns: 1fr 85%;\r\n    grid-template-rows:100vh ;\r\n}\r\n.sidebar{\r\n    grid-column: 1/2;\r\n    grid-row: 1/end;\r\n    padding: 2em;\r\n    display: flex;\r\n    flex-direction: column;\r\n    gap:2em;\r\n}\r\n.main{\r\n    grid-column: 2/end;\r\n    grid-row: 1/end;\r\n    background: white;\r\n    color: black;\r\n    position: relative;\r\n    padding: 4em;\r\n}\r\n.btn-add button{\r\n    background-color: #3B82F6;\r\n    padding: 0.5rem 4rem;\r\n    border-radius: 10px;\r\n    border: none;\r\n}\r\n.projects-div{\r\nmargin-top: 10px;\r\ndisplay: flex;\r\nflex-direction: column;\r\n}\r\n.projects-div li{\r\n    list-style:square;\r\n    padding: 1.5rem 0rem;\r\n    display: flex;\r\n    justify-content: space-between;\r\n}\r\n.projects-div li:hover{\r\n    background-color: rgb(44, 43, 43);\r\n}\r\n#list-projects li{\r\nfont-size: 22px;\r\n}\r\n.todo-list svg{\r\n    display:inline;\r\n}\r\n#todo-list{\r\n    display: flex;\r\n    flex-direction: column;\r\n    /* padding: 2em; */\r\n    /* border-style:ridge; */\r\n    height: 80vh;\r\n}\r\n#todo-list li{\r\n      padding: 1.5rem 0rem;\r\n      list-style: none;\r\n}\r\n.head-todo{\r\n    display: flex;\r\n    justify-content: space-between;\r\n\r\n}\r\n.head-todo button{\r\n    background-color: #3B82F6;\r\n    padding: 0.5rem 4rem;\r\n    border-radius: 10px;\r\n    border: none;\r\n}\r\n.line-horizontal {\r\n    width: 100%;\r\n    height: 1px;\r\n    background: #d1d5db;\r\n\r\n}\r\nform{\r\n    position: absolute;\r\n    display: flex;\r\n    flex-direction: column;\r\n    align-items: flex-start;\r\n    /* padding: 3em; */\r\n    top: 2em;\r\n    left:30em;\r\n    /* height: 20vh; */\r\n    gap: 2em;\r\n    background-color: antiquewhite;\r\n    padding: 2em;\r\n    border-radius: 2em;\r\n    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.35);\r\n\r\n}\r\nform[hidden]{\r\n    display: none;\r\n}\r\n.project-div{\r\ndisplay: flex;\r\ngap: 3px;\r\n}\r\n.todo-div{\r\n    display: flex;\r\n    gap: 3px;\r\n}\r\n.edit-div{\r\n    display: flex;\r\n    gap: 3px; \r\n}\r\nform:first-child{\r\n    align-self: center;\r\n}\r\n/* .main{\r\n    } */\r\n    .todos{\r\n        display: flex;\r\n    gap: 5em;\r\n    /* padding-left: 7em; */\r\n    height: 80vh;\r\n}\r\n#todo-list li{\r\n    display: flex;\r\n    gap: 3rem;\r\n    /*  */\r\n}\r\nli{\r\n    list-style: none;\r\n}\r\n.line-vertical {\r\n    width: 3px;\r\n    height: 100%;\r\n    background: #19191a;\r\n}\r\n.active-project{\r\n    background-color: #111111;\r\n    border-radius: 20px ;\r\n    padding: 1em;\r\n}\r\n#todo-info{\r\n    display: flex;\r\n    gap: 2em;\r\n    flex-direction: column;\r\n    padding-right: 10em;\r\n       flex: 1;\r\n\r\n}\r\n#todo-info li{\r\n    /* padding: 2em; */\r\n    /* border-bottom: 1px solid #464747; */\r\n     width: 100%;\r\n}\r\n.priorty-high{\r\nbackground-color: red;\r\npadding: 2px;\r\n}\r\n.priorty-medium{\r\n  background-color: yellow;  \r\n  padding: 2px;\r\n}\r\n.priorty-low{\r\n    background-color: rgb(59, 219, 59);\r\n    padding: 2px;\r\n}`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://todo/./src/style.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://todo/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
(module) {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://todo/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ },

/***/ "./src/style.css"
/*!***********************!*\
  !*** ./src/style.css ***!
  \***********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./style.css */ \"./node_modules/css-loader/dist/cjs.js!./src/style.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://todo/./src/style.css?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
(module) {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://todo/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
(module) {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://todo/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://todo/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://todo/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://todo/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://todo/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ },

/***/ "./src/DOM.js"
/*!********************!*\
  !*** ./src/DOM.js ***!
  \********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   DomManipulater: () => (/* binding */ DomManipulater)\n/* harmony export */ });\nclass DomManipulater{\r\n    constructor(app){\r\n        this.app = app;\r\n        this.listProjects = document.getElementById(`list-projects`);\r\n        this.activeProjectIndex = 0;\r\n        this.activeTodoIndex =0;\r\n    }\r\n    /////////////////////////////////////////////////////////////////////////\r\n    sideBarProjects(){\r\n        this.listProjects.innerHTML=\"\";\r\n        for(let i= 0; i<this.app.projects.length;i++){\r\n            const projectsName = document.createElement(`li`);\r\n            const projectSvg = document.createElement(`span`);\r\n            projectSvg.innerHTML=`<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" viewBox=\"0 0 24 24\" stroke-width=\"1.5\" stroke=\"currentColor\" class=\"size-6\"  width=\"18\" height=\"18\">\r\n            <path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z\" />\r\n            </svg>\r\n`\r\n            const deleteSvg = document.createElement(`span`)\r\n            deleteSvg.innerHTML=`<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" viewBox=\"0 0 24 24\" stroke-width=\"1.5\" stroke=\"currentColor\" class=\"size-6\" width=\"18\" height=\"18\">\r\n            <path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0\" />\r\n            </svg>\r\n            `\r\n            const listContent = document.createElement(`span`)\r\n            listContent.textContent= this.capitalize( this.app.projects[i].name)\r\n            // listContent.textContent.toWellFormed()\r\n            // projectsName.textContent =;\r\n            projectsName.addEventListener(`click`,()=>{\r\n                this.activeProjectIndex=i;\r\n                this.todoRender();\r\n                this.sideBarProjects();\r\n                const todoInfo = document.getElementById(`todo-info`);\r\n                todoInfo.innerHTML = \"\";\r\n                \r\n            })\r\n            \r\n            if(i===this.activeProjectIndex){\r\n            projectsName.className='active-project'\r\n            }\r\n            else{\r\n                projectsName.removeAttribute(\"class\")\r\n            }\r\n        \r\n            deleteSvg.addEventListener(`click`,(event)=>{\r\n    event.stopPropagation();\r\n    this.app.deleteProject(i);\r\n    this.activeProjectIndex=0;\r\n    this.todoRender();\r\n    this.sideBarProjects()\r\n})\r\n\r\nthis.listProjects.appendChild(projectsName);\r\n\r\nprojectSvg.appendChild(listContent)\r\nprojectsName.appendChild(projectSvg)\r\n projectsName.appendChild(deleteSvg)\r\n           \r\n        }\r\n    }\r\n    //////////////////////////////////////////////////////////////////////////\r\n    todoRender(){\r\n        const activeProject = this.app.projects[this.activeProjectIndex];\r\n        const projectTitle = document.getElementById(`project-title`);\r\n        const todoList = document.getElementById(`todo-list`);\r\n        projectTitle.textContent= this.capitalize( activeProject.name);\r\n        todoList.innerHTML = \"\";\r\n        for(let i =0; i<activeProject.todos.length;i++){\r\n            const todoName = document.createElement(`li`);\r\n            const lable = document.createElement(`label`)\r\n            const checkBox = document.createElement(`input`);\r\n            checkBox.checked = activeProject.todos[i].completed\r\n            checkBox.addEventListener(`click`,(event)=>{\r\n                 event.stopPropagation();\r\n                this.app.toggleTodo(activeProject.todos[i])\r\n                this.todoRender();\r\n            })\r\n            const priorty =document.createElement(`span`)\r\n        priorty.className = this.checkPriorty(activeProject.todos[i].priorty);\r\n           priorty.textContent = activeProject.todos[i].priorty;\r\n            const dueDate = document.createElement(`span`);\r\n            const deleteSvg = document.createElement(`span`)\r\n            deleteSvg.innerHTML=`<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" viewBox=\"0 0 24 24\" stroke-width=\"1.5\" stroke=\"currentColor\" class=\"size-6\" width=\"18\" height=\"18\">\r\n  <path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0\" />\r\n</svg>\r\n`\r\ndeleteSvg.addEventListener(`click`,(event)=>{\r\n     event.stopPropagation();\r\n    const todoIndex = i\r\n    this.app.deleteTodo(todoIndex,activeProject);\r\n    this.activeTodoIndex = 0;\r\n    this.todoRender();\r\n})\r\ntodoName.addEventListener(`click`,()=>{\r\n    this.activeTodoIndex=i;\r\n    this.todoInfoRender()\r\n})\r\n        \r\n            checkBox.setAttribute(`type`,`checkbox`);\r\n            lable.textContent = this.capitalize(activeProject.todos[i].title);\r\n            \r\n            dueDate.textContent = activeProject.todos[i].dueDate;\r\n            todoList.appendChild(todoName);\r\n            todoName.appendChild(checkBox)\r\n            todoName.appendChild(lable)\r\n            todoName.appendChild(dueDate);\r\n            todoName.appendChild(priorty)\r\n            todoName.appendChild(deleteSvg);\r\n\r\n        }\r\n    \r\n        \r\n        \r\n    }\r\n    todoInfoRender(){\r\n        const activeTodo = this.app.projects[this.activeProjectIndex].todos[this.activeTodoIndex]\r\n        \r\n        const todoInfo= document.getElementById(`todo-info`)\r\n        todoInfo.innerHTML = \"\"\r\n        // const detailHead = document.querySelector(`.detail-head`);\r\n        const todoName = document.createElement(`li`);\r\n        const todoDescription = document.createElement(`li`)\r\n        const todoDueDate = document.createElement(`li`)\r\n        const todoPriorty = document.createElement(`li`)\r\n        const editButton = document.createElement(`button`)\r\n        editButton.className = `edit-btn`\r\n        editButton.textContent=`Edit`;\r\n        // detailHead.textContent = this.capitalize(activeTodo.title)\r\n        todoName.textContent=this.capitalize(activeTodo.title);\r\n        todoDescription.textContent = activeTodo.description;\r\n        todoDueDate.textContent=activeTodo.dueDate;\r\n        todoPriorty.textContent = activeTodo.priorty\r\n        todoPriorty.className = this.checkPriorty(activeTodo.priorty);\r\n\r\n        todoInfo.appendChild(todoName)\r\n        todoInfo.appendChild(todoDescription)\r\n        todoInfo.appendChild(todoDueDate)\r\n        todoInfo.appendChild(todoPriorty)\r\n        todoInfo.appendChild(editButton)\r\n///////////////////////////////////////////////////////////////////////////////////////////////\r\nconst addProjectForm = document.querySelector(`.project-input`);\r\n       const addTodoForm = document.querySelector(`.todo-input`);\r\nconst editTodoForm = document.querySelector(`.edit-input`);\r\nconst editTodoTitle= document.getElementById(`edit-title`)\r\nconst editTodoDescription = document.getElementById(`edit-description`)\r\nconst editTodoDueDate =document.getElementById(`edit-duedate`);\r\nconst editTodoPriorty = document.getElementById(`edit-priorty`);\r\n        editButton.addEventListener(`click`,()=>{\r\n            editTodoForm.removeAttribute(`hidden`);\r\n                addTodoForm.hidden=true;\r\naddProjectForm.hidden=true\r\n        editTodoTitle.value= activeTodo.title;\r\n        editTodoDescription.value = activeTodo.description\r\n        editTodoDueDate.value =activeTodo.dueDate;\r\n        editTodoPriorty.value=activeTodo.priorty;\r\n\r\n        })\r\n\r\n    }\r\n    //////////////////////////////////////////////////////////////////\r\n    addEventHandler(){\r\n       const addProject = document.getElementById(`add-project-btn`);\r\n       const addTodo = document.getElementById(`add-todo-btn`);\r\n       const addProjectForm = document.querySelector(`.project-input`);\r\n       const addTodoForm = document.querySelector(`.todo-input`);\r\n       addProject.addEventListener(`click`,()=>{\r\n        \r\n        addProjectForm.removeAttribute(`hidden`);\r\n        addTodoForm.hidden=true;\r\n        editTodoForm.hidden = true;\r\n       })\r\n        addTodo.addEventListener(`click`,()=>{\r\n      \r\n        addTodoForm.removeAttribute(`hidden`);\r\n        editTodoForm.hidden = true;  \r\n        addProjectForm.hidden=true\r\n       })\r\n       addProjectForm.addEventListener(`submit`,(event)=>{\r\n        event.preventDefault();\r\n\r\n        const data = new FormData(addProjectForm);\r\n         \r\n        const name = data.get(`name`);\r\n        \r\n        const projectInstance=this.app.createProject(name);\r\n        this.app.addProject(projectInstance);\r\n        this.sideBarProjects();\r\n        addProjectForm.hidden=true;\r\n        addProjectForm.reset();\r\n       })\r\n       addTodoForm.addEventListener(`submit`,(event)=>{\r\n        event.preventDefault();\r\n        const data = new FormData(addTodoForm);\r\n\r\n        const title= data.get(`title`);\r\n        const description = data.get(`description`);\r\n        const dueDate = data.get(`date`);\r\n        const priorty = data.get(`priorty`);\r\n\r\n        this.app.createTodo(this.app.projects[this.activeProjectIndex],title,description,dueDate,priorty)\r\n        this.todoRender();\r\n        addTodoForm.hidden=true;\r\n        addTodoForm.reset();\r\n       })\r\n//////////////////////////////////////////////////////////////////////////////////\r\nconst editTodoForm = document.querySelector(`.edit-input`);\r\neditTodoForm.addEventListener(`submit`,(event)=>{\r\n    event.preventDefault();\r\n    const activeTodo = this.app.projects[this.activeProjectIndex].todos[this.activeTodoIndex]\r\n\r\n    const data = new FormData(editTodoForm)\r\n    const title = data.get(`title`)\r\n    const description = data.get(`description`)\r\n    const dueDate = data.get(`date`)\r\n    const priorty = data.get(`priorty`)\r\n\r\n    this.app.editTodoData(activeTodo,title,description,dueDate,priorty)\r\n    this.todoRender();\r\n    this.todoInfoRender();\r\n    editTodoForm.reset()\r\n    editTodoForm.hidden = true\r\n})\r\n\r\n    }\r\n    ///////////////////////////////////////////////////////////////////////\r\n  capitalize(text) {\r\n    return text.charAt(0).toUpperCase() + text.slice(1);\r\n}\r\ncheckPriorty(priorty){\r\n    if(priorty===\"low\"){\r\n        return `priorty-low`;\r\n    }else if(priorty===\"medium\"){\r\n        return `priorty-medium`\r\n    }else{\r\n        return `priorty-high`\r\n    }\r\n}\r\n}\n\n//# sourceURL=webpack://todo/./src/DOM.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   TodoApp: () => (/* binding */ TodoApp)\n/* harmony export */ });\n/* harmony import */ var _style_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./style.css */ \"./src/style.css\");\n/* harmony import */ var _todo__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./todo */ \"./src/todo.js\");\n/* harmony import */ var _project__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./project */ \"./src/project.js\");\n/* harmony import */ var _DOM__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./DOM */ \"./src/DOM.js\");\n\r\n\r\n\r\n\r\n\r\nclass TodoApp{\r\n\r\n   constructor() {\r\n\r\n        const fromStorage= saveProjects.retriveProject();\r\n\r\n        if(!fromStorage|| fromStorage.length === 0){\r\n\r\n            const defaultProject = new _project__WEBPACK_IMPORTED_MODULE_2__.Project(\"Default\");\r\n    \r\n            const sampleTodo = new _todo__WEBPACK_IMPORTED_MODULE_1__.Todo(\"study\",\"..\",null, \"high\"          \r\n            );\r\n            defaultProject.addTodo(sampleTodo);\r\n            \r\n            this.projects = [defaultProject];\r\n            saveProjects.saveProject(this.projects);\r\n        }\r\n        else{\r\n            this.projects = saveProjects.rehydrate(fromStorage);\r\n        }\r\n    }\r\ncreateProject(name){\r\n    const newProject =  new _project__WEBPACK_IMPORTED_MODULE_2__.Project(name); \r\n    return newProject\r\n}\r\naddProject(project){\r\n    this.projects.push(project);\r\n     saveProjects.saveProject(this.projects)\r\n}\r\ndeleteProject(index){\r\n    if(this.projects.length<=1){\r\n        alert(`One default project is needed`)\r\n    }else{\r\n    this.projects.splice(index,1);\r\n     saveProjects.saveProject(this.projects)\r\n    }\r\n}\r\ncreateTodo(project,title,description,dueDate,priorty){\r\n    const newTodo = new _todo__WEBPACK_IMPORTED_MODULE_1__.Todo(title,description,dueDate,priorty);\r\n    project.addTodo(newTodo)\r\n     saveProjects.saveProject(this.projects)\r\n    return newTodo;\r\n}\r\ntoggleTodo(todo){\r\n    todo.toggleComplete();\r\n   saveProjects.saveProject(this.projects)\r\n}\r\ndeleteTodo(index,project){\r\nproject.removeTodo(index)\r\n  saveProjects.saveProject(this.projects)\r\n}\r\neditTodoData(todo,title,description,dueDate,priorty){\r\n    todo.editTitle(title);\r\n    todo.editDescription(description)\r\n    todo.editDueDate(dueDate)\r\n    todo.editPriorty(priorty)\r\n     saveProjects.saveProject(this.projects)\r\n}\r\n\r\n}\r\nclass saveProjects{\r\nstatic saveProject(project){\r\n   const stringfyProject = JSON.stringify(project);\r\n       localStorage.setItem(\"object\",stringfyProject);\r\n   }\r\nstatic retriveProject(){\r\n   const stringfyProject = localStorage.getItem(\"object\")\r\n   const parsedProject = JSON.parse( stringfyProject )\r\n   return parsedProject;\r\n}\r\nstatic rehydrate(parsedProjects) {\r\n    const rehydratedProjects = [];\r\n\r\n    for (let i = 0; i < parsedProjects.length; i++) {\r\n        const savedProject = parsedProjects[i];\r\n        const hydratedProject = new _project__WEBPACK_IMPORTED_MODULE_2__.Project(savedProject.name);\r\n\r\n        for (let j = 0; j < savedProject.todos.length; j++) {\r\n            const savedTodo = savedProject.todos[j];\r\n            const hydratedTodo = new _todo__WEBPACK_IMPORTED_MODULE_1__.Todo(\r\n                savedTodo.title,\r\n                savedTodo.description,\r\n                savedTodo.dueDate,\r\n                savedTodo.priorty\r\n            );\r\n            hydratedTodo.completed = savedTodo.completed;\r\n\r\n            hydratedProject.addTodo(hydratedTodo);\r\n        }\r\n\r\n        rehydratedProjects.push(hydratedProject);\r\n    }\r\n\r\n    return rehydratedProjects;\r\n}\r\n}\r\n\r\nconst app = new TodoApp();\r\nconst dom = new _DOM__WEBPACK_IMPORTED_MODULE_3__.DomManipulater(app);\r\n\r\ndom.addEventHandler();\r\ndom.sideBarProjects();\r\ndom.todoRender();\n\n//# sourceURL=webpack://todo/./src/index.js?\n}");

/***/ },

/***/ "./src/project.js"
/*!************************!*\
  !*** ./src/project.js ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   Project: () => (/* binding */ Project)\n/* harmony export */ });\n\r\n\r\nclass Project{\r\n    \r\n    constructor(name){\r\n        this.name = name;\r\n        this.todos =[];\r\n    }\r\n  editProjectName(newName){\r\n        this.name = newName\r\n    }\r\n    addTodo(todos){\r\n        this.todos.push(todos);\r\n    }\r\n    removeTodo(index){\r\n        this.todos.splice(index,1);\r\n    }\r\n}\r\n\r\n\n\n//# sourceURL=webpack://todo/./src/project.js?\n}");

/***/ },

/***/ "./src/todo.js"
/*!*********************!*\
  !*** ./src/todo.js ***!
  \*********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   Todo: () => (/* binding */ Todo)\n/* harmony export */ });\n\r\n\r\nclass Todo{\r\n\r\n    constructor(title,description,dueDate,priorty){\r\n        this.title=title;\r\n        this.description=description;\r\n        this.dueDate=dueDate;\r\n        this.priorty=priorty;\r\n        this.completed= false;\r\n    }\r\n   toggleComplete() {\r\n  this.completed = !this.completed;\r\n}\r\n    editTitle(title){\r\n        this.title=title;\r\n    }\r\n     editDescription(description){\r\n        this.description=description;\r\n    }\r\n       editDueDate(dueDate){\r\n        this.dueDate=dueDate;\r\n    }\r\n       editPriorty(priorty){\r\n        this.priorty=priorty;\r\n    }\r\n}\n\n//# sourceURL=webpack://todo/./src/todo.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			const getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter/value functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			if(Array.isArray(definition)) {
/******/ 				var i = 0;
/******/ 				while(i < definition.length) {
/******/ 					var key = definition[i++];
/******/ 					var binding = definition[i++];
/******/ 					if(!__webpack_require__.o(exports, key)) {
/******/ 						if(binding === 0) {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, value: definition[i++] });
/******/ 						} else {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, get: binding });
/******/ 						}
/******/ 					} else if(binding === 0) { i++; }
/******/ 				}
/******/ 			} else {
/******/ 				for(var key in definition) {
/******/ 					if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 						Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 					}
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;