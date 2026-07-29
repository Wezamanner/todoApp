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

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `* {\n  padding: 0;\n  margin: 0;\n  box-sizing: border-box;\n}\n:root {\n  background: linear-gradient(to right, #232526, #414345);\n  color: white;\n}\nbody {\n  display: grid;\n  grid-template-columns: 1fr 85%;\n  grid-template-rows: 100vh;\n}\n.sidebar {\n  grid-column: 1/2;\n  grid-row: 1 / end;\n  padding: 2em;\n  display: flex;\n  flex-direction: column;\n  gap: 2em;\n}\n.main {\n  grid-column: 2 / end;\n  grid-row: 1 / end;\n  background: white;\n  color: black;\n  position: relative;\n  padding: 4em;\n}\n.btn-add button {\n  background-color: #3b82f6;\n  padding: 0.5rem 4rem;\n  border-radius: 10px;\n  border: none;\n}\n.projects-div {\n  margin-top: 10px;\n  display: flex;\n  flex-direction: column;\n}\n.projects-div li {\n  list-style: square;\n  padding: 1.5rem 0rem;\n  display: flex;\n  justify-content: space-between;\n}\n.projects-div li:hover {\n  background-color: rgb(44, 43, 43);\n}\n#list-projects li {\n  font-size: 22px;\n}\n.todo-list svg {\n  display: inline;\n}\n#todo-list {\n  display: flex;\n  flex-direction: column;\n  /* padding: 2em; */\n  /* border-style:ridge; */\n  height: 80vh;\n}\n#todo-list li {\n  padding: 1.5rem 0rem;\n  list-style: none;\n}\n.head-todo {\n  display: flex;\n  justify-content: space-between;\n}\n.head-todo button {\n  background-color: #3b82f6;\n  padding: 0.5rem 4rem;\n  border-radius: 10px;\n  border: none;\n}\n.line-horizontal {\n  width: 100%;\n  height: 1px;\n  background: #d1d5db;\n}\nform {\n  position: absolute;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  /* padding: 3em; */\n  top: 2em;\n  left: 30em;\n  /* height: 20vh; */\n  gap: 2em;\n  background-color: antiquewhite;\n  padding: 2em;\n  border-radius: 2em;\n  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.35);\n}\nform[hidden] {\n  display: none;\n}\n.project-div {\n  display: flex;\n  gap: 3px;\n}\n.todo-div {\n  display: flex;\n  gap: 3px;\n}\n.edit-div {\n  display: flex;\n  gap: 3px;\n}\nform:first-child {\n  align-self: center;\n}\n/* .main{\n    } */\n.todos {\n  display: flex;\n  gap: 5em;\n  /* padding-left: 7em; */\n  height: 80vh;\n}\n#todo-list li {\n  display: flex;\n  gap: 3rem;\n  /*  */\n}\nli {\n  list-style: none;\n}\n.line-vertical {\n  width: 3px;\n  height: 100%;\n  background: #19191a;\n}\n.active-project {\n  background-color: #111111;\n  border-radius: 20px;\n  padding: 1em;\n}\n#todo-info {\n  display: flex;\n  gap: 2em;\n  flex-direction: column;\n  padding-right: 10em;\n  flex: 1;\n}\n#todo-info li {\n  /* padding: 2em; */\n  /* border-bottom: 1px solid #464747; */\n  width: 100%;\n}\n.priorty-high {\n  background-color: red;\n  padding: 2px;\n}\n.priorty-medium {\n  background-color: yellow;\n  padding: 2px;\n}\n.priorty-low {\n  background-color: rgb(59, 219, 59);\n  padding: 2px;\n}\n`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://todo/./src/style.css?./node_modules/css-loader/dist/cjs.js\n}");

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

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   DomManipulater: () => (/* binding */ DomManipulater)\n/* harmony export */ });\nclass DomManipulater {\n  constructor(app) {\n    this.app = app;\n    this.listProjects = document.getElementById(`list-projects`);\n    this.activeProjectIndex = 0;\n    this.activeTodoIndex = 0;\n  }\n  /////////////////////////////////////////////////////////////////////////\n  sideBarProjects() {\n    this.listProjects.innerHTML = \"\";\n    for (let i = 0; i < this.app.projects.length; i++) {\n      const projectsName = document.createElement(`li`);\n      const projectSvg = document.createElement(`span`);\n      projectSvg.innerHTML = `<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" viewBox=\"0 0 24 24\" stroke-width=\"1.5\" stroke=\"currentColor\" class=\"size-6\"  width=\"18\" height=\"18\">\n            <path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z\" />\n            </svg>\n`;\n      const deleteSvg = document.createElement(`span`);\n      deleteSvg.innerHTML = `<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" viewBox=\"0 0 24 24\" stroke-width=\"1.5\" stroke=\"currentColor\" class=\"size-6\" width=\"18\" height=\"18\">\n            <path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0\" />\n            </svg>\n            `;\n      const listContent = document.createElement(`span`);\n      listContent.textContent = this.capitalize(this.app.projects[i].name);\n      // listContent.textContent.toWellFormed()\n      // projectsName.textContent =;\n      projectsName.addEventListener(`click`, () => {\n        this.activeProjectIndex = i;\n        this.todoRender();\n        this.sideBarProjects();\n        const todoInfo = document.getElementById(`todo-info`);\n        todoInfo.innerHTML = \"\";\n      });\n\n      if (i === this.activeProjectIndex) {\n        projectsName.className = \"active-project\";\n      } else {\n        projectsName.removeAttribute(\"class\");\n      }\n\n      deleteSvg.addEventListener(`click`, (event) => {\n        event.stopPropagation();\n        this.app.deleteProject(i);\n        this.activeProjectIndex = 0;\n        this.todoRender();\n        this.sideBarProjects();\n      });\n\n      this.listProjects.appendChild(projectsName);\n\n      projectSvg.appendChild(listContent);\n      projectsName.appendChild(projectSvg);\n      projectsName.appendChild(deleteSvg);\n    }\n  }\n  //////////////////////////////////////////////////////////////////////////\n  todoRender() {\n    const activeProject = this.app.projects[this.activeProjectIndex];\n    const projectTitle = document.getElementById(`project-title`);\n    const todoList = document.getElementById(`todo-list`);\n    projectTitle.textContent = this.capitalize(activeProject.name);\n    todoList.innerHTML = \"\";\n    for (let i = 0; i < activeProject.todos.length; i++) {\n      const todoName = document.createElement(`li`);\n      const lable = document.createElement(`label`);\n      const checkBox = document.createElement(`input`);\n      checkBox.checked = activeProject.todos[i].completed;\n      checkBox.addEventListener(`click`, (event) => {\n        event.stopPropagation();\n        this.app.toggleTodo(activeProject.todos[i]);\n        this.todoRender();\n      });\n      const priorty = document.createElement(`span`);\n      priorty.className = this.checkPriorty(activeProject.todos[i].priorty);\n      priorty.textContent = activeProject.todos[i].priorty;\n      const dueDate = document.createElement(`span`);\n      const deleteSvg = document.createElement(`span`);\n      deleteSvg.innerHTML = `<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" viewBox=\"0 0 24 24\" stroke-width=\"1.5\" stroke=\"currentColor\" class=\"size-6\" width=\"18\" height=\"18\">\n  <path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0\" />\n</svg>\n`;\n      deleteSvg.addEventListener(`click`, (event) => {\n        event.stopPropagation();\n        const todoIndex = i;\n        this.app.deleteTodo(todoIndex, activeProject);\n        this.activeTodoIndex = 0;\n        this.todoRender();\n      });\n      todoName.addEventListener(`click`, () => {\n        this.activeTodoIndex = i;\n        this.todoInfoRender();\n      });\n\n      checkBox.setAttribute(`type`, `checkbox`);\n      lable.textContent = this.capitalize(activeProject.todos[i].title);\n\n      dueDate.textContent = activeProject.todos[i].dueDate;\n      todoList.appendChild(todoName);\n      todoName.appendChild(checkBox);\n      todoName.appendChild(lable);\n      todoName.appendChild(dueDate);\n      todoName.appendChild(priorty);\n      todoName.appendChild(deleteSvg);\n    }\n  }\n  todoInfoRender() {\n    const activeTodo =\n      this.app.projects[this.activeProjectIndex].todos[this.activeTodoIndex];\n\n    const todoInfo = document.getElementById(`todo-info`);\n    todoInfo.innerHTML = \"\";\n    // const detailHead = document.querySelector(`.detail-head`);\n    const todoName = document.createElement(`li`);\n    const todoDescription = document.createElement(`li`);\n    const todoDueDate = document.createElement(`li`);\n    const todoPriorty = document.createElement(`li`);\n    const editButton = document.createElement(`button`);\n    editButton.className = `edit-btn`;\n    editButton.textContent = `Edit`;\n    // detailHead.textContent = this.capitalize(activeTodo.title)\n    todoName.textContent = this.capitalize(activeTodo.title);\n    todoDescription.textContent = activeTodo.description;\n    todoDueDate.textContent = activeTodo.dueDate;\n    todoPriorty.textContent = activeTodo.priorty;\n    todoPriorty.className = this.checkPriorty(activeTodo.priorty);\n\n    todoInfo.appendChild(todoName);\n    todoInfo.appendChild(todoDescription);\n    todoInfo.appendChild(todoDueDate);\n    todoInfo.appendChild(todoPriorty);\n    todoInfo.appendChild(editButton);\n    ///////////////////////////////////////////////////////////////////////////////////////////////\n    const addProjectForm = document.querySelector(`.project-input`);\n    const addTodoForm = document.querySelector(`.todo-input`);\n    const editTodoForm = document.querySelector(`.edit-input`);\n    const editTodoTitle = document.getElementById(`edit-title`);\n    const editTodoDescription = document.getElementById(`edit-description`);\n    const editTodoDueDate = document.getElementById(`edit-duedate`);\n    const editTodoPriorty = document.getElementById(`edit-priorty`);\n    editButton.addEventListener(`click`, () => {\n      editTodoForm.removeAttribute(`hidden`);\n      addTodoForm.hidden = true;\n      addProjectForm.hidden = true;\n      editTodoTitle.value = activeTodo.title;\n      editTodoDescription.value = activeTodo.description;\n      editTodoDueDate.value = activeTodo.dueDate;\n      editTodoPriorty.value = activeTodo.priorty;\n    });\n  }\n  //////////////////////////////////////////////////////////////////\n  addEventHandler() {\n    const addProject = document.getElementById(`add-project-btn`);\n    const addTodo = document.getElementById(`add-todo-btn`);\n    const addProjectForm = document.querySelector(`.project-input`);\n    const addTodoForm = document.querySelector(`.todo-input`);\n    addProject.addEventListener(`click`, () => {\n      addProjectForm.removeAttribute(`hidden`);\n      addTodoForm.hidden = true;\n      editTodoForm.hidden = true;\n    });\n    addTodo.addEventListener(`click`, () => {\n      addTodoForm.removeAttribute(`hidden`);\n      editTodoForm.hidden = true;\n      addProjectForm.hidden = true;\n    });\n    addProjectForm.addEventListener(`submit`, (event) => {\n      event.preventDefault();\n\n      const data = new FormData(addProjectForm);\n\n      const name = data.get(`name`);\n\n      const projectInstance = this.app.createProject(name);\n      this.app.addProject(projectInstance);\n      this.sideBarProjects();\n      addProjectForm.hidden = true;\n      addProjectForm.reset();\n    });\n    addTodoForm.addEventListener(`submit`, (event) => {\n      event.preventDefault();\n      const data = new FormData(addTodoForm);\n\n      const title = data.get(`title`);\n      const description = data.get(`description`);\n      const dueDate = data.get(`date`);\n      const priorty = data.get(`priorty`);\n\n      this.app.createTodo(\n        this.app.projects[this.activeProjectIndex],\n        title,\n        description,\n        dueDate,\n        priorty,\n      );\n      this.todoRender();\n      addTodoForm.hidden = true;\n      addTodoForm.reset();\n    });\n    //////////////////////////////////////////////////////////////////////////////////\n    const editTodoForm = document.querySelector(`.edit-input`);\n    editTodoForm.addEventListener(`submit`, (event) => {\n      event.preventDefault();\n      const activeTodo =\n        this.app.projects[this.activeProjectIndex].todos[this.activeTodoIndex];\n\n      const data = new FormData(editTodoForm);\n      const title = data.get(`title`);\n      const description = data.get(`description`);\n      const dueDate = data.get(`date`);\n      const priorty = data.get(`priorty`);\n\n      this.app.editTodoData(activeTodo, title, description, dueDate, priorty);\n      this.todoRender();\n      this.todoInfoRender();\n      editTodoForm.reset();\n      editTodoForm.hidden = true;\n    });\n  }\n  ///////////////////////////////////////////////////////////////////////\n  capitalize(text) {\n    return text.charAt(0).toUpperCase() + text.slice(1);\n  }\n  checkPriorty(priorty) {\n    if (priorty === \"low\") {\n      return `priorty-low`;\n    } else if (priorty === \"medium\") {\n      return `priorty-medium`;\n    } else {\n      return `priorty-high`;\n    }\n  }\n}\n\n\n//# sourceURL=webpack://todo/./src/DOM.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   TodoApp: () => (/* binding */ TodoApp)\n/* harmony export */ });\n/* harmony import */ var _style_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./style.css */ \"./src/style.css\");\n/* harmony import */ var _todo__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./todo */ \"./src/todo.js\");\n/* harmony import */ var _project__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./project */ \"./src/project.js\");\n/* harmony import */ var _DOM__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./DOM */ \"./src/DOM.js\");\n\n\n\n\n\nclass TodoApp {\n  constructor() {\n    const fromStorage = saveProjects.retriveProject();\n\n    if (!fromStorage || fromStorage.length === 0) {\n      const defaultProject = new _project__WEBPACK_IMPORTED_MODULE_2__.Project(\"Default\");\n\n      const sampleTodo = new _todo__WEBPACK_IMPORTED_MODULE_1__.Todo(\"study\", \"..\", null, \"high\");\n      defaultProject.addTodo(sampleTodo);\n\n      this.projects = [defaultProject];\n      saveProjects.saveProject(this.projects);\n    } else {\n      this.projects = saveProjects.rehydrate(fromStorage);\n    }\n  }\n  createProject(name) {\n    const newProject = new _project__WEBPACK_IMPORTED_MODULE_2__.Project(name);\n    return newProject;\n  }\n  addProject(project) {\n    this.projects.push(project);\n    saveProjects.saveProject(this.projects);\n  }\n  deleteProject(index) {\n    if (this.projects.length <= 1) {\n      alert(`One default project is needed`);\n    } else {\n      this.projects.splice(index, 1);\n      saveProjects.saveProject(this.projects);\n    }\n  }\n  createTodo(project, title, description, dueDate, priorty) {\n    const newTodo = new _todo__WEBPACK_IMPORTED_MODULE_1__.Todo(title, description, dueDate, priorty);\n    project.addTodo(newTodo);\n    saveProjects.saveProject(this.projects);\n    return newTodo;\n  }\n  toggleTodo(todo) {\n    todo.toggleComplete();\n    saveProjects.saveProject(this.projects);\n  }\n  deleteTodo(index, project) {\n    project.removeTodo(index);\n    saveProjects.saveProject(this.projects);\n  }\n  editTodoData(todo, title, description, dueDate, priorty) {\n    todo.editTitle(title);\n    todo.editDescription(description);\n    todo.editDueDate(dueDate);\n    todo.editPriorty(priorty);\n    saveProjects.saveProject(this.projects);\n  }\n}\nclass saveProjects {\n  static saveProject(project) {\n    const stringfyProject = JSON.stringify(project);\n    localStorage.setItem(\"object\", stringfyProject);\n  }\n  static retriveProject() {\n    const stringfyProject = localStorage.getItem(\"object\");\n    const parsedProject = JSON.parse(stringfyProject);\n    return parsedProject;\n  }\n  static rehydrate(parsedProjects) {\n    const rehydratedProjects = [];\n\n    for (let i = 0; i < parsedProjects.length; i++) {\n      const savedProject = parsedProjects[i];\n      const hydratedProject = new _project__WEBPACK_IMPORTED_MODULE_2__.Project(savedProject.name);\n\n      for (let j = 0; j < savedProject.todos.length; j++) {\n        const savedTodo = savedProject.todos[j];\n        const hydratedTodo = new _todo__WEBPACK_IMPORTED_MODULE_1__.Todo(\n          savedTodo.title,\n          savedTodo.description,\n          savedTodo.dueDate,\n          savedTodo.priorty,\n        );\n        hydratedTodo.completed = savedTodo.completed;\n\n        hydratedProject.addTodo(hydratedTodo);\n      }\n\n      rehydratedProjects.push(hydratedProject);\n    }\n\n    return rehydratedProjects;\n  }\n}\n\nconst app = new TodoApp();\nconst dom = new _DOM__WEBPACK_IMPORTED_MODULE_3__.DomManipulater(app);\n\ndom.addEventHandler();\ndom.sideBarProjects();\ndom.todoRender();\n\n\n//# sourceURL=webpack://todo/./src/index.js?\n}");

/***/ },

