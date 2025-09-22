/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/index.js":
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
/***/ (() => {

eval("{document.querySelector(\"form\").addEventListener(\"submit\",e=>{\n    e.preventDefault();\n    const city=document.getElementById(\"location\").value.toLowerCase();\n\nfetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=us&key=MT7QGECSX5PQ6D6ASUGNK27W6&contentType=json`)\n.then(response => response.json())\n.then(data => {\n    let avgtemp=data.days[0].temp;\n    let maxtemp=data.days[0].tempmax;\n    let mintemp=data.days[0].tempmin;\n    let cont=document.querySelector(\".content\");\n    cont.innerHTML = `\n    <p>The average temperature of ${city} is ${avgtemp} F</p>\n    <p>The maximum temperature is ${maxtemp} F</p>\n    <p>The minimum temperature is ${mintemp} F</p>\n`;\n})\n.catch(error => {\n  console.error(error);\n});\n})//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaW5kZXguanMiLCJtYXBwaW5ncyI6IkFBQUE7QUFDQTtBQUNBOztBQUVBLDZGQUE2RixLQUFLO0FBQ2xHO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esb0NBQW9DLE1BQU0sS0FBSyxTQUFTO0FBQ3hELG9DQUFvQyxTQUFTO0FBQzdDLG9DQUFvQyxTQUFTO0FBQzdDO0FBQ0EsQ0FBQztBQUNEO0FBQ0E7QUFDQSxDQUFDO0FBQ0QsQ0FBQyIsInNvdXJjZXMiOlsid2VicGFjazovL3dlYXRoZXIvLi9zcmMvaW5kZXguanM/YjYzNSJdLCJzb3VyY2VzQ29udGVudCI6WyJkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiZm9ybVwiKS5hZGRFdmVudExpc3RlbmVyKFwic3VibWl0XCIsZT0+e1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICBjb25zdCBjaXR5PWRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwibG9jYXRpb25cIikudmFsdWUudG9Mb3dlckNhc2UoKTtcblxuZmV0Y2goYGh0dHBzOi8vd2VhdGhlci52aXN1YWxjcm9zc2luZy5jb20vVmlzdWFsQ3Jvc3NpbmdXZWJTZXJ2aWNlcy9yZXN0L3NlcnZpY2VzL3RpbWVsaW5lLyR7Y2l0eX0/dW5pdEdyb3VwPXVzJmtleT1NVDdRR0VDU1g1UFE2RDZBU1VHTksyN1c2JmNvbnRlbnRUeXBlPWpzb25gKVxuLnRoZW4ocmVzcG9uc2UgPT4gcmVzcG9uc2UuanNvbigpKVxuLnRoZW4oZGF0YSA9PiB7XG4gICAgbGV0IGF2Z3RlbXA9ZGF0YS5kYXlzWzBdLnRlbXA7XG4gICAgbGV0IG1heHRlbXA9ZGF0YS5kYXlzWzBdLnRlbXBtYXg7XG4gICAgbGV0IG1pbnRlbXA9ZGF0YS5kYXlzWzBdLnRlbXBtaW47XG4gICAgbGV0IGNvbnQ9ZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIi5jb250ZW50XCIpO1xuICAgIGNvbnQuaW5uZXJIVE1MID0gYFxuICAgIDxwPlRoZSBhdmVyYWdlIHRlbXBlcmF0dXJlIG9mICR7Y2l0eX0gaXMgJHthdmd0ZW1wfSBGPC9wPlxuICAgIDxwPlRoZSBtYXhpbXVtIHRlbXBlcmF0dXJlIGlzICR7bWF4dGVtcH0gRjwvcD5cbiAgICA8cD5UaGUgbWluaW11bSB0ZW1wZXJhdHVyZSBpcyAke21pbnRlbXB9IEY8L3A+XG5gO1xufSlcbi5jYXRjaChlcnJvciA9PiB7XG4gIGNvbnNvbGUuZXJyb3IoZXJyb3IpO1xufSk7XG59KSJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/index.js\n\n}");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval-source-map devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["./src/index.js"]();
/******/ 	
/******/ })()
;