/***/ "./src/project.js"
/*!************************!*\
  !*** ./src/project.js ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   Project: () => (/* binding */ Project)\n/* harmony export */ });\nclass Project {\n  constructor(name) {\n    this.name = name;\n    this.todos = [];\n  }\n  editProjectName(newName) {\n    this.name = newName;\n  }\n  addTodo(todos) {\n    this.todos.push(todos);\n  }\n  removeTodo(index) {\n    this.todos.splice(index, 1);\n  }\n}\n\n\n//# sourceURL=webpack://todo/./src/project.js?\n}");

/***/ },

/***/ "./src/todo.js"
/*!*********************!*\
  !*** ./src/todo.js ***!
  \*********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   Todo: () => (/* binding */ Todo)\n/* harmony export */ });\nclass Todo {\n  constructor(title, description, dueDate, priorty) {\n    this.title = title;\n    this.description = description;\n    this.dueDate = dueDate;\n    this.priorty = priorty;\n    this.completed = false;\n  }\n  toggleComplete() {\n    this.completed = !this.completed;\n  }\n  editTitle(title) {\n    this.title = title;\n  }\n  editDescription(description) {\n    this.description = description;\n  }\n  editDueDate(dueDate) {\n    this.dueDate = dueDate;\n  }\n  editPriorty(priorty) {\n    this.priorty = priorty;\n  }\n}\n\n\n//# sourceURL=webpack://todo/./src/todo.js?\n}");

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