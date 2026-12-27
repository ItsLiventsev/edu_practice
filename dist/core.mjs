// formulyar: сгенерированный модуль ядра (npm run build:core)

// src/core/types.ts
var TAYBEL_MARKS = ["X", "V", "+", "-", "\u041D", "\u0411\u041B", "\u042D"];
var PRACTICE_KINDS = ["\u0443\u0447\u0435\u0431\u043D\u0430\u044F", "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F", "\u043F\u0440\u0435\u0434\u0434\u0438\u043F\u043B\u043E\u043C\u043D\u0430\u044F"];
var KIND_LABEL = {
  "\u0443\u0447\u0435\u0431\u043D\u0430\u044F": "\u0443\u0447\u0435\u0431\u043D\u0430\u044F",
  "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F": "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F",
  "\u043F\u0440\u0435\u0434\u0434\u0438\u043F\u043B\u043E\u043C\u043D\u0430\u044F": "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F (\u043F\u0440\u0435\u0434\u0434\u0438\u043F\u043B\u043E\u043C\u043D\u0430\u044F)"
};
function uid(prefix = "id") {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
function emptyOrganization() {
  return { name: "", address: "", supervisor: "", position: "\u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430\u043D\u0442" };
}
function emptyCharacteristic() {
  return {
    attendDays: null,
    missedDays: 0,
    missedDisrespect: 0,
    programDone: true,
    grade: "",
    disciplineRemark: false,
    safetyRemark: false,
    incentives: "",
    special: ""
  };
}

// src/core/programs.ts
var OK_ALL = [
  { code: "\u041E\u041A 01", label: "\u041E\u041A 01.", text: "\u0412\u044B\u0431\u0438\u0440\u0430\u0442\u044C \u0441\u043F\u043E\u0441\u043E\u0431\u044B \u0440\u0435\u0448\u0435\u043D\u0438\u044F \u0437\u0430\u0434\u0430\u0447 \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0439 \u0434\u0435\u044F\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u0438 \u043F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u043A \u0440\u0430\u0437\u043B\u0438\u0447\u043D\u044B\u043C \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0430\u043C" },
  { code: "\u041E\u041A 02", label: "\u041E\u041A 02.", text: "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u0441\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 \u0441\u0440\u0435\u0434\u0441\u0442\u0432\u0430 \u043F\u043E\u0438\u0441\u043A\u0430, \u0430\u043D\u0430\u043B\u0438\u0437\u0430 \u0438 \u0438\u043D\u0442\u0435\u0440\u043F\u0440\u0435\u0442\u0430\u0446\u0438\u0438 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u0438 \u0438 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0435 \u0442\u0435\u0445\u043D\u043E\u043B\u043E\u0433\u0438\u0438 \u0434\u043B\u044F \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u044F \u0437\u0430\u0434\u0430\u0447 \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0439 \u0434\u0435\u044F\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u0438" },
  { code: "\u041E\u041A 03", label: "\u041E\u041A 03.", text: "\u041F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0438 \u0440\u0435\u0430\u043B\u0438\u0437\u043E\u0432\u044B\u0432\u0430\u0442\u044C \u0441\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0435 \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0435 \u0438 \u043B\u0438\u0447\u043D\u043E\u0441\u0442\u043D\u043E\u0435 \u0440\u0430\u0437\u0432\u0438\u0442\u0438\u0435, \u043F\u0440\u0435\u0434\u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u0443\u044E \u0434\u0435\u044F\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u0432 \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0439 \u0441\u0444\u0435\u0440\u0435, \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u0437\u043D\u0430\u043D\u0438\u044F \u043F\u043E \u043F\u0440\u0430\u0432\u043E\u0432\u043E\u0439 \u0438 \u0444\u0438\u043D\u0430\u043D\u0441\u043E\u0432\u043E\u0439 \u0433\u0440\u0430\u043C\u043E\u0442\u043D\u043E\u0441\u0442\u0438 \u0432 \u0440\u0430\u0437\u043B\u0438\u0447\u043D\u044B\u0445 \u0436\u0438\u0437\u043D\u0435\u043D\u043D\u044B\u0445 \u0441\u0438\u0442\u0443\u0430\u0446\u0438\u044F\u0445" },
  { code: "\u041E\u041A 04", label: "\u041E\u041A 04.", text: "\u042D\u0444\u0444\u0435\u043A\u0442\u0438\u0432\u043D\u043E \u0432\u0437\u0430\u0438\u043C\u043E\u0434\u0435\u0439\u0441\u0442\u0432\u043E\u0432\u0430\u0442\u044C \u0438 \u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C \u0432 \u043A\u043E\u043B\u043B\u0435\u043A\u0442\u0438\u0432\u0435 \u0438 \u043A\u043E\u043C\u0430\u043D\u0434\u0435" },
  { code: "\u041E\u041A 05", label: "\u041E\u041A 05.", text: "\u041E\u0441\u0443\u0449\u0435\u0441\u0442\u0432\u043B\u044F\u0442\u044C \u0443\u0441\u0442\u043D\u0443\u044E \u0438 \u043F\u0438\u0441\u044C\u043C\u0435\u043D\u043D\u0443\u044E \u043A\u043E\u043C\u043C\u0443\u043D\u0438\u043A\u0430\u0446\u0438\u044E \u043D\u0430 \u0433\u043E\u0441\u0443\u0434\u0430\u0440\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u043C \u044F\u0437\u044B\u043A\u0435 \u0420\u043E\u0441\u0441\u0438\u0439\u0441\u043A\u043E\u0439 \u0424\u0435\u0434\u0435\u0440\u0430\u0446\u0438\u0438 \u0441 \u0443\u0447\u0435\u0442\u043E\u043C \u043E\u0441\u043E\u0431\u0435\u043D\u043D\u043E\u0441\u0442\u0435\u0439 \u0441\u043E\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u0438 \u043A\u0443\u043B\u044C\u0442\u0443\u0440\u043D\u043E\u0433\u043E \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0430" },
  { code: "\u041E\u041A 06", label: "\u041E\u041A 06.", text: "\u041F\u0440\u043E\u044F\u0432\u043B\u044F\u0442\u044C \u0433\u0440\u0430\u0436\u0434\u0430\u043D\u0441\u043A\u043E-\u043F\u0430\u0442\u0440\u0438\u043E\u0442\u0438\u0447\u0435\u0441\u043A\u0443\u044E \u043F\u043E\u0437\u0438\u0446\u0438\u044E, \u0434\u0435\u043C\u043E\u043D\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043E\u0441\u043E\u0437\u043D\u0430\u043D\u043D\u043E\u0435 \u043F\u043E\u0432\u0435\u0434\u0435\u043D\u0438\u0435 \u043D\u0430 \u043E\u0441\u043D\u043E\u0432\u0435 \u0442\u0440\u0430\u0434\u0438\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0440\u043E\u0441\u0441\u0438\u0439\u0441\u043A\u0438\u0445 \u0434\u0443\u0445\u043E\u0432\u043D\u043E-\u043D\u0440\u0430\u0432\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0445 \u0446\u0435\u043D\u043D\u043E\u0441\u0442\u0435\u0439, \u0432 \u0442\u043E\u043C \u0447\u0438\u0441\u043B\u0435 \u0441 \u0443\u0447\u0435\u0442\u043E\u043C \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u0438 \u043C\u0435\u0436\u043D\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0445 \u0438 \u043C\u0435\u0436\u0440\u0435\u043B\u0438\u0433\u0438\u043E\u0437\u043D\u044B\u0445 \u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u0439, \u043F\u0440\u0438\u043C\u0435\u043D\u044F\u0442\u044C \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u044B \u0430\u043D\u0442\u0438\u043A\u043E\u0440\u0440\u0443\u043F\u0446\u0438\u043E\u043D\u043D\u043E\u0433\u043E \u043F\u043E\u0432\u0435\u0434\u0435\u043D\u0438\u044F" },
  { code: "\u041E\u041A 07", label: "\u041E\u041A 07.", text: "\u0421\u043E\u0434\u0435\u0439\u0441\u0442\u0432\u043E\u0432\u0430\u0442\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044E \u043E\u043A\u0440\u0443\u0436\u0430\u044E\u0449\u0435\u0439 \u0441\u0440\u0435\u0434\u044B, \u0440\u0435\u0441\u0443\u0440\u0441\u043E\u0441\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u0438\u044E, \u043F\u0440\u0438\u043C\u0435\u043D\u044F\u0442\u044C \u0437\u043D\u0430\u043D\u0438\u044F \u043E\u0431 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0438 \u043A\u043B\u0438\u043C\u0430\u0442\u0430, \u043F\u0440\u0438\u043D\u0446\u0438\u043F\u044B \u0431\u0435\u0440\u0435\u0436\u043B\u0438\u0432\u043E\u0433\u043E \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0430, \u044D\u0444\u0444\u0435\u043A\u0442\u0438\u0432\u043D\u043E \u0434\u0435\u0439\u0441\u0442\u0432\u043E\u0432\u0430\u0442\u044C \u0432 \u0447\u0440\u0435\u0437\u0432\u044B\u0447\u0430\u0439\u043D\u044B\u0445 \u0441\u0438\u0442\u0443\u0430\u0446\u0438\u044F\u0445" },
  { code: "\u041E\u041A 08", label: "\u041E\u041A 08.", text: "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u0441\u0440\u0435\u0434\u0441\u0442\u0432\u0430 \u0444\u0438\u0437\u0438\u0447\u0435\u0441\u043A\u043E\u0439 \u043A\u0443\u043B\u044C\u0442\u0443\u0440\u044B \u0434\u043B\u044F \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0438 \u0443\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u044F \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F \u0432 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u0435 \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0439 \u0434\u0435\u044F\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u0438 \u0438 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u044F \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u043E\u0433\u043E \u0443\u0440\u043E\u0432\u043D\u044F \u0444\u0438\u0437\u0438\u0447\u0435\u0441\u043A\u043E\u0439 \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043B\u0435\u043D\u043D\u043E\u0441\u0442\u0438" },
  { code: "\u041E\u041A 09", label: "\u041E\u041A 09.", text: "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C\u0441\u044F \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0439 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430\u0446\u0438\u0435\u0439 \u043D\u0430 \u0433\u043E\u0441\u0443\u0434\u0430\u0440\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u043C \u0438 \u0438\u043D\u043E\u0441\u0442\u0440\u0430\u043D\u043D\u043E\u043C \u044F\u0437\u044B\u043A\u0430\u0445" }
];
var DPK_1_8 = { code: "\u0414\u041F\u041A 1.8", label: "\u0414\u041F\u041A 1.8.", text: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0441\u0435\u0442\u0435\u0432\u043E\u0433\u043E \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u044F" };
var PK_PM01 = [
  { code: "\u041F\u041A 1.1", label: "\u041F\u041A 1.1.", text: "\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u044F \u0438\u043D\u0444\u043E\u043A\u043E\u043C\u043C\u0443\u043D\u0438\u043A\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0441\u0438\u0441\u0442\u0435\u043C \u0438 \u0438\u0445 \u0441\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u044E\u0449\u0438\u0445 \u0432 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u0435 \u043D\u0430\u043B\u0430\u0434\u043A\u0438 \u0438 \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u0438" },
  { code: "\u041F\u041A 1.2", label: "\u041F\u041A 1.2.", text: "\u041F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0442\u044C \u0440\u0430\u0431\u043E\u0442\u043E\u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C \u0430\u043F\u043F\u0430\u0440\u0430\u0442\u043D\u043E-\u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u043D\u044B\u0445 \u0441\u0440\u0435\u0434\u0441\u0442\u0432 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432 \u0438\u043D\u0444\u043E\u043A\u043E\u043C\u043C\u0443\u043D\u0438\u043A\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0441\u0438\u0441\u0442\u0435\u043C" },
  { code: "\u041F\u041A 1.3", label: "\u041F\u041A 1.3.", text: "\u0423\u0441\u0442\u0440\u0430\u043D\u044F\u0442\u044C \u043D\u0435\u0438\u0441\u043F\u0440\u0430\u0432\u043D\u043E\u0441\u0442\u0438 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435 \u0438\u043D\u0444\u043E\u043A\u043E\u043C\u043C\u0443\u043D\u0438\u043A\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0441\u0438\u0441\u0442\u0435\u043C" },
  { code: "\u041F\u041A 1.4", label: "\u041F\u041A 1.4.", text: "\u041F\u0440\u043E\u0432\u043E\u0434\u0438\u0442\u044C \u043F\u0440\u0438\u0435\u043C\u043E-\u0441\u0434\u0430\u0442\u043E\u0447\u043D\u044B\u0435 \u0438\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u044F \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u043D\u044B\u0445 \u0441\u0435\u0442\u0435\u0439 \u0438 \u0441\u0435\u0442\u0435\u0432\u043E\u0433\u043E \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u044F \u0440\u0430\u0437\u043B\u0438\u0447\u043D\u043E\u0433\u043E \u0443\u0440\u043E\u0432\u043D\u044F \u0438 \u043E\u0446\u0435\u043D\u043A\u0443 \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0430 \u0441\u0435\u0442\u0435\u0432\u043E\u0439 \u0442\u043E\u043F\u043E\u043B\u043E\u0433\u0438\u0438 \u0432 \u0440\u0430\u043C\u043A\u0430\u0445 \u0441\u0432\u043E\u0435\u0439 \u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0441\u0442\u0438" },
  { code: "\u041F\u041A 1.5", label: "\u041F\u041A 1.5.", text: "\u041E\u0441\u0443\u0449\u0435\u0441\u0442\u0432\u043B\u044F\u0442\u044C \u0440\u0435\u0437\u0435\u0440\u0432\u043D\u043E\u0435 \u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0438 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u043A\u043E\u043D\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u0438 \u0441\u0435\u0442\u0435\u0432\u043E\u0433\u043E \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u044F \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u043E\u043D\u043D\u043E-\u043A\u043E\u043C\u043C\u0443\u043D\u0438\u043A\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0441\u0438\u0441\u0442\u0435\u043C" },
  { code: "\u041F\u041A 1.6", label: "\u041F\u041A 1.6.", text: "\u041E\u0441\u0443\u0449\u0435\u0441\u0442\u0432\u043B\u044F\u0442\u044C \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u0438\u0437\u0430\u0446\u0438\u044E \u0442\u0435\u0445\u043D\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0441\u0440\u0435\u0434\u0441\u0442\u0432 \u0441\u0435\u0442\u0435\u0432\u043E\u0439 \u0438\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u044B, \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u0441\u043B\u0435 \u043F\u0440\u043E\u0432\u0435\u0434\u0435\u043D\u043D\u043E\u0433\u043E \u0440\u0435\u043C\u043E\u043D\u0442\u0430" },
  { code: "\u041F\u041A 1.7", label: "\u041F\u041A 1.7.", text: "\u041E\u0441\u0443\u0449\u0435\u0441\u0442\u0432\u043B\u044F\u0442\u044C \u0440\u0435\u0433\u043B\u0430\u043C\u0435\u043D\u0442\u043D\u043E\u0435 \u043E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u043D\u0438\u0435 \u0438 \u0437\u0430\u043C\u0435\u043D\u0443 \u0440\u0430\u0441\u0445\u043E\u0434\u043D\u044B\u0445 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u043E\u0432 \u043F\u0435\u0440\u0438\u0444\u0435\u0440\u0438\u0439\u043D\u043E\u0433\u043E, \u0441\u0435\u0442\u0435\u0432\u043E\u0433\u043E \u0438 \u0441\u0435\u0440\u0432\u0435\u0440\u043D\u043E\u0433\u043E \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u044F \u0438\u043D\u0444\u043E\u043A\u043E\u043C\u043C\u0443\u043D\u0438\u043A\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0441\u0438\u0441\u0442\u0435\u043C" }
];
var DPK_PM01 = [DPK_1_8];
var PK_PM02 = [
  { code: "\u041F\u041A 2.1", label: "\u041F\u041A 2.1.", text: "\u041F\u0440\u0438\u043D\u0438\u043C\u0430\u0442\u044C \u043C\u0435\u0440\u044B \u043F\u043E \u0443\u0441\u0442\u0440\u0430\u043D\u0435\u043D\u0438\u044E \u0441\u0431\u043E\u0435\u0432 \u0432 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0441\u0438\u0441\u0442\u0435\u043C\u0430\u0445" },
  { code: "\u041F\u041A 2.2", label: "\u041F\u041A 2.2.", text: "\u0410\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0435\u0442\u0435\u0432\u044B\u0435 \u0440\u0435\u0441\u0443\u0440\u0441\u044B \u0432 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0441\u0438\u0441\u0442\u0435\u043C\u0430\u0445" },
  { code: "\u041F\u041A 2.3", label: "\u041F\u041A 2.3.", text: "\u041E\u0441\u0443\u0449\u0435\u0441\u0442\u0432\u043B\u044F\u0442\u044C \u0441\u0431\u043E\u0440 \u0434\u0430\u043D\u043D\u044B\u0445 \u0434\u043B\u044F \u0430\u043D\u0430\u043B\u0438\u0437\u0430 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F \u0438 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u043D\u043E-\u0442\u0435\u0445\u043D\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0441\u0440\u0435\u0434\u0441\u0442\u0432 \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u043D\u044B\u0445 \u0441\u0435\u0442\u0435\u0439" },
  { code: "\u041F\u041A 2.4", label: "\u041F\u041A 2.4.", text: "\u041E\u0441\u0443\u0449\u0435\u0441\u0442\u0432\u043B\u044F\u0442\u044C \u043F\u0440\u043E\u0432\u0435\u0434\u0435\u043D\u0438\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u043D\u043E\u0433\u043E \u043E\u0431\u0435\u0441\u043F\u0435\u0447\u0435\u043D\u0438\u044F \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0441\u0438\u0441\u0442\u0435\u043C \u0438 \u043F\u0440\u0438\u043A\u043B\u0430\u0434\u043D\u043E\u0433\u043E \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u043D\u043E\u0433\u043E \u043E\u0431\u0435\u0441\u043F\u0435\u0447\u0435\u043D\u0438\u044F" },
  { code: "\u041F\u041A 2.5", label: "\u041F\u041A 2.5.", text: "\u041E\u0441\u0443\u0449\u0435\u0441\u0442\u0432\u043B\u044F\u0442\u044C \u0432\u044B\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u0438 \u0443\u0441\u0442\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u0438\u043D\u0446\u0438\u0434\u0435\u043D\u0442\u043E\u0432 \u0432 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u0435 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0441\u0438\u0441\u0442\u0435\u043C" }
];
var DPK_PM02 = [
  { code: "\u0414\u041F\u041A 2.6", label: "\u0414\u041F\u041A 2.6.", text: "\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0438 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0441\u0438\u0441\u0442\u0435\u043C" },
  { code: "\u0414\u041F\u041A 2.7", label: "\u0414\u041F\u041A 2.7.", text: "\u0420\u0430\u0431\u043E\u0442\u0430 \u0441 \u0441\u0438\u0441\u0442\u0435\u043C\u0430\u043C\u0438 \u0432\u0438\u0440\u0442\u0443\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u0438" },
  { code: "\u0414\u041F\u041A 2.8", label: "\u0414\u041F\u041A 2.8.", text: "\u0420\u0430\u0431\u043E\u0442\u0430 \u0441 \u0441\u0438\u0441\u0442\u0435\u043C\u0430\u043C\u0438 \u043A\u043E\u043D\u0442\u0435\u0439\u043D\u0435\u0440\u0438\u0437\u0430\u0446\u0438\u0438 \u0438 \u043C\u0438\u0433\u0440\u0430\u0446\u0438\u0438" },
  { code: "\u0414\u041F\u041A 2.9", label: "\u0414\u041F\u041A 2.9.", text: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u043A\u043E\u043C\u043C\u0443\u043D\u0438\u043A\u0430\u0446\u0438\u043E\u043D\u043D\u043E\u0433\u043E \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435" },
  { code: "\u0414\u041F\u041A 2.10", label: "\u0414\u041F\u041A 2.10.", text: "\u041C\u043E\u043D\u0438\u0442\u043E\u0440\u0438\u043D\u0433 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u0438" }
];
var PK_PM03 = [
  { code: "\u041F\u041A 3.1", label: "\u041F\u041A 3.1.", text: "\u041E\u0441\u0443\u0449\u0435\u0441\u0442\u0432\u043B\u044F\u0442\u044C \u043F\u0440\u043E\u0435\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0441\u0435\u0442\u0435\u0432\u043E\u0439 \u0438\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u044B" },
  { code: "\u041F\u041A 3.2", label: "\u041F\u041A 3.2.", text: "\u041E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u0442\u044C \u0441\u0435\u0442\u0435\u0432\u044B\u0435 \u043A\u043E\u043D\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u0438 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u043D\u043E-\u0430\u043F\u043F\u0430\u0440\u0430\u0442\u043D\u044B\u0445 \u0441\u0440\u0435\u0434\u0441\u0442\u0432" },
  { code: "\u041F\u041A 3.3", label: "\u041F\u041A 3.3.", text: "\u041E\u0441\u0443\u0449\u0435\u0441\u0442\u0432\u043B\u044F\u0442\u044C \u0437\u0430\u0449\u0438\u0442\u0443 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u0438 \u0432 \u0441\u0435\u0442\u0438 \u0441 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435\u043C \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u043D\u043E-\u0430\u043F\u043F\u0430\u0440\u0430\u0442\u043D\u044B\u0445 \u0441\u0440\u0435\u0434\u0441\u0442\u0432" },
  { code: "\u041F\u041A 3.4", label: "\u041F\u041A 3.4.", text: "\u041E\u0441\u0443\u0449\u0435\u0441\u0442\u0432\u043B\u044F\u0442\u044C \u0443\u0441\u0442\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u043D\u0435\u0442\u0438\u043F\u0438\u0447\u043D\u044B\u0445 \u043D\u0435\u0438\u0441\u043F\u0440\u0430\u0432\u043D\u043E\u0441\u0442\u0435\u0439 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435 \u0441\u0435\u0442\u0435\u0432\u043E\u0439 \u0438\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u044B" },
  { code: "\u041F\u041A 3.5", label: "\u041F\u041A 3.5.", text: "\u041C\u043E\u0434\u0435\u0440\u043D\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0435\u0442\u0435\u0432\u044B\u0435 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u043E\u043D\u043D\u043E-\u043A\u043E\u043C\u043C\u0443\u043D\u0438\u043A\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0441\u0438\u0441\u0442\u0435\u043C" }
];
var DPK_PM03 = [
  { code: "\u0414\u041F\u041A 3.6", label: "\u0414\u041F\u041A 3.6.", text: "\u0420\u0430\u0431\u043E\u0442\u0430 \u0441 \u0441\u0438\u0441\u0442\u0435\u043C\u0430\u043C\u0438 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u043E\u043D\u043D\u043E\u0439 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438" },
  { code: "\u0414\u041F\u041A 3.7", label: "\u0414\u041F\u041A 3.7.", text: "\u041E\u0441\u0443\u0449\u0435\u0441\u0442\u0432\u043B\u044F\u0442\u044C \u043F\u043E\u0438\u0441\u043A, \u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435, \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0443 \u0438 \u0430\u043D\u0430\u043B\u0438\u0437 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u0438 \u0438\u0437 \u0440\u0430\u0437\u043B\u0438\u0447\u043D\u044B\u0445 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u043E\u0432 \u0438 \u0431\u0430\u0437 \u0434\u0430\u043D\u043D\u044B\u0445, \u043F\u0440\u0435\u0434\u0441\u0442\u0430\u0432\u043B\u044F\u0442\u044C \u0435\u0435 \u0432 \u0442\u0440\u0435\u0431\u0443\u0435\u043C\u043E\u043C \u0444\u043E\u0440\u043C\u0430\u0442\u0435 \u0441 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435\u043C \u0441\u0435\u0442\u0435\u0432\u044B\u0445 \u0442\u0435\u0445\u043D\u043E\u043B\u043E\u0433\u0438\u0439" },
  { code: "\u0414\u041F\u041A 3.8", label: "\u0414\u041F\u041A 3.8.", text: "\u0421\u043F\u043E\u0441\u043E\u0431\u044B \u043F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0430\u043F\u043F\u0430\u0440\u0430\u0442\u043D\u044B\u0445 \u043A\u043B\u044E\u0447\u0435\u0439 \u0434\u043B\u044F \u0437\u0430\u0449\u0438\u0442\u044B \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u043D\u044B\u0445 \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u043E\u0432 \u043E\u0442 \u043D\u0435\u043B\u0435\u0433\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F \u0438 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u043E\u0432 \u0438\u0445 \u043F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0432 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u043D\u043E\u043C \u043A\u043E\u0434\u0435" }
];
function mod(code, name, hours, practices) {
  return { code, name, hours, practices };
}
function practice(code, name, kind, hours, pk, ok, dpk) {
  return { code, name, kind, hours, pk, ok, dpk };
}
var BUILTIN_PROGRAMS = [
  {
    specialtyCode: "09.02.06",
    specialtyName: "\u0421\u0435\u0442\u0435\u0432\u043E\u0435 \u0438 \u0441\u0438\u0441\u0442\u0435\u043C\u043D\u043E\u0435 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435",
    years: [
      {
        year: 2025,
        modules: [
          mod("\u041F\u041C.01", "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0441\u0435\u0442\u0435\u0432\u043E\u0439 \u0438\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u044B", 504, [
            practice("\u0423\u041F.01.01", "\u0423\u0447\u0435\u0431\u043D\u0430\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430", "\u0443\u0447\u0435\u0431\u043D\u0430\u044F", 72, PK_PM01, OK_ALL, DPK_PM01),
            practice("\u041F\u041F.01.01", "\u041F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430", "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F", 288, PK_PM01, OK_ALL, DPK_PM01)
          ]),
          mod("\u041F\u041C.02", "\u041E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u0441\u0435\u0442\u0435\u0432\u043E\u0433\u043E \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0441\u0438\u0441\u0442\u0435\u043C", 952, [
            practice("\u0423\u041F.02.02", "\u0423\u0447\u0435\u0431\u043D\u0430\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430", "\u0443\u0447\u0435\u0431\u043D\u0430\u044F", 180, PK_PM02, OK_ALL, DPK_PM02),
            practice("\u041F\u041F.02.02", "\u041F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430", "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F", 504, PK_PM02, OK_ALL, DPK_PM02)
          ]),
          mod("\u041F\u041C.03", "\u042D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u044F \u043E\u0431\u044A\u0435\u043A\u0442\u043E\u0432 \u0441\u0435\u0442\u0435\u0432\u043E\u0439 \u0438\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u044B", 600, [
            practice("\u0423\u041F.03.03", "\u0423\u0447\u0435\u0431\u043D\u0430\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430", "\u0443\u0447\u0435\u0431\u043D\u0430\u044F", 180, PK_PM03, OK_ALL, DPK_PM03),
            practice("\u041F\u041F.03.03", "\u041F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430", "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F", 288, PK_PM03, OK_ALL, DPK_PM03)
          ])
        ]
      },
      {
        year: 2024,
        modules: [
          mod("\u041F\u041C.01", "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0441\u0435\u0442\u0435\u0432\u043E\u0439 \u0438\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u044B", 518, [
            practice("\u0423\u041F.01", "\u0423\u0447\u0435\u0431\u043D\u0430\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430", "\u0443\u0447\u0435\u0431\u043D\u0430\u044F", 36, PK_PM01, OK_ALL, DPK_PM01),
            practice("\u041F\u041F.01", "\u041F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430", "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F", 324, PK_PM01, OK_ALL, DPK_PM01)
          ]),
          mod("\u041F\u041C.02", "\u041E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u0441\u0435\u0442\u0435\u0432\u043E\u0433\u043E \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0441\u0438\u0441\u0442\u0435\u043C", 942, [
            practice("\u0423\u041F.02", "\u0423\u0447\u0435\u0431\u043D\u0430\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430", "\u0443\u0447\u0435\u0431\u043D\u0430\u044F", 144, PK_PM02, OK_ALL, DPK_PM02),
            practice("\u041F\u041F.02", "\u041F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430", "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F", 576, PK_PM02, OK_ALL, DPK_PM02)
          ]),
          mod("\u041F\u041C.03", "\u042D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u044F \u043E\u0431\u044A\u0435\u043A\u0442\u043E\u0432 \u0441\u0435\u0442\u0435\u0432\u043E\u0439 \u0438\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u044B", 620, [
            practice("\u0423\u041F.03", "\u0423\u0447\u0435\u0431\u043D\u0430\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430", "\u0443\u0447\u0435\u0431\u043D\u0430\u044F", 108, PK_PM03, OK_ALL, DPK_PM03),
            practice("\u041F\u041F.03", "\u041F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430", "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F", 324, PK_PM03, OK_ALL, DPK_PM03)
          ])
        ]
      }
    ]
  }
];
var CUSTOM_PROGRAMS = [];
function cleanText(v) {
  return String(v ?? "").trim();
}
function normalizePmCode(pmCode) {
  let pm = cleanText(pmCode).toUpperCase().replace(/\s+/g, " ").replace(/^ПМ\.?/, "\u041F\u041C.");
  pm = pm.replace(/^ПМ\.(\d)$/, "\u041F\u041C.0$1");
  return pm;
}
function cleanDefs(list) {
  if (!Array.isArray(list)) return [];
  return list.map((x3) => ({
    code: cleanText(x3?.code),
    label: cleanText(x3?.label || x3?.code),
    text: cleanText(x3?.text)
  })).filter((x3) => x3.code && x3.text);
}
function normKind(v) {
  return v === "\u0443\u0447\u0435\u0431\u043D\u0430\u044F" || v === "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F" || v === "\u043F\u0440\u0435\u0434\u0434\u0438\u043F\u043B\u043E\u043C\u043D\u0430\u044F" ? v : void 0;
}
function kindName(kind) {
  if (kind === "\u0443\u0447\u0435\u0431\u043D\u0430\u044F") return "\u0423\u0447\u0435\u0431\u043D\u0430\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430";
  if (kind === "\u043F\u0440\u0435\u0434\u0434\u0438\u043F\u043B\u043E\u043C\u043D\u0430\u044F") return "\u041F\u0440\u0435\u0434\u0434\u0438\u043F\u043B\u043E\u043C\u043D\u0430\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430";
  return "\u041F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430";
}
function normName(s) {
  return cleanText(s).toLowerCase().replace(/ё/g, "\u0435").replace(/\s+/g, " ");
}
function normalizePractice(raw, fallbackKind) {
  if (!raw || typeof raw !== "object") return null;
  const kind = normKind(raw.kind ?? raw.practiceKind ?? fallbackKind);
  const name = cleanText(raw.name ?? raw.practiceName ?? raw.title) || kindName(kind);
  const ok = cleanDefs(raw.ok ?? raw.OK ?? raw["\u041E\u041A"]);
  const pk = cleanDefs(raw.pk ?? raw.PK ?? raw["\u041F\u041A"]);
  const dpk = cleanDefs(raw.dpk ?? raw.DPK ?? raw["\u0414\u041F\u041A"]);
  if (!name && !ok.length && !pk.length && !dpk.length) return null;
  const p = { name, ok, pk, dpk };
  const code = cleanText(raw.code ?? raw.index ?? raw.practiceCode);
  if (code) p.code = code;
  if (kind) p.kind = kind;
  const hoursNum = Number(raw.hours);
  if (Number.isFinite(hoursNum) && hoursNum > 0) p.hours = hoursNum;
  return p;
}
function normalizeModule(raw) {
  if (!raw || typeof raw !== "object") return null;
  const code = normalizePmCode(cleanText(raw.code ?? raw.pmCode ?? raw.pm)) || cleanText(raw.code ?? raw.pmCode ?? raw.pm).toUpperCase();
  const name = cleanText(raw.name ?? raw.pmName ?? raw.title);
  if (!code && !name) return null;
  const practiceKind = normKind(raw.practiceKind ?? raw.kind);
  const moduleDef = {
    code: code || name,
    name: name || code,
    practices: []
  };
  const hoursNum = Number(raw.hours);
  if (Number.isFinite(hoursNum) && hoursNum > 0) moduleDef.hours = hoursNum;
  const practicesRaw = Array.isArray(raw.practices) ? raw.practices : Array.isArray(raw.practice) ? raw.practice : [];
  const practices = practicesRaw.map((p) => normalizePractice(p, practiceKind)).filter(Boolean);
  if (practices.length) {
    moduleDef.practices = practices;
  } else {
    const legacy = normalizePractice(
      {
        code: raw.practiceCode,
        name: raw.practiceName,
        kind: practiceKind || raw.kind,
        hours: raw.practiceHours,
        ok: raw.ok ?? raw.OK ?? raw["\u041E\u041A"],
        pk: raw.pk ?? raw.PK ?? raw["\u041F\u041A"],
        dpk: raw.dpk ?? raw.DPK ?? raw["\u0414\u041F\u041A"]
      },
      practiceKind
    );
    if (legacy) moduleDef.practices = [legacy];
  }
  return moduleDef;
}
function normalizeYear(raw) {
  if (!raw || typeof raw !== "object") return null;
  const year = Number(raw.year ?? raw.admissionYear ?? raw.admission_year);
  if (!Number.isInteger(year) || year < 1990 || year > 2100) return null;
  const modsRaw = Array.isArray(raw.modules) ? raw.modules : Array.isArray(raw.programs) ? raw.programs : [];
  const modules = modsRaw.map(normalizeModule).filter(Boolean);
  return { year, modules };
}
function cloneDefs(list) {
  return (list || []).map((x3) => ({ code: x3.code, label: x3.label, text: x3.text }));
}
function clonePractice(p) {
  return {
    name: p.name,
    ...p.code ? { code: p.code } : {},
    ...p.kind ? { kind: p.kind } : {},
    ...p.hours ? { hours: p.hours } : {},
    ok: cloneDefs(p.ok),
    pk: cloneDefs(p.pk),
    dpk: cloneDefs(p.dpk)
  };
}
function cloneProgram(p) {
  return {
    specialtyCode: p.specialtyCode,
    specialtyName: p.specialtyName,
    years: (p.years || []).slice().sort((a, b) => b.year - a.year).map((y) => ({
      year: y.year,
      modules: (y.modules || []).map((m) => ({
        code: m.code,
        name: m.name,
        ...m.hours ? { hours: m.hours } : {},
        practices: (m.practices || []).map(clonePractice)
      }))
    }))
  };
}
function normalizePrograms(raw) {
  let arr = [];
  if (Array.isArray(raw)) arr = raw;
  else if (raw && typeof raw === "object" && Array.isArray(raw.programs)) arr = raw.programs;
  else if (raw && typeof raw === "object" && (raw.specialtyCode || raw.years)) arr = [raw];
  const out = [];
  for (const item of arr) {
    if (!item || typeof item !== "object") continue;
    const specialtyCode = cleanText(item.specialtyCode ?? item.code);
    const specialtyName = cleanText(item.specialtyName ?? item.name ?? item.title);
    if (!specialtyCode && !specialtyName) continue;
    const yearsRaw = Array.isArray(item.years) ? item.years : item.year != null ? [{ year: item.year, modules: item.modules || [] }] : [];
    const yearMap = /* @__PURE__ */ new Map();
    for (const y of yearsRaw) {
      const norm = normalizeYear(y);
      if (!norm) continue;
      const prev = yearMap.get(norm.year);
      if (prev) prev.modules.push(...norm.modules);
      else yearMap.set(norm.year, norm);
    }
    if (!yearMap.size) continue;
    out.push({
      specialtyCode: specialtyCode || specialtyName,
      specialtyName: specialtyName || specialtyCode,
      years: [...yearMap.values()].sort((a, b) => b.year - a.year)
    });
  }
  return out;
}
function setCustomPrograms(programs) {
  CUSTOM_PROGRAMS = normalizePrograms(programs);
}
function mergeProgramCatalogs(base, incoming) {
  const map = /* @__PURE__ */ new Map();
  for (const p of [...normalizePrograms(base), ...normalizePrograms(incoming)]) {
    const key = specKey(p.specialtyCode, p.specialtyName);
    const cur = map.get(key);
    if (!cur) {
      map.set(key, cloneProgram(p));
      continue;
    }
    const years = /* @__PURE__ */ new Map();
    for (const y of cur.years) years.set(y.year, y);
    for (const y of p.years) years.set(y.year, y);
    map.set(key, {
      specialtyCode: cur.specialtyCode || p.specialtyCode,
      specialtyName: p.specialtyName || cur.specialtyName,
      years: [...years.values()].sort((a, b) => b.year - a.year)
    });
  }
  return [...map.values()];
}
function builtinPrograms() {
  return BUILTIN_PROGRAMS.map(cloneProgram);
}
function customPrograms() {
  return CUSTOM_PROGRAMS.map(cloneProgram);
}
function specKey(code, name = "") {
  const c = cleanText(code).toLowerCase().replace(/\s+/g, "");
  if (c) return `code:${c}`;
  return `name:${nameKey(name)}`;
}
function nameKey(name) {
  return String(name || "").toLowerCase().replace(/ё/g, "\u0435").replace(/[^a-zа-я0-9]+/g, "");
}
function allPrograms() {
  const map = /* @__PURE__ */ new Map();
  for (const p of builtinPrograms()) map.set(specKey(p.specialtyCode, p.specialtyName), p);
  for (const p of customPrograms()) {
    const key = specKey(p.specialtyCode, p.specialtyName);
    const base = map.get(key);
    if (!base) {
      map.set(key, p);
      continue;
    }
    const years = /* @__PURE__ */ new Map();
    for (const y of base.years) years.set(y.year, y);
    for (const y of p.years) years.set(y.year, y);
    map.set(key, {
      specialtyCode: base.specialtyCode || p.specialtyCode,
      specialtyName: p.specialtyName || base.specialtyName,
      years: [...years.values()].sort((a, b) => b.year - a.year)
    });
  }
  return [...map.values()];
}
function findSpecialtyProgram(specialtyCode, specialtyName = "") {
  const list = allPrograms();
  const code = cleanText(specialtyCode).toLowerCase().replace(/\s+/g, "");
  if (code) {
    const byCode = list.find((p) => cleanText(p.specialtyCode).toLowerCase().replace(/\s+/g, "") === code);
    if (byCode) return byCode;
  }
  const n = nameKey(specialtyName);
  if (n.length >= 5) {
    const byName = list.find((p) => {
      const pn = nameKey(p.specialtyName);
      if (!pn) return false;
      return pn === n || pn.includes(n) || n.includes(pn);
    });
    if (byName) return byName;
  }
  return null;
}
function getProgramYears(specialtyCode, specialtyName = "") {
  const p = findSpecialtyProgram(specialtyCode, specialtyName);
  if (!p) return [];
  return [...new Set(p.years.map((y) => y.year))].sort((a, b) => b - a);
}
function getProgramModules(specialtyCode, admissionYear, specialtyName = "") {
  if (admissionYear == null || !Number.isFinite(Number(admissionYear))) return [];
  const p = findSpecialtyProgram(specialtyCode, specialtyName);
  if (!p) return [];
  const y = p.years.find((x3) => x3.year === Number(admissionYear));
  return y ? y.modules : [];
}
function findProgramModule(specialtyCode, admissionYear, pmCode, specialtyName = "") {
  const code = normalizePmCode(pmCode);
  if (!code) return null;
  const mods = getProgramModules(specialtyCode, admissionYear, specialtyName);
  return mods.find((m) => normalizePmCode(m.code) === code) || null;
}
function findProgramModuleAnyYear(specialtyCode, pmCode, specialtyName = "") {
  const p = findSpecialtyProgram(specialtyCode, specialtyName);
  if (!p) return null;
  const code = normalizePmCode(pmCode);
  if (!code) return null;
  for (const y of p.years) {
    const m = y.modules.find((x3) => normalizePmCode(x3.code) === code);
    if (m) return m;
  }
  return null;
}
function findPracticeForModule(mod2, practiceName = "", practiceKind = "") {
  const list = mod2?.practices || [];
  if (!list.length) return null;
  const nameKeyV = normName(practiceName);
  if (nameKeyV) {
    const exact = list.find((p) => normName(p.name) === nameKeyV || normName(p.code || "") === nameKeyV || p.kind && normName(p.kind) === nameKeyV);
    if (exact) return exact;
  }
  const kindKey = normName(practiceKind);
  if (kindKey) {
    const byKind = list.find((p) => p.kind && normName(p.kind) === kindKey);
    if (byKind) return byKind;
    const byName = list.find((p) => normName(p.name).includes(kindKey));
    if (byName) return byName;
  }
  return list.length === 1 ? list[0] : null;
}
function programEditorSeed() {
  return CUSTOM_PROGRAMS.length ? customPrograms() : builtinPrograms();
}
function programJsonExample() {
  return [
    {
      specialtyCode: "09.02.06",
      specialtyName: "\u0421\u0435\u0442\u0435\u0432\u043E\u0435 \u0438 \u0441\u0438\u0441\u0442\u0435\u043C\u043D\u043E\u0435 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435",
      years: [
        {
          year: 2025,
          modules: [
            {
              code: "\u041F\u041C.01",
              name: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0441\u0435\u0442\u0435\u0432\u043E\u0439 \u0438\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u044B",
              hours: 504,
              practices: [
                {
                  code: "\u0423\u041F.01.01",
                  name: "\u0423\u0447\u0435\u0431\u043D\u0430\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430",
                  kind: "\u0443\u0447\u0435\u0431\u043D\u0430\u044F",
                  hours: 72,
                  pk: [{ code: "\u041F\u041A 1.1", label: "\u041F\u041A 1.1.", text: "\u0422\u0435\u043A\u0441\u0442 \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0439 \u043A\u043E\u043C\u043F\u0435\u0442\u0435\u043D\u0446\u0438\u0438" }],
                  ok: [{ code: "\u041E\u041A 01", label: "\u041E\u041A 01.", text: "\u0422\u0435\u043A\u0441\u0442 \u043E\u0431\u0449\u0435\u0439 \u043A\u043E\u043C\u043F\u0435\u0442\u0435\u043D\u0446\u0438\u0438" }],
                  dpk: [{ code: "\u0414\u041F\u041A 1.8", label: "\u0414\u041F\u041A 1.8.", text: "\u0422\u0435\u043A\u0441\u0442 \u0434\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0439 \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0439 \u043A\u043E\u043C\u043F\u0435\u0442\u0435\u043D\u0446\u0438\u0438" }]
                },
                {
                  code: "\u041F\u041F.01.01",
                  name: "\u041F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430",
                  kind: "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F",
                  hours: 288,
                  pk: [{ code: "\u041F\u041A 1.1", label: "\u041F\u041A 1.1.", text: "\u0422\u0435\u043A\u0441\u0442 \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0439 \u043A\u043E\u043C\u043F\u0435\u0442\u0435\u043D\u0446\u0438\u0438" }],
                  ok: [{ code: "\u041E\u041A 01", label: "\u041E\u041A 01.", text: "\u0422\u0435\u043A\u0441\u0442 \u043E\u0431\u0449\u0435\u0439 \u043A\u043E\u043C\u043F\u0435\u0442\u0435\u043D\u0446\u0438\u0438" }],
                  dpk: []
                }
              ]
            }
          ]
        },
        {
          year: 2024,
          modules: [
            {
              code: "\u041F\u041C.01",
              name: "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435 \u043C\u043E\u0434\u0443\u043B\u044F \u043F\u043E \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0435 2024 \u0433\u043E\u0434\u0430",
              practices: [
                {
                  code: "\u0423\u041F.01",
                  name: "\u0423\u0447\u0435\u0431\u043D\u0430\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430",
                  kind: "\u0443\u0447\u0435\u0431\u043D\u0430\u044F",
                  pk: [{ code: "\u041F\u041A 1.1", label: "\u041F\u041A 1.1.", text: "\u0422\u0435\u043A\u0441\u0442 \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0439 \u043A\u043E\u043C\u043F\u0435\u0442\u0435\u043D\u0446\u0438\u0438" }],
                  ok: [{ code: "\u041E\u041A 01", label: "\u041E\u041A 01.", text: "\u0422\u0435\u043A\u0441\u0442 \u043E\u0431\u0449\u0435\u0439 \u043A\u043E\u043C\u043F\u0435\u0442\u0435\u043D\u0446\u0438\u0438" }],
                  dpk: []
                }
              ]
            }
          ]
        }
      ]
    }
  ];
}

// src/core/competencies.ts
var SETS = {
  "09.02.06|\u041F\u041C.01": { pk: PK_PM01, ok: OK_ALL }
};
var CUSTOM_SETS = {};
function competenceKey(specialtyCode, pmCode) {
  const spec = String(specialtyCode || "").trim();
  let pm = String(pmCode || "").trim().toUpperCase().replace(/\s+/g, " ").replace(/^ПМ\.?/, "\u041F\u041C.");
  pm = pm.replace(/^ПМ\.(\d)$/, "\u041F\u041C.0$1");
  return `${spec}|${pm}`;
}
function cleanDefs2(list) {
  if (!Array.isArray(list)) return [];
  return list.map((x3) => ({
    code: String(x3?.code || "").trim(),
    label: String(x3?.label || x3?.code || "").trim(),
    text: String(x3?.text || "").trim()
  })).filter((x3) => x3.code && x3.text);
}
function setCustomCompetenceSets(sets) {
  const next = {};
  if (Array.isArray(sets)) {
    for (const s of sets) {
      const spec = String(s?.specialtyCode || "").trim();
      const pm = String(s?.pmCode || "").trim();
      if (!spec && !pm) continue;
      const pk = cleanDefs2(s?.pk);
      const ok = cleanDefs2(s?.ok);
      if (!pk.length && !ok.length) continue;
      next[competenceKey(spec, pm)] = { pk, ok };
    }
  }
  CUSTOM_SETS = next;
}
function normalizeCompetenceSets(sets) {
  const out = [];
  if (!Array.isArray(sets)) return out;
  for (const s of sets) {
    const specialtyCode = String(s?.specialtyCode || "").trim();
    const pmCode = String(s?.pmCode || "").trim();
    const pk = cleanDefs2(s?.pk);
    const ok = cleanDefs2(s?.ok);
    if (!specialtyCode && !pmCode || !pk.length && !ok.length) continue;
    out.push({ specialtyCode, pmCode, title: s?.title ? String(s.title) : void 0, pk, ok });
  }
  return out;
}
function builtinCompetenceSets() {
  return [{ specialtyCode: "09.02.06", pmCode: "\u041F\u041C.01", title: "\u0421\u0435\u0442\u0435\u0432\u043E\u0435 \u0438 \u0441\u0438\u0441\u0442\u0435\u043C\u043D\u043E\u0435 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435", pk: PK_PM01, ok: OK_ALL }];
}
function allCompetenceSets() {
  const map = /* @__PURE__ */ new Map();
  for (const s of builtinCompetenceSets()) map.set(competenceKey(s.specialtyCode, s.pmCode), s);
  for (const [k, v] of Object.entries(CUSTOM_SETS)) {
    const [spec, pm] = k.split("|");
    map.set(k, { specialtyCode: spec, pmCode: pm, pk: v.pk, ok: v.ok });
  }
  return [...map.values()];
}
function withDpk(practice2) {
  const seen = /* @__PURE__ */ new Set();
  const pk = [];
  for (const c of [...practice2.pk || [], ...practice2.dpk || []]) {
    const code = String(c.code || "").trim().toLowerCase();
    if (!code || seen.has(code)) continue;
    seen.add(code);
    pk.push(c);
  }
  return { pk, ok: practice2.ok || [], dpk: practice2.dpk || [] };
}
function getCompetenceSet(specialtyCode, pmCode, admissionYear, practiceName, practiceKind) {
  const key = competenceKey(specialtyCode, pmCode);
  const year = admissionYear == null ? null : Number(admissionYear);
  if (year != null && Number.isFinite(year)) {
    const mod2 = findProgramModule(specialtyCode, year, pmCode);
    if (mod2) {
      let practice2 = findPracticeForModule(mod2, practiceName, practiceKind);
      if (!practice2 && !practiceName && !practiceKind) practice2 = mod2.practices[0] || null;
      if (practice2) {
        const set = withDpk(practice2);
        return { ...set, key: `${key}|${year}|${practice2.name}` };
      }
    }
    const exact2 = CUSTOM_SETS[key];
    if (exact2) return { pk: exact2.pk, ok: exact2.ok, dpk: [], key };
    return { pk: [], ok: [], dpk: [], key: `${key}|${year}` };
  }
  const anyProgram = findProgramModuleAnyYear(specialtyCode, pmCode);
  if (anyProgram) {
    let practice2 = findPracticeForModule(anyProgram, practiceName, practiceKind);
    if (!practice2 && !practiceName && !practiceKind) practice2 = anyProgram.practices[0] || null;
    if (practice2) {
      const set = withDpk(practice2);
      return { ...set, key: `${key}|${practice2.name}` };
    }
  }
  const exact = CUSTOM_SETS[key] || SETS[key];
  if (exact) return { pk: exact.pk, ok: exact.ok, dpk: [], key };
  return { pk: [], ok: OK_ALL, dpk: [], key };
}
var COMPETENCE_INDEX = [...PK_PM01, ...OK_ALL];

// src/core/fio.ts
var MALE_NAME_EXCEPTIONS = {
  "\u043F\u0430\u0432\u0435\u043B": "\u041F\u0430\u0432\u043B\u0430",
  "\u043B\u0435\u0432": "\u041B\u044C\u0432\u0430",
  "\u043F\u0451\u0442\u0440": "\u041F\u0435\u0442\u0440\u0430",
  "\u043F\u0435\u0442\u0440": "\u041F\u0435\u0442\u0440\u0430"
};
var MALE_NAMES_ENDING_IN_A = ["\u043D\u0438\u043A\u0438\u0442\u0430", "\u0438\u043B\u044C\u044F", "\u0434\u0430\u043D\u0438\u043B\u0430", "\u0434\u0430\u043D\u0438\u043B\u043E", "\u043A\u0443\u0437\u044C\u043C\u0430", "\u0444\u043E\u043C\u0430", "\u0441\u0430\u0432\u0432\u0430", "\u043B\u0443\u043A\u0430", "\u0430\u043A\u0438\u043C", "\u043C\u0438\u043A\u0438\u0442\u0430", "\u0433\u0430\u0432\u0440\u0438\u043B\u0430"];
function cleanFio(raw) {
  let s = (raw || "").replace(/\u00a0/g, " ").trim();
  s = s.replace(/^\s*\d+\s*[.):]\s*/, "");
  s = s.replace(/[:;]\s*$/, "").trim();
  s = s.replace(/[._]+\s*$/g, "").trim();
  s = s.replace(/\s+/g, " ");
  s = s.replace(/([А-ЯЁA-Z])\.(?=[А-ЯЁA-Z]\.)/g, "$1. ");
  return s;
}
function splitFio(raw) {
  const fio = cleanFio(raw);
  const tokens = fio.split(" ").filter(Boolean);
  if (tokens.length === 0) return { surname: "", name: "", patronymic: "" };
  if (tokens.length === 1) return { surname: tokens[0], name: "", patronymic: "" };
  return {
    surname: tokens[0],
    name: tokens[1],
    patronymic: tokens.slice(2).join(" ")
  };
}
function genderOf(raw) {
  const { name, patronymic } = splitFio(raw);
  const p = patronymic.toLowerCase();
  if (p.endsWith("\u0438\u0447")) return "m";
  if (p.endsWith("\u043D\u0430")) return "f";
  const n = name.toLowerCase();
  if (!n) return "m";
  if (MALE_NAMES_ENDING_IN_A.includes(n)) return "m";
  if (/[ая]$/.test(n)) return "f";
  return "m";
}
function declineSurname(surname, gender) {
  const s = surname.trim();
  if (!s) return s;
  const l = s.toLowerCase();
  if (/(ых|их)$/.test(l)) return s;
  if (/(аго|яго|ово|ево|ёво|ко|енко|о|е|ё|у|ю|э|и)$/.test(l)) return s;
  if (gender === "f") {
    if (/(ова|ева|ёва|ина|ына)$/.test(l)) return s.slice(0, -1) + "\u043E\u0439";
    if (/ая$/.test(l)) return s.slice(0, -2) + "\u043E\u0439";
    if (/яя$/.test(l)) return s.slice(0, -2) + "\u0435\u0439";
    if (/а$/.test(l)) return s.slice(0, -1) + "\u044B";
    if (/я$/.test(l)) return s.slice(0, -1) + "\u0438";
    return s;
  }
  if (/ий$/.test(l)) return s.slice(0, -2) + "\u0438\u044F";
  if (/ой$/.test(l)) return s.slice(0, -2) + "\u043E\u0433\u043E";
  if (/ый$/.test(l)) return s.slice(0, -2) + "\u043E\u0433\u043E";
  if (/й$/.test(l)) return s.slice(0, -1) + "\u044F";
  if (/ь$/.test(l)) return s.slice(0, -1) + "\u044F";
  if (/а$/.test(l)) return s.slice(0, -1) + "\u044B";
  if (/я$/.test(l)) return s.slice(0, -1) + "\u0438";
  return s + "\u0430";
}
function declineName(name, gender) {
  const s = name.trim();
  if (!s) return s;
  const l = s.toLowerCase();
  if (/\.$/.test(s) || /^[А-ЯЁA-Z]\.?$/.test(s)) return s;
  if (gender === "m") {
    if (MALE_NAME_EXCEPTIONS[l]) return MALE_NAME_EXCEPTIONS[l];
    if (/ий$/.test(l)) return s.slice(0, -2) + "\u0438\u044F";
    if (/ей$/.test(l)) return s.slice(0, -2) + "\u0435\u044F";
    if (/ай$/.test(l)) return s.slice(0, -2) + "\u0430\u044F";
    if (/ой$/.test(l)) return s.slice(0, -2) + "\u043E\u044F";
    if (/й$/.test(l)) return s.slice(0, -1) + "\u044F";
    if (/ь$/.test(l)) return s.slice(0, -1) + "\u044F";
    if (/а$/.test(l)) return s.slice(0, -1) + "\u044B";
    if (/я$/.test(l)) return s.slice(0, -1) + "\u0438";
    return s + "\u0430";
  }
  if (/ия$/.test(l)) return s.slice(0, -1) + "\u0438";
  if (/я$/.test(l)) return s.slice(0, -1) + "\u0438";
  if (/а$/.test(l)) return s.slice(0, -1) + "\u044B";
  if (/ь$/.test(l)) return s.slice(0, -1) + "\u0438";
  return s;
}
function declinePatronymic(patronymic, gender) {
  const s = patronymic.trim();
  if (!s) return s;
  if (gender === "m") return s.endsWith("\u0430") ? s : s + "\u0430";
  if (/а$/.test(s)) return s.slice(0, -1) + "\u044B";
  if (/я$/.test(s)) return s.slice(0, -1) + "\u0438";
  return s;
}
function declineFioGenitive(fio) {
  const { surname, name, patronymic } = splitFio(fio);
  if (!surname) return "";
  const g = genderOf(fio);
  return [declineSurname(surname, g), declineName(name, g), declinePatronymic(patronymic, g)].filter(Boolean).join(" ");
}
function fioFileStem(fio) {
  const { surname, name, patronymic } = splitFio(fio);
  const parts = [surname];
  if (name) parts.push(name[0].toUpperCase());
  if (patronymic) parts.push(patronymic[0].toUpperCase());
  const stem = parts.join("_").replace(/[\\/:*?"<>|]/g, "").replace(/\s+/g, "_").replace(/_+/g, "_").replace(/_$/, "");
  return stem || "\u0411\u0435\u0437_\u0424\u0418\u041E";
}
function shortFio(fio) {
  const { surname, name, patronymic } = splitFio(fio);
  if (!surname) return "\u0411\u0435\u0437 \u0424\u0418\u041E";
  const parts = [surname];
  if (name) parts.push(name[0].toUpperCase() + ".");
  if (patronymic) parts.push(patronymic[0].toUpperCase() + ".");
  return parts.join(" ");
}
function looksLikeFio(line) {
  const clean = cleanFio(line);
  if (!clean) return false;
  if (!/[А-Яа-яЁёA-Za-z]/.test(clean)) return false;
  return clean.split(" ").length >= 2;
}

// src/core/dates.ts
var MONTHS_GEN = [
  "\u044F\u043D\u0432\u0430\u0440\u044F",
  "\u0444\u0435\u0432\u0440\u0430\u043B\u044F",
  "\u043C\u0430\u0440\u0442\u0430",
  "\u0430\u043F\u0440\u0435\u043B\u044F",
  "\u043C\u0430\u044F",
  "\u0438\u044E\u043D\u044F",
  "\u0438\u044E\u043B\u044F",
  "\u0430\u0432\u0433\u0443\u0441\u0442\u0430",
  "\u0441\u0435\u043D\u0442\u044F\u0431\u0440\u044F",
  "\u043E\u043A\u0442\u044F\u0431\u0440\u044F",
  "\u043D\u043E\u044F\u0431\u0440\u044F",
  "\u0434\u0435\u043A\u0430\u0431\u0440\u044F"
];
var MONTHS_NOM = [
  "\u042F\u043D\u0432\u0430\u0440\u044C",
  "\u0424\u0435\u0432\u0440\u0430\u043B\u044C",
  "\u041C\u0430\u0440\u0442",
  "\u0410\u043F\u0440\u0435\u043B\u044C",
  "\u041C\u0430\u0439",
  "\u0418\u044E\u043D\u044C",
  "\u0418\u044E\u043B\u044C",
  "\u0410\u0432\u0433\u0443\u0441\u0442",
  "\u0421\u0435\u043D\u0442\u044F\u0431\u0440\u044C",
  "\u041E\u043A\u0442\u044F\u0431\u0440\u044C",
  "\u041D\u043E\u044F\u0431\u0440\u044C",
  "\u0414\u0435\u043A\u0430\u0431\u0440\u044C"
];
var pad2 = (n) => String(n).padStart(2, "0");
function parseIso(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec((iso || "").trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  const dt = new Date(Date.UTC(y, mo - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
  return { y, m: mo, d };
}
function toIso(dt) {
  return `${dt.getUTCFullYear()}-${pad2(dt.getUTCMonth() + 1)}-${pad2(dt.getUTCDate())}`;
}
function isoFromYmd({ y, m, d }) {
  return `${y}-${pad2(m)}-${pad2(d)}`;
}
function isoDate(y, m, d) {
  return `${y}-${pad2(m)}-${pad2(d)}`;
}
function addDays(iso, days) {
  const p = parseIso(iso);
  if (!p) return "";
  const dt = new Date(Date.UTC(p.y, p.m - 1, p.d + days));
  return toIso(dt);
}
function compareIso(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}
function fmtDot(iso) {
  const p = parseIso(iso);
  return p ? `${pad2(p.d)}.${pad2(p.m)}.${p.y}` : "";
}
function fmtRange(from, to) {
  const a = fmtDot(from);
  const b = fmtDot(to);
  if (a && b && a !== b) return `${a} \u2013 ${b}`;
  return a || b || "";
}
function fmtLong(iso) {
  const p = parseIso(iso);
  if (!p) return "";
  return `\xAB${pad2(p.d)}\xBB ${MONTHS_GEN[p.m - 1]} ${p.y} \u0433.`;
}
function periodDot(from, to) {
  if (!fmtDot(from) && !fmtDot(to)) return "";
  return `\u0441 ${fmtDot(from) || "\u2014"} \u0433. \u043F\u043E ${fmtDot(to) || "\u2014"} \u0433.`;
}
function periodLong(from, to) {
  if (!fmtLong(from) && !fmtLong(to)) return "";
  return `\u0441 ${fmtLong(from) || "\u2014"} \u043F\u043E ${fmtLong(to) || "\u2014"}`;
}
function monthLabel(year, month) {
  return `${MONTHS_GEN[month - 1]} ${year} \u0433.`;
}
function monthTitle(year, month) {
  return `${MONTHS_NOM[month - 1]} ${year} \u0433.`;
}
function yearOf(iso) {
  const p = parseIso(iso);
  return p ? String(p.y) : "";
}
var HOLIDAYS_MM_DD = /* @__PURE__ */ new Set([
  "01-01",
  "01-02",
  "01-03",
  "01-04",
  "01-05",
  "01-06",
  "01-07",
  "01-08",
  "02-23",
  "03-08",
  "05-01",
  "05-09",
  "06-12",
  "11-04"
]);
function isWorkday(iso) {
  const p = parseIso(iso);
  if (!p) return false;
  const dt = new Date(Date.UTC(p.y, p.m - 1, p.d));
  const dow = dt.getUTCDay();
  if (dow === 0 || dow === 6) return false;
  return !HOLIDAYS_MM_DD.has(`${pad2(p.m)}-${pad2(p.d)}`);
}
function listWorkdays(from, to) {
  const a = parseIso(from);
  const b = parseIso(to);
  if (!a || !b) return [];
  let cur = Date.UTC(a.y, a.m - 1, a.d);
  const end = Date.UTC(b.y, b.m - 1, b.d);
  if (cur > end) return [];
  const out = [];
  let guard = 0;
  while (cur <= end && guard < 5e3) {
    const iso = toIso(new Date(cur));
    if (isWorkday(iso)) out.push(iso);
    cur += 864e5;
    guard++;
  }
  return out;
}
function countWorkdays(from, to) {
  return listWorkdays(from, to).length;
}
function workdaysInMonth(from, to, year, month) {
  const first = isoDate(year, month, 1);
  const lastDate = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const last = isoDate(year, month, lastDate);
  const a = compareIso(from, first) > 0 ? from : first;
  const b = compareIso(to, last) < 0 ? to : last;
  return listWorkdays(a, b);
}
function monthsBetween(from, to) {
  const a = parseIso(from);
  const b = parseIso(to);
  if (!a || !b || compareIso(from, to) > 0) return [];
  const out = [];
  let y = a.y;
  let m = a.m;
  let guard = 0;
  while ((y < b.y || y === b.y && m <= b.m) && guard < 48) {
    out.push({ year: y, month: m });
    m++;
    if (m > 12) {
      m = 1;
      y++;
    }
    guard++;
  }
  return out;
}
function assignmentKindPhrase(kind) {
  const options = [
    { text: "\u0443\u0447\u0435\u0431\u043D\u0443\u044E", selected: kind === "\u0443\u0447\u0435\u0431\u043D\u0430\u044F" },
    { text: "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0443\u044E", selected: kind === "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F" },
    { text: "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0443\u044E \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0443 (\u043F\u0440\u0435\u0434\u0434\u0438\u043F\u043B\u043E\u043C\u043D\u0443\u044E)", selected: kind === "\u043F\u0440\u0435\u0434\u0434\u0438\u043F\u043B\u043E\u043C\u043D\u0430\u044F" }
  ];
  return { before: "\u041D\u0430 ", options, after: "" };
}
function diaryKindPhrase(kind) {
  const options = [
    { text: "\u0443\u0447\u0435\u0431\u043D\u0430\u044F", selected: kind === "\u0443\u0447\u0435\u0431\u043D\u0430\u044F" },
    { text: "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430", selected: kind === "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F" },
    { text: "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430 (\u043F\u0440\u0435\u0434\u0434\u0438\u043F\u043B\u043E\u043C\u043D\u0430\u044F)", selected: kind === "\u043F\u0440\u0435\u0434\u0434\u0438\u043F\u043B\u043E\u043C\u043D\u0430\u044F" }
  ];
  return { before: "\u0412\u0438\u0434 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438: ", options, after: "" };
}
function kindAccusative(kind) {
  if (kind === "\u0443\u0447\u0435\u0431\u043D\u0430\u044F") return "\u0443\u0447\u0435\u0431\u043D\u0443\u044E";
  if (kind === "\u043F\u0440\u0435\u0434\u0434\u0438\u043F\u043B\u043E\u043C\u043D\u0430\u044F") return "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0443\u044E";
  return "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0443\u044E";
}
function kindGenitive(kind) {
  if (kind === "\u0443\u0447\u0435\u0431\u043D\u0430\u044F") return "\u0443\u0447\u0435\u0431\u043D\u043E\u0439";
  return "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0439";
}
function kindForTitle(kind) {
  if (kind === "\u0443\u0447\u0435\u0431\u043D\u0430\u044F") return "\u0423\u0427\u0415\u0411\u041D\u041E\u0419 \u041F\u0420\u0410\u041A\u0422\u0418\u041A\u0415";
  if (kind === "\u043F\u0440\u0435\u0434\u0434\u0438\u043F\u043B\u043E\u043C\u043D\u0430\u044F") return "\u041F\u0420\u0415\u0414\u0414\u0418\u041F\u041B\u041E\u041C\u041D\u041E\u0419 \u041F\u0420\u0410\u041A\u0422\u0418\u041A\u0415";
  return "\u041F\u0420\u041E\u0418\u0417\u0412\u041E\u0414\u0421\u0422\u0412\u0415\u041D\u041D\u041E\u0419 \u041F\u0420\u0410\u041A\u0422\u0418\u041A\u0415";
}
function tabyelKind(kind) {
  return kind === "\u0443\u0447\u0435\u0431\u043D\u0430\u044F" ? "\u0443\u0447\u0435\u0431\u043D\u043E\u0439 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438" : "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0439 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438";
}
function todayIso() {
  const d = /* @__PURE__ */ new Date();
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}
function isWeekend(iso) {
  const p = parseIso(iso);
  if (!p) return false;
  const dow = new Date(Date.UTC(p.y, p.m - 1, p.d)).getUTCDay();
  return dow === 0 || dow === 6;
}
function isHoliday(iso) {
  const p = parseIso(iso);
  return !!p && HOLIDAYS_MM_DD.has(`${pad2(p.m)}-${pad2(p.d)}`);
}
var WD_SHORT = ["\u0432\u0441", "\u043F\u043D", "\u0432\u0442", "\u0441\u0440", "\u0447\u0442", "\u043F\u0442", "\u0441\u0431"];
var WD_LONG = ["\u0432\u043E\u0441\u043A\u0440\u0435\u0441\u0435\u043D\u044C\u0435", "\u043F\u043E\u043D\u0435\u0434\u0435\u043B\u044C\u043D\u0438\u043A", "\u0432\u0442\u043E\u0440\u043D\u0438\u043A", "\u0441\u0440\u0435\u0434\u0430", "\u0447\u0435\u0442\u0432\u0435\u0440\u0433", "\u043F\u044F\u0442\u043D\u0438\u0446\u0430", "\u0441\u0443\u0431\u0431\u043E\u0442\u0430"];
function weekdayShort(iso) {
  const p = parseIso(iso);
  return p ? WD_SHORT[new Date(Date.UTC(p.y, p.m - 1, p.d)).getUTCDay()] : "";
}
function weekdayLong(iso) {
  const p = parseIso(iso);
  return p ? WD_LONG[new Date(Date.UTC(p.y, p.m - 1, p.d)).getUTCDay()] : "";
}

// src/core/roster.ts
function parseRoster(text) {
  const rows = [];
  const seen = /* @__PURE__ */ new Set();
  const lines = (text || "").replace(/\r\n?/g, "\n").split("\n");
  for (const rawLine of lines) {
    const line = rawLine.replace(/\u00a0/g, " ").trim();
    if (!line) continue;
    let parts;
    if (line.includes("	")) parts = line.split("	");
    else if (line.includes(";")) parts = line.split(";");
    else if (line.includes("|")) parts = line.split("|");
    else parts = [line];
    parts = parts.map((p) => p.trim());
    const fio = cleanFio(parts[0] || "");
    if (!fio) continue;
    const low = fio.toLowerCase();
    if (/^(фио|ф\.?\s*и\.?\s*о\.?|обучающийся|студент|№|n)$/i.test(low)) continue;
    if (!looksLikeFio(fio)) continue;
    if (seen.has(low)) continue;
    seen.add(low);
    const row2 = { fio };
    const org = {};
    if (parts[1]) org.name = parts[1];
    if (parts[2]) org.address = parts[2];
    if (parts[3]) org.supervisor = parts[3];
    if (parts[4]) org.position = parts[4];
    if (Object.keys(org).length) row2.organization = org;
    rows.push(row2);
  }
  return rows;
}
function parseCsvLoose(text) {
  const rows = [];
  let row2 = [];
  let cell = "";
  let inQuotes = false;
  const src = (text || "").replace(/^\uFEFF/, "");
  for (let i3 = 0; i3 < src.length; i3++) {
    const ch = src[i3];
    if (inQuotes) {
      if (ch === '"') {
        if (src[i3 + 1] === '"') {
          cell += '"';
          i3++;
        } else inQuotes = false;
      } else cell += ch;
    } else if (ch === '"') inQuotes = true;
    else if (ch === "," || ch === ";") {
      row2.push(cell.trim());
      cell = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && src[i3 + 1] === "\n") i3++;
      row2.push(cell.trim());
      cell = "";
      if (row2.some((c) => c !== "")) rows.push(row2);
      row2 = [];
    } else cell += ch;
  }
  row2.push(cell.trim());
  if (row2.some((c) => c !== "")) rows.push(row2);
  return rows;
}

// src/core/plan.ts
function allocateDays(weights, totalDays) {
  const n = weights.length;
  if (!n) return [];
  if (totalDays <= 0) return weights.map(() => 0);
  if (totalDays < n) return weights.map((_, i3) => i3 < totalDays ? 1 : 0);
  const clean = weights.map((w) => Number.isFinite(w) && w > 0 ? Math.round(w) : 1);
  const sum = clean.reduce((a, b) => a + b, 0);
  if (sum === totalDays) return clean.map((w) => Math.max(1, w));
  const remaining = totalDays - n;
  const raw = clean.map((w) => remaining * w / sum);
  const base = raw.map((x3) => Math.floor(x3));
  const result = base.map((b) => b + 1);
  let left = remaining - base.reduce((a, b) => a + b, 0);
  const order = raw.map((x3, i3) => ({ i: i3, frac: x3 - Math.floor(x3) })).sort((a, b) => b.frac - a.frac || a.i - b.i);
  let k = 0;
  while (left > 0 && order.length) {
    result[order[k % order.length].i] += 1;
    k++;
    left--;
  }
  return result;
}
function distributeSchedule(items, from, to) {
  const workdays = listWorkdays(from, to);
  if (!workdays.length) return items.map((it) => ({ ...it, start: "", end: "" }));
  const activeIdx = items.map((it, i3) => it.work.trim() ? i3 : -1).filter((i3) => i3 >= 0);
  if (!activeIdx.length) return items;
  const counts = allocateDays(activeIdx.map((i3) => items[i3].days > 0 ? items[i3].days : 1), workdays.length);
  const out = items.map((it) => ({ ...it, start: "", end: "" }));
  let pos = 0;
  activeIdx.forEach((idx, k) => {
    const cnt = counts[k];
    if (cnt <= 0) {
      const last = workdays[workdays.length - 1];
      out[idx] = { ...out[idx], start: last, end: last, days: 1 };
      return;
    }
    const start = workdays[Math.min(pos, workdays.length - 1)];
    const end = workdays[Math.min(pos + cnt - 1, workdays.length - 1)];
    pos += cnt;
    out[idx] = { ...out[idx], start, end, days: cnt };
  });
  return out;
}
function diaryFromSchedule(schedule, current = []) {
  return schedule.filter((s) => s.work.trim() || s.start || s.end).map((s, i3) => ({
    id: current[i3]?.id || uid("d"),
    work: s.work,
    start: s.start,
    end: s.end,
    grade: current[i3]?.grade || ""
  }));
}
function emptyScheduleItem() {
  return { id: uid("s"), work: "", start: "", end: "", days: 1 };
}
function emptyDiaryItem() {
  return { id: uid("d"), work: "", start: "", end: "", grade: "" };
}

// src/core/defaults.ts
function cloneSchedule(items, freshIds = true) {
  return (items || []).map((s) => ({
    id: freshIds ? uid("s") : s.id || uid("s"),
    work: s.work || "",
    start: s.start || "",
    end: s.end || "",
    days: Number.isFinite(Number(s.days)) && Number(s.days) > 0 ? Number(s.days) : 1
  }));
}
function normalizeGradeLabel(value) {
  return String(value ?? "").replace(/\(отл\)/g, "(\u043E\u0442\u043B.)").replace(/\(хор\)/g, "(\u0445\u043E\u0440.)").replace(/\(удовл\)/g, "(\u0443\u0434\u043E\u0432\u043B.)").replace(/\(неуд\)/g, "(\u043D\u0435\u0443\u0434.)");
}
function cloneDiary(items, freshIds = true) {
  return (items || []).map((d) => ({
    id: freshIds ? uid("d") : d.id || uid("d"),
    work: d.work || "",
    start: d.start || "",
    end: d.end || "",
    grade: normalizeGradeLabel(d.grade || "")
  }));
}
function normalizeTabyelMarks(raw) {
  const out = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [iso, val] of Object.entries(raw)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) continue;
    let s = String(val ?? "").trim().toUpperCase();
    if (!s) {
      out[iso] = "";
      continue;
    }
    if (s === "\u0425") s = "X";
    if (s === "H") s = "\u041D";
    if (s === "BL") s = "\u0411\u041B";
    if (TAYBEL_MARKS.includes(s)) out[iso] = s;
  }
  return out;
}
function cloneOrganization(org) {
  return {
    name: org?.name || "",
    address: org?.address || "",
    supervisor: org?.supervisor || "",
    position: org?.position ?? "\u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430\u043D\u0442"
  };
}
function defaultSchedule(kind = "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F") {
  const ending = `\u043F\u043E \u0438\u0442\u043E\u0433\u0430\u043C ${kindGenitive(kind)} \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438.`;
  return [
    { id: uid("s"), work: "\u041F\u0440\u043E\u0439\u0442\u0438 \u0438\u043D\u0441\u0442\u0440\u0443\u043A\u0442\u0430\u0436 \u043F\u043E \u043E\u0445\u0440\u0430\u043D\u0435 \u0442\u0440\u0443\u0434\u0430 \u0438 \u0442\u0435\u0445\u043D\u0438\u043A\u0435 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438. \u041E\u0437\u043D\u0430\u043A\u043E\u043C\u0438\u0442\u044C\u0441\u044F \u0441 \u0442\u0435\u0445\u043D\u0438\u0447\u0435\u0441\u043A\u0438\u043C \u0437\u0430\u0434\u0430\u043D\u0438\u0435\u043C.", start: "", end: "", days: 1 },
    { id: uid("s"), work: "\u0412\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u0437\u0430\u0434\u0430\u043D\u0438\u044F \u0438 \u0438\u0437\u0443\u0447\u0438\u0442\u044C \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u043C\u043E\u0434\u0443\u043B\u0435\u0439 1\u20132.", start: "", end: "", days: 3 },
    { id: uid("s"), work: "\u0412\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u0437\u0430\u0434\u0430\u043D\u0438\u044F \u0438 \u0438\u0437\u0443\u0447\u0438\u0442\u044C \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u043C\u043E\u0434\u0443\u043B\u0435\u0439 2\u20133.", start: "", end: "", days: 5 },
    { id: uid("s"), work: "\u0412\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u0437\u0430\u0434\u0430\u043D\u0438\u044F \u0438 \u0438\u0437\u0443\u0447\u0438\u0442\u044C \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u043C\u043E\u0434\u0443\u043B\u0435\u0439 3\u20134.", start: "", end: "", days: 5 },
    { id: uid("s"), work: "\u0412\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u0437\u0430\u0434\u0430\u043D\u0438\u044F \u043C\u043E\u0434\u0443\u043B\u044F 5, \u0432\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u0438\u0442\u043E\u0433\u043E\u0432\u043E\u0435 \u0442\u0435\u0441\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435.", start: "", end: "", days: 5 },
    { id: uid("s"), work: `\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u0438\u0442\u044C \u0438 \u0441\u0434\u0430\u0442\u044C \u043F\u0430\u043A\u0435\u0442 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432 ${ending}`, start: "", end: "", days: 1 }
  ];
}
function defaultTemplate(kind = "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F") {
  return {
    topic: "",
    summary: "",
    schedule: defaultSchedule(kind),
    diary: [],
    special: ""
  };
}
function createFlow(role = "student") {
  return {
    id: uid("flow"),
    title: "\u041F\u0440\u0430\u043A\u0442\u0438\u043A\u0430",
    kind: "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F",
    specialtyCode: "09.02.06",
    specialtyName: "\u0421\u0435\u0442\u0435\u0432\u043E\u0435 \u0438 \u0441\u0438\u0441\u0442\u0435\u043C\u043D\u043E\u0435 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435",
    admissionYear: 2025,
    pmCode: "\u041F\u041C.01",
    pmName: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0441\u0435\u0442\u0435\u0432\u043E\u0439 \u0438\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u044B",
    group: "",
    course: "2",
    periodFrom: "",
    periodTo: "",
    hours: 144,
    collegeSupervisor: "",
    organization: cloneOrganization(),
    template: defaultTemplate("\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F"),
    updatedAt: Date.now()
  };
}
function createStudent(flow, fio = "") {
  return {
    id: uid("st"),
    fio,
    organization: cloneOrganization(flow.organization),
    topic: flow.template.topic || "",
    summary: flow.template.summary || "",
    schedule: cloneSchedule(flow.template.schedule),
    diary: cloneDiary(flow.template.diary),
    briefingDate: flow.periodFrom || "",
    pkGrades: {},
    okGrades: {},
    characteristic: emptyCharacteristic(),
    updatedAt: Date.now()
  };
}
function createProject(role = "student") {
  const flow = createFlow(role);
  const student = createStudent(flow);
  const now = Date.now();
  return {
    version: 1,
    app: "formulyar",
    role,
    flow,
    students: [student],
    activeStudentId: student.id,
    savedAt: now,
    pinned: false,
    createdAt: now,
    updatedAt: now
  };
}
function applyTemplateToStudent(flow, student) {
  return {
    ...student,
    topic: flow.template.topic,
    summary: flow.template.summary,
    schedule: cloneSchedule(flow.template.schedule),
    diary: flow.template.diary.length ? cloneDiary(flow.template.diary) : student.diary,
    characteristic: { ...student.characteristic, special: flow.template.special },
    updatedAt: Date.now()
  };
}
function str(v, fallback = "") {
  return typeof v === "string" ? v : v == null ? fallback : String(v);
}
function num(v, fallback) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}
function normalizeStudent(raw, flow) {
  const base = createStudent(flow);
  const s = {
    id: str(raw?.id) || base.id,
    fio: str(raw?.fio),
    organization: cloneOrganization(raw?.organization || flow.organization),
    topic: str(raw?.topic),
    summary: str(raw?.summary),
    schedule: Array.isArray(raw?.schedule) ? cloneSchedule(raw.schedule, false) : base.schedule,
    diary: Array.isArray(raw?.diary) ? cloneDiary(raw.diary, false) : base.diary,
    briefingDate: str(raw?.briefingDate),
    pkGrades: raw?.pkGrades && typeof raw.pkGrades === "object" ? { ...raw.pkGrades } : {},
    okGrades: raw?.okGrades && typeof raw.okGrades === "object" ? { ...raw.okGrades } : {},
    characteristic: { ...emptyCharacteristic(), ...raw?.characteristic || {} },
    tabyelMarks: normalizeTabyelMarks(raw?.tabyelMarks),
    updatedAt: num(raw?.updatedAt, Date.now())
  };
  s.characteristic.grade = normalizeGradeLabel(s.characteristic.grade);
  if (s.characteristic.attendDays != null) {
    const n = Number(s.characteristic.attendDays);
    s.characteristic.attendDays = Number.isFinite(n) ? n : null;
  }
  if (s.schedule.length === 0) s.schedule = base.schedule;
  return s;
}
function normalizeProject(raw) {
  if (!raw || typeof raw !== "object" || !raw.flow || !Array.isArray(raw.students)) {
    throw new Error("\u042D\u0442\u043E \u043D\u0435 \u0444\u0430\u0439\u043B \u043F\u0440\u043E\u0435\u043A\u0442\u0430 formulyar");
  }
  const baseFlow = createFlow("student");
  const f = raw.flow || {};
  const kind = ["\u0443\u0447\u0435\u0431\u043D\u0430\u044F", "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F", "\u043F\u0440\u0435\u0434\u0434\u0438\u043F\u043B\u043E\u043C\u043D\u0430\u044F"].includes(f.kind) ? f.kind : "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F";
  const flow = {
    ...baseFlow,
    id: str(f.id) || baseFlow.id,
    title: str(f.title, "\u041F\u0440\u0430\u043A\u0442\u0438\u043A\u0430"),
    kind,
    specialtyCode: str(f.specialtyCode, baseFlow.specialtyCode),
    specialtyName: str(f.specialtyName, baseFlow.specialtyName),
    admissionYear: (() => {
      const y = Number(f.admissionYear);
      return Number.isInteger(y) && y >= 1990 && y <= 2100 ? y : baseFlow.admissionYear;
    })(),
    practiceName: str(f.practiceName),
    pmCode: str(f.pmCode, baseFlow.pmCode),
    pmName: str(f.pmName, baseFlow.pmName),
    group: str(f.group),
    course: str(f.course, "2"),
    periodFrom: str(f.periodFrom),
    periodTo: str(f.periodTo),
    hours: num(f.hours, 144),
    collegeSupervisor: str(f.collegeSupervisor),
    organization: cloneOrganization(f.organization),
    template: {
      topic: str(f.template?.topic),
      summary: str(f.template?.summary),
      schedule: Array.isArray(f.template?.schedule) ? cloneSchedule(f.template.schedule, false) : defaultSchedule(kind),
      diary: Array.isArray(f.template?.diary) ? cloneDiary(f.template.diary, false) : [],
      special: str(f.template?.special)
    },
    updatedAt: num(f.updatedAt, Date.now())
  };
  let students = raw.students.map((s) => normalizeStudent(s, flow));
  if (!students.length) students = [createStudent(flow)];
  const activeStudentId = students.some((s) => s.id === raw.activeStudentId) ? raw.activeStudentId : students[0].id;
  return {
    version: 1,
    app: "formulyar",
    role: raw.role === "teacher" ? "teacher" : "student",
    flow,
    students,
    activeStudentId,
    savedAt: num(raw.savedAt, Date.now()),
    pinned: !!raw.pinned,
    createdAt: num(raw.createdAt, num(raw.savedAt, Date.now())),
    updatedAt: num(raw.updatedAt, num(raw.savedAt, Date.now()))
  };
}

// node_modules/fflate/esm/index.mjs
import { createRequire } from "module";
var require2 = createRequire("/");
var _a;
var Worker;
var isMarkedAsUntransferable;
try {
  _a = require2("worker_threads"), Worker = _a.Worker, isMarkedAsUntransferable = _a.isMarkedAsUntransferable;
} catch (e) {
}
var u8 = Uint8Array;
var u16 = Uint16Array;
var i32 = Int32Array;
var fleb = new u8([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  /* unused */
  0,
  0,
  /* impossible */
  0
]);
var fdeb = new u8([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  /* unused */
  0,
  0
]);
var clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
var freb = function(eb, start) {
  var b = new u16(31);
  for (var i3 = 0; i3 < 31; ++i3) {
    b[i3] = start += 1 << eb[i3 - 1];
  }
  var r = new i32(b[30]);
  for (var i3 = 1; i3 < 30; ++i3) {
    for (var j = b[i3]; j < b[i3 + 1]; ++j) {
      r[j] = j - b[i3] << 5 | i3;
    }
  }
  return { b, r };
};
var _a = freb(fleb, 2);
var fl = _a.b;
var revfl = _a.r;
fl[28] = 258, revfl[258] = 28;
var _b = freb(fdeb, 0);
var fd = _b.b;
var revfd = _b.r;
var rev = new u16(32768);
for (i = 0; i < 32768; ++i) {
  x = (i & 43690) >> 1 | (i & 21845) << 1;
  x = (x & 52428) >> 2 | (x & 13107) << 2;
  x = (x & 61680) >> 4 | (x & 3855) << 4;
  rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
}
var x;
var i;
var hMap = (function(cd, mb, r) {
  var s = cd.length;
  var i3 = 0;
  var l = new u16(mb);
  for (; i3 < s; ++i3) {
    if (cd[i3])
      ++l[cd[i3] - 1];
  }
  var le = new u16(mb);
  for (i3 = 1; i3 < mb; ++i3) {
    le[i3] = le[i3 - 1] + l[i3 - 1] << 1;
  }
  var co;
  if (r) {
    co = new u16(1 << mb);
    var rvb = 15 - mb;
    for (i3 = 0; i3 < s; ++i3) {
      if (cd[i3]) {
        var sv = i3 << 4 | cd[i3];
        var r_1 = mb - cd[i3];
        var v = le[cd[i3] - 1]++ << r_1;
        for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
          co[rev[v] >> rvb] = sv;
        }
      }
    }
  } else {
    co = new u16(s);
    for (i3 = 0; i3 < s; ++i3) {
      if (cd[i3]) {
        co[i3] = rev[le[cd[i3] - 1]++] >> 15 - cd[i3];
      }
    }
  }
  return co;
});
var flt = new u8(288);
for (i = 0; i < 144; ++i)
  flt[i] = 8;
var i;
for (i = 144; i < 256; ++i)
  flt[i] = 9;
var i;
for (i = 256; i < 280; ++i)
  flt[i] = 7;
var i;
for (i = 280; i < 288; ++i)
  flt[i] = 8;
var i;
var fdt = new u8(32);
for (i = 0; i < 32; ++i)
  fdt[i] = 5;
var i;
var flm = /* @__PURE__ */ hMap(flt, 9, 0);
var flrm = /* @__PURE__ */ hMap(flt, 9, 1);
var fdm = /* @__PURE__ */ hMap(fdt, 5, 0);
var fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
var max = function(a) {
  var m = a[0];
  for (var i3 = 1; i3 < a.length; ++i3) {
    if (a[i3] > m)
      m = a[i3];
  }
  return m;
};
var bits = function(d, p, m) {
  var o = p / 8 | 0;
  return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
};
var bits16 = function(d, p) {
  var o = p / 8 | 0;
  return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
};
var shft = function(p) {
  return (p + 7) / 8 | 0;
};
var slc = function(v, s, e) {
  if (s == null || s < 0)
    s = 0;
  if (e == null || e > v.length)
    e = v.length;
  return new u8(v.subarray(s, e));
};
var ec = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  // determined by compression function
  "no callback",
  "invalid UTF-8 data",
  "invalid extra field",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data",
  // determined by unknown compression method
  "comment too long"
];
var err = function(ind, msg, nt) {
  var e = new Error(msg || ec[ind]);
  e.code = ind;
  if (Error.captureStackTrace)
    Error.captureStackTrace(e, err);
  if (!nt)
    throw e;
  return e;
};
var inflt = function(dat, st, buf, dict) {
  var sl = dat.length, dl = dict ? dict.length : 0, tbts = sl * 8;
  var noBuf = !buf, fst = st.i;
  var resize = noBuf || fst != 2;
  var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
  if (!sl || final && !lm)
    return noBuf ? new u8(0) : buf.subarray(0, st.b || 0);
  if (noBuf)
    buf = new u8(sl * 3);
  var cbuf = function(l2) {
    var bl = buf.length;
    if (l2 > bl) {
      var nbuf = new u8(Math.max(bl * 2, l2));
      nbuf.set(buf);
      buf = nbuf;
    }
  };
  do {
    if (!lm) {
      final = bits(dat, pos, 1);
      var type = bits(dat, pos + 1, 3);
      pos += 3;
      if (!type) {
        var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
        if (t > sl) {
          if (fst)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + l);
        buf.set(dat.subarray(s, Math.min(t, s + buf.length - bt)), bt);
        st.b = bt += l, st.p = pos = t * 8, st.f = final;
        continue;
      } else if (type == 1)
        lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
      else if (type == 2) {
        var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
        var tl = hLit + bits(dat, pos + 5, 31) + 1;
        pos += 14;
        var ldt = new u8(tl);
        var clt = new u8(19);
        for (var i3 = 0; i3 < hcLen; ++i3) {
          clt[clim[i3]] = bits(dat, pos + i3 * 3, 7);
        }
        pos += hcLen * 3;
        var clb = max(clt), clbmsk = (1 << clb) - 1;
        var clm = hMap(clt, clb, 1);
        for (var i3 = 0; i3 < tl; ) {
          var r = clm[bits(dat, pos, clbmsk)];
          pos += r & 15;
          var s = r >> 4;
          if (s < 16) {
            ldt[i3++] = s;
          } else {
            var c = 0, n = 0;
            if (s == 16)
              n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i3 - 1];
            else if (s == 17)
              n = 3 + bits(dat, pos, 7), pos += 3;
            else if (s == 18)
              n = 11 + bits(dat, pos, 127), pos += 7;
            while (n--)
              ldt[i3++] = c;
          }
        }
        var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
        lbt = max(lt);
        dbt = max(dt);
        lm = hMap(lt, lbt, 1);
        dm = hMap(dt, dbt, 1);
      } else
        err(1);
      if (pos > tbts) {
        if (fst)
          err(0);
        break;
      }
    }
    if (resize)
      cbuf(bt + 131072);
    var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
    var lpos = pos;
    for (; ; lpos = pos) {
      var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
      pos += c & 15;
      if (pos > tbts) {
        if (fst)
          err(0);
        break;
      }
      if (!c)
        err(2);
      if (sym < 256)
        buf[bt++] = sym;
      else if (sym == 256) {
        lpos = pos, lm = null;
        break;
      } else {
        var add = sym - 254;
        if (sym > 264) {
          var i3 = sym - 257, b = fleb[i3];
          add = bits(dat, pos, (1 << b) - 1) + fl[i3];
          pos += b;
        }
        var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
        if (!d)
          err(3);
        pos += d & 15;
        var dt = fd[dsym];
        if (dsym > 3) {
          var b = fdeb[dsym];
          dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
        }
        if (pos > tbts) {
          if (fst)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + 131072);
        var end = bt + add;
        if (bt < dt) {
          var shift = dl - dt, dend = Math.min(dt, end);
          if (shift + bt < 0)
            err(3);
          for (; bt < dend; ++bt)
            buf[bt] = dict[shift + bt];
        }
        for (; bt < end; ++bt)
          buf[bt] = buf[bt - dt];
      }
    }
    st.l = lm, st.p = lpos, st.b = bt, st.f = final;
    if (lm)
      final = 1, st.m = lbt, st.d = dm, st.n = dbt;
  } while (!final && (resize || bt < buf.length));
  return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
};
var wbits = function(d, p, v) {
  v <<= p & 7;
  var o = p / 8 | 0;
  d[o] |= v;
  d[o + 1] |= v >> 8;
};
var wbits16 = function(d, p, v) {
  v <<= p & 7;
  var o = p / 8 | 0;
  d[o] |= v;
  d[o + 1] |= v >> 8;
  d[o + 2] |= v >> 16;
};
var hTree = function(d, mb) {
  var t = [];
  for (var i3 = 0; i3 < d.length; ++i3) {
    if (d[i3])
      t.push({ s: i3, f: d[i3] });
  }
  var s = t.length;
  var t2 = t.slice();
  if (s <= 1) {
    var c = s && t[0].s;
    var v = new u8(c + 1);
    v[c] = 1;
    return { t: v, l: 1 };
  }
  t.sort(function(a, b) {
    return a.f - b.f;
  });
  t.push({ s: -1, f: 25001 });
  var l = t[0], r = t[1], i0 = 0, i1 = 1, i22 = 2;
  t[0] = { s: -1, f: l.f + r.f, l, r };
  while (i1 != s - 1) {
    l = t[t[i0].f < t[i22].f ? i0++ : i22++];
    r = t[i0 != i1 && t[i0].f < t[i22].f ? i0++ : i22++];
    t[i1++] = { s: -1, f: l.f + r.f, l, r };
  }
  var maxSym = t2[0].s;
  for (var i3 = 1; i3 < s; ++i3) {
    if (t2[i3].s > maxSym)
      maxSym = t2[i3].s;
  }
  var tr2 = new u16(maxSym + 1);
  var mbt = ln(t[i1 - 1], tr2, 0);
  if (mbt > mb) {
    var i3 = 0, dt = 0;
    var lft = mbt - mb, cst = 1 << lft;
    t2.sort(function(a, b) {
      return tr2[b.s] - tr2[a.s] || a.f - b.f;
    });
    for (; i3 < s; ++i3) {
      var i2_1 = t2[i3].s;
      if (tr2[i2_1] > mb) {
        dt += cst - (1 << mbt - tr2[i2_1]);
        tr2[i2_1] = mb;
      } else
        break;
    }
    dt >>= lft;
    while (dt > 0) {
      var i2_2 = t2[i3].s;
      if (tr2[i2_2] < mb)
        dt -= 1 << mb - tr2[i2_2]++ - 1;
      else
        ++i3;
    }
    for (; i3 >= 0 && dt; --i3) {
      var i2_3 = t2[i3].s;
      if (tr2[i2_3] == mb) {
        --tr2[i2_3];
        ++dt;
      }
    }
    mbt = mb;
  }
  return { t: new u8(tr2), l: mbt };
};
var ln = function(n, l, d) {
  return n.s == -1 ? Math.max(ln(n.l, l, d + 1), ln(n.r, l, d + 1)) : l[n.s] = d;
};
var lc = function(c) {
  var s = c.length;
  while (s && !c[--s])
    ;
  var cl = new u16(++s);
  var cli = 0, cln = c[0], cls = 1;
  var w = function(v) {
    cl[cli++] = v;
  };
  for (var i3 = 1; i3 <= s; ++i3) {
    if (c[i3] == cln && i3 != s)
      ++cls;
    else {
      if (!cln && cls > 2) {
        for (; cls > 138; cls -= 138)
          w(32754);
        if (cls > 2) {
          w(cls > 10 ? cls - 11 << 5 | 28690 : cls - 3 << 5 | 12305);
          cls = 0;
        }
      } else if (cls > 3) {
        w(cln), --cls;
        for (; cls > 6; cls -= 6)
          w(8304);
        if (cls > 2)
          w(cls - 3 << 5 | 8208), cls = 0;
      }
      while (cls--)
        w(cln);
      cls = 1;
      cln = c[i3];
    }
  }
  return { c: cl.subarray(0, cli), n: s };
};
var clen = function(cf, cl) {
  var l = 0;
  for (var i3 = 0; i3 < cl.length; ++i3)
    l += cf[i3] * cl[i3];
  return l;
};
var wfblk = function(out, pos, dat) {
  var s = dat.length;
  var o = shft(pos + 2);
  out[o] = s;
  out[o + 1] = s >> 8;
  out[o + 2] = out[o] ^ 255;
  out[o + 3] = out[o + 1] ^ 255;
  for (var i3 = 0; i3 < s; ++i3)
    out[o + i3 + 4] = dat[i3];
  return (o + 4 + s) * 8;
};
var wblk = function(dat, out, final, syms, lf, df, eb, li, bs, bl, p) {
  wbits(out, p++, final);
  ++lf[256];
  var _a3 = hTree(lf, 15), dlt = _a3.t, mlb = _a3.l;
  var _b3 = hTree(df, 15), ddt = _b3.t, mdb = _b3.l;
  var _c = lc(dlt), lclt = _c.c, nlc = _c.n;
  var _d = lc(ddt), lcdt = _d.c, ndc = _d.n;
  var lcfreq = new u16(19);
  for (var i3 = 0; i3 < lclt.length; ++i3)
    ++lcfreq[lclt[i3] & 31];
  for (var i3 = 0; i3 < lcdt.length; ++i3)
    ++lcfreq[lcdt[i3] & 31];
  var _e = hTree(lcfreq, 7), lct = _e.t, mlcb = _e.l;
  var nlcc = 19;
  for (; nlcc > 4 && !lct[clim[nlcc - 1]]; --nlcc)
    ;
  var flen = bl + 5 << 3;
  var ftlen = clen(lf, flt) + clen(df, fdt) + eb;
  var dtlen = clen(lf, dlt) + clen(df, ddt) + eb + 14 + 3 * nlcc + clen(lcfreq, lct) + 2 * lcfreq[16] + 3 * lcfreq[17] + 7 * lcfreq[18];
  if (bs >= 0 && flen <= ftlen && flen <= dtlen)
    return wfblk(out, p, dat.subarray(bs, bs + bl));
  var lm, ll, dm, dl;
  wbits(out, p, 1 + (dtlen < ftlen)), p += 2;
  if (dtlen < ftlen) {
    lm = hMap(dlt, mlb, 0), ll = dlt, dm = hMap(ddt, mdb, 0), dl = ddt;
    var llm = hMap(lct, mlcb, 0);
    wbits(out, p, nlc - 257);
    wbits(out, p + 5, ndc - 1);
    wbits(out, p + 10, nlcc - 4);
    p += 14;
    for (var i3 = 0; i3 < nlcc; ++i3)
      wbits(out, p + 3 * i3, lct[clim[i3]]);
    p += 3 * nlcc;
    var lcts = [lclt, lcdt];
    for (var it = 0; it < 2; ++it) {
      var clct = lcts[it];
      for (var i3 = 0; i3 < clct.length; ++i3) {
        var len = clct[i3] & 31;
        wbits(out, p, llm[len]), p += lct[len];
        if (len > 15)
          wbits(out, p, clct[i3] >> 5 & 127), p += clct[i3] >> 12;
      }
    }
  } else {
    lm = flm, ll = flt, dm = fdm, dl = fdt;
  }
  for (var i3 = 0; i3 < li; ++i3) {
    var sym = syms[i3];
    if (sym > 255) {
      var len = sym >> 18 & 31;
      wbits16(out, p, lm[len + 257]), p += ll[len + 257];
      if (len > 7)
        wbits(out, p, sym >> 23 & 31), p += fleb[len];
      var dst = sym & 31;
      wbits16(out, p, dm[dst]), p += dl[dst];
      if (dst > 3)
        wbits16(out, p, sym >> 5 & 8191), p += fdeb[dst];
    } else {
      wbits16(out, p, lm[sym]), p += ll[sym];
    }
  }
  wbits16(out, p, lm[256]);
  return p + ll[256];
};
var deo = /* @__PURE__ */ new i32([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]);
var et = /* @__PURE__ */ new u8(0);
var dflt = function(dat, lvl, plvl, pre, post, st) {
  var s = st.z == null ? dat.length : st.z;
  var o = new u8(pre + s + 5 * (1 + Math.ceil(s / 7e3)) + post);
  var w = o.subarray(pre, o.length - post);
  var lst = st.l;
  var pos = (st.r || 0) & 7, wi = st.w || 0;
  if (lvl) {
    if (pos)
      w[0] = st.r >> 3;
    var opt = deo[lvl - 1];
    var n = opt >> 13, c = opt & 8191;
    var msk_1 = (1 << plvl) - 1;
    var prev = st.p || new u16(32768), head = st.h || new u16(msk_1 + 1);
    var bs1_1 = Math.ceil(plvl / 3), bs2_1 = 2 * bs1_1;
    var hsh = function(i4) {
      return (dat[i4] ^ dat[i4 + 1] << bs1_1 ^ dat[i4 + 2] << bs2_1) & msk_1;
    };
    var syms = new i32(25e3);
    var lf = new u16(288), df = new u16(32);
    var lc_1 = 0, eb = 0, i3 = st.i || 0, li = 0, bs = wi;
    for (; i3 + 2 < s; ++i3) {
      var hv = hsh(i3);
      var imod = i3 & 32767, pimod = head[hv];
      prev[imod] = pimod;
      head[hv] = imod;
      if (wi <= i3) {
        var rem = s - i3;
        if ((lc_1 > 7e3 || li > 24576) && (rem > 423 || !lst)) {
          pos = wblk(dat, w, 0, syms, lf, df, eb, li, bs, i3 - bs, pos);
          li = lc_1 = eb = 0, bs = i3;
          for (var j = 0; j < 286; ++j)
            lf[j] = 0;
          for (var j = 0; j < 30; ++j)
            df[j] = 0;
        }
        var l = 2, d = 0, ch_1 = c, dif = imod - pimod & 32767;
        if (rem > 2 && hv == hsh(i3 - dif)) {
          var maxn = Math.min(n, rem) - 1;
          var maxd = Math.min(32767, i3);
          var ml = Math.min(258, rem);
          while (dif <= maxd && --ch_1 && imod != pimod) {
            if (dat[i3 + l] == dat[i3 + l - dif]) {
              var nl = 0;
              for (; nl < ml && dat[i3 + nl] == dat[i3 + nl - dif]; ++nl)
                ;
              if (nl > l) {
                l = nl, d = dif;
                if (nl > maxn)
                  break;
                var mmd = Math.min(dif, nl - 2);
                var md = 0;
                for (var j = 0; j < mmd; ++j) {
                  var ti = i3 - dif + j & 32767;
                  var pti = prev[ti];
                  var cd = ti - pti & 32767;
                  if (cd > md)
                    md = cd, pimod = ti;
                }
              }
            }
            imod = pimod, pimod = prev[imod];
            dif += imod - pimod & 32767;
          }
        }
        if (d) {
          syms[li++] = 268435456 | revfl[l] << 18 | revfd[d];
          var lin = revfl[l] & 31, din = revfd[d] & 31;
          eb += fleb[lin] + fdeb[din];
          ++lf[257 + lin];
          ++df[din];
          wi = i3 + l;
          ++lc_1;
        } else {
          syms[li++] = dat[i3];
          ++lf[dat[i3]];
        }
      }
    }
    for (i3 = Math.max(i3, wi); i3 < s; ++i3) {
      syms[li++] = dat[i3];
      ++lf[dat[i3]];
    }
    pos = wblk(dat, w, lst, syms, lf, df, eb, li, bs, i3 - bs, pos);
    if (!lst) {
      st.r = pos & 7 | w[pos / 8 | 0] << 3;
      pos -= 7;
      st.h = head, st.p = prev, st.i = i3;
    }
  } else {
    var z = Math.max(s, wi + lst);
    for (var i3 = wi; i3 < z; i3 += 65535) {
      var e = i3 + 65535;
      if (e >= s) {
        w[pos / 8 | 0] = lst;
        e = s;
      }
      pos = wfblk(w, pos + 1, dat.subarray(i3, e));
    }
    st.i = s;
  }
  return slc(o, 0, pre + shft(pos) + post);
};
var crct = /* @__PURE__ */ (function() {
  var t = new Int32Array(256);
  for (var i3 = 0; i3 < 256; ++i3) {
    var c = i3, k = 9;
    while (--k)
      c = (c & 1 && -306674912) ^ c >>> 1;
    t[i3] = c;
  }
  return t;
})();
var crc = function() {
  var c = -1;
  return {
    p: function(d) {
      var cr = c;
      for (var i3 = 0; i3 < d.length; ++i3)
        cr = crct[cr & 255 ^ d[i3]] ^ cr >>> 8;
      c = cr;
    },
    d: function() {
      return ~c;
    }
  };
};
var dopt = function(dat, opt, pre, post, st) {
  if (!st) {
    st = { l: 1 };
    if (opt.dictionary) {
      var dict = opt.dictionary.subarray(-32768);
      var newDat = new u8(dict.length + dat.length);
      newDat.set(dict);
      newDat.set(dat, dict.length);
      dat = newDat;
      st.w = dict.length;
    }
  }
  return dflt(dat, opt.level == null ? 6 : opt.level, opt.mem == null ? st.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(dat.length))) * 1.5) : 20 : 12 + opt.mem, pre, post, st);
};
var mrg = function(a, b) {
  var o = {};
  for (var k in a)
    o[k] = a[k];
  for (var k in b)
    o[k] = b[k];
  return o;
};
var b2 = function(d, b) {
  return d[b] | d[b + 1] << 8;
};
var b4 = function(d, b) {
  return (d[b] | d[b + 1] << 8 | d[b + 2] << 16 | d[b + 3] << 24) >>> 0;
};
var b8 = function(d, b) {
  return b4(d, b) + b4(d, b + 4) * 4294967296;
};
var wbytes = function(d, b, v) {
  for (; v; ++b)
    d[b] = v, v >>>= 8;
};
var wbytes8 = function(d, b, v) {
  for (; v; ++b)
    v -= d[b] = v % 256, v /= 256;
};
function deflateSync(data, opts) {
  return dopt(data, opts || {}, 0, 0);
}
function inflateSync(data, opts) {
  return inflt(data, { i: 2 }, opts && opts.out, opts && opts.dictionary);
}
var fltn = function(d, p, t, o) {
  for (var k in d) {
    var val = d[k], n = p + k, op = o;
    if (Array.isArray(val))
      op = mrg(o, val[1]), val = val[0];
    if (ArrayBuffer.isView(val))
      t[n] = [val, op];
    else {
      t[n += "/"] = [new u8(0), op];
      fltn(val, n, t, o);
    }
  }
};
var te = typeof TextEncoder != "undefined" && /* @__PURE__ */ new TextEncoder();
var td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
var tds = 0;
try {
  td.decode(et, { stream: true });
  tds = 1;
} catch (e) {
}
var dutf8 = function(d) {
  for (var r = "", i3 = 0; ; ) {
    var c = d[i3++];
    var eb = (c > 127) + (c > 223) + (c > 239);
    if (i3 + eb > d.length)
      return { s: r, r: slc(d, i3 - 1) };
    if (!eb)
      r += String.fromCharCode(c);
    else if (eb == 3) {
      c = ((c & 15) << 18 | (d[i3++] & 63) << 12 | (d[i3++] & 63) << 6 | d[i3++] & 63) - 65536, r += String.fromCharCode(55296 | c >> 10, 56320 | c & 1023);
    } else if (eb & 1)
      r += String.fromCharCode((c & 31) << 6 | d[i3++] & 63);
    else
      r += String.fromCharCode((c & 15) << 12 | (d[i3++] & 63) << 6 | d[i3++] & 63);
  }
};
function strToU8(str2, latin1) {
  if (latin1) {
    var ar_1 = new u8(str2.length);
    for (var i3 = 0; i3 < str2.length; ++i3)
      ar_1[i3] = str2.charCodeAt(i3);
    return ar_1;
  }
  if (te)
    return te.encode(str2);
  var l = str2.length;
  var ar = new u8(str2.length + (str2.length >> 1));
  var ai = 0;
  var w = function(v) {
    ar[ai++] = v;
  };
  for (var i3 = 0; i3 < l; ++i3) {
    if (ai + 5 > ar.length) {
      var n = new u8(ai + 8 + (l - i3 << 1));
      n.set(ar);
      ar = n;
    }
    var c = str2.charCodeAt(i3);
    if (c < 128 || latin1)
      w(c);
    else if (c < 2048)
      w(192 | c >> 6), w(128 | c & 63);
    else if (c > 55295 && c < 57344)
      c = 65536 + ((c & 1023) << 10) | str2.charCodeAt(++i3) & 1023, w(240 | c >> 18), w(128 | c >> 12 & 63), w(128 | c >> 6 & 63), w(128 | c & 63);
    else
      w(224 | c >> 12), w(128 | c >> 6 & 63), w(128 | c & 63);
  }
  return slc(ar, 0, ai);
}
function strFromU8(dat, latin1) {
  if (latin1) {
    var r = "";
    for (var i3 = 0; i3 < dat.length; i3 += 16384)
      r += String.fromCharCode.apply(null, dat.subarray(i3, i3 + 16384));
    return r;
  } else if (td) {
    return td.decode(dat);
  } else {
    var _a3 = dutf8(dat), s = _a3.s, r = _a3.r;
    if (r.length)
      err(8);
    return s;
  }
}
var slzh = function(d, b) {
  return b + 30 + b2(d, b + 26) + b2(d, b + 28);
};
var dzs = function(d, u2, c) {
  return u2 ? strFromU8(d) : c ? c(d) : strFromU8(d, true);
};
var rzd = function(e) {
  return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
};
var zh = function(d, b, c) {
  var fnl = b2(d, b + 28), efl = b2(d, b + 30), fn = dzs(d.subarray(b + 46, b + 46 + fnl), b2(d, b + 8) & 2048, c), es = b + 46 + fnl;
  var _a3 = z64hs(d, es, efl, b4(d, b + 20), b4(d, b + 24), b4(d, b + 42)), sc = _a3[0], su = _a3[1], off = _a3[2];
  return [b2(d, b + 10), rzd(b4(d, b + 12)), sc, su, fn, es + efl + b2(d, b + 32), b4(d, b + 38), off];
};
var z64hs = function(d, b, l, sc, su, off) {
  var nsc = sc == 4294967295, nsu = su == 4294967295, noff = off == 4294967295, e = b + l;
  var nf = nsc + nsu + noff;
  if (nf) {
    for (; b + 4 < e; b += 4 + b2(d, b + 2)) {
      if (b2(d, b) == 1) {
        return [
          nsc ? b8(d, b + 4 + 8 * nsu) : sc,
          nsu ? b8(d, b + 4) : su,
          noff ? b8(d, b + 4 + 8 * (nsu + nsc)) : off,
          1
        ];
      }
    }
  }
  return [sc, su, off, 0];
};
var exfl = function(ex) {
  var le = 0;
  if (ex) {
    for (var k in ex) {
      var l = ex[k].length;
      le += l + 4;
    }
  }
  if (le > 65535)
    err(9);
  return le;
};
var z64es = function(su, sc, lh) {
  return Math.max(su, sc, lh) > 4294967295 ? lh < 0 ? 20 : 28 : 0;
};
var wzh = function(d, b, f, fn, u2, c, ce, co) {
  var fl3 = fn.length, col = co && co.length;
  var ex = f.extra, su = f.size;
  if (ex && ex[1])
    err(9);
  wbytes(d, b, ce >= 0 ? 33639248 : 67324752), b += 4;
  if (ce >= 0)
    d[b++] = 20, d[b++] = f.os;
  d[b] = 20, b += 2;
  d[b++] = f.flag << 1 | (c < 0 && 8), d[b++] = u2 && 8;
  d[b++] = f.compression, d[b++] = f.compression >> 8;
  var dt = new Date(f.mtime == null ? Date.now() : f.mtime), y = dt.getFullYear() - 1980;
  if (y < 0 || y > 119)
    err(10);
  wbytes(d, b, y << 25 | dt.getMonth() + 1 << 21 | dt.getDate() << 16 | dt.getHours() << 11 | dt.getMinutes() << 5 | dt.getSeconds() >> 1), b += 4;
  if (c >= 0) {
    var z64s = z64es(su, c, ce);
    if (z64s) {
      var z64e = new u8(z64s - 4);
      ex = mrg(ex || {}, { 1: z64e });
      wbytes8(z64e, 0, su);
      wbytes8(z64e, 8, c);
      if (ce >= 0) {
        wbytes8(z64e, 16, ce);
        ce = 4294967295;
      }
      su = c = 4294967295;
    }
    wbytes(d, b, f.crc);
    wbytes(d, b + 4, c);
    wbytes(d, b + 8, su);
  }
  wbytes(d, b + 12, fl3);
  wbytes(d, b + 14, exfl(ex)), b += 16;
  if (ce >= 0) {
    wbytes(d, b, col);
    wbytes(d, b + 6, f.attrs);
    wbytes(d, b + 10, ce), b += 14;
  }
  d.set(fn, b);
  b += fl3;
  for (var k in ex) {
    var exf = ex[k], l = exf.length;
    wbytes(d, b, +k);
    wbytes(d, b + 2, l);
    d.set(exf, b + 4), b += 4 + l;
  }
  if (col)
    d.set(co, b), b += col;
  return b;
};
var zfl = function(c, e) {
  return c > 65535 || e > 4294967295 ? 98 : 22;
};
var wzf = function(o, b, p, c, d, e) {
  if (c > 65535 || e > 4294967295) {
    wbytes(o, b, 101075792);
    o[b + 4] = 44;
    o[b + 12] = o[b + 14] = 45;
    wbytes8(o, b + 24, c);
    wbytes8(o, b + 32, c);
    wbytes8(o, b + 40, d);
    wbytes8(o, b + 48, e);
    wbytes(o, b + 56, 117853008);
    wbytes8(o, b + 64, b + p);
    o[b + 72] = 1;
    c = 65535, d = e = 4294967295, b += 76;
  }
  wbytes(o, b, 101010256);
  wbytes(o, b + 8, c);
  wbytes(o, b + 10, c);
  wbytes(o, b + 12, d);
  wbytes(o, b + 16, e);
};
function zipSync(data, opts) {
  if (!opts)
    opts = {};
  var r = /* @__PURE__ */ Object.create(null);
  var files = [];
  fltn(data, "", r, opts);
  var o = 0;
  var tot = 0;
  for (var fn in r) {
    var _a3 = r[fn], file = _a3[0], p = _a3[1];
    var compression = p.level == 0 ? 0 : 8;
    var f = strToU8(fn), s = f.length;
    var com = p.comment, m = com && strToU8(com), ms = m ? m.length : 0;
    var exl = exfl(p.extra);
    if (s > 65535)
      err(11);
    if (ms > 65535)
      err(15);
    var d = compression ? deflateSync(file, p) : file, l = d.length;
    var c = crc();
    c.p(file);
    files.push(mrg(p, {
      size: file.length,
      crc: c.d(),
      c: d,
      f,
      m,
      u: s != fn.length || m && com.length != ms,
      o,
      compression
    }));
    var linc = 30 + s + exl + z64es(file.length, l, -1) + l;
    tot += linc + 46 + s + exl + z64es(file.length, l, o) + ms;
    o += linc;
  }
  var out = new u8(tot + zfl(files.length, o)), oe = o, cdl = tot - o;
  for (var i3 = 0; i3 < files.length; ++i3) {
    var f = files[i3];
    out.set(f.c, wzh(out, f.o, f, f.f, f.u, f.c.length, -1));
    o = wzh(out, o, f, f.f, f.u, f.c.length, f.o, f.m);
  }
  wzf(out, o, 0, files.length, cdl, oe);
  return out;
}
function unzipSync(data, opts) {
  var files = /* @__PURE__ */ Object.create(null);
  var l = data.length;
  var e = l - 22;
  for (; b4(data, e) != 101010256; --e) {
    if (e < 0 || l - e > 65558)
      err(13);
  }
  ;
  var c = b2(data, e + 8);
  var o = b4(data, e + 16);
  if (b4(data, e - 20) == 117853008) {
    var ze = b8(data, e - 12);
    if (b4(data, ze) == 101075792) {
      c = b4(data, ze + 32);
      o = b8(data, ze + 48);
    }
  }
  if (!c)
    return files;
  var fltr = opts && opts.filter;
  var fnd = opts && opts.filenameDecoder;
  for (var i3 = 0; i3 < c; ++i3) {
    var _a3 = zh(data, o, fnd), c_1 = _a3[0], mtm = _a3[1], sc = _a3[2], su = _a3[3], fn = _a3[4], no = _a3[5], ea = _a3[6], off = _a3[7], b = slzh(data, off);
    o = no;
    if (o > l || b + sc > l || c_1 == 8 && su > sc * 1032)
      err(13);
    if (!fltr || fltr({
      name: fn,
      compression: c_1,
      mtime: mtm,
      attrs: ea,
      size: sc,
      originalSize: su
    })) {
      if (!c_1)
        files[fn] = slc(data, b, b + sc);
      else if (c_1 == 8)
        files[fn] = inflateSync(data.subarray(b, b + sc), { out: new u8(su) });
      else
        err(14, "unknown compression type " + c_1);
    }
  }
  return files;
}

// src/core/xlsx/writer.ts
var STYLE = {
  default: 0,
  title: 1,
  caption: 2,
  meta: 3,
  header: 4,
  day: 5,
  fio: 6,
  total: 7,
  note: 8,
  sign: 9,
  center: 10,
  org: 11
};
var STYLES_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
<fonts count="6">
<font><sz val="10"/><name val="Times New Roman"/><family val="1"/></font>
<font><b/><sz val="12"/><name val="Times New Roman"/><family val="1"/></font>
<font><sz val="8"/><name val="Times New Roman"/><family val="1"/></font>
<font><b/><sz val="9"/><name val="Times New Roman"/><family val="1"/></font>
<font><sz val="8"/><name val="Times New Roman"/><family val="1"/></font>
<font><b/><sz val="10"/><name val="Times New Roman"/><family val="1"/></font>
</fonts>
<fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills>
<borders count="2">
<border><left/><right/><top/><bottom/><diagonal/></border>
<border><left style="thin"><color auto="1"/></left><right style="thin"><color auto="1"/></right><top style="thin"><color auto="1"/></top><bottom style="thin"><color auto="1"/></bottom><diagonal/></border>
</borders>
<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
<cellXfs count="12">
<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
<xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
<xf numFmtId="0" fontId="3" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
<xf numFmtId="0" fontId="5" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
<xf numFmtId="0" fontId="4" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="left" vertical="top" wrapText="1"/></xf>
<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
<xf numFmtId="0" fontId="5" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
</cellXfs>
<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
<dxfs count="0"/>
<tableStyles count="0" defaultTableStyle="TableStyleMedium2" defaultPivotStyle="PivotStyleLight16"/>
</styleSheet>`;
function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function colName(n) {
  let s = "";
  let x3 = n;
  while (x3 > 0) {
    const m = (x3 - 1) % 26;
    s = String.fromCharCode(65 + m) + s;
    x3 = Math.floor((x3 - 1) / 26);
  }
  return s;
}
function sanitizeSheetName(name, used) {
  let base = (name || "\u041B\u0438\u0441\u0442").replace(/[\[\]:*?/\\]/g, " ").replace(/\s+/g, " ").trim();
  if (!base) base = "\u041B\u0438\u0441\u0442";
  if (base.length > 31) base = base.slice(0, 31).trim();
  let candidate = base;
  let i3 = 2;
  while (used.has(candidate.toLowerCase())) {
    const suffix = ` (${i3})`;
    candidate = base.slice(0, 31 - suffix.length).trim() + suffix;
    i3++;
  }
  used.add(candidate.toLowerCase());
  return candidate;
}
function sheetXml(sheet) {
  const cols = (sheet.cols || []).map((c) => `<col min="${c.min}" max="${c.max}" width="${c.width}" customWidth="1"/>`).join("");
  const rows = [];
  sheet.rows.forEach((row2, idx) => {
    if (!row2) return;
    const r = idx + 1;
    const cells = Object.entries(row2.cells || {}).map(([cIdx, cell]) => ({ c: Number(cIdx), cell })).filter((x3) => x3.c >= 1).sort((a, b) => a.c - b.c);
    if (!cells.length) return;
    const htAttr = row2.ht ? ` ht="${row2.ht}" customHeight="1"` : "";
    const cellsXml = cells.map(({ c, cell }) => {
      const ref = `${colName(c)}${r}`;
      const s = cell.style != null ? ` s="${cell.style}"` : "";
      if (cell.num != null && Number.isFinite(cell.num)) {
        return `<c r="${ref}"${s}><v>${cell.num}</v></c>`;
      }
      if (cell.text != null && cell.text !== "") {
        return `<c r="${ref}"${s} t="inlineStr"><is><t xml:space="preserve">${esc(cell.text)}</t></is></c>`;
      }
      return `<c r="${ref}"${s}/>`;
    }).join("");
    rows.push(`<row r="${r}"${htAttr}>${cellsXml}</row>`);
  });
  const merges = sheet.merges?.length ? `<mergeCells count="${sheet.merges.length}">${sheet.merges.map((m) => `<mergeCell ref="${m}"/>`).join("")}</mergeCells>` : "";
  const orientation = sheet.landscape === false ? "portrait" : "landscape";
  const pane = sheet.freeze ? `<pane ySplit="${sheet.freeze}" topLeftCell="A${sheet.freeze + 1}" activePane="bottomLeft" state="frozen"/>` : "";
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
<sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>
<dimension ref="${sheet.printArea || "A1:A1"}"/>
<sheetViews><sheetView workbookViewId="0" showGridLines="0">${pane}</sheetView></sheetViews>
<sheetFormatPr defaultRowHeight="15"/>
<cols>${cols}</cols>
<sheetData>${rows.join("")}</sheetData>
${merges}
<printOptions horizontalCentered="1"/>
<pageMargins left="0.35" right="0.2" top="0.35" bottom="0.35" header="0.2" footer="0.2"/>
<pageSetup paperSize="9" orientation="${orientation}" fitToWidth="1" fitToHeight="1"/>
</worksheet>`;
}
function buildXlsx(sheetsIn) {
  if (!sheetsIn.length) throw new Error("\u041D\u0435\u0442 \u043B\u0438\u0441\u0442\u043E\u0432 \u0434\u043B\u044F \u043A\u043D\u0438\u0433\u0438 XLSX");
  const used = /* @__PURE__ */ new Set();
  const sheets = sheetsIn.map((s) => ({ ...s, name: sanitizeSheetName(s.name, used) }));
  const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
${sheets.map((_, i3) => `<Override PartName="/xl/worksheets/sheet${i3 + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("")}
</Types>`;
  const rootRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`;
  const workbook = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
<bookViews><workbookView/></bookViews>
<sheets>${sheets.map((s, i3) => `<sheet name="${esc(s.name)}" sheetId="${i3 + 1}" r:id="rId${i3 + 1}"/>`).join("")}</sheets>
<calcPr calcId="191029"/>
</workbook>`;
  const wbRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
${sheets.map((_, i3) => `<Relationship Id="rId${i3 + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i3 + 1}.xml"/>`).join("")}
<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;
  const files = {
    "[Content_Types].xml": strToU8(contentTypes),
    "_rels/.rels": strToU8(rootRels),
    "xl/workbook.xml": strToU8(workbook),
    "xl/_rels/workbook.xml.rels": strToU8(wbRels),
    "xl/styles.xml": strToU8(STYLES_XML)
  };
  sheets.forEach((s, i3) => {
    files[`xl/worksheets/sheet${i3 + 1}.xml`] = strToU8(sheetXml(s));
  });
  return zipSync(files, { level: 6 });
}

// src/core/xlsx/tabyel.ts
var TAYBEL_DAY_COUNT = 31;
var TAYBEL_FIRST_DAY_COL = 3;
var TAYBEL_TOTAL_COL = TAYBEL_FIRST_DAY_COL + TAYBEL_DAY_COUNT;
var LAST_COL = colName(TAYBEL_TOTAL_COL);
var TABYEL_MARK_LABELS = [
  { mark: "X", label: "\u041E\u0442\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u043E \u2014 X" },
  { mark: "V", label: "\u041E\u0442\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u043E \u2014 V" },
  { mark: "+", label: "\u041E\u0442\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u043E \u2014 +" },
  { mark: "-", label: "\u041D\u0435 \u043E\u0442\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u043E \u0431\u0435\u0437 \u0443\u0432\u0430\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0439 \u043F\u0440\u0438\u0447\u0438\u043D\u044B \u2014 -" },
  { mark: "\u041D", label: "\u041D\u0435 \u043E\u0442\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u043E \u0431\u0435\u0437 \u0443\u0432\u0430\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0439 \u043F\u0440\u0438\u0447\u0438\u043D\u044B \u2014 \u041D" },
  { mark: "\u0411\u041B", label: "\u0411\u043E\u043B\u044C\u043D\u0438\u0447\u043D\u044B\u0439 \u043B\u0438\u0441\u0442 \u2014 \u0411\u041B" },
  { mark: "\u042D", label: "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u043E\u0435 \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u0435 \u2014 \u042D" }
];
var WORKED_MARKS = /* @__PURE__ */ new Set(["X", "V", "+"]);
function isWorkedMark(mark) {
  return WORKED_MARKS.has(String(mark || "").trim().toUpperCase());
}
function normOrg(name) {
  return (name || "").trim().toLowerCase().replace(/\s+/g, " ");
}
function groupByOrg(students) {
  const map = /* @__PURE__ */ new Map();
  for (const st of students) {
    const name = (st.organization.name || "").trim();
    const key = normOrg(name) || "__empty__";
    if (!map.has(key)) {
      map.set(key, {
        orgName: name || "\u041E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D\u0430",
        orgKey: key,
        supervisor: (st.organization.supervisor || "").trim(),
        students: []
      });
    }
    const g = map.get(key);
    if (!g.supervisor && st.organization.supervisor) g.supervisor = st.organization.supervisor.trim();
    g.students.push(st);
  }
  return [...map.values()].sort((a, b) => a.orgName.localeCompare(b.orgName, "ru"));
}
function defaultTabyelMark(flow, iso) {
  const inPeriod = compareIso(iso, flow.periodFrom || "0000-01-01") >= 0 && compareIso(iso, flow.periodTo || "9999-12-31") <= 0;
  return inPeriod && isWorkday(iso) ? "X" : "";
}
function tabyelMarkFor(st, flow, iso) {
  const marks = st.tabyelMarks || {};
  if (Object.prototype.hasOwnProperty.call(marks, iso)) return { mark: marks[iso] || "", manual: true };
  return { mark: defaultTabyelMark(flow, iso), manual: false };
}
function tabyelStudentRow(st, flow, year, month) {
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const marks = [];
  let worked = 0;
  for (let d = 1; d <= TAYBEL_DAY_COUNT; d++) {
    const iso = isoDate(year, month, d);
    const inMonth = d <= daysInMonth;
    const inPeriod = inMonth && compareIso(iso, flow.periodFrom || "0000-01-01") >= 0 && compareIso(iso, flow.periodTo || "9999-12-31") <= 0;
    const workday = inMonth && isWorkday(iso);
    const m = inMonth ? tabyelMarkFor(st, flow, iso) : { mark: "", manual: false };
    if (isWorkedMark(m.mark)) worked++;
    marks.push({ iso, mark: m.mark, manual: m.manual, inPeriod, workday });
  }
  return { studentId: st.id, fio: st.fio, marks, worked, total: worked };
}
function tabyelRowTotal(row2, singleMonth, attendDays) {
  const hasManual = row2.marks.some((m) => m.manual);
  const n = attendDays == null ? null : Number(attendDays);
  if (!hasManual && singleMonth && n != null && Number.isFinite(n)) return n;
  return row2.worked;
}
function buildTabyelModel(flow, students) {
  const months = monthsBetween(flow.periodFrom, flow.periodTo);
  const singleMonth = months.length === 1;
  const groups = groupByOrg(students);
  const sheets = [];
  for (const m of months) {
    for (const g of groups) {
      const sorted = [...g.students].sort((a, b) => a.fio.localeCompare(b.fio, "ru"));
      const rows = sorted.map((st) => {
        const row2 = tabyelStudentRow(st, flow, m.year, m.month);
        row2.total = tabyelRowTotal(row2, singleMonth, st.characteristic.attendDays);
        return row2;
      });
      const manual = /* @__PURE__ */ new Set();
      for (const r of rows) for (const c of r.marks) if (c.manual && c.mark) manual.add(c.mark);
      const shortOrg = g.orgName.replace(/«|»|"/g, "").trim().slice(0, 18).trim() || "\u041E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u044F";
      sheets.push({
        sheetName: `${shortOrg} ${monthTitle(m.year, m.month).replace(" \u0433.", "")}`,
        orgName: g.orgName,
        orgSupervisor: g.supervisor,
        year: m.year,
        month: m.month,
        daysInMonth: new Date(Date.UTC(m.year, m.month, 0)).getUTCDate(),
        students: rows,
        manualMarks: [...manual]
      });
    }
  }
  return { flow, sheets };
}
function makeTabyelSheet(flow, s) {
  const { orgName, orgSupervisor, year, month } = s;
  const rows = [];
  const push = (r2, ht, cells) => {
    rows[r2 - 1] = { ht, cells };
  };
  const merged = (text, style, r2, ht) => push(r2, ht, { 1: { text, style } });
  merged(`\u0422\u0430\u0431\u0435\u043B\u044C \u043F\u0440\u043E\u0445\u043E\u0436\u0434\u0435\u043D\u0438\u044F \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0439 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 \u043E\u0431\u0443\u0447\u0430\u044E\u0449\u0438\u043C\u0438\u0441\u044F`.replace("\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0439", flow.kind === "\u0443\u0447\u0435\u0431\u043D\u0430\u044F" ? "\u0443\u0447\u0435\u0431\u043D\u043E\u0439" : "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0439"), STYLE.title, 1, 30);
  merged(orgName, STYLE.org, 2, 24);
  merged("(\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435 \u043F\u0440\u0435\u0434\u043F\u0440\u0438\u044F\u0442\u0438\u044F/\u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u0438)", STYLE.caption, 3);
  merged(`\u2116 \u0433\u0440\u0443\u043F\u043F\u044B ${flow.group || "__________"}`, STYLE.meta, 4);
  merged(`\u0428\u0438\u0444\u0440 \u0438 \u043D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435 \u0441\u043F\u0435\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u0438/\u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u0438 ${flow.specialtyCode} ${flow.specialtyName}`, STYLE.meta, 5);
  merged(monthTitle(year, month), STYLE.center, 6);
  merged("(\u043C\u0435\u0441\u044F\u0446)", STYLE.caption, 7);
  push(8, 6, {});
  const headerCells = {
    1: { text: "\u2116 \u043F/\u043F", style: STYLE.header },
    2: { text: "\u0424\u0430\u043C\u0438\u043B\u0438\u044F \u0418\u043C\u044F \u041E\u0442\u0447\u0435\u0441\u0442\u0432\u043E", style: STYLE.header }
  };
  for (let d = 1; d <= TAYBEL_DAY_COUNT; d++) {
    headerCells[TAYBEL_FIRST_DAY_COL + d - 1] = { text: String(d), style: STYLE.header };
  }
  headerCells[TAYBEL_TOTAL_COL] = { text: "\u0418\u0442\u043E\u0433\u043E \u0434\u043D\u0435\u0439", style: STYLE.header };
  push(9, 34, headerCells);
  let r = 10;
  s.students.forEach((row2, i3) => {
    const cells = {
      1: { num: i3 + 1, style: STYLE.day },
      2: { text: row2.fio || "\u0411\u0435\u0437 \u0424\u0418\u041E", style: STYLE.fio }
    };
    for (let d = 1; d <= TAYBEL_DAY_COUNT; d++) {
      const col = TAYBEL_FIRST_DAY_COL + d - 1;
      cells[col] = { text: row2.marks[d - 1]?.mark || "", style: STYLE.day };
    }
    cells[TAYBEL_TOTAL_COL] = { num: row2.total, style: STYLE.total };
    push(r, 22, cells);
    r++;
  });
  r += 1;
  merged("", STYLE.default, r, 6);
  r++;
  merged(
    "\u041E\u0442\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u043D\u044B\u0435 \u0434\u043D\u0438 \u043F\u0440\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0439 \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0438 \u043E\u0442\u043C\u0435\u0447\u0430\u044E\u0442\u0441\u044F \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u043C (X, V, + \u0438 \u043F\u0440.), \u043D\u0435\u043E\u0442\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u043D\u044B\u0435 \u0434\u043D\u0438 \u0431\u0435\u0437 \u0443\u0432\u0430\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0439 \u043F\u0440\u0438\u0447\u0438\u043D\u044B \u2014 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u043C (-, \u041D), \u0431\u043E\u043B\u044C\u043D\u0438\u0447\u043D\u044B\u0439 \u043B\u0438\u0441\u0442 \u2014 (\u0411\u041B), \u0434\u043D\u0438 \u0441 \u043F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u0438\u0435\u043C \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u043E\u0433\u043E \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u044F (\u042D).",
    STYLE.note,
    r,
    34
  );
  r += 2;
  merged(`\u0420\u0443\u043A\u043E\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 \u043E\u0442 \u0413\u0411\u041F\u041E\u0423 \u041A\u0410\u0418\u0422 \u2116 20 ______________/ ${flow.collegeSupervisor || "________________"}/`, STYLE.sign, r, 20);
  r++;
  merged(`\u0420\u0443\u043A\u043E\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 \u043E\u0442 \u041E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u0438 ______________/ ${orgSupervisor || "________________"}/`, STYLE.sign, r, 20);
  r++;
  merged("\u041C.\u041F.", STYLE.sign, r, 18);
  const lastRow = r;
  const merges = [];
  for (let i3 = 1; i3 <= 7; i3++) merges.push(`A${i3}:${LAST_COL}${i3}`);
  merges.push(`A${r - 4}:${LAST_COL}${r - 4}`);
  merges.push(`A${r - 2}:${LAST_COL}${r - 2}`);
  merges.push(`A${r - 1}:${LAST_COL}${r - 1}`);
  const cols = [
    { min: 1, max: 1, width: 4.5 },
    { min: 2, max: 2, width: 30 },
    { min: 3, max: TAYBEL_TOTAL_COL - 1, width: 2.9 },
    { min: TAYBEL_TOTAL_COL, max: TAYBEL_TOTAL_COL, width: 9 }
  ];
  return {
    name: s.sheetName,
    landscape: true,
    cols,
    rows,
    merges,
    printArea: `A1:${LAST_COL}${lastRow}`
  };
}
function buildTabyelWorkbook(flow, students) {
  const from = parseIso(flow.periodFrom);
  const to = parseIso(flow.periodTo);
  if (!from || !to || compareIso(flow.periodFrom, flow.periodTo) > 0) {
    throw new Error("\u0414\u043B\u044F \u0442\u0430\u0431\u0435\u043B\u044F \u0443\u043A\u0430\u0436\u0438\u0442\u0435 \u043F\u0435\u0440\u0438\u043E\u0434 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438: \u0434\u0430\u0442\u0443 \u043D\u0430\u0447\u0430\u043B\u0430 \u0438 \u0434\u0430\u0442\u0443 \u043E\u043A\u043E\u043D\u0447\u0430\u043D\u0438\u044F");
  }
  if (!students.length) throw new Error("\u0412 \u043F\u0430\u043A\u0435\u0442\u0435 \u043D\u0435\u0442 \u0441\u0442\u0443\u0434\u0435\u043D\u0442\u043E\u0432 \u0434\u043B\u044F \u0442\u0430\u0431\u0435\u043B\u044F");
  const model = buildTabyelModel(flow, students);
  const sheets = model.sheets.map((s) => makeTabyelSheet(flow, s));
  const infos = model.sheets.map((s) => ({
    sheetName: s.sheetName,
    orgName: s.orgName,
    year: s.year,
    month: s.month,
    studentsCount: s.students.length
  }));
  return { data: buildXlsx(sheets), sheets: infos };
}
function attendanceInfo(flow, st) {
  const months = monthsBetween(flow.periodFrom, flow.periodTo);
  let worked = 0;
  for (const m of months) worked += tabyelStudentRow(st, flow, m.year, m.month).worked;
  const calendar = countWorkdays(flow.periodFrom, flow.periodTo);
  const hasManual = Object.keys(st.tabyelMarks || {}).length > 0;
  const raw = st.characteristic?.attendDays;
  const manualNum = raw == null || !Number.isFinite(Number(raw)) ? null : Number(raw);
  if (hasManual) return { calendar, tabyel: worked, hasManual, value: worked, source: "tabyel", mismatch: manualNum != null && manualNum !== worked };
  if (manualNum != null) return { calendar, tabyel: worked, hasManual, value: manualNum, source: "manual", mismatch: false };
  return { calendar, tabyel: worked, hasManual, value: calendar, source: "calendar", mismatch: false };
}
function normFioKey(s) {
  return String(s || "").trim().toLowerCase().replace(/ё/g, "\u0435").replace(/\s+/g, " ");
}
function normImportedMark(raw) {
  let s = String(raw ?? "").trim().toUpperCase();
  if (!s) return "";
  if (s === "\u2013" || s === "\u2014" || s === "\u2212") s = "-";
  if (s === "\u0425") return "X";
  if (s === "H") return "\u041D";
  if (s === "BL") return "\u0411\u041B";
  if (TAYBEL_MARKS.includes(s)) return s;
  return void 0;
}
var MONTH_PATTERNS = [
  /^январ/i,
  /^феврал/i,
  /^март/i,
  /^апрел/i,
  /^ма[йя]$/i,
  /^июн/i,
  /^июл/i,
  /^август/i,
  /^сентябр/i,
  /^октябр/i,
  /^ноябр/i,
  /^декабр/i
];
function monthFromText(text) {
  const m = /([А-Яа-яЁёa-zA-Z]+)\s+(\d{4})/.exec((text || "").replace(/\u00A0/g, " "));
  if (!m) return null;
  const idx = MONTH_PATTERNS.findIndex((re) => re.test(m[1]));
  const year = Number(m[2]);
  if (idx < 0 || !Number.isFinite(year)) return null;
  return { year, month: idx + 1 };
}
function parseTabyelRows(rows) {
  if (!Array.isArray(rows) || !rows.length) return null;
  const headerIdx = rows.findIndex((r) => (r || []).some((c) => /фамилия\s+имя\s+отчество/i.test(String(c || "").replace(/\s+/g, " "))));
  if (headerIdx < 0) return null;
  const header = rows[headerIdx] || [];
  const dayCols = [];
  for (let c = 2; c < header.length; c++) {
    const t = String(header[c] || "").trim();
    if (/^\d{1,2}$/.test(t)) {
      const d = Number(t);
      if (d >= 1 && d <= TAYBEL_DAY_COUNT) dayCols.push({ day: d, col: c });
    }
  }
  if (dayCols.length < 28) return null;
  let ym = null;
  for (let r = 0; r < headerIdx && r < rows.length && !ym; r++) {
    for (const cell of rows[r] || []) {
      const got = monthFromText(String(cell || ""));
      if (got) {
        ym = got;
        break;
      }
    }
  }
  if (!ym) return null;
  const daysInMonth = new Date(Date.UTC(ym.year, ym.month, 0)).getUTCDate();
  const students = [];
  for (let r = headerIdx + 1; r < rows.length; r++) {
    const row2 = rows[r] || [];
    const fio = String(row2[1] || "").trim();
    if (!fio) {
      if (students.length) break;
      continue;
    }
    if (/^фамилия/i.test(fio)) continue;
    const marks = {};
    for (const { day, col } of dayCols) {
      if (day > daysInMonth) continue;
      const iso = isoDate(ym.year, ym.month, day);
      const val = normImportedMark(row2[col] ?? "");
      if (val !== void 0) marks[iso] = val;
    }
    students.push({ fio, marks });
  }
  return { year: ym.year, month: ym.month, students };
}
function applyImportedTabyel(flow, students, sheets) {
  const byFio = /* @__PURE__ */ new Map();
  for (const st of students) {
    const key = normFioKey(st.fio);
    if (!key) continue;
    if (!byFio.has(key)) byFio.set(key, []);
    byFio.get(key).push(st);
  }
  const touched = /* @__PURE__ */ new Map();
  const matched = /* @__PURE__ */ new Set();
  const unmatchedSet = /* @__PURE__ */ new Set();
  let changedDays = 0;
  for (const sheet of sheets || []) {
    if (!sheet || !sheet.year || !sheet.month) continue;
    const daysInMonth = new Date(Date.UTC(sheet.year, sheet.month, 0)).getUTCDate();
    for (const row2 of sheet.students || []) {
      let targets = byFio.get(normFioKey(row2.fio)) || [];
      if (!targets.length && students.length === 1 && (sheet.students || []).length === 1) targets = [students[0]];
      if (!targets.length) {
        if (row2.fio && !/^без фио$/i.test(row2.fio.trim())) unmatchedSet.add(row2.fio.trim());
        continue;
      }
      for (const st of targets) {
        let marks = touched.get(st.id);
        if (!marks) {
          marks = { ...st.tabyelMarks || {} };
          touched.set(st.id, marks);
        }
        matched.add(st.id);
        for (let d = 1; d <= daysInMonth; d++) {
          const iso = isoDate(sheet.year, sheet.month, d);
          if (!Object.prototype.hasOwnProperty.call(row2.marks, iso)) continue;
          const raw = row2.marks[iso];
          const def = defaultTabyelMark(flow, iso);
          if (raw === def) {
            if (Object.prototype.hasOwnProperty.call(marks, iso)) {
              delete marks[iso];
              changedDays++;
            }
          } else if (marks[iso] !== raw) {
            marks[iso] = raw;
            changedDays++;
          }
        }
      }
    }
  }
  return {
    updates: [...touched.entries()].map(([studentId, marks]) => ({ studentId, marks })),
    matchedStudents: matched.size,
    unmatched: [...unmatchedSet],
    changedDays
  };
}

// src/core/validate.ts
function validateFlow(flow) {
  const out = [];
  const from = parseIso(flow.periodFrom);
  const to = parseIso(flow.periodTo);
  if (!from) out.push({ level: "error", field: "periodFrom", message: "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u0434\u0430\u0442\u0443 \u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438" });
  if (!to) out.push({ level: "error", field: "periodTo", message: "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u0434\u0430\u0442\u0443 \u043E\u043A\u043E\u043D\u0447\u0430\u043D\u0438\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438" });
  if (from && to && compareIso(flow.periodFrom, flow.periodTo) > 0) {
    out.push({ level: "error", field: "periodTo", message: "\u0414\u0430\u0442\u0430 \u043E\u043A\u043E\u043D\u0447\u0430\u043D\u0438\u044F \u0440\u0430\u043D\u044C\u0448\u0435 \u0434\u0430\u0442\u044B \u043D\u0430\u0447\u0430\u043B\u0430" });
  }
  if (!flow.group.trim()) out.push({ level: "error", field: "group", message: "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u0433\u0440\u0443\u043F\u043F\u0443" });
  if (!flow.specialtyCode.trim() || !flow.specialtyName.trim()) {
    out.push({ level: "error", field: "specialty", message: "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u0441\u043F\u0435\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C" });
  }
  if (!flow.pmCode.trim() || !flow.pmName.trim()) {
    out.push({ level: "warn", field: "pm", message: "\u041D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u043C\u043E\u0434\u0443\u043B\u044C" });
  }
  if (!Number.isFinite(flow.hours) || flow.hours <= 0) {
    out.push({ level: "warn", field: "hours", message: "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u043E\u0431\u044A\u0451\u043C \u0447\u0430\u0441\u043E\u0432 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438" });
  }
  if (!flow.course.trim()) out.push({ level: "warn", field: "course", message: "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u043A\u0443\u0440\u0441" });
  if (!flow.collegeSupervisor.trim()) {
    out.push({ level: "warn", field: "collegeSupervisor", message: "\u041D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D \u0440\u0443\u043A\u043E\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u043E\u0442 \u043A\u043E\u043B\u043B\u0435\u0434\u0436\u0430" });
  }
  return out;
}
function outsidePeriod(iso, from, to) {
  return compareIso(iso, from) < 0 || compareIso(iso, to) > 0;
}
function validateStudent(flow, st) {
  const out = [];
  const from = parseIso(flow.periodFrom);
  const to = parseIso(flow.periodTo);
  const periodOk = !!(from && to && compareIso(flow.periodFrom, flow.periodTo) <= 0);
  if (!st.fio.trim()) out.push({ level: "error", field: "fio", message: "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u0424\u0418\u041E \u043E\u0431\u0443\u0447\u0430\u044E\u0449\u0435\u0433\u043E\u0441\u044F" });
  if (!st.organization.name.trim()) {
    out.push({ level: "warn", field: "orgName", message: "\u041D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D\u0430 \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u044F" });
  }
  if (!st.organization.supervisor.trim()) {
    out.push({ level: "warn", field: "orgSupervisor", message: "\u041D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D \u0440\u0443\u043A\u043E\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u043E\u0442 \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u0438" });
  }
  if (!st.topic.trim()) out.push({ level: "warn", field: "topic", message: "\u041D\u0435 \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u0430 \u0442\u0435\u043C\u0430 \u0438\u043D\u0434\u0438\u0432\u0438\u0434\u0443\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u0437\u0430\u0434\u0430\u043D\u0438\u044F" });
  if (!st.summary.trim()) out.push({ level: "warn", field: "summary", message: "\u041D\u0435 \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u043E \u043A\u0440\u0430\u0442\u043A\u043E\u0435 \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435 \u0437\u0430\u0434\u0430\u043D\u0438\u044F" });
  const plan = st.schedule.filter((s) => s.work.trim());
  if (!plan.length) out.push({ level: "warn", field: "schedule", message: "\u041A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u043D\u044B\u0439 \u043F\u043B\u0430\u043D \u043F\u0443\u0441\u0442" });
  else {
    if (plan.some((s) => !s.start || !s.end)) {
      out.push({ level: "warn", field: "schedule", message: "\u0412 \u043A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u043D\u043E\u043C \u043F\u043B\u0430\u043D\u0435 \u043D\u0435 \u0443 \u0432\u0441\u0435\u0445 \u043F\u0443\u043D\u043A\u0442\u043E\u0432 \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u044B \u0434\u0430\u0442\u044B" });
    }
    if (plan.some((s) => s.start && s.end && compareIso(s.start, s.end) > 0)) {
      out.push({ level: "warn", field: "schedule", message: "\u0412 \u043A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u043D\u043E\u043C \u043F\u043B\u0430\u043D\u0435 \u0435\u0441\u0442\u044C \u043F\u0443\u043D\u043A\u0442\u044B, \u0433\u0434\u0435 \u0434\u0430\u0442\u0430 \u043E\u043A\u043E\u043D\u0447\u0430\u043D\u0438\u044F \u0440\u0430\u043D\u044C\u0448\u0435 \u0434\u0430\u0442\u044B \u043D\u0430\u0447\u0430\u043B\u0430" });
    }
    if (periodOk && plan.some((s) => !!s.start && outsidePeriod(s.start, flow.periodFrom, flow.periodTo) || !!s.end && outsidePeriod(s.end, flow.periodFrom, flow.periodTo))) {
      out.push({ level: "warn", field: "schedule", message: "\u0412 \u043A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u043D\u043E\u043C \u043F\u043B\u0430\u043D\u0435 \u0435\u0441\u0442\u044C \u0434\u0430\u0442\u044B \u0437\u0430 \u043F\u0440\u0435\u0434\u0435\u043B\u0430\u043C\u0438 \u043F\u0435\u0440\u0438\u043E\u0434\u0430 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438" });
    }
  }
  const works = st.diary.filter((d) => d.work.trim());
  if (!works.length) out.push({ level: "warn", field: "diary", message: "\u0414\u043D\u0435\u0432\u043D\u0438\u043A \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 \u043F\u0443\u0441\u0442" });
  else {
    if (works.some((d) => !d.start || !d.end)) {
      out.push({ level: "warn", field: "diary", message: "\u0412 \u0434\u043D\u0435\u0432\u043D\u0438\u043A\u0435 \u043D\u0435 \u0443 \u0432\u0441\u0435\u0445 \u0437\u0430\u043F\u0438\u0441\u0435\u0439 \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u044B \u0434\u0430\u0442\u044B" });
    }
    if (works.some((d) => d.start && d.end && compareIso(d.start, d.end) > 0)) {
      out.push({ level: "warn", field: "diary", message: "\u0412 \u0434\u043D\u0435\u0432\u043D\u0438\u043A\u0435 \u0435\u0441\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u0438, \u0433\u0434\u0435 \u0434\u0430\u0442\u0430 \u043E\u043A\u043E\u043D\u0447\u0430\u043D\u0438\u044F \u0440\u0430\u043D\u044C\u0448\u0435 \u0434\u0430\u0442\u044B \u043D\u0430\u0447\u0430\u043B\u0430" });
    }
    if (periodOk && works.some((d) => !!d.start && outsidePeriod(d.start, flow.periodFrom, flow.periodTo) || !!d.end && outsidePeriod(d.end, flow.periodFrom, flow.periodTo))) {
      out.push({ level: "warn", field: "diary", message: "\u0412 \u0434\u043D\u0435\u0432\u043D\u0438\u043A\u0435 \u0435\u0441\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u0438 \u0437\u0430 \u043F\u0440\u0435\u0434\u0435\u043B\u0430\u043C\u0438 \u043F\u0435\u0440\u0438\u043E\u0434\u0430 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438" });
    }
  }
  const att = attendanceInfo(flow, st);
  if (att.mismatch) {
    out.push({
      level: "warn",
      field: "attendDays",
      message: `\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0432\u044B\u0445\u043E\u0434\u043E\u0432 \u0432 \u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0435 (${st.characteristic.attendDays}) \u043D\u0435 \u0441\u043E\u0432\u043F\u0430\u0434\u0430\u0435\u0442 \u0441 \u0442\u0430\u0431\u0435\u043B\u0435\u043C (${att.tabyel})`
    });
  }
  if (!st.characteristic.special.trim() && !st.characteristic.incentives.trim()) {
    out.push({ level: "warn", field: "special", message: "\u041D\u0435 \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u044B \u043E\u0441\u043E\u0431\u044B\u0435 \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u0438 \u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0438" });
  }
  return out;
}
function studentStatus(flow, st) {
  const issues = [...validateFlow(flow), ...validateStudent(flow, st)];
  if (issues.some((i3) => i3.level === "error")) return "error";
  if (issues.some((i3) => i3.level === "warn")) return "warn";
  return "ok";
}
function isoToDay(iso) {
  const p = parseIso(iso);
  if (!p) return null;
  return Math.round(Date.UTC(p.y, p.m - 1, p.d) / 864e5);
}
function deadlineInfo(flow, today = todayIso()) {
  const a = isoToDay(today);
  const b = isoToDay(flow.periodTo);
  if (a == null || b == null) return { daysLeft: null, overdue: false };
  const daysLeft = b - a;
  return { daysLeft, overdue: daysLeft < 0 };
}
function safeFolderName(s) {
  return (s || "").trim().replace(/[\\/:*?"<>|]/g, " ").replace(/\s+/g, "_").replace(/_+/g, "_").replace(/^_+|_+$/g, "") || "\u0411\u0435\u0437_\u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044F";
}

// node_modules/docx/dist/index.mjs
var __commonJSMin = (cb, mod2) => () => (mod2 || (cb((mod2 = { exports: {} }).exports, mod2, mod2.exports), cb = null), mod2.exports);
function _typeof(o) {
  "@babel/helpers - typeof";
  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
    return typeof o2;
  } : function(o2) {
    return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
  }, _typeof(o);
}
function toPrimitive(t, e) {
  if ("object" != _typeof(t) || !t) return t;
  var r;
  if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) {
    var i3 = r.call(t, e || "default");
    if ("object" != _typeof(i3)) return i3;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === e ? String : Number)(t);
}
function toPropertyKey(t) {
  var i3 = toPrimitive(t, "string");
  return "symbol" == _typeof(i3) ? i3 : i3 + "";
}
function _defineProperty(e, r, t) {
  return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}
var BaseXmlComponent = class {
  /**
  * Creates a new BaseXmlComponent with the specified XML element name.
  *
  * @param rootKey - The XML element name (e.g., "w:p", "w:r", "w:t")
  */
  constructor(rootKey) {
    _defineProperty(
      this,
      /** The XML element name for this component (e.g., "w:p" for paragraph). */
      "rootKey",
      void 0
    );
    this.rootKey = rootKey;
  }
  /**
  * The components written in this one's place, one after another, when it can't be written as a single element,
  * such as a run with another run in its children. Undefined when it is written as itself.
  *
  * @internal
  */
  get writtenAs() {
  }
};
var isXmlComponent = (value) => value instanceof BaseXmlComponent || typeof value === "object" && value !== null && typeof value.prepForXml === "function";
var elementOf = (value) => isXmlComponent(value) ? value.rootKey : void 0;
var EMPTY_OBJECT = Object.seal({});
var addChild = (children, written) => {
  if (written !== void 0) children.push(written);
};
var XmlComponent = class extends BaseXmlComponent {
  /**
  * Creates a new XmlComponent.
  *
  * @param rootKey - The XML element name (e.g., "w:p", "w:r", "w:t")
  */
  constructor(rootKey) {
    super(rootKey);
    _defineProperty(
      this,
      /**
      * Array of child components, text nodes, and attributes.
      *
      * This array forms the content of the XML element. It can contain other
      * XmlComponents, string values (text nodes), or attribute components.
      */
      "root",
      void 0
    );
    this.root = new Array();
  }
  /**
  * Prepares this component and its children for XML serialization.
  *
  * This method is called by the Formatter to convert the component tree into
  * an object structure compatible with the xml library (https://www.npmjs.com/package/xml).
  * It recursively processes all children and handles special cases like
  * attribute-only elements and empty elements.
  *
  * The method can be overridden by subclasses to customize XML representation
  * or execute side effects during serialization (e.g., creating relationships).
  *
  * @param context - The serialization context containing document state
  * @returns The XML-serializable object, or undefined to exclude from output
  *
  * @example
  * ```typescript
  * // Override to add custom serialization logic
  * prepForXml(context: IContext): IXmlableObject | undefined {
  *   // Custom logic here
  *   return super.prepForXml(context);
  * }
  * ```
  */
  prepForXml(context) {
    var _children$;
    context.stack.push(this);
    const children = [];
    for (const comp of this.root) {
      const parts = isXmlComponent(comp) ? comp.writtenAs : void 0;
      const written = parts ? parts.map((part) => part.prepForXml(context)) : isXmlComponent(comp) ? comp.prepForXml(context) : comp;
      if (Array.isArray(written)) for (const item of written) addChild(children, item);
      else addChild(children, written);
    }
    context.stack.pop();
    return { [this.rootKey]: children.length ? children.length === 1 && ((_children$ = children[0]) === null || _children$ === void 0 ? void 0 : _children$._attr) ? children[0] : children : EMPTY_OBJECT };
  }
  /**
  * Adds a child element to this component.
  *
  * @deprecated Do not use this method. It is only used internally by the library. It will be removed in a future version.
  * @param child - The child component or text string to add
  * @returns This component (for chaining)
  */
  addChildElement(child2) {
    this.root.push(child2);
    return this;
  }
};
var IgnoreIfEmptyXmlComponent = class extends XmlComponent {
  constructor(rootKey, includeIfEmpty) {
    super(rootKey);
    _defineProperty(this, "includeIfEmpty", void 0);
    this.includeIfEmpty = includeIfEmpty;
  }
  /**
  * Prepares the component for XML serialization, excluding it if empty.
  *
  * @param context - The serialization context
  * @returns The XML-serializable object, or undefined if empty
  */
  prepForXml(context) {
    const result = super.prepForXml(context);
    if (this.includeIfEmpty) return result;
    return result && (typeof result[this.rootKey] !== "object" || Object.keys(result[this.rootKey]).length) ? result : void 0;
  }
};
var XmlAttributeComponent = class extends BaseXmlComponent {
  /**
  * Creates a new attribute component.
  *
  * @param root - The attribute data object
  */
  constructor(root) {
    super("_attr");
    _defineProperty(this, "root", void 0);
    _defineProperty(
      this,
      /** Optional mapping from property names to XML attribute names. */
      "xmlKeys",
      void 0
    );
    this.root = root;
  }
  /**
  * Converts the attribute data to an XML-serializable object.
  *
  * This method transforms the property names using xmlKeys (if defined)
  * and filters out undefined values.
  *
  * @param _ - Context (unused for attributes)
  * @returns Object with _attr key containing the mapped attributes
  */
  prepForXml(_) {
    const attrs = {};
    for (const key of Object.keys(this.root)) {
      const value = this.root[key];
      if (value !== void 0) {
        const newKey = this.xmlKeys && this.xmlKeys[key] || key;
        attrs[newKey] = value;
      }
    }
    return { _attr: attrs };
  }
};
var NextAttributeComponent = class extends BaseXmlComponent {
  /**
  * Creates a new NextAttributeComponent.
  *
  * @param root - Attribute payload with explicit key-value mappings
  */
  constructor(root) {
    super("_attr");
    _defineProperty(this, "root", void 0);
    this.root = root;
  }
  /**
  * Converts the attribute payload to an XML-serializable object.
  *
  * Extracts the key and value from each property and filters out
  * undefined values.
  *
  * @param _ - Context (unused for attributes)
  * @returns Object with _attr key containing the attributes
  */
  prepForXml(_) {
    const attrs = {};
    for (const { key, value } of Object.values(this.root)) {
      if (value === void 0) continue;
      if (key === "__proto__") Object.defineProperty(attrs, key, {
        value,
        enumerable: true,
        writable: true,
        configurable: true
      });
      else attrs[key] = value;
    }
    return { _attr: attrs };
  }
};
var Attributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", {
      val: "w:val",
      color: "w:color",
      fill: "w:fill",
      space: "w:space",
      sz: "w:sz",
      type: "w:type",
      rsidR: "w:rsidR",
      rsidRPr: "w:rsidRPr",
      rsidSect: "w:rsidSect",
      w: "w:w",
      h: "w:h",
      top: "w:top",
      right: "w:right",
      bottom: "w:bottom",
      left: "w:left",
      header: "w:header",
      footer: "w:footer",
      gutter: "w:gutter",
      linePitch: "w:linePitch",
      pos: "w:pos"
    });
  }
};
function _objectWithoutPropertiesLoose(r, e) {
  if (null == r) return {};
  var t = {};
  for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
    if (-1 !== e.indexOf(n)) continue;
    t[n] = r[n];
  }
  return t;
}
function _objectWithoutProperties(e, t) {
  if (null == e) return {};
  var o, r, i3 = _objectWithoutPropertiesLoose(e, t);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i3[o] = e[o]);
  }
  return i3;
}
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function(r2) {
      return Object.getOwnPropertyDescriptor(e, r2).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread2(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
      _defineProperty(e, r2, t[r2]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
      Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
    });
  }
  return e;
}
var _excluded$6 = ["elements"];
var PREDEFINED_ENTITIES = /* @__PURE__ */ new Map([
  ["amp", "&"],
  ["lt", "<"],
  ["gt", ">"],
  ["quot", '"'],
  ["apos", "'"]
]);
var ENTITY_REFERENCE = /&([^;]*);?/g;
var decodeEntities = (raw) => raw.indexOf("&") === -1 ? raw : raw.replace(ENTITY_REFERENCE, (reference, name) => {
  if (!reference.endsWith(";")) throw new Error(`Invalid XML: "&" that starts no entity, in "${raw}"`);
  const predefined = PREDEFINED_ENTITIES.get(name);
  if (predefined !== void 0) return predefined;
  const codePoint = /^#x[0-9a-f]+$/i.test(name) ? parseInt(name.slice(2), 16) : /^#[0-9]+$/.test(name) ? parseInt(name.slice(1), 10) : NaN;
  if (!(codePoint > 0 && codePoint <= 1114111)) throw new Error(`Invalid XML: unknown entity "${reference}"`);
  return String.fromCodePoint(codePoint);
});
var ATTRIBUTE_WHITESPACE = /\r\n?|[\t\n]/g;
var isWhitespace = (char) => char === " " || char === "\n" || char === "	" || char === "\r";
var DECLARATION_ATTRIBUTE = /([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
var parseDeclarationAttributes = (body) => Object.fromEntries([...body.matchAll(DECLARATION_ATTRIBUTE)].map(([, name, doubleQuoted, singleQuoted]) => [name, doubleQuoted !== null && doubleQuoted !== void 0 ? doubleQuoted : singleQuoted]));
var parseXml = (text, { keepWhitespaceText = false } = {}) => {
  const document2 = {};
  const open = [];
  let position = text.charCodeAt(0) === 65279 ? 1 : 0;
  while (position < text.length && isWhitespace(text[position])) position++;
  const append = (node) => {
    var _parent$elements;
    const parent = open.length === 0 ? document2 : open[open.length - 1];
    ((_parent$elements = parent.elements) !== null && _parent$elements !== void 0 ? _parent$elements : parent.elements = []).push(node);
  };
  const appendText = (raw) => {
    if (raw.trim() === "") {
      if (raw !== "" && keepWhitespaceText) append({
        type: "text",
        text: raw
      });
      return;
    }
    if (open.length === 0) throw new Error(`Invalid XML: text outside of the root element, "${raw.trim()}"`);
    append({
      type: "text",
      text: decodeEntities(raw)
    });
  };
  const indexOfOrThrow = (search, from, what) => {
    const index = text.indexOf(search, from);
    if (index === -1) throw new Error(`Invalid XML: ${what} that isn't closed`);
    return index;
  };
  while (position < text.length) {
    const tagStart = text.indexOf("<", position);
    appendText(text.slice(position, tagStart === -1 ? text.length : tagStart));
    if (tagStart === -1) break;
    if (text.startsWith("<?", tagStart)) {
      const end = indexOfOrThrow("?>", tagStart + 2, "processing instruction");
      const content = text.slice(tagStart + 2, end);
      const nameEnd = content.search(/\s/);
      const name = nameEnd === -1 ? content : content.slice(0, nameEnd);
      const body = nameEnd === -1 ? "" : content.slice(nameEnd).trimStart();
      if (name.toLowerCase() === "xml") {
        const attributes = parseDeclarationAttributes(body);
        document2.declaration = Object.keys(attributes).length > 0 ? { attributes } : {};
      } else append({
        type: "instruction",
        name,
        instruction: body
      });
      position = end + 2;
    } else if (text.startsWith("<!--", tagStart)) {
      const end = indexOfOrThrow("-->", tagStart + 4, "comment");
      const comment = text.slice(tagStart + 4, end);
      if (comment !== "") append({
        type: "comment",
        comment
      });
      position = end + 3;
    } else if (text.startsWith("<![CDATA[", tagStart)) {
      const end = indexOfOrThrow("]]>", tagStart + 9, "CDATA section");
      const cdata = text.slice(tagStart + 9, end);
      if (cdata !== "") append({
        type: "cdata",
        cdata
      });
      position = end + 3;
    } else if (text.startsWith("<!DOCTYPE", tagStart)) {
      let end = tagStart + 9;
      let quote;
      let inSubset = false;
      for (; end < text.length; end++) {
        const char = text[end];
        if (quote !== void 0) quote = char === quote ? void 0 : quote;
        else if (char === '"' || char === "'") quote = char;
        else if (char === "[") inSubset = true;
        else if (char === "]") inSubset = false;
        else if (char === ">" && !inSubset) break;
      }
      if (end === text.length) throw new Error("Invalid XML: DOCTYPE that isn't closed");
      append({
        type: "doctype",
        doctype: text.slice(tagStart + 9, end).replace(/^ /, "")
      });
      position = end + 1;
    } else if (text.startsWith("</", tagStart)) {
      const end = indexOfOrThrow(">", tagStart + 2, "closing tag");
      const name = text.slice(tagStart + 2, end).trimEnd();
      const element = open.pop();
      if ((element === null || element === void 0 ? void 0 : element.name) !== name) {
        var _element$name;
        throw new Error(`Invalid XML: closing tag </${name}> doesn't match <${(_element$name = element === null || element === void 0 ? void 0 : element.name) !== null && _element$name !== void 0 ? _element$name : ""}>`);
      }
      position = end + 1;
    } else position = parseStartTag(text, tagStart + 1, (element, selfClosing) => {
      append(element);
      if (!selfClosing) open.push(element);
    });
  }
  if (open.length > 0) throw new Error(`Invalid XML: <${open[open.length - 1].name}> isn't closed`);
  const { elements } = document2, rest = _objectWithoutProperties(document2, _excluded$6);
  return elements === void 0 ? rest : _objectSpread2(_objectSpread2({}, rest), {}, { elements });
};
var parseStartTag = (text, from, onElement) => {
  let nameEnd = from;
  while (nameEnd < text.length && !isWhitespace(text[nameEnd]) && text[nameEnd] !== "/" && text[nameEnd] !== ">") nameEnd++;
  const name = text.slice(from, nameEnd);
  if (name === "") throw new Error("Invalid XML: tag without a name");
  const attributes = [];
  let position = nameEnd;
  for (; ; ) {
    while (position < text.length && isWhitespace(text[position])) position++;
    if (position >= text.length) throw new Error(`Invalid XML: <${name}> that isn't closed`);
    if (text[position] === ">" || text.startsWith("/>", position)) {
      const selfClosing = text[position] === "/";
      onElement(_objectSpread2({
        type: "element",
        name
      }, attributes.length > 0 ? { attributes: Object.fromEntries(attributes) } : {}), selfClosing);
      return position + (selfClosing ? 2 : 1);
    }
    const equals = text.indexOf("=", position);
    const attributeName = text.slice(position, equals === -1 ? text.length : equals).trimEnd();
    if (equals === -1 || attributeName === "" || /[\s/>]/.test(attributeName)) throw new Error(`Invalid XML: attribute of <${name}> without a value`);
    let valueStart = equals + 1;
    while (valueStart < text.length && isWhitespace(text[valueStart])) valueStart++;
    const quote = text[valueStart];
    if (quote !== '"' && quote !== "'") throw new Error(`Invalid XML: value of ${attributeName} on <${name}> isn't quoted`);
    const valueEnd = text.indexOf(quote, valueStart + 1);
    if (valueEnd === -1) throw new Error(`Invalid XML: value of ${attributeName} on <${name}> isn't closed`);
    if (!attributes.some(([existing]) => existing === attributeName)) attributes.push([attributeName, decodeEntities(text.slice(valueStart + 1, valueEnd).replace(ATTRIBUTE_WHITESPACE, " "))]);
    position = valueEnd + 1;
  }
};
var ESCAPES = /* @__PURE__ */ new Map([
  ["&", "&amp;"],
  ['"', "&quot;"],
  ["'", "&apos;"],
  ["<", "&lt;"],
  [">", "&gt;"]
]);
var escapeAll = (value) => value.replace(/[&"'<>\x00-\x08\x0B\x0C\x0E-\x1F\uFFFE\uFFFF]/g, (char) => {
  var _ESCAPES$get;
  return (_ESCAPES$get = ESCAPES.get(char)) !== null && _ESCAPES$get !== void 0 ? _ESCAPES$get : "";
});
var escapeText = (value) => value.replace(/[&<>\x00-\x08\x0B\x0C\x0E-\x1F\uFFFE\uFFFF]/g, (char) => {
  var _ESCAPES$get2;
  return (_ESCAPES$get2 = ESCAPES.get(char)) !== null && _ESCAPES$get2 !== void 0 ? _ESCAPES$get2 : "";
});
var ATTRIBUTE_ESCAPES = new Map([
  ...ESCAPES,
  ["	", "&#9;"],
  ["\n", "&#10;"],
  ["\r", "&#13;"]
]);
var escapeAttribute = (value) => value.replace(/[&"'<>\x00-\x1F\uFFFE\uFFFF]/g, (char) => {
  var _ATTRIBUTE_ESCAPES$ge;
  return (_ATTRIBUTE_ESCAPES$ge = ATTRIBUTE_ESCAPES.get(char)) !== null && _ATTRIBUTE_ESCAPES$ge !== void 0 ? _ATTRIBUTE_ESCAPES$ge : "";
});
var writeAttributeValue = (value) => typeof value === "string" ? escapeAttribute(value) : String(value);
var writeText = (value) => value === void 0 ? "" : typeof value === "string" ? escapeAll(value) : String(value);
var write = (data, indent, indents, isLast, out) => {
  const name = Object.keys(data)[0];
  const values = name === void 0 ? void 0 : data[name];
  const start = out.length;
  out.push("");
  let attributes = "";
  let length = 0;
  const addAttributes = (attr) => {
    for (const key of Object.keys(attr)) attributes += ` ${key}="${writeAttributeValue(attr[key])}"`;
  };
  if (typeof values === "object") {
    if (values !== null) {
      const { _attr: attr, _cdata: cdata } = values;
      if (attr) addAttributes(attr);
      if (cdata) {
        out.push(`<![CDATA[${cdata.replace(/\]\]>/g, "]]]]><![CDATA[>")}]]>`);
        length++;
      }
      if (Array.isArray(values)) {
        let isStringContent = false;
        const childIndents = indents + indent;
        let lastStart = out.length;
        length++;
        for (const value of values) if (typeof value === "object") {
          if (Object.keys(value)[0] === "_attr") addAttributes(value._attr);
          else {
            lastStart = out.length;
            length++;
            write(value, indent, childIndents, false, out);
          }
        } else {
          out.length = lastStart;
          isStringContent = true;
          out.push(writeText(value));
        }
        if (!isStringContent) length++;
      }
    }
  } else {
    out.push(writeText(values));
    length++;
  }
  const open = indents + (name ? `<${name}` : "") + attributes + (length > 0 ? name ? ">" : "" : "/>") + (indent && length > 1 ? "\n" : "");
  if (length === 0) {
    out[start] = open + (indent ? "\n" : "");
    return;
  }
  out[start] = open;
  out.push((length > 1 ? indents : "") + (name ? `</${name}>` : "") + (indent && !isLast ? "\n" : ""));
};
var stringifyXmlable = (input, { indent = "", declaration } = {}) => {
  const items = Array.isArray(input) ? input : [input];
  const standalone = (declaration === null || declaration === void 0 ? void 0 : declaration.standalone) ? ` standalone="${escapeAttribute(declaration.standalone)}"` : "";
  const out = [declaration === void 0 ? "" : `<?xml version="1.0" encoding="${escapeAttribute(declaration.encoding || "UTF-8")}"${standalone}?>${indent ? "\n" : ""}`];
  items.forEach((item, i3) => write(item, indent, "", i3 === items.length - 1, out));
  return out.join("");
};
var stringifyAttributes = (attributes) => Object.entries(attributes !== null && attributes !== void 0 ? attributes : {}).flatMap(([key, value]) => value === void 0 || value === null ? [] : [` ${key}="${escapeAttribute(String(value))}"`]).join("");
var stringifyNode = (node) => {
  switch (node.type) {
    case "element": {
      var _node$elements, _node$attributes;
      const elements = (_node$elements = node.elements) !== null && _node$elements !== void 0 ? _node$elements : [];
      const open = `<${node.name}${stringifyAttributes(node.attributes)}`;
      return elements.length > 0 || ((_node$attributes = node.attributes) === null || _node$attributes === void 0 ? void 0 : _node$attributes["xml:space"]) === "preserve" ? `${open}>${elements.map(stringifyNode).join("")}</${node.name}>` : `${open}/>`;
    }
    case "text":
      return escapeText(String(node.text));
    case "cdata":
      return `<![CDATA[${String(node.cdata).replace(/\]\]>/g, "]]]]><![CDATA[>")}]]>`;
    case "comment":
      return `<!--${node.comment}-->`;
    case "doctype":
      return `<!DOCTYPE ${node.doctype}>`;
    case "instruction":
      return `<?${node.name}${node.instruction ? ` ${node.instruction}` : ""}?>`;
    default:
      return "";
  }
};
var stringifyElement = (document2) => {
  var _document$elements;
  return (document2.declaration ? `<?xml${stringifyAttributes(document2.declaration.attributes)}?>` : "") + ((_document$elements = document2.elements) !== null && _document$elements !== void 0 ? _document$elements : []).map(stringifyNode).join("");
};
var convertToXmlComponent = (element) => {
  switch (element.type) {
    case void 0:
    case "element":
      const xmlComponent = new ImportedXmlComponent(element.name, element.attributes);
      const childElements2 = element.elements || [];
      for (const childElm of childElements2) {
        const child2 = convertToXmlComponent(childElm);
        if (child2 !== void 0) xmlComponent.push(child2);
      }
      return xmlComponent;
    case "text":
      return element.text;
    default:
      return;
  }
};
var ImportedXmlComponentAttributes = class extends XmlAttributeComponent {
};
var ImportedXmlComponent = class extends XmlComponent {
  /**
  * Parses an XML string and converts it to an ImportedXmlComponent tree.
  *
  * This static method is the primary way to import external XML content.
  * It parses the XML string into an {@link XmlElement} tree,
  * then converts that into a tree of XmlComponent objects.
  *
  * The component is for the parsed document, with the XML's element in it, and is written as that element, with no
  * element of its own around it.
  *
  * @param importedContent - The XML content as a string
  * @returns An ImportedXmlComponent representing the parsed XML
  *
  * @example
  * ```typescript
  * const xml = '<w:p><w:r><w:t>Hello</w:t></w:r></w:p>';
  * const component = ImportedXmlComponent.fromXmlString(xml);
  * ```
  */
  static fromXmlString(importedContent) {
    return convertToXmlComponent(parseXml(importedContent));
  }
  /**
  * Creates an ImportedXmlComponent.
  *
  * @param rootKey - The XML element name
  * @param _attr - Optional attributes for the root element
  */
  constructor(rootKey, _attr) {
    super(rootKey);
    if (_attr) this.root.push(new ImportedXmlComponentAttributes(_attr));
  }
  /**
  * Adds a child component or text to this element.
  *
  * @param xmlComponent - The child component or text string to add
  */
  push(xmlComponent) {
    this.root.push(xmlComponent);
  }
  /**
  * A component of no element, such as the one {@link fromXmlString} gives for the parsed document, is written as the
  * elements in it. Written as itself, it would be an `<undefined>` element, which Word can't open.
  *
  * The component itself is still returned, rather than its element, because code written for earlier versions takes
  * the element from its children.
  *
  * @internal
  */
  get writtenAs() {
    return this.rootKey === void 0 ? this.root.filter((child2) => typeof child2 !== "string") : void 0;
  }
  /**
  * Prepares this element for XML serialization. A component of no element written by itself, rather than among a
  * parent's children, such as by the formatter or by an earlier copy of docx, is written as the one element in it.
  *
  * @param context - The serialization context
  * @returns The XML-serializable object
  */
  prepForXml(context) {
    const parts = this.writtenAs;
    return (parts === null || parts === void 0 ? void 0 : parts.length) === 1 ? parts[0].prepForXml(context) : super.prepForXml(context);
  }
};
var ImportedRootElementAttributes = class extends XmlComponent {
  /**
  * Creates an ImportedRootElementAttributes component.
  *
  * @param _attr - The attributes object to pass through
  */
  constructor(_attr) {
    super("");
    _defineProperty(this, "_attr", void 0);
    this._attr = _attr;
  }
  /**
  * Prepares the attributes for XML serialization.
  *
  * @param _ - Context (unused)
  * @returns Object with _attr key containing the raw attributes
  */
  prepForXml(_) {
    return { _attr: this._attr };
  }
};
var InitializableXmlComponent = class extends XmlComponent {
  /**
  * Creates a new InitializableXmlComponent.
  *
  * @param rootKey - The XML element name
  * @param initComponent - Optional component to copy children from
  */
  constructor(rootKey, initComponent) {
    super(rootKey);
    if (initComponent) this.root = initComponent.root;
  }
};
var decimalNumber = (val) => {
  if (!Number.isFinite(val)) throw new Error(`Invalid value '${val}' specified. Must be an integer.`);
  return Math.floor(val);
};
var wholeNumber = (val) => typeof val === "number" ? decimalNumber(val) : val;
var unsignedDecimalNumber = (val) => {
  const value = decimalNumber(val);
  if (value < 0) throw new Error(`Invalid value '${val}' specified. Must be a positive integer.`);
  return value;
};
var hexBinary = (val, length) => {
  const expectedLength = length * 2;
  if (typeof val !== "string" || !new RegExp(`^[0-9a-fA-F]{${expectedLength}}$`).test(val)) throw new Error(`Invalid hex value '${val}'. Expected ${expectedLength} digit hex value`);
  return val;
};
var uCharHexNumber = (val) => hexBinary(val, 1);
var UNIVERSAL_MEASURE_PATTERN = /^\s*([-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][-+]?\d+)?)\s*(mm|cm|in|pt|pc|pi)$/;
var PERCENTAGE_PATTERN = /^\s*([-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][-+]?\d+)?)\s*%$/;
var NUMBER_PATTERN = /^\s*[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][-+]?\d+)?\s*$/;
var writeAmount = (amount) => {
  const written = `${amount}`;
  return written.includes("e") ? amount.toLocaleString("en-US", {
    maximumFractionDigits: 20,
    useGrouping: false
  }) : written;
};
var readNumberString = (val) => typeof val === "string" && NUMBER_PATTERN.test(val) ? Number(val) : val;
var numberOrMeasure = (val, integer, measure) => {
  const given = readNumberString(val);
  return typeof given === "string" ? measure(given) : integer(given);
};
var parseUniversalMeasure = (val) => {
  const match = typeof val === "string" ? UNIVERSAL_MEASURE_PATTERN.exec(val) : null;
  if (!match) throw new Error(`Invalid universal measure '${val}'. Expected a number followed by mm, cm, in, pt, pc or pi.`);
  const amount = Number(match[1]);
  if (!Number.isFinite(amount)) throw new Error(`Invalid universal measure '${val}'. Expected a finite number followed by mm, cm, in, pt, pc or pi.`);
  return {
    amount,
    unit: match[2]
  };
};
var universalMeasureValue = (val) => {
  const { amount, unit } = parseUniversalMeasure(val);
  return `${writeAmount(amount)}${unit}`;
};
var TWIPS_PER_UNIT = {
  in: 1440,
  cm: 1440 / 2.54,
  mm: 1440 / 25.4,
  pt: 20,
  pc: 240,
  pi: 240
};
var universalMeasureToTwips = (val) => {
  if (typeof val === "number") return val;
  const { amount, unit } = parseUniversalMeasure(val);
  const twips = amount * TWIPS_PER_UNIT[unit];
  if (!Number.isFinite(twips)) throw new Error(`Invalid universal measure '${val}'. Expected an amount small enough to be written in twips.`);
  return twips;
};
var positiveUniversalMeasureValue = (val) => {
  if (parseUniversalMeasure(val).amount < 0) throw new Error(`Invalid value '${val}' specified. Expected a positive number.`);
  return universalMeasureValue(val);
};
var hexColorValue = (val) => {
  if (val === "auto") return val;
  return hexBinary(val.charAt(0) === "#" ? val.substring(1) : val, 3);
};
var signedTwipsMeasureValue = (val) => numberOrMeasure(val, decimalNumber, universalMeasureValue);
var hpsMeasureValue = (val) => numberOrMeasure(val, unsignedDecimalNumber, positiveUniversalMeasureValue);
var twipsMeasureValue = (val) => numberOrMeasure(val, unsignedDecimalNumber, positiveUniversalMeasureValue);
var percentageValue = (val) => {
  const match = typeof val === "string" ? PERCENTAGE_PATTERN.exec(val) : null;
  if (!match) throw new Error(`Invalid percentage value '${val}'. Expected a number followed by %.`);
  const amount = Number(match[1]);
  if (!Number.isFinite(amount)) throw new Error(`Invalid percentage value '${val}'. Expected a finite number followed by %.`);
  return `${writeAmount(amount)}%`;
};
var measurementOrPercentValue = (val) => numberOrMeasure(val, decimalNumber, (measure) => measure.slice(-1) === "%" ? percentageValue(measure) : universalMeasureValue(measure));
var eighthPointMeasureValue = unsignedDecimalNumber;
var pointMeasureValue = unsignedDecimalNumber;
var dateTimeValue = (val) => val.toISOString();
var OnOffElement = class extends XmlComponent {
  /**
  * Creates an OnOffElement.
  *
  * @param name - The XML element name (e.g., "w:b", "w:i")
  * @param val - The boolean value (defaults to true)
  */
  constructor(name, val = true) {
    super(name);
    if (val !== true) this.root.push(new Attributes({ val }));
  }
};
var HpsMeasureElement = class extends XmlComponent {
  /**
  * Creates an HpsMeasureElement.
  *
  * @param name - The XML element name
  * @param val - The measurement value (number in half-points or string with units)
  */
  constructor(name, val) {
    super(name);
    this.root.push(new Attributes({ val: hpsMeasureValue(val) }));
  }
};
var EmptyElement = class extends XmlComponent {
};
var StringValueElement = class extends XmlComponent {
  /**
  * Creates a StringValueElement.
  *
  * @param name - The XML element name
  * @param val - The string value
  */
  constructor(name, val) {
    super(name);
    this.root.push(new Attributes({ val }));
  }
};
var createStringElement = (name, value) => new BuilderElement({
  name,
  attributes: { value: {
    key: "w:val",
    value
  } }
});
var NumberValueElement = class extends XmlComponent {
  /**
  * Creates a NumberValueElement.
  *
  * @param name - The XML element name
  * @param val - The numeric value
  */
  constructor(name, val) {
    super(name);
    this.root.push(new Attributes({ val }));
  }
};
var StringContainer = class extends XmlComponent {
  /**
  * Creates a StringContainer.
  *
  * @param name - The XML element name
  * @param val - The text content
  */
  constructor(name, val) {
    super(name);
    this.root.push(val);
  }
};
var BuilderElement = class extends XmlComponent {
  /**
  * Creates a BuilderElement with the specified configuration.
  *
  * @param config - Element configuration
  * @param config.name - The XML element name
  * @param config.attributes - Optional attributes with explicit key-value pairs
  * @param config.children - Optional child elements
  */
  constructor({ name, attributes, children }) {
    super(name);
    if (attributes) this.root.push(new NextAttributeComponent(attributes));
    if (children) this.root.push(...children);
  }
};
var AlignmentType = {
  /** Align Start: the left in a left-to-right paragraph, and the right in a `bidirectional` (right-to-left) paragraph */
  START: "start",
  /** Align Center */
  CENTER: "center",
  /** Align End: the right in a left-to-right paragraph, and the left in a `bidirectional` (right-to-left) paragraph */
  END: "end",
  /** Justified */
  BOTH: "both",
  /** Medium Kashida Length */
  MEDIUM_KASHIDA: "mediumKashida",
  /** Distribute All Characters Equally */
  DISTRIBUTE: "distribute",
  /** Align to List Tab */
  NUM_TAB: "numTab",
  /** Widest Kashida Length */
  HIGH_KASHIDA: "highKashida",
  /** Low Kashida Length */
  LOW_KASHIDA: "lowKashida",
  /** Thai Language Justification */
  THAI_DISTRIBUTE: "thaiDistribute",
  /** Align Left: a paragraph stays on the left of the page even when it is `bidirectional` (right-to-left) */
  LEFT: "left",
  /** Align Right: a paragraph stays on the right of the page even when it is `bidirectional` (right-to-left) */
  RIGHT: "right",
  /** Justified */
  JUSTIFIED: "both"
};
var createAlignment = (type) => new BuilderElement({
  name: "w:jc",
  attributes: { val: {
    key: "w:val",
    value: type
  } }
});
var COLOR_OOXML_NAMES = {
  dark1: "dk1",
  light1: "lt1",
  dark2: "dk2",
  light2: "lt2",
  accent1: "accent1",
  accent2: "accent2",
  accent3: "accent3",
  accent4: "accent4",
  accent5: "accent5",
  accent6: "accent6",
  hyperlink: "hlink",
  followedHyperlink: "folHlink"
};
var OFFICE_COLORS = {
  dark2: "44546A",
  light2: "E7E6E6",
  accent1: "4472C4",
  accent2: "ED7D31",
  accent3: "A5A5A5",
  accent4: "FFC000",
  accent5: "5B9BD5",
  accent6: "70AD47",
  hyperlink: "0563C1",
  followedHyperlink: "954F72"
};
var OFFICE_SYSTEM_COLORS = {
  dark1: {
    value: "windowText",
    lastColor: "000000"
  },
  light1: {
    value: "window",
    lastColor: "FFFFFF"
  }
};
var rgbColorValue = (name, color) => {
  if (color === "auto") throw new Error(`Invalid theme color ${name} 'auto'. Expected 6 digit hex value`);
  return hexColorValue(color);
};
var themeColorValues = (colors = {}) => Object.fromEntries(Object.keys(COLOR_OOXML_NAMES).map((name) => {
  const color = colors[name];
  const office = name === "dark1" || name === "light1" ? OFFICE_SYSTEM_COLORS[name].lastColor : OFFICE_COLORS[name];
  return [name, color === void 0 ? office : rgbColorValue(name, color)];
}));
var createRgbColor = (name, color) => new BuilderElement({
  name: "a:srgbClr",
  attributes: { value: {
    key: "val",
    value: rgbColorValue(name, color)
  } }
});
var createColor = (name, colors) => {
  const color = colors[name];
  const system = name === "dark1" || name === "light1" ? OFFICE_SYSTEM_COLORS[name] : void 0;
  return new BuilderElement({
    name: `a:${COLOR_OOXML_NAMES[name]}`,
    children: [color === void 0 && system ? new BuilderElement({
      name: "a:sysClr",
      attributes: {
        value: {
          key: "val",
          value: system.value
        },
        lastColor: {
          key: "lastClr",
          value: system.lastColor
        }
      }
    }) : createRgbColor(name, color !== null && color !== void 0 ? color : OFFICE_COLORS[name])]
  });
};
var createColorScheme = (name, colors = {}) => new BuilderElement({
  name: "a:clrScheme",
  attributes: { name: {
    key: "name",
    value: name
  } },
  children: Object.keys(COLOR_OOXML_NAMES).map((color) => createColor(color, colors))
});
var THEME_COLOR_NAMES = /* @__PURE__ */ new Set([
  "dark1",
  "light1",
  "dark2",
  "light2",
  "accent1",
  "accent2",
  "accent3",
  "accent4",
  "accent5",
  "accent6",
  "hyperlink",
  "followedHyperlink"
]);
var THEME_COLOR_SUGGESTIONS = /* @__PURE__ */ new Map([
  ["dk1", "dark1"],
  ["lt1", "light1"],
  ["dk2", "dark2"],
  ["lt2", "light2"],
  ["hlink", "hyperlink"],
  ["folHlink", "followedHyperlink"],
  ["text1", "dark1"],
  ["background1", "light1"],
  ["text2", "dark2"],
  ["background2", "light2"]
]);
var changeValue = (value, option) => {
  if (!(value >= 0 && value <= 100)) throw new Error(`Invalid ${option} ${value}. Expected a number from 0 to 100`);
  return Math.round(255 * (1 - value / 100));
};
var themeColorChange = ({ theme, lighter, darker }) => {
  if (!THEME_COLOR_NAMES.has(theme)) {
    const suggestion = THEME_COLOR_SUGGESTIONS.get(theme);
    throw new Error(`Invalid theme color "${theme}". ${suggestion ? `Did you mean "${suggestion}"?` : `Expected one of ${[...THEME_COLOR_NAMES].join(", ")}`}`);
  }
  if (lighter !== void 0 && darker !== void 0) throw new Error("Invalid theme color. Expected lighter or darker, not both");
  const tint = lighter === void 0 ? void 0 : changeValue(lighter, "lighter");
  const shade = darker === void 0 ? void 0 : changeValue(darker, "darker");
  return {
    tint: tint === 255 ? void 0 : tint,
    shade: shade === 255 ? void 0 : shade
  };
};
var toHsl = (hex) => {
  const [red, green, blue] = [
    0,
    2,
    4
  ].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255);
  const max3 = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const lightness = (max3 + min) / 2;
  const range = max3 - min;
  if (range === 0) return {
    hue: 0,
    saturation: 0,
    lightness
  };
  return {
    hue: (max3 === red ? ((green - blue) / range + 6) % 6 : max3 === green ? (blue - red) / range + 2 : (red - green) / range + 4) * 60,
    saturation: range / (1 - Math.abs(2 * lightness - 1)),
    lightness
  };
};
var toHex = ({ hue, saturation, lightness }) => {
  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const second = chroma * (1 - Math.abs(hue / 60 % 2 - 1));
  const [red, green, blue] = hue < 60 ? [
    chroma,
    second,
    0
  ] : hue < 120 ? [
    second,
    chroma,
    0
  ] : hue < 180 ? [
    0,
    chroma,
    second
  ] : hue < 240 ? [
    0,
    second,
    chroma
  ] : hue < 300 ? [
    second,
    0,
    chroma
  ] : [
    chroma,
    0,
    second
  ];
  const lowest = lightness - chroma / 2;
  return [
    red,
    green,
    blue
  ].map((value) => Math.floor((value + lowest) * 255 + 1e-9).toString(16).padStart(2, "0")).join("").toUpperCase();
};
var applyChange = (hex, { tint, shade }) => {
  if (tint === void 0 && shade === void 0) return hex;
  const hsl = toHsl(hex);
  const lightness = tint === void 0 ? hsl.lightness * shade / 255 : hsl.lightness * tint / 255 + (1 - tint / 255);
  return toHex(_objectSpread2(_objectSpread2({}, hsl), {}, { lightness }));
};
var hexByte = (value) => value === void 0 ? void 0 : value.toString(16).padStart(2, "0").toUpperCase();
var checkColor = (color) => typeof color === "string" ? {
  type: "hex",
  value: hexColorValue(color)
} : {
  type: "theme",
  color,
  change: themeColorChange(color)
};
var colorValues = (checked, colors) => checked.type === "hex" ? { color: checked.value } : {
  color: applyChange(colors[checked.color.theme], checked.change),
  theme: checked.color.theme,
  tint: hexByte(checked.change.tint),
  shade: hexByte(checked.change.shade)
};
var OFFICE_THEME_COLORS = themeColorValues();
var ColorAttributeComponent = class extends BaseXmlComponent {
  /**
  * @throws If a color isn't valid
  */
  constructor(attributes) {
    super("_attr");
    _defineProperty(this, "attributes", void 0);
    this.attributes = attributes.map((attribute2) => "keys" in attribute2 ? {
      keys: attribute2.keys,
      color: attribute2.color === void 0 ? void 0 : checkColor(attribute2.color)
    } : attribute2);
  }
  prepForXml(context) {
    var _context$file$Theme$C, _context$file;
    const themeColors = (_context$file$Theme$C = (_context$file = context.file) === null || _context$file === void 0 || (_context$file = _context$file.Theme) === null || _context$file === void 0 ? void 0 : _context$file.Colors) !== null && _context$file$Theme$C !== void 0 ? _context$file$Theme$C : OFFICE_THEME_COLORS;
    const entries = this.attributes.flatMap((attribute2) => {
      if (!("keys" in attribute2)) return [[attribute2.key, attribute2.value]];
      if (attribute2.color === void 0) return [];
      const { keys } = attribute2;
      const values = colorValues(attribute2.color, themeColors);
      return [
        [keys.color, values.color],
        [keys.theme, values.theme],
        [keys.tint, values.tint],
        [keys.shade, values.shade]
      ];
    });
    return { _attr: Object.fromEntries(entries.filter(([, value]) => value !== void 0)) };
  }
};
var ColorElement = class extends XmlComponent {
  constructor(name, attributes) {
    super(name);
    this.root.push(new ColorAttributeComponent(attributes));
  }
};
var createColorElement = (name, attributes) => new ColorElement(name, attributes);
var COLOR_ATTRIBUTES = {
  color: "w:color",
  theme: "w:themeColor",
  tint: "w:themeTint",
  shade: "w:themeShade"
};
var createBorderElement = (elementName, { color, size, space, style }) => createColorElement(elementName, [
  {
    key: "w:val",
    value: style
  },
  {
    keys: COLOR_ATTRIBUTES,
    color
  },
  {
    key: "w:sz",
    value: size === void 0 ? void 0 : eighthPointMeasureValue(size)
  },
  {
    key: "w:space",
    value: space === void 0 ? void 0 : pointMeasureValue(space)
  }
]);
var BorderStyle = {
  /** a single line */
  SINGLE: "single",
  /** a line with a series of alternating thin and thick strokes */
  DASH_DOT_STROKED: "dashDotStroked",
  /** a dashed line */
  DASHED: "dashed",
  /** a dashed line with small gaps */
  DASH_SMALL_GAP: "dashSmallGap",
  /** a line with alternating dots and dashes */
  DOT_DASH: "dotDash",
  /** a line with a repeating dot - dot - dash sequence */
  DOT_DOT_DASH: "dotDotDash",
  /** a dotted line */
  DOTTED: "dotted",
  /** a double line */
  DOUBLE: "double",
  /** a double wavy line */
  DOUBLE_WAVE: "doubleWave",
  /** an inset set of lines */
  INSET: "inset",
  /** no border */
  NIL: "nil",
  /** no border */
  NONE: "none",
  /** an outset set of lines */
  OUTSET: "outset",
  /** a single line */
  THICK: "thick",
  /** a thick line contained within a thin line with a large-sized intermediate gap */
  THICK_THIN_LARGE_GAP: "thickThinLargeGap",
  /** a thick line contained within a thin line with a medium-sized intermediate gap */
  THICK_THIN_MEDIUM_GAP: "thickThinMediumGap",
  /** a thick line contained within a thin line with a small intermediate gap */
  THICK_THIN_SMALL_GAP: "thickThinSmallGap",
  /** a thin line contained within a thick line with a large-sized intermediate gap */
  THIN_THICK_LARGE_GAP: "thinThickLargeGap",
  /** a thick line contained within a thin line with a medium-sized intermediate gap */
  THIN_THICK_MEDIUM_GAP: "thinThickMediumGap",
  /** a thick line contained within a thin line with a small intermediate gap */
  THIN_THICK_SMALL_GAP: "thinThickSmallGap",
  /** a thin-thick-thin line with a large gap */
  THIN_THICK_THIN_LARGE_GAP: "thinThickThinLargeGap",
  /** a thin-thick-thin line with a medium gap */
  THIN_THICK_THIN_MEDIUM_GAP: "thinThickThinMediumGap",
  /** a thin-thick-thin line with a small gap */
  THIN_THICK_THIN_SMALL_GAP: "thinThickThinSmallGap",
  /** a three-staged gradient line, getting darker towards the paragraph */
  THREE_D_EMBOSS: "threeDEmboss",
  /** a three-staged gradient like, getting darker away from the paragraph */
  THREE_D_ENGRAVE: "threeDEngrave",
  /** a triple line */
  TRIPLE: "triple",
  /** a wavy line */
  WAVE: "wave"
};
var Border = class extends IgnoreIfEmptyXmlComponent {
  constructor(options) {
    super("w:pBdr");
    if (options.top) this.root.push(createBorderElement("w:top", options.top));
    if (options.left) this.root.push(createBorderElement("w:left", options.left));
    if (options.bottom) this.root.push(createBorderElement("w:bottom", options.bottom));
    if (options.right) this.root.push(createBorderElement("w:right", options.right));
    if (options.between) this.root.push(createBorderElement("w:between", options.between));
  }
};
var ThematicBreak = class extends Border {
  /**
  * @param borders - The paragraph's other borders. A `bottom` among them, as in a paragraph's `border`, gives way to
  * the line
  */
  constructor(borders = {}) {
    super(_objectSpread2(_objectSpread2({}, borders), {}, { bottom: {
      color: "auto",
      space: 1,
      style: BorderStyle.SINGLE,
      size: 6
    } }));
  }
};
var createIndent = ({ start, end, left, right, hanging, firstLine, firstLineChars }) => new BuilderElement({
  name: "w:ind",
  attributes: {
    start: {
      key: "w:start",
      value: start === void 0 ? void 0 : signedTwipsMeasureValue(start)
    },
    end: {
      key: "w:end",
      value: end === void 0 ? void 0 : signedTwipsMeasureValue(end)
    },
    left: {
      key: "w:left",
      value: left === void 0 ? void 0 : signedTwipsMeasureValue(left)
    },
    right: {
      key: "w:right",
      value: right === void 0 ? void 0 : signedTwipsMeasureValue(right)
    },
    hanging: {
      key: "w:hanging",
      value: hanging === void 0 ? void 0 : twipsMeasureValue(hanging)
    },
    firstLine: {
      key: "w:firstLine",
      value: firstLine === void 0 ? void 0 : twipsMeasureValue(firstLine)
    },
    firstLineChars: {
      key: "w:firstLineChars",
      value: firstLineChars === void 0 ? void 0 : decimalNumber(firstLineChars)
    }
  }
});
var createBreak = () => new BuilderElement({ name: "w:br" });
var FieldCharacterType = {
  BEGIN: "begin",
  END: "end",
  SEPARATE: "separate"
};
var createFieldChar = (type, dirty, locked) => new BuilderElement({
  name: "w:fldChar",
  attributes: {
    type: {
      key: "w:fldCharType",
      value: type
    },
    dirty: {
      key: "w:dirty",
      value: dirty
    },
    locked: {
      key: "w:fldLock",
      value: locked
    }
  }
});
var createBegin = (dirty, locked) => createFieldChar(FieldCharacterType.BEGIN, dirty, locked);
var dirtyWithoutPageNumbers = /* @__PURE__ */ new WeakSet();
var BeginDirtyWithoutPageNumbers = class extends BuilderElement {
  constructor() {
    super({
      name: "w:fldChar",
      attributes: {
        type: {
          key: "w:fldCharType",
          value: FieldCharacterType.BEGIN
        },
        dirty: {
          key: "w:dirty",
          value: true
        }
      }
    });
  }
  prepForXml(context) {
    const xml = super.prepForXml(context);
    dirtyWithoutPageNumbers.add(xml);
    return xml;
  }
};
var createBeginDirtyWithoutPageNumbers = () => new BeginDirtyWithoutPageNumbers();
var isDirtyWithoutPageNumbers = (element) => typeof element === "object" && element !== null && dirtyWithoutPageNumbers.has(element);
var createSeparate = (dirty) => createFieldChar(FieldCharacterType.SEPARATE, dirty);
var createEnd = (dirty) => createFieldChar(FieldCharacterType.END, dirty);
var SpaceType = {
  DEFAULT: "default",
  PRESERVE: "preserve"
};
var TextAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", { space: "xml:space" });
  }
};
var Page = class extends XmlComponent {
  constructor() {
    super("w:instrText");
    this.root.push(new TextAttributes({ space: SpaceType.PRESERVE }));
    this.root.push("PAGE");
  }
};
var NumberOfPages = class extends XmlComponent {
  constructor() {
    super("w:instrText");
    this.root.push(new TextAttributes({ space: SpaceType.PRESERVE }));
    this.root.push("NUMPAGES");
  }
};
var NumberOfPagesSection = class extends XmlComponent {
  constructor() {
    super("w:instrText");
    this.root.push(new TextAttributes({ space: SpaceType.PRESERVE }));
    this.root.push("SECTIONPAGES");
  }
};
var CurrentSection = class extends XmlComponent {
  constructor() {
    super("w:instrText");
    this.root.push(new TextAttributes({ space: SpaceType.PRESERVE }));
    this.root.push("SECTION");
  }
};
var createShading = ({ fill, color, type }) => createColorElement("w:shd", [
  {
    keys: {
      color: "w:fill",
      theme: "w:themeFill",
      tint: "w:themeFillTint",
      shade: "w:themeFillShade"
    },
    color: fill
  },
  {
    keys: COLOR_ATTRIBUTES,
    color
  },
  {
    key: "w:val",
    value: type !== null && type !== void 0 ? type : ShadingType.CLEAR
  }
]);
var ShadingType = {
  /** Clear shading - no pattern, fill color only */
  CLEAR: "clear",
  DIAGONAL_CROSS: "diagCross",
  DIAGONAL_STRIPE: "diagStripe",
  HORIZONTAL_CROSS: "horzCross",
  HORIZONTAL_STRIPE: "horzStripe",
  NIL: "nil",
  PERCENT_5: "pct5",
  PERCENT_10: "pct10",
  PERCENT_12: "pct12",
  PERCENT_15: "pct15",
  PERCENT_20: "pct20",
  PERCENT_25: "pct25",
  PERCENT_30: "pct30",
  PERCENT_35: "pct35",
  PERCENT_37: "pct37",
  PERCENT_40: "pct40",
  PERCENT_45: "pct45",
  PERCENT_50: "pct50",
  PERCENT_55: "pct55",
  PERCENT_60: "pct60",
  PERCENT_62: "pct62",
  PERCENT_65: "pct65",
  PERCENT_70: "pct70",
  PERCENT_75: "pct75",
  PERCENT_80: "pct80",
  PERCENT_85: "pct85",
  PERCENT_87: "pct87",
  PERCENT_90: "pct90",
  PERCENT_95: "pct95",
  REVERSE_DIAGONAL_STRIPE: "reverseDiagStripe",
  SOLID: "solid",
  THIN_DIAGONAL_CROSS: "thinDiagCross",
  THIN_DIAGONAL_STRIPE: "thinDiagStripe",
  THIN_HORIZONTAL_CROSS: "thinHorzCross",
  THIN_REVERSE_DIAGONAL_STRIPE: "thinReverseDiagStripe",
  THIN_VERTICAL_STRIPE: "thinVertStripe",
  VERTICAL_STRIPE: "vertStripe"
};
var ChangeAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", {
      id: "w:id",
      author: "w:author",
      date: "w:date"
    });
  }
};
var DeletionTrackChange = class extends XmlComponent {
  constructor(options) {
    super("w:del");
    this.root.push(new ChangeAttributes({
      id: options.id,
      author: options.author,
      date: options.date
    }));
  }
};
var InsertionTrackChange = class extends XmlComponent {
  constructor(options) {
    super("w:ins");
    this.root.push(new ChangeAttributes({
      id: options.id,
      author: options.author,
      date: options.date
    }));
  }
};
var createEastAsianLayout = ({ twoLinesInOne, brackets, horizontalInVertical, fitToLine, group }) => new BuilderElement({
  name: "w:eastAsianLayout",
  attributes: {
    id: {
      key: "w:id",
      value: group === void 0 ? void 0 : decimalNumber(group)
    },
    combine: {
      key: "w:combine",
      value: twoLinesInOne
    },
    combineBrackets: {
      key: "w:combineBrackets",
      value: brackets
    },
    vert: {
      key: "w:vert",
      value: horizontalInVertical
    },
    vertCompress: {
      key: "w:vertCompress",
      value: fitToLine
    }
  }
});
var EmphasisMarkType = {
  /** Dot emphasis mark */
  DOT: "dot"
};
var createEmphasisMark = (emphasisMarkType = EmphasisMarkType.DOT) => new BuilderElement({
  name: "w:em",
  attributes: { val: {
    key: "w:val",
    value: emphasisMarkType
  } }
});
var urlAlphabet = "57X6y3wQZNzYjJB2L_10pxbackgroundhimselfUTF-8DEMOGRAPHICSVqvt4KW9";
var customAlphabet = (alphabet, defaultSize = 21) => {
  return (size = defaultSize) => {
    let id = "";
    let i3 = size | 0;
    while (i3-- > 0) id += alphabet[Math.random() * alphabet.length | 0];
    return id;
  };
};
var nanoid = (size = 21) => {
  let id = "";
  let i3 = size | 0;
  while (i3-- > 0) id += urlAlphabet[Math.random() * 64 | 0];
  return id;
};
var paddedWords = (data) => {
  const words = new Int32Array(Math.ceil((data.length + 9) / 64) * 16);
  for (let index = 0; index < data.length; index++) words[index >> 2] |= data[index] << 24 - (index & 3) * 8;
  words[data.length >> 2] |= 128 << 24 - (data.length & 3) * 8;
  words[words.length - 2] = Math.floor(data.length / 536870912);
  words[words.length - 1] = data.length * 8;
  return words;
};
var bytesOfWords = (words) => {
  const bytes = new Uint8Array(words.length * 4);
  for (let index = 0; index < bytes.length; index++) bytes[index] = words[index >> 2] >>> 24 - (index & 3) * 8;
  return bytes;
};
var rotateRight = (word, bits3) => word >>> bits3 | word << 32 - bits3;
var SHA1_ROUND_CONSTANTS = Int32Array.of(1518500249, 1859775393, 2400959708, 3395469782);
var SHA256_ROUND_CONSTANTS = Int32Array.of(1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298);
var SHA256_INITIAL_HASH = [
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
];
var sha256Schedule = /* @__PURE__ */ new Int32Array(64);
var sha256 = (data) => {
  const words = paddedWords(data);
  const schedule = sha256Schedule;
  let [h0, h1, h2, h3, h4, h5, h6, h7] = SHA256_INITIAL_HASH;
  for (let block = 0; block < words.length; block += 16) {
    schedule.set(words.subarray(block, block + 16));
    for (let t = 16; t < 64; t++) {
      const early = schedule[t - 15];
      const late = schedule[t - 2];
      schedule[t] = schedule[t - 16] + (rotateRight(early, 7) ^ rotateRight(early, 18) ^ early >>> 3) + schedule[t - 7] + (rotateRight(late, 17) ^ rotateRight(late, 19) ^ late >>> 10);
    }
    let [a, b, c, d, e, f, g, h] = [
      h0,
      h1,
      h2,
      h3,
      h4,
      h5,
      h6,
      h7
    ];
    for (let t = 0; t < 64; t++) {
      const first = h + (rotateRight(e, 6) ^ rotateRight(e, 11) ^ rotateRight(e, 25)) + (e & f ^ ~e & g) + SHA256_ROUND_CONSTANTS[t] + schedule[t] | 0;
      const second = (rotateRight(a, 2) ^ rotateRight(a, 13) ^ rotateRight(a, 22)) + (a & b ^ a & c ^ b & c) | 0;
      h = g;
      g = f;
      f = e;
      e = d + first | 0;
      d = c;
      c = b;
      b = a;
      a = first + second | 0;
    }
    [h0, h1, h2, h3, h4, h5, h6, h7] = [
      h0 + a | 0,
      h1 + b | 0,
      h2 + c | 0,
      h3 + d | 0,
      h4 + e | 0,
      h5 + f | 0,
      h6 + g | 0,
      h7 + h | 0
    ];
  }
  return bytesOfWords([
    h0,
    h1,
    h2,
    h3,
    h4,
    h5,
    h6,
    h7
  ]);
};
var convertInchesToTwip = (inches) => Math.floor(inches * 72 * 20);
var uniqueNumericIdCreator = (initial = 0) => {
  let currentCount = initial;
  return () => ++currentCount;
};
var abstractNumUniqueNumericIdGen = (highestTakenId = 0) => uniqueNumericIdCreator(highestTakenId);
var concreteNumUniqueNumericIdGen = (highestTakenId = 0) => uniqueNumericIdCreator(highestTakenId + 1);
var docPropertiesUniqueNumericIdGen = () => uniqueNumericIdCreator();
var docPropertiesUniqueNumericId = docPropertiesUniqueNumericIdGen();
var bookmarkUniqueNumericIdGen = () => uniqueNumericIdCreator();
var bookmarkUniqueNumericId = bookmarkUniqueNumericIdGen();
var fitTextUniqueNumericIdGen = uniqueNumericIdCreator();
var fitTextUniqueNumericId = () => -fitTextUniqueNumericIdGen();
var uniqueId = () => nanoid().toLowerCase();
var generateUuidPart = (count) => customAlphabet("1234567890abcdef", count)();
var uniqueUuid = () => `${generateUuidPart(8)}-${generateUuidPart(4)}-${generateUuidPart(4)}-${generateUuidPart(4)}-${generateUuidPart(12)}`;
var encodeUtf8 = (str2) => new Uint8Array(new TextEncoder().encode(str2));
var createFitText = ({ width, group }) => new BuilderElement({
  name: "w:fitText",
  attributes: {
    val: {
      key: "w:val",
      value: Math.round(universalMeasureToTwips(twipsMeasureValue(width)))
    },
    id: {
      key: "w:id",
      value: group === void 0 ? fitTextUniqueNumericId() : decimalNumber(group)
    }
  }
});
var CharacterSpacing = class extends XmlComponent {
  constructor(value) {
    super("w:spacing");
    this.root.push(new Attributes({ val: signedTwipsMeasureValue(value) }));
  }
};
var Color = class extends XmlComponent {
  constructor(color) {
    super("w:color");
    this.root.push(new ColorAttributeComponent([{
      keys: _objectSpread2(_objectSpread2({}, COLOR_ATTRIBUTES), {}, { color: "w:val" }),
      color
    }]));
  }
};
var Highlight = class extends XmlComponent {
  constructor(color) {
    super("w:highlight");
    this.root.push(new Attributes({ val: color }));
  }
};
var createLanguageComponent = (options, name = "w:lang") => new BuilderElement({
  name,
  attributes: {
    value: {
      key: "w:val",
      value: options.value
    },
    eastAsia: {
      key: "w:eastAsia",
      value: options.eastAsia
    },
    bidirectional: {
      key: "w:bidi",
      value: options.bidirectional
    }
  }
});
var createRunFonts = (nameOrAttrs, hint) => {
  if (typeof nameOrAttrs === "string") {
    const name = nameOrAttrs;
    return new BuilderElement({
      name: "w:rFonts",
      attributes: {
        ascii: {
          key: "w:ascii",
          value: name
        },
        cs: {
          key: "w:cs",
          value: name
        },
        eastAsia: {
          key: "w:eastAsia",
          value: name
        },
        hAnsi: {
          key: "w:hAnsi",
          value: name
        },
        hint: {
          key: "w:hint",
          value: hint
        }
      }
    });
  }
  if ("theme" in nameOrAttrs) {
    const theme = nameOrAttrs.theme === "headings" ? "major" : "minor";
    return new BuilderElement({
      name: "w:rFonts",
      attributes: {
        ascii: {
          key: "w:asciiTheme",
          value: `${theme}HAnsi`
        },
        eastAsia: {
          key: "w:eastAsiaTheme",
          value: `${theme}EastAsia`
        },
        hAnsi: {
          key: "w:hAnsiTheme",
          value: `${theme}HAnsi`
        },
        cs: {
          key: "w:cstheme",
          value: `${theme}Bidi`
        }
      }
    });
  }
  const attrs = nameOrAttrs;
  return new BuilderElement({
    name: "w:rFonts",
    attributes: {
      ascii: {
        key: "w:ascii",
        value: attrs.ascii
      },
      cs: {
        key: "w:cs",
        value: attrs.cs
      },
      eastAsia: {
        key: "w:eastAsia",
        value: attrs.eastAsia
      },
      hAnsi: {
        key: "w:hAnsi",
        value: attrs.hAnsi
      },
      hint: {
        key: "w:hint",
        value: attrs.hint
      }
    }
  });
};
var createVerticalAlignRun = (type) => new BuilderElement({
  name: "w:vertAlign",
  attributes: { val: {
    key: "w:val",
    value: type
  } }
});
var createSuperScript = () => createVerticalAlignRun("superscript");
var createSubScript = () => createVerticalAlignRun("subscript");
var UnderlineType = {
  /** Single underline */
  SINGLE: "single",
  /** Underline words only (not spaces) */
  WORDS: "words",
  /** Double underline */
  DOUBLE: "double",
  /** Thick single underline */
  THICK: "thick",
  /** Dotted underline */
  DOTTED: "dotted",
  /** Heavy dotted underline */
  DOTTEDHEAVY: "dottedHeavy",
  /** Dashed underline */
  DASH: "dash",
  /** Heavy dashed underline */
  DASHEDHEAVY: "dashedHeavy",
  /** Long dashed underline */
  DASHLONG: "dashLong",
  /** Heavy long dashed underline */
  DASHLONGHEAVY: "dashLongHeavy",
  /** Dot-dash underline */
  DOTDASH: "dotDash",
  /** Heavy dot-dash underline */
  DASHDOTHEAVY: "dashDotHeavy",
  /** Dot-dot-dash underline */
  DOTDOTDASH: "dotDotDash",
  /** Heavy dot-dot-dash underline */
  DASHDOTDOTHEAVY: "dashDotDotHeavy",
  /** Wave underline */
  WAVE: "wave",
  /** Heavy wave underline */
  WAVYHEAVY: "wavyHeavy",
  /** Double wave underline */
  WAVYDOUBLE: "wavyDouble",
  /** No underline */
  NONE: "none"
};
var createUnderline = (underlineType = UnderlineType.SINGLE, color) => createColorElement("w:u", [{
  key: "w:val",
  value: underlineType
}, {
  keys: COLOR_ATTRIBUTES,
  color
}]);
var RunProperties = class extends IgnoreIfEmptyXmlComponent {
  constructor(options, includeIfEmpty) {
    var _options$boldComplexS, _options$italicsCompl;
    super("w:rPr", includeIfEmpty);
    if (!options) return;
    if (options.style) this.push(new StringValueElement("w:rStyle", options.style));
    if (options.font) {
      if (typeof options.font === "string") this.push(createRunFonts(options.font));
      else if ("name" in options.font) this.push(createRunFonts(options.font.name, options.font.hint));
      else this.push(createRunFonts(options.font));
    }
    if (options.bold !== void 0) this.push(new OnOffElement("w:b", options.bold));
    const boldComplexScript = (_options$boldComplexS = options.boldComplexScript) !== null && _options$boldComplexS !== void 0 ? _options$boldComplexS : options.bold;
    if (boldComplexScript !== void 0) this.push(new OnOffElement("w:bCs", boldComplexScript));
    if (options.italics !== void 0) this.push(new OnOffElement("w:i", options.italics));
    const italicsComplexScript = (_options$italicsCompl = options.italicsComplexScript) !== null && _options$italicsCompl !== void 0 ? _options$italicsCompl : options.italics;
    if (italicsComplexScript !== void 0) this.push(new OnOffElement("w:iCs", italicsComplexScript));
    if (options.smallCaps !== void 0) this.push(new OnOffElement("w:smallCaps", options.smallCaps));
    else if (options.allCaps !== void 0) this.push(new OnOffElement("w:caps", options.allCaps));
    if (options.strike !== void 0) this.push(new OnOffElement("w:strike", options.strike));
    if (options.doubleStrike !== void 0) this.push(new OnOffElement("w:dstrike", options.doubleStrike));
    if (options.emboss !== void 0) this.push(new OnOffElement("w:emboss", options.emboss));
    if (options.imprint !== void 0) this.push(new OnOffElement("w:imprint", options.imprint));
    if (options.noProof !== void 0) this.push(new OnOffElement("w:noProof", options.noProof));
    if (options.snapToGrid !== void 0) this.push(new OnOffElement("w:snapToGrid", options.snapToGrid));
    if (options.vanish !== void 0) this.push(new OnOffElement("w:vanish", options.vanish));
    if (options.color) this.push(new Color(options.color));
    if (options.characterSpacing) this.push(new CharacterSpacing(options.characterSpacing));
    if (options.scale !== void 0) this.push(new NumberValueElement("w:w", wholeNumber(options.scale)));
    if (options.kern) this.push(new HpsMeasureElement("w:kern", options.kern));
    if (options.position) this.push(new StringValueElement("w:position", options.position));
    if (options.size !== void 0) this.push(new HpsMeasureElement("w:sz", options.size));
    const szCs = options.sizeComplexScript === void 0 || options.sizeComplexScript === true ? options.size : options.sizeComplexScript;
    if (szCs) this.push(new HpsMeasureElement("w:szCs", szCs));
    if (options.highlight) this.push(new Highlight(options.highlight));
    if (options.underline) this.push(createUnderline(options.underline.type, options.underline.color));
    if (options.effect) this.push(new StringValueElement("w:effect", options.effect));
    if (options.border) this.push(createBorderElement("w:bdr", options.border));
    if (options.shading) this.push(createShading(options.shading));
    if (options.fitText) this.push(createFitText(options.fitText));
    if (options.subScript) this.push(createSubScript());
    if (options.superScript) this.push(createSuperScript());
    if (options.rightToLeft !== void 0) this.push(new OnOffElement("w:rtl", options.rightToLeft));
    if (options.emphasisMark) this.push(createEmphasisMark(options.emphasisMark.type));
    if (options.language) this.push(createLanguageComponent(options.language));
    if (options.eastAsianLayout) this.push(createEastAsianLayout(options.eastAsianLayout));
    if (options.specVanish !== void 0) this.push(new OnOffElement("w:specVanish", options.specVanish));
    if (options.math !== void 0) this.push(new OnOffElement("w:oMath", options.math));
    if (options.revision) this.push(new RunPropertiesChange(options.revision));
  }
  push(item) {
    this.root.push(item);
  }
};
var ParagraphRunProperties = class extends RunProperties {
  constructor(options) {
    super(options);
    this.root.unshift(...(options === null || options === void 0 ? void 0 : options.insertion) ? [new InsertionTrackChange(options.insertion)] : [], ...(options === null || options === void 0 ? void 0 : options.deletion) ? [new DeletionTrackChange(options.deletion)] : []);
  }
};
var RunPropertiesChange = class extends XmlComponent {
  constructor(options) {
    super("w:rPrChange");
    this.root.push(new ChangeAttributes({
      id: options.id,
      author: options.author,
      date: options.date
    }));
    this.addChildElement(new RunProperties(options, true));
  }
};
var Text = class extends XmlComponent {
  constructor(options) {
    super("w:t");
    if (typeof options === "string") {
      this.root.push(new TextAttributes({ space: SpaceType.PRESERVE }));
      this.root.push(options);
    } else {
      var _options$space;
      this.root.push(new TextAttributes({ space: (_options$space = options.space) !== null && _options$space !== void 0 ? _options$space : SpaceType.DEFAULT }));
      this.root.push(options.text);
    }
  }
};
var LINE_ENDING = /\r\n?|[\n\v]/;
var textWithBreaks = (text, write2) => {
  const lines = text.split(LINE_ENDING);
  return lines.length === 1 ? [write2(text)] : lines.flatMap((line, index) => [...index > 0 ? [createBreak()] : [], ...line === "" ? [] : [write2(line)]]);
};
var PageNumber = {
  /** Inserts the current page number */
  CURRENT: "CURRENT",
  /** Inserts the total number of pages in the document */
  TOTAL_PAGES: "TOTAL_PAGES",
  /** Inserts the total number of pages in the current section */
  TOTAL_PAGES_IN_SECTION: "TOTAL_PAGES_IN_SECTION",
  /** Inserts the current section number */
  CURRENT_SECTION: "SECTION"
};
var pageNumberFieldOf = (child2) => {
  switch (child2) {
    case PageNumber.CURRENT:
      return [
        createBegin(),
        new Page(),
        createSeparate(),
        createEnd()
      ];
    case PageNumber.TOTAL_PAGES:
      return [
        createBegin(),
        new NumberOfPages(),
        createSeparate(),
        createEnd()
      ];
    case PageNumber.TOTAL_PAGES_IN_SECTION:
      return [
        createBegin(),
        new NumberOfPagesSection(),
        createSeparate(),
        createEnd()
      ];
    case PageNumber.CURRENT_SECTION:
      return [
        createBegin(),
        new CurrentSection(),
        createSeparate(),
        createEnd()
      ];
    default:
      return;
  }
};
var Run = class Run2 extends XmlComponent {
  constructor(options) {
    super("w:r");
    _defineProperty(this, "properties", void 0);
    _defineProperty(this, "following", []);
    this.properties = new RunProperties(options);
    this.root.push(this.properties);
    if (options.break) for (let i3 = 0; i3 < options.break; i3++) this.root.push(createBreak());
    if (options.children) for (const [index, child2] of options.children.entries()) {
      if (elementOf(child2) === "w:r") {
        const rest = options.children.slice(index + 1);
        this.following = [child2, ...rest.length > 0 ? [new Run2(_objectSpread2(_objectSpread2({}, options), {}, {
          break: void 0,
          children: rest
        }))] : []];
        break;
      }
      if (typeof child2 === "string") {
        const field = pageNumberFieldOf(child2);
        if (field) {
          const rest = options.children.slice(index + 1);
          const runOf = (children) => new Run2(_objectSpread2(_objectSpread2({}, options), {}, {
            break: void 0,
            children
          }));
          const beginsHere = this.root.length === 1;
          if (beginsHere) this.root.push(field[0]);
          const parts = beginsHere ? field.slice(1) : field;
          this.following = [...parts.map((part) => runOf([part])), ...rest.length > 0 ? [runOf(rest)] : []];
          break;
        }
        this.pushText(child2);
        continue;
      }
      this.root.push(child2);
    }
    else if (options.text !== void 0) this.pushText(options.text);
  }
  pushText(text) {
    for (const component of textWithBreaks(text, (line) => new Text(line))) this.root.push(component);
  }
  get writtenAs() {
    return this.following.length > 0 ? [this, ...this.following.flatMap((run) => {
      var _run$writtenAs;
      return (_run$writtenAs = run.writtenAs) !== null && _run$writtenAs !== void 0 ? _run$writtenAs : run;
    })] : void 0;
  }
};
var TextRun = class extends Run {
  constructor(options) {
    super(typeof options === "string" ? { text: options } : options);
  }
};
var TargetModeType = {
  /** Target is external to the package (e.g., hyperlink to a URL) */
  EXTERNAL: "External"
};
var createRelationship = (id, type, target, targetMode) => new BuilderElement({
  name: "Relationship",
  attributes: {
    id: {
      key: "Id",
      value: id
    },
    type: {
      key: "Type",
      value: type
    },
    target: {
      key: "Target",
      value: target
    },
    targetMode: {
      key: "TargetMode",
      value: targetMode
    }
  }
});
var createHyperlinkClick = (linkId, hasXmlNs) => new BuilderElement({
  name: "a:hlinkClick",
  attributes: _objectSpread2(_objectSpread2({}, hasXmlNs ? { xmlns: {
    key: "xmlns:a",
    value: "http://schemas.openxmlformats.org/drawingml/2006/main"
  } } : {}), {}, { id: {
    key: "r:id",
    value: `rId${linkId}`
  } })
});
var DrawingLink = class {
  constructor(link) {
    _defineProperty(this, "link", void 0);
    _defineProperty(this, "linkId", uniqueId());
    _defineProperty(this, "addedTo", /* @__PURE__ */ new WeakSet());
    this.link = link;
  }
  createClick(declareNamespace) {
    return createHyperlinkClick(this.linkId, declareNamespace);
  }
  addRelationship(context) {
    const relationships = context.viewWrapper.Relationships;
    if (this.addedTo.has(relationships)) return;
    this.addedTo.add(relationships);
    relationships.addRelationship(this.linkId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", this.link, this.link.startsWith("#") ? void 0 : TargetModeType.EXTERNAL);
  }
};
var LARGEST_ROMAN = 32767;
var LARGEST_LETTERS = 780;
var ROMAN = [
  [1e3, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"]
];
var roman = (value) => value <= LARGEST_ROMAN ? ROMAN.reduce(({ rest, text }, [amount, numeral]) => ({
  rest: rest % amount,
  text: text + numeral.repeat(Math.floor(rest / amount))
}), {
  rest: value,
  text: ""
}).text : void 0;
var letters = (value) => value === 0 ? "" : value <= LARGEST_LETTERS ? String.fromCharCode(65 + (value - 1) % 26).repeat(Math.ceil(value / 26)) : void 0;
var ordinal = (value) => {
  var _ref;
  return `${value}${value % 100 >= 11 && value % 100 <= 13 ? "th" : (_ref = [
    "th",
    "st",
    "nd",
    "rd"
  ][value % 10]) !== null && _ref !== void 0 ? _ref : "th"}`;
};
var numberWriterOf = (format) => {
  const small = format.charAt(0) !== format.charAt(0).toUpperCase();
  const inCase = (write2) => (value) => {
    var _write;
    return small ? (_write = write2(value)) === null || _write === void 0 ? void 0 : _write.toLowerCase() : write2(value);
  };
  switch (format.toLowerCase()) {
    case "arabic":
      return String;
    case "roman":
      return inCase(roman);
    case "alphabetic":
      return inCase(letters);
    case "ordinal":
      return (value) => value > 0 ? ordinal(value) : void 0;
    case "arabicdash":
      return (value) => `- ${value} -`;
    default:
      return;
  }
};
var PLAIN_FORMATS = /* @__PURE__ */ new Set([
  "mergeformat",
  "charformat",
  "mergeformatinet"
]);
var CASE_FORMATS = /* @__PURE__ */ new Set([
  "upper",
  "lower",
  "firstcap",
  "caps"
]);
var isNumberPicture = (picture) => /^[#0,]*[#0][#0,]*$/.test(picture);
var inNumberPicture = (value, picture) => {
  const zeros = [...picture].filter((character) => character === "0").length;
  const places = zeros + [...picture].filter((character) => character === "#").length;
  const digits = String(value).padStart(zeros, "0");
  if (digits.length < places || zeros === 0 && value === 0) return;
  return picture.includes(",") ? digits.replace(/\B(?=(\d{3})+$)/g, ",") : digits;
};
var inCapitals = (text, capitals) => {
  switch (capitals) {
    case "upper":
      return text.toUpperCase();
    case "lower":
      return text.toLowerCase();
    case "firstcap":
      return text.charAt(0).toUpperCase() + text.slice(1);
    default:
      return text;
  }
};
var numberFieldOf = (instruction) => {
  var _match;
  const field = new RegExp("^\\s*(PAGEREF|NUMPAGES|SECTIONPAGES)\\b(.*)$", "is").exec(instruction);
  const reference = (field === null || field === void 0 ? void 0 : field[1].toUpperCase()) === "PAGEREF" ? new RegExp('^\\s*("?)([^\\s"\\\\]+)\\1(.*)$', "s").exec(field[2]) : void 0;
  if (!field || field[1].toUpperCase() === "PAGEREF" && !reference) return;
  const parts = (_match = (reference ? reference[3] : field[2]).match(/"[^"]*"|\S+/g)) !== null && _match !== void 0 ? _match : [];
  let numberFormat;
  let picture;
  const capitals = [];
  let relative = false;
  let written = true;
  for (let index = 0; index < parts.length; index++) {
    const part = parts[index];
    const argument = () => {
      var _parts$index;
      return (part.length > 2 ? part.slice(2) : (_parts$index = parts[++index]) !== null && _parts$index !== void 0 ? _parts$index : "").replace(/^"(.*)"$/, "$1");
    };
    if (/^\\p$/i.test(part)) relative = true;
    else if (part.startsWith("\\#")) {
      var _picture;
      const value = argument();
      written && (written = picture === void 0 && isNumberPicture(value));
      (_picture = picture) !== null && _picture !== void 0 || (picture = value);
    } else if (part.startsWith("\\*")) {
      const name = argument();
      const lower = name.toLowerCase();
      if (CASE_FORMATS.has(lower)) capitals.push(lower);
      else if (name !== "" && !PLAIN_FORMATS.has(lower)) {
        var _numberFormat;
        written && (written = numberFormat === void 0 && numberWriterOf(name) !== void 0);
        (_numberFormat = numberFormat) !== null && _numberFormat !== void 0 || (numberFormat = name);
      }
    }
  }
  const own = _objectSpread2(_objectSpread2(_objectSpread2(_objectSpread2({}, numberFormat === void 0 ? {} : { numberFormat }), picture === void 0 ? {} : { picture }), capitals.length === 0 ? {} : { capitals: capitals[0] }), {}, { written: written && capitals.length <= 1 && capitals[0] !== "caps" && (numberFormat === void 0 || picture === void 0) });
  return reference ? _objectSpread2({
    type: "pageReference",
    bookmark: reference[2],
    relative
  }, own) : _objectSpread2({
    type: "pageCount",
    scope: field[1].toUpperCase() === "NUMPAGES" ? "document" : "section"
  }, own);
};
var prefixesPageNumbers = (instruction) => new RegExp("^\\s*TOC\\b.*\\\\s\\b", "is").test(instruction);
var resultFrom = (instruction, { enclosing, within, inTextBox }, { estimate, sectionPageCount, blank, relativeTo }) => {
  const field = numberFieldOf(instruction);
  if (field === void 0) return;
  const { bookmarks, pageCount, bookmarkPageNumbers } = estimate;
  const { numberFormat, picture, capitals, written } = field;
  const writesNumber = numberFormat !== void 0 || picture !== void 0;
  const inFormat = (value) => value === void 0 ? void 0 : picture === void 0 ? numberWriterOf(numberFormat !== null && numberFormat !== void 0 ? numberFormat : "arabic")(value) : inNumberPicture(value, picture);
  const position = field.type === "pageReference" && field.relative && within === "counted" && !inTextBox ? relativeTo === null || relativeTo === void 0 ? void 0 : relativeTo(field.bookmark) : void 0;
  let result;
  if (!written) result = void 0;
  else if (field.type === "pageCount") result = inFormat(field.scope === "document" ? pageCount : sectionPageCount);
  else if (enclosing.some(prefixesPageNumbers)) result = void 0;
  else if (writesNumber) result = inFormat(bookmarkPageNumbers === null || bookmarkPageNumbers === void 0 ? void 0 : bookmarkPageNumbers.get(field.bookmark));
  else result = field.relative ? position : bookmarks.get(field.bookmark);
  return result === void 0 ? blank ? "" : void 0 : inCapitals(result, capitals);
};
var placeIn = (name, within) => name === "mc:Fallback" || within === "fallback" ? "fallback" : name === "w:del" || name === "w:moveFrom" ? "deleted" : within;
var fillFields = (tree, elements, open, filling, within = "counted", inTextBox = false) => {
  for (let index = 0; index < elements.length; index++) {
    const element = elements[index];
    const name = tree.nameOf(element);
    if (name === void 0) continue;
    const current = open[open.length - 1];
    if (name === "w:fldChar") {
      const type = tree.attributeOf(element, "w:fldCharType");
      if (type === "begin") open.push({
        begin: element,
        instruction: "",
        inResult: false
      });
      else if (type === "separate" && current) {
        tree.writeClean(current.begin, current.instruction);
        current.inResult = true;
        current.result = filling.resultOf(current.instruction, {
          within,
          enclosing: open.slice(0, -1).map((field) => field.instruction),
          inTextBox
        });
        if (current.result !== void 0) {
          elements.splice(index + 1, 0, tree.textElement(current.result));
          index++;
        }
      } else if (type === "end") open.pop();
    } else if (name === "w:instrText" && current && !current.inResult) current.instruction += tree.textOf(element);
    else if ((name === "w:t" || name === "w:tab" || name === "w:br" || name === "w:cr") && (current === null || current === void 0 ? void 0 : current.result) !== void 0) {
      elements.splice(index, 1);
      index--;
    } else if (name === "w:fldSimple") {
      const result = filling.resultOf(String(tree.attributeOf(element, "w:instr")), {
        within,
        enclosing: open.map((field) => field.instruction),
        inTextBox
      });
      if (result === void 0) {
        var _tree$contentOf;
        fillFields(tree, (_tree$contentOf = tree.contentOf(element)) !== null && _tree$contentOf !== void 0 ? _tree$contentOf : [], [], filling, within, inTextBox);
      } else tree.setSimpleFieldResult(element, result);
    } else {
      var _tree$contentOf2;
      if (name === "w:p") {
        var _filling$beforeParagr;
        (_filling$beforeParagr = filling.beforeParagraph) === null || _filling$beforeParagr === void 0 || _filling$beforeParagr.call(filling, element);
      }
      fillFields(tree, (_tree$contentOf2 = tree.contentOf(element)) !== null && _tree$contentOf2 !== void 0 ? _tree$contentOf2 : [], open, filling, placeIn(name, within), inTextBox || name === "w:txbxContent");
      if (name === "w:p") filling.afterParagraph(element);
    }
  }
};
var sectionPropertiesIn = (tree, elements) => elements.flatMap((element) => {
  var _tree$contentOf3;
  const name = tree.nameOf(element);
  if (name === void 0) return [];
  return name === "w:sectPr" ? [element] : sectionPropertiesIn(tree, (_tree$contentOf3 = tree.contentOf(element)) !== null && _tree$contentOf3 !== void 0 ? _tree$contentOf3 : []);
});
var endsSection = (tree, paragraph) => {
  var _tree$contentOf4;
  return ((_tree$contentOf4 = tree.contentOf(paragraph)) !== null && _tree$contentOf4 !== void 0 ? _tree$contentOf4 : []).some((child2) => {
    var _tree$contentOf5;
    return tree.nameOf(child2) === "w:pPr" && ((_tree$contentOf5 = tree.contentOf(child2)) !== null && _tree$contentOf5 !== void 0 ? _tree$contentOf5 : []).some((part) => tree.nameOf(part) === "w:sectPr");
  });
};
var partPageCountsOf = (tree, body, sectionPageCounts) => {
  const countsOfParts = sectionPropertiesIn(tree, [body]).reduce((all, properties) => {
    var _tree$contentOf6, _all;
    const references = ((_tree$contentOf6 = tree.contentOf(properties)) !== null && _tree$contentOf6 !== void 0 ? _tree$contentOf6 : []).flatMap((child2) => {
      const name = tree.nameOf(child2);
      return name === "w:headerReference" || name === "w:footerReference" ? [[`${name} ${String(tree.attributeOf(child2, "w:type"))}`, String(tree.attributeOf(child2, "r:id"))]] : [];
    });
    return [...all, new Map([...(_all = all[all.length - 1]) !== null && _all !== void 0 ? _all : [], ...references])];
  }, []).reduce((counts, parts, section) => {
    for (const id of parts.values()) {
      var _counts$get;
      counts.set(id, [...(_counts$get = counts.get(id)) !== null && _counts$get !== void 0 ? _counts$get : [], sectionPageCounts[section]]);
    }
    return counts;
  }, /* @__PURE__ */ new Map());
  return new Map([...countsOfParts].flatMap(([id, [first, ...rest]]) => first !== void 0 && rest.every((count) => count === first) ? [[id, first]] : []));
};
var fillBodyFields = (tree, body, estimate, { blank }) => {
  const { sectionPageCounts = [], relativePositions } = estimate;
  let section = 0;
  const relativeCounts = /* @__PURE__ */ new Map();
  const relativeTo = (bookmark2) => {
    var _relativeCounts$get, _relativePositions$ge;
    const count = (_relativeCounts$get = relativeCounts.get(bookmark2)) !== null && _relativeCounts$get !== void 0 ? _relativeCounts$get : 0;
    relativeCounts.set(bookmark2, count + 1);
    return relativePositions === null || relativePositions === void 0 || (_relativePositions$ge = relativePositions.get(bookmark2)) === null || _relativePositions$ge === void 0 ? void 0 : _relativePositions$ge[count];
  };
  fillFields(tree, [body], [], {
    resultOf: (instruction, place) => resultFrom(instruction, place, {
      estimate,
      sectionPageCount: sectionPageCounts[section],
      blank,
      relativeTo
    }),
    afterParagraph: (paragraph) => {
      section += endsSection(tree, paragraph) ? 1 : 0;
    }
  });
  return partPageCountsOf(tree, body, sectionPageCounts);
};
var fillPartFields = (tree, part, estimate, { blank, sectionPageCount, notes = false }) => {
  const onPage = (bookmark2) => {
    const page = estimate.bookmarks.get(bookmark2);
    return page === void 0 ? void 0 : `on page ${page}`;
  };
  fillFields(tree, [part], [], {
    resultOf: (instruction, place) => resultFrom(instruction, place, _objectSpread2({
      estimate,
      sectionPageCount,
      blank
    }, notes ? { relativeTo: onPage } : {})),
    afterParagraph: () => void 0
  });
};
var fillSequenceFields = (tree, body, { beforeParagraph, resultOf }) => fillFields(tree, [body], [], {
  resultOf: (instruction, { within }) => resultOf(instruction, within),
  beforeParagraph,
  afterParagraph: () => void 0
});
var FieldInstruction = class extends XmlComponent {
  constructor(properties = {}) {
    super("w:instrText");
    _defineProperty(this, "properties", void 0);
    this.properties = properties;
    this.root.push(new TextAttributes({ space: SpaceType.PRESERVE }));
    let instruction = "TOC";
    if (this.properties.captionLabel) instruction = `${instruction} \\a "${this.properties.captionLabel}"`;
    if (this.properties.entriesFromBookmark) instruction = `${instruction} \\b "${this.properties.entriesFromBookmark}"`;
    if (this.properties.captionLabelIncludingNumbers) instruction = `${instruction} \\c "${this.properties.captionLabelIncludingNumbers}"`;
    if (this.properties.sequenceAndPageNumbersSeparator) instruction = `${instruction} \\d "${this.properties.sequenceAndPageNumbersSeparator}"`;
    if (this.properties.tcFieldIdentifier) instruction = `${instruction} \\f "${this.properties.tcFieldIdentifier}"`;
    if (this.properties.hyperlink) instruction = `${instruction} \\h`;
    if (this.properties.tcFieldLevelRange) instruction = `${instruction} \\l "${this.properties.tcFieldLevelRange}"`;
    if (this.properties.pageNumbersEntryLevelsRange) instruction = `${instruction} \\n "${this.properties.pageNumbersEntryLevelsRange}"`;
    if (this.properties.headingStyleRange) instruction = `${instruction} \\o "${this.properties.headingStyleRange}"`;
    if (this.properties.entryAndPageNumberSeparator) instruction = `${instruction} \\p "${this.properties.entryAndPageNumberSeparator}"`;
    if (this.properties.seqFieldIdentifierForPrefix) instruction = `${instruction} \\s "${this.properties.seqFieldIdentifierForPrefix}"`;
    if (this.properties.stylesWithLevels && this.properties.stylesWithLevels.length) {
      const styles = this.properties.stylesWithLevels.map((sl) => `${sl.styleName},${sl.level}`).join(",");
      instruction = `${instruction} \\t "${styles}"`;
    }
    if (this.properties.useAppliedParagraphOutlineLevel) instruction = `${instruction} \\u`;
    if (this.properties.preserveTabInEntries) instruction = `${instruction} \\w`;
    if (this.properties.preserveNewLineInEntries) instruction = `${instruction} \\x`;
    if (this.properties.hideTabAndPageNumbersInWebView) instruction = `${instruction} \\z`;
    this.root.push(instruction);
  }
};
var StructuredDocumentTagContent = class extends XmlComponent {
  constructor() {
    super("w:sdtContent");
  }
};
var beginOf = (beginDirty) => beginDirty === void 0 ? createBeginDirtyWithoutPageNumbers() : createBegin(beginDirty);
var writtenTables = /* @__PURE__ */ new WeakMap();
var HeadingBookmarkIds = class {
  constructor() {
    _defineProperty(this, "ids", []);
  }
  get(index) {
    var _this$ids, _this$ids$index;
    (_this$ids$index = (_this$ids = this.ids)[index]) !== null && _this$ids$index !== void 0 || (_this$ids[index] = bookmarkUniqueNumericId());
    return this.ids[index];
  }
};
var nameOf$4 = (element) => typeof element === "object" && element !== null ? Object.keys(element)[0] : void 0;
var childrenOf$1 = (element) => {
  const name = nameOf$4(element);
  const content = name === void 0 ? void 0 : element[name];
  return Array.isArray(content) ? content : content === void 0 ? [] : [content];
};
var childOf$2 = (element, name) => childrenOf$1(element).find((child2) => nameOf$4(child2) === name);
var attributeOf = (element, attribute2) => {
  var _childOf;
  return (_childOf = childOf$2(element, "_attr")) === null || _childOf === void 0 || (_childOf = _childOf._attr) === null || _childOf === void 0 ? void 0 : _childOf[attribute2];
};
var numberAttributeOf = (element, attribute2) => {
  const value = attributeOf(element, attribute2);
  return value === void 0 ? void 0 : Number(value);
};
var BLOCK_CONTAINERS = /* @__PURE__ */ new Set([
  "w:tbl",
  "w:tr",
  "w:tc",
  "w:sdt",
  "w:sdtContent",
  "w:customXml"
]);
var blocksOf = (elements) => elements.flatMap((element) => {
  const name = nameOf$4(element);
  if (name === "w:p" || writtenTables.has(element)) return [element];
  return name !== void 0 && BLOCK_CONTAINERS.has(name) ? blocksOf(childrenOf$1(element)) : [];
});
var TEXT_CONTAINERS = /* @__PURE__ */ new Set([
  "w:r",
  "w:hyperlink",
  "w:ins",
  "w:moveTo",
  "w:smartTag",
  "w:customXml",
  "w:sdt",
  "w:sdtContent",
  "w:fldSimple",
  "w:dir",
  "w:bdo"
]);
var textOfRunContent = (element) => {
  switch (nameOf$4(element)) {
    case "w:t":
      return childrenOf$1(element).filter((child2) => typeof child2 === "string").join("").replace(/\r\n?/g, "\n");
    case "w:tab":
      return "	";
    case "w:br":
      return [void 0, "textWrapping"].includes(attributeOf(element, "w:type")) ? "\n" : "";
    case "w:cr":
      return "\n";
    case "w:noBreakHyphen":
      return "-";
    default:
      return "";
  }
};
var textOf$1 = (paragraph) => {
  const fields = [];
  const read = (element) => {
    const name = nameOf$4(element);
    if (name !== void 0 && TEXT_CONTAINERS.has(name)) return childrenOf$1(element).map(read).join("");
    if (name === "w:fldChar") {
      const type = attributeOf(element, "w:fldCharType");
      if (type === "begin") fields.push(false);
      else if (type === "separate") fields[fields.length - 1] = true;
      else fields.pop();
      return "";
    }
    return fields.every(Boolean) ? textOfRunContent(element) : "";
  };
  return childrenOf$1(paragraph).map(read).join("");
};
var bookmarkMarksOf = (element) => {
  const name = nameOf$4(element);
  if (name === "w:bookmarkStart") return [{
    start: true,
    id: attributeOf(element, "w:id"),
    name: attributeOf(element, "w:name")
  }];
  if (name === "w:bookmarkEnd") return [{
    start: false,
    id: attributeOf(element, "w:id")
  }];
  return name === void 0 || name === "_attr" ? [] : childrenOf$1(element).flatMap(bookmarkMarksOf);
};
var bookmarksOf = (paragraphs) => {
  const open = /* @__PURE__ */ new Map();
  return paragraphs.map((paragraph) => {
    const marks = bookmarkMarksOf(paragraph);
    const names = /* @__PURE__ */ new Set([...open.values(), ...marks.flatMap((mark) => mark.start ? [mark.name] : [])]);
    for (const mark of marks) if (mark.start) open.set(mark.id, mark.name);
    else open.delete(mark.id);
    return names;
  });
};
var paragraphDetailsOf = (paragraphs, followBookmarks) => {
  const bookmarks = followBookmarks ? bookmarksOf(paragraphs) : [];
  return paragraphs.map((element, index) => {
    var _bookmarks$index;
    const properties = childOf$2(element, "w:pPr");
    return {
      element,
      styleId: attributeOf(childOf$2(properties, "w:pStyle"), "w:val"),
      outlineLevel: numberAttributeOf(childOf$2(properties, "w:outlineLvl"), "w:val"),
      text: textOf$1(element),
      bookmarks: (_bookmarks$index = bookmarks[index]) !== null && _bookmarks$index !== void 0 ? _bookmarks$index : /* @__PURE__ */ new Set()
    };
  });
};
var stylesOf = (context) => {
  var _context$file;
  const styles = (_context$file = context.file) === null || _context$file === void 0 || (_context$file = _context$file.Styles) === null || _context$file === void 0 ? void 0 : _context$file.prepForXml(context);
  return new Map(childrenOf$1(styles).filter((style) => nameOf$4(style) === "w:style" && ["paragraph", void 0].includes(attributeOf(style, "w:type"))).map((style) => [attributeOf(style, "w:styleId"), {
    name: attributeOf(childOf$2(style, "w:name"), "w:val"),
    basedOn: attributeOf(childOf$2(style, "w:basedOn"), "w:val"),
    outlineLevel: numberAttributeOf(childOf$2(childOf$2(style, "w:pPr"), "w:outlineLvl"), "w:val")
  }]));
};
var parseRange = (range) => {
  const match = /^\s*(\d+)\s*-\s*(\d+)\s*$/.exec(range);
  return match ? [Number(match[1]), Number(match[2])] : void 0;
};
var isWithin = (level, [from, to]) => level >= from && level <= to;
var headingLevelOf = (styleId, styles) => {
  var _styles$get$name, _styles$get;
  if (styleId === void 0) return;
  const match = /^heading ?([1-9])$/i.exec((_styles$get$name = (_styles$get = styles.get(styleId)) === null || _styles$get === void 0 ? void 0 : _styles$get.name) !== null && _styles$get$name !== void 0 ? _styles$get$name : styleId);
  return match ? Number(match[1]) : void 0;
};
var styleOutlineLevelOf = (styleId, styles, depth = 0) => {
  var _style$outlineLevel;
  if (styleId === void 0 || depth > styles.size) return;
  const style = styles.get(styleId);
  const heading = headingLevelOf(styleId, styles);
  return (_style$outlineLevel = style === null || style === void 0 ? void 0 : style.outlineLevel) !== null && _style$outlineLevel !== void 0 ? _style$outlineLevel : heading === void 0 ? styleOutlineLevelOf(style === null || style === void 0 ? void 0 : style.basedOn, styles, depth + 1) : heading - 1;
};
var headingLevels = (context) => {
  const styles = stylesOf(context);
  return (paragraph) => {
    const properties = childOf$2(paragraph, "w:pPr");
    const styleId = attributeOf(childOf$2(properties, "w:pStyle"), "w:val");
    const heading = headingLevelOf(styleId, styles);
    const outlineLevel = outlineLevelOf({
      styleId,
      outlineLevel: numberAttributeOf(childOf$2(properties, "w:outlineLvl"), "w:val")
    }, styles);
    const outline = outlineLevel === void 0 || outlineLevel >= 9 ? void 0 : outlineLevel + 1;
    if (heading !== void 0 && (outline === void 0 || outline === heading)) return heading;
    return outline === void 0 ? void 0 : "unclear";
  };
};
var outlineLevelOf = (paragraph, styles) => {
  var _paragraph$outlineLev;
  return (_paragraph$outlineLev = paragraph.outlineLevel) !== null && _paragraph$outlineLev !== void 0 ? _paragraph$outlineLev : styleOutlineLevelOf(paragraph.styleId, styles);
};
var levelIn = (properties, paragraph, styles) => {
  var _styles$get2;
  const { entriesFromBookmark, headingStyleRange, stylesWithLevels = [], useAppliedParagraphOutlineLevel } = properties;
  if (paragraph.text.trim() === "" || entriesFromBookmark && !paragraph.bookmarks.has(entriesFromBookmark)) return;
  const names = [paragraph.styleId, paragraph.styleId === void 0 ? void 0 : (_styles$get2 = styles.get(paragraph.styleId)) === null || _styles$get2 === void 0 ? void 0 : _styles$get2.name].filter((name) => name !== void 0).map((name) => name.toLowerCase());
  const listed = stylesWithLevels.find((style) => names.includes(style.styleName.toLowerCase()));
  if (listed) return listed.level;
  const namesItsEntries = Boolean(headingStyleRange) || stylesWithLevels.length > 0 || Boolean(useAppliedParagraphOutlineLevel) || Boolean(properties.tcFieldIdentifier) || Boolean(properties.tcFieldLevelRange) || Boolean(properties.captionLabel) || Boolean(properties.captionLabelIncludingNumbers);
  const headingRange = headingStyleRange ? parseRange(headingStyleRange) : namesItsEntries ? void 0 : [1, 9];
  const heading = headingLevelOf(paragraph.styleId, styles);
  if (headingRange && heading !== void 0 && isWithin(heading, headingRange)) return heading;
  const outlineLevel = useAppliedParagraphOutlineLevel ? outlineLevelOf(paragraph, styles) : void 0;
  return outlineLevel !== void 0 && isWithin(outlineLevel + 1, headingRange !== null && headingRange !== void 0 ? headingRange : [1, 9]) ? outlineLevel + 1 : void 0;
};
var titleRunsOf = (title, properties) => {
  const text = properties.preserveTabInEntries ? title : title.replace(/\t/g, " ");
  return (properties.preserveNewLineInEntries ? text.split("\n") : [text.replace(/\n/g, " ")]).map((line, index) => new TextRun({
    break: index > 0 ? 1 : void 0,
    children: line.split("	").flatMap((part, partIndex) => [...partIndex > 0 ? [new Tab()] : [], ...part === "" ? [] : [new Text(part)]])
  }));
};
var numberRunsOf = ({ text, separator }) => separator === "tab" ? [new TextRun(text), new TextRun({ children: [new Tab()] })] : [new TextRun(`${text} `)];
var numberTabStopOf = (level, width) => {
  const end = 240 * (level - 1) + width + 240;
  return end <= 1920 ? Math.ceil(end / 240) * 240 : Math.round(end);
};
var entryStyleOf = (level, styles) => {
  var _find$, _find;
  return (_find$ = (_find = [...styles].find(([, style]) => {
    var _style$name;
    return ((_style$name = style.name) === null || _style$name === void 0 ? void 0 : _style$name.toLowerCase()) === `toc ${level}`;
  })) === null || _find === void 0 ? void 0 : _find[0]) !== null && _find$ !== void 0 ? _find$ : `TOC${level}`;
};
var contentOf = ({ properties, beginDirty, textWidth, tabLeader }, entries, styles, context) => {
  var _parseRange;
  const withoutPageNumbers = properties.pageNumbersEntryLevelsRange ? (_parseRange = parseRange(properties.pageNumbersEntryLevelsRange)) !== null && _parseRange !== void 0 ? _parseRange : [1, 9] : void 0;
  const content = new StructuredDocumentTagContent();
  entries.forEach((entry, index) => {
    var _entry$listNumber;
    const hasPageNumber = withoutPageNumbers === void 0 || !isWithin(entry.level, withoutPageNumbers);
    const children = [
      ...entry.listNumber ? numberRunsOf(entry.listNumber) : [],
      ...titleRunsOf(entry.title, properties),
      ...hasPageNumber ? [new TextRun({ children: [properties.entryAndPageNumberSeparator || new Tab()] }), new PageReference(entry.bookmark, { hyperlink: properties.hyperlink })] : []
    ];
    content.addChildElement(new Paragraph({
      style: entryStyleOf(entry.level, styles),
      tabStops: [...((_entry$listNumber = entry.listNumber) === null || _entry$listNumber === void 0 ? void 0 : _entry$listNumber.separator) === "tab" ? [{
        type: "left",
        position: numberTabStopOf(entry.level, entry.listNumber.width)
      }] : [], {
        type: "right",
        position: textWidth,
        leader: tabLeader
      }],
      children: [...index === 0 ? [new Run({ children: [
        beginOf(beginDirty),
        new FieldInstruction(properties),
        createSeparate()
      ] })] : [], ...properties.hyperlink ? [new InternalHyperlink({
        anchor: entry.bookmark,
        children
      })] : children]
    }));
  });
  content.addChildElement(new Paragraph({ children: [new Run({ children: [createEnd()] })] }));
  return content.prepForXml(context);
};
var bookmark = (paragraph, name, id, context) => {
  const children = childrenOf$1(paragraph);
  const start = children.findIndex((child2) => nameOf$4(child2) === "w:pPr") + 1;
  paragraph["w:p"] = [
    ...children.slice(0, start),
    new BookmarkStart(name, id).prepForXml(context),
    ...children.slice(start),
    new BookmarkEnd(id).prepForXml(context)
  ];
};
var fillTablesOfContents = (body, context, bookmarkIds, listNumbersOf) => {
  const blocks = blocksOf(childrenOf$1(body));
  const tables = blocks.flatMap((block) => {
    const options = writtenTables.get(block);
    return options ? [[block, options]] : [];
  });
  if (tables.length === 0) return;
  const styles = stylesOf(context);
  const followBookmarks = tables.some(([, { properties }]) => Boolean(properties.entriesFromBookmark));
  const paragraphs = paragraphDetailsOf(blocks.filter((block) => nameOf$4(block) === "w:p"), followBookmarks);
  const takenNames = new Set(bookmarkMarksOf(body).flatMap((mark) => mark.start ? [mark.name] : []));
  let place = 0;
  const nextName = () => {
    do
      place++;
    while (takenNames.has(`_Toc${place}`));
    return `_Toc${place}`;
  };
  const headings = paragraphs.map((paragraph) => ({
    paragraph,
    levels: tables.map(([, { properties }]) => levelIn(properties, paragraph, styles))
  })).filter(({ levels }) => levels.some((level) => level !== void 0)).map((heading, index) => _objectSpread2(_objectSpread2({}, heading), {}, {
    id: bookmarkIds.get(index),
    name: nextName()
  }));
  for (const { paragraph, id, name } of headings) bookmark(paragraph.element, name, id, context);
  const listNumbers = headings.length > 0 ? listNumbersOf === null || listNumbersOf === void 0 ? void 0 : listNumbersOf(body) : void 0;
  tables.forEach(([table2, options], index) => {
    const entries = headings.flatMap(({ paragraph, levels, name }) => {
      const level = levels[index];
      const listNumber = listNumbers === null || listNumbers === void 0 ? void 0 : listNumbers.get(name);
      return level === void 0 ? [] : [_objectSpread2({
        title: paragraph.text,
        level,
        bookmark: name
      }, listNumber ? { listNumber } : {})];
    });
    if (entries.length === 0) return;
    table2["w:sdt"] = childrenOf$1(table2).map((child2) => nameOf$4(child2) === "w:sdtContent" ? contentOf(options, entries, styles, context) : child2);
  });
};
var IDENTIFIER = new RegExp("^\\p{L}[\\p{L}\\p{N}_]*$", "u");
var sequenceOf = (switches) => {
  var _step, _format;
  let step;
  let hidden = false;
  let format;
  let caseFormat = false;
  let picture = false;
  for (let index = 0; index < switches.length; index++) {
    var _switches, _next;
    const name = switches[index];
    const argument = (_switches = switches[index + 1]) !== null && _switches !== void 0 ? _switches : "";
    let next;
    if (index === 0 && !name.startsWith("\\")) next = { type: "bookmark" };
    else if (name === "\\c" || name === "\\n") next = { type: name === "\\c" ? "repeat" : "next" };
    else if ((name === "\\r" || name === "\\s") && /^\d+$/.test(argument)) {
      index++;
      next = name === "\\r" ? {
        type: "reset",
        to: Number(argument)
      } : {
        type: "heading",
        level: Number(argument)
      };
    } else if (name === "\\h") hidden = true;
    else if (name === "\\#" && index + 1 < switches.length) {
      index++;
      picture = true;
    } else if (name === "\\*" && index + 1 < switches.length) {
      const value = switches[++index];
      if (CASE_FORMATS.has(value.toLowerCase())) caseFormat = true;
      else if (!PLAIN_FORMATS.has(value.toLowerCase())) {
        if (format !== void 0) return;
        format = value;
      }
    } else return;
    if (next && step) return;
    step = (_next = next) !== null && _next !== void 0 ? _next : step;
  }
  if ((step === null || step === void 0 ? void 0 : step.type) === "bookmark" && switches.length > 1) return;
  const written = !picture && !(caseFormat && format !== void 0 && format.toLowerCase() !== "arabic");
  return {
    step: (_step = step) !== null && _step !== void 0 ? _step : { type: "next" },
    hidden: hidden && format === void 0,
    format: written ? (_format = format) !== null && _format !== void 0 ? _format : "ARABIC" : ""
  };
};
var sequenceFieldOf = (instruction) => {
  var _match$1$match;
  const match = new RegExp("^\\s*SEQ\\b(.*)$", "is").exec(instruction);
  if (!match) return;
  const [written, ...switches] = (_match$1$match = match[1].match(/"[^"]*"|\S+/g)) !== null && _match$1$match !== void 0 ? _match$1$match : [];
  if (written === void 0) return {};
  const identifier = written.replace(/^"(.*)"$/, "$1");
  return IDENTIFIER.test(identifier) ? {
    identifier,
    sequence: sequenceOf(switches)
  } : { identifier };
};
var isSequenceField = (instruction) => sequenceFieldOf(instruction) !== void 0;
var identifiersIn = (element) => {
  if (typeof element !== "object" || element === null) return [];
  if (Array.isArray(element)) return element.flatMap(identifiersIn);
  return Object.entries(element).flatMap(([name, content]) => {
    return [...(name === "w:instrText" && Array.isArray(content) ? content : name === "_attr" ? [content["w:instr"]] : []).flatMap((instruction) => {
      const field = typeof instruction === "string" ? sequenceFieldOf(instruction) : void 0;
      return (field === null || field === void 0 ? void 0 : field.identifier) === void 0 ? [] : [field.identifier.toLowerCase()];
    }), ...identifiersIn(content)];
  });
};
var identifiersInCommentsOf = (context) => {
  var _context$file;
  const comments = (_context$file = context.file) === null || _context$file === void 0 ? void 0 : _context$file.Comments;
  if (!comments) return /* @__PURE__ */ new Set();
  const wrapper = {
    View: comments,
    Relationships: comments.Relationships
  };
  return new Set(identifiersIn(comments.prepForXml(_objectSpread2(_objectSpread2({}, context), {}, {
    viewWrapper: wrapper,
    stack: []
  }))));
};
var sequenceNumbering = (context) => {
  const levelOf = headingLevels(context);
  const numbers = /* @__PURE__ */ new Map();
  const counted = /* @__PURE__ */ new Map();
  const headingsAt = [];
  let unclearAt = -1;
  let paragraph = -1;
  let unknown;
  const afterHeading = (key, level) => {
    var _counted$get;
    const headingAt = Math.max(-1, ...headingsAt.slice(1, level + 1).filter((at) => at !== void 0));
    const since = ((_counted$get = counted.get(key)) !== null && _counted$get !== void 0 ? _counted$get : []).filter((field) => field.paragraph >= headingAt);
    const followed = since.every(({ step }) => (step === null || step === void 0 ? void 0 : step.type) === "next" || (step === null || step === void 0 ? void 0 : step.type) === "heading" && step.level === level);
    return unclearAt > headingAt || !followed ? void 0 : since.length + 1;
  };
  return {
    startParagraph: (element) => {
      paragraph++;
      const level = levelOf(element);
      if (level === "unclear") unclearAt = paragraph;
      else if (level !== void 0) headingsAt[level] = paragraph;
    },
    numberOf: (instruction, place) => {
      var _unknown, _counted$get2, _numberWriterOf;
      const { identifier, sequence } = sequenceFieldOf(instruction);
      if (identifier === void 0 || place === "fallback") return;
      (_unknown = unknown) !== null && _unknown !== void 0 || (unknown = identifiersInCommentsOf(context));
      const key = identifier.toLowerCase();
      if ((sequence === null || sequence === void 0 ? void 0 : sequence.step.type) === "bookmark" && place === "counted" && !unknown.has(key)) return;
      const before = numbers.has(key) ? numbers.get(key) : 0;
      const step = unknown.has(key) || place === "deleted" ? void 0 : sequence === null || sequence === void 0 ? void 0 : sequence.step;
      const value = (step === null || step === void 0 ? void 0 : step.type) === "reset" ? step.to : (step === null || step === void 0 ? void 0 : step.type) === "repeat" ? before : (step === null || step === void 0 ? void 0 : step.type) === "heading" ? afterHeading(key, step.level) : (step === null || step === void 0 ? void 0 : step.type) === "next" && before !== void 0 ? before + 1 : void 0;
      numbers.set(key, value);
      counted.set(key, [...(_counted$get2 = counted.get(key)) !== null && _counted$get2 !== void 0 ? _counted$get2 : [], _objectSpread2({ paragraph }, value === void 0 ? {} : { step })]);
      return value === void 0 || sequence === void 0 ? void 0 : sequence.hidden ? "" : (_numberWriterOf = numberWriterOf(sequence.format)) === null || _numberWriterOf === void 0 ? void 0 : _numberWriterOf(value);
    }
  };
};
var nameOf$3 = (element) => {
  const name = typeof element === "object" && element !== null && !Array.isArray(element) ? Object.keys(element)[0] : void 0;
  return name === "_attr" ? void 0 : name;
};
var textElement = (text) => ({ "w:t": [{ _attr: { "xml:space": "preserve" } }, text] });
var FORMATTED = {
  nameOf: nameOf$3,
  contentOf: (element) => {
    const content = element[nameOf$3(element)];
    return Array.isArray(content) ? content : void 0;
  },
  attributeOf: (element, attribute2) => {
    var _holder$_attr;
    const content = element[nameOf$3(element)];
    const holder = Array.isArray(content) ? content.find((child2) => typeof child2 === "object" && child2 !== null && "_attr" in child2) : content;
    return holder === null || holder === void 0 || (_holder$_attr = holder._attr) === null || _holder$_attr === void 0 ? void 0 : _holder$_attr[attribute2];
  },
  textOf: (element) => FORMATTED.contentOf(element).filter((part) => typeof part === "string").join(""),
  textElement,
  writeClean: (begin) => {
    if (isDirtyWithoutPageNumbers(begin)) {
      const attributes = begin["w:fldChar"]._attr;
      begin["w:fldChar"] = { _attr: Object.fromEntries(Object.entries(attributes).filter(([key]) => key !== "w:dirty")) };
    }
  },
  setSimpleFieldResult: (element, text) => {
    const content = element["w:fldSimple"];
    const children = Array.isArray(content) ? content : [content];
    const attributes = children.filter((child2) => typeof child2 === "object" && child2 !== null && "_attr" in child2);
    const run = children.find((child2) => nameOf$3(child2) === "w:r");
    const runContent = run === null || run === void 0 ? void 0 : run["w:r"];
    const properties = Array.isArray(runContent) ? runContent.filter((child2) => nameOf$3(child2) === "w:rPr") : [];
    element["w:fldSimple"] = [...attributes, { "w:r": [...properties, textElement(text)] }];
  }
};
var estimates = /* @__PURE__ */ new WeakMap();
var fillSequenceNumbers = (body, context) => {
  const { startParagraph, numberOf } = sequenceNumbering(context);
  fillSequenceFields(FORMATTED, body, {
    beforeParagraph: (paragraph) => startParagraph(paragraph),
    resultOf: (instruction, within) => isSequenceField(instruction) ? numberOf(instruction, within) : void 0
  });
};
var fillPageNumbers = (body, context, estimator) => {
  const estimate = estimator(body, context);
  const partPageCounts = fillBodyFields(FORMATTED, body, estimate, { blank: false });
  if (context.file) estimates.set(context.file, {
    estimate,
    partPageCounts
  });
};
var fillPartPageNumbers = (part, context, referenceId) => {
  const written = context.file && estimates.get(context.file);
  if (!part || !written) return;
  const sectionPageCount = referenceId === void 0 ? void 0 : written.partPageCounts.get(`rId${referenceId}`);
  const notes = "w:footnotes" in part || "w:endnotes" in part;
  fillPartFields(FORMATTED, part, written.estimate, {
    blank: false,
    sectionPageCount,
    notes
  });
};
var RelationshipsAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", { xmlns: "xmlns" });
  }
};
var Relationships = class Relationships2 extends XmlComponent {
  constructor() {
    super("Relationships");
    this.root.push(new RelationshipsAttributes({ xmlns: "http://schemas.openxmlformats.org/package/2006/relationships" }));
  }
  /**
  * Creates a new relationship to another part in the package.
  *
  * @param id - Unique identifier for this relationship (will be prefixed with "rId")
  * @param type - Relationship type URI (e.g., image, header, hyperlink)
  * @param target - Path to the target part
  * @param targetMode - Optional mode indicating if target is external
  */
  addRelationship(id, type, target, targetMode) {
    this.root.push(createRelationship(`rId${id}`, type, target, targetMode));
  }
  /**
  * Creates a copy of the relationships given. Relationships added to the copy aren't added to them, so the compiler
  * adds the ones it writes for a part, such as to its images, to a copy, and packing a document again doesn't add
  * them a second time.
  *
  * Static, as `IContext` is public and has `Relationships`, so a new instance member would change the public API.
  *
  * @param relationships - The relationships to copy
  */
  static copy(relationships) {
    const copy = new Relationships2();
    copy.root.push(...relationships.root.slice(1));
    return copy;
  }
  /**
  * Gets the count of relationships in this collection.
  * Excludes the attributes element from the count.
  */
  get RelationshipCount() {
    return this.root.length - 1;
  }
};
var CommentAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", {
      id: "w:id",
      initials: "w:initials",
      author: "w:author",
      date: "w:date"
    });
  }
};
var CommentRangeAttributes = class extends XmlAttributeComponent {
  constructor(..._args2) {
    super(..._args2);
    _defineProperty(this, "xmlKeys", { id: "w:id" });
  }
};
var RootCommentsAttributes = class extends XmlAttributeComponent {
  constructor(..._args3) {
    super(..._args3);
    _defineProperty(this, "xmlKeys", {
      "xmlns:wpc": "xmlns:wpc",
      "xmlns:cx": "xmlns:cx",
      "xmlns:cx1": "xmlns:cx1",
      "xmlns:cx2": "xmlns:cx2",
      "xmlns:cx3": "xmlns:cx3",
      "xmlns:cx4": "xmlns:cx4",
      "xmlns:cx5": "xmlns:cx5",
      "xmlns:cx6": "xmlns:cx6",
      "xmlns:cx7": "xmlns:cx7",
      "xmlns:cx8": "xmlns:cx8",
      "xmlns:mc": "xmlns:mc",
      "xmlns:aink": "xmlns:aink",
      "xmlns:am3d": "xmlns:am3d",
      "xmlns:o": "xmlns:o",
      "xmlns:r": "xmlns:r",
      "xmlns:m": "xmlns:m",
      "xmlns:v": "xmlns:v",
      "xmlns:wp14": "xmlns:wp14",
      "xmlns:wp": "xmlns:wp",
      "xmlns:w10": "xmlns:w10",
      "xmlns:w": "xmlns:w",
      "xmlns:w14": "xmlns:w14",
      "xmlns:w15": "xmlns:w15",
      "xmlns:w16cex": "xmlns:w16cex",
      "xmlns:w16cid": "xmlns:w16cid",
      "xmlns:w16": "xmlns:w16",
      "xmlns:w16sdtdh": "xmlns:w16sdtdh",
      "xmlns:w16se": "xmlns:w16se",
      "xmlns:wpg": "xmlns:wpg",
      "xmlns:wpi": "xmlns:wpi",
      "xmlns:wne": "xmlns:wne",
      "xmlns:wps": "xmlns:wps",
      "mc:Ignorable": "mc:Ignorable"
    });
  }
};
var CommentRangeStart = class extends XmlComponent {
  constructor(id) {
    super("w:commentRangeStart");
    this.root.push(new CommentRangeAttributes({ id }));
  }
};
var CommentRangeEnd = class extends XmlComponent {
  constructor(id) {
    super("w:commentRangeEnd");
    this.root.push(new CommentRangeAttributes({ id }));
  }
};
var CommentReference = class extends XmlComponent {
  constructor(id) {
    super("w:commentReference");
    this.root.push(new CommentRangeAttributes({ id }));
  }
};
var Comment = class extends XmlComponent {
  constructor({ id, initials, author = "", date = /* @__PURE__ */ new Date(), children }, paraId) {
    super("w:comment");
    _defineProperty(this, "paraId", void 0);
    this.paraId = paraId;
    this.root.push(new CommentAttributes({
      id,
      initials,
      author,
      date: date.toISOString()
    }));
    for (const child2 of children) this.root.push(child2);
  }
  /**
  * Serializes this comment to XML, injecting w14:paraId and w14:textId into the last
  * paragraph when threading is active. These attributes link the comment to its
  * corresponding w15:commentEx entry in commentsExtended.xml.
  */
  prepForXml(context) {
    const result = super.prepForXml(context);
    if (!result || !this.paraId) return result;
    const commentChildren = result["w:comment"];
    if (!Array.isArray(commentChildren)) return result;
    for (let i3 = commentChildren.length - 1; i3 >= 0; i3--) {
      const child2 = commentChildren[i3];
      if (child2 && typeof child2 === "object" && "w:p" in child2) {
        const pChildren = child2["w:p"];
        if (Array.isArray(pChildren)) pChildren.unshift({ _attr: {
          "w14:paraId": this.paraId,
          "w14:textId": this.paraId
        } });
        break;
      }
    }
    return result;
  }
};
var commentIdToParaId = (id) => (id + 1).toString(16).toUpperCase().padStart(8, "0");
var Comments = class extends XmlComponent {
  constructor({ children }) {
    super("w:comments");
    _defineProperty(this, "relationships", void 0);
    _defineProperty(this, "threadData", void 0);
    _defineProperty(this, "commentIdsData", void 0);
    _defineProperty(this, "isEmpty", void 0);
    this.isEmpty = children.length === 0;
    this.root.push(new RootCommentsAttributes({
      "xmlns:wpc": "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      "xmlns:cx": "http://schemas.microsoft.com/office/drawing/2014/chartex",
      "xmlns:cx1": "http://schemas.microsoft.com/office/drawing/2015/9/8/chartex",
      "xmlns:cx2": "http://schemas.microsoft.com/office/drawing/2015/10/21/chartex",
      "xmlns:cx3": "http://schemas.microsoft.com/office/drawing/2016/5/9/chartex",
      "xmlns:cx4": "http://schemas.microsoft.com/office/drawing/2016/5/10/chartex",
      "xmlns:cx5": "http://schemas.microsoft.com/office/drawing/2016/5/11/chartex",
      "xmlns:cx6": "http://schemas.microsoft.com/office/drawing/2016/5/12/chartex",
      "xmlns:cx7": "http://schemas.microsoft.com/office/drawing/2016/5/13/chartex",
      "xmlns:cx8": "http://schemas.microsoft.com/office/drawing/2016/5/14/chartex",
      "xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
      "xmlns:aink": "http://schemas.microsoft.com/office/drawing/2016/ink",
      "xmlns:am3d": "http://schemas.microsoft.com/office/drawing/2017/model3d",
      "xmlns:o": "urn:schemas-microsoft-com:office:office",
      "xmlns:r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
      "xmlns:m": "http://schemas.openxmlformats.org/officeDocument/2006/math",
      "xmlns:v": "urn:schemas-microsoft-com:vml",
      "xmlns:wp14": "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
      "xmlns:wp": "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
      "xmlns:w10": "urn:schemas-microsoft-com:office:word",
      "xmlns:w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
      "xmlns:w14": "http://schemas.microsoft.com/office/word/2010/wordml",
      "xmlns:w15": "http://schemas.microsoft.com/office/word/2012/wordml",
      "xmlns:w16cex": "http://schemas.microsoft.com/office/word/2018/wordml/cex",
      "xmlns:w16cid": "http://schemas.microsoft.com/office/word/2016/wordml/cid",
      "xmlns:w16": "http://schemas.microsoft.com/office/word/2018/wordml",
      "xmlns:w16sdtdh": "http://schemas.microsoft.com/office/word/2020/wordml/sdtdatahash",
      "xmlns:w16se": "http://schemas.microsoft.com/office/word/2015/wordml/symex",
      "xmlns:wpg": "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
      "xmlns:wpi": "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
      "xmlns:wne": "http://schemas.microsoft.com/office/word/2006/wordml",
      "xmlns:wps": "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
      "mc:Ignorable": "w14 w15 wp14"
    }));
    const hasThreading = children.some((child2) => child2.parentId !== void 0);
    const hasDurableIds = children.some((child2) => child2.durableId !== void 0);
    if (hasThreading || hasDurableIds) {
      const idToParaId = new Map(children.map((child2) => [child2.id, commentIdToParaId(child2.id)]));
      for (const child2 of children) this.root.push(new Comment(child2, idToParaId.get(child2.id)));
      if (hasThreading) this.threadData = children.map((child2) => ({
        paraId: idToParaId.get(child2.id),
        parentParaId: child2.parentId !== void 0 ? idToParaId.get(child2.parentId) : void 0,
        done: child2.resolved
      }));
      if (hasDurableIds) this.commentIdsData = children.map((child2) => {
        var _child$durableId;
        return {
          paraId: idToParaId.get(child2.id),
          durableId: (_child$durableId = child2.durableId) !== null && _child$durableId !== void 0 ? _child$durableId : idToParaId.get(child2.id)
        };
      });
    } else for (const child2 of children) this.root.push(new Comment(child2));
    this.relationships = new Relationships();
  }
  get Relationships() {
    return this.relationships;
  }
  /** Thread data for commentsExtended.xml, or undefined when no comments use parentId. */
  get ThreadData() {
    return this.threadData;
  }
  /** Comment id data for commentsIds.xml, or undefined when no comments carry a durableId. */
  get CommentIdsData() {
    return this.commentIdsData;
  }
  /** Whether there are no comments, in which case the document has no comments.xml part. */
  get IsEmpty() {
    return this.isEmpty;
  }
  /**
  * Formats the comments, with the page numbers worked out for their document written into their fields, when the
  * document's body is written with an estimate of its pages.
  */
  prepForXml(context) {
    const xml = super.prepForXml(context);
    fillPartPageNumbers(xml, context);
    return xml;
  }
};
var CommentsExtendedAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", {
      "xmlns:wpc": "xmlns:wpc",
      "xmlns:mc": "xmlns:mc",
      "xmlns:w15": "xmlns:w15",
      "mc:Ignorable": "mc:Ignorable"
    });
  }
};
var CommentExAttributes = class extends XmlAttributeComponent {
  constructor(..._args2) {
    super(..._args2);
    _defineProperty(this, "xmlKeys", {
      paraId: "w15:paraId",
      paraIdParent: "w15:paraIdParent",
      done: "w15:done"
    });
  }
};
var CommentEx = class extends XmlComponent {
  constructor(options) {
    super("w15:commentEx");
    this.root.push(new CommentExAttributes({
      paraId: options.paraId,
      paraIdParent: options.parentParaId,
      done: options.done !== void 0 ? options.done ? "1" : "0" : void 0
    }));
  }
};
var CommentsExtended = class extends XmlComponent {
  constructor(threadData) {
    super("w15:commentsEx");
    this.root.push(new CommentsExtendedAttributes({
      "xmlns:wpc": "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      "xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
      "xmlns:w15": "http://schemas.microsoft.com/office/word/2012/wordml",
      "mc:Ignorable": "w15"
    }));
    for (const data of threadData) this.root.push(new CommentEx(data));
  }
};
var CommentIdAttributes = class extends XmlAttributeComponent {
  constructor(..._args3) {
    super(..._args3);
    _defineProperty(this, "xmlKeys", {
      paraId: "w16cid:paraId",
      durableId: "w16cid:durableId"
    });
  }
};
var CommentId = class extends XmlComponent {
  constructor(options) {
    super("w16cid:commentId");
    this.root.push(new CommentIdAttributes({
      paraId: options.paraId,
      durableId: options.durableId
    }));
  }
};
var CommentsIdsAttributes = class extends XmlAttributeComponent {
  constructor(..._args4) {
    super(..._args4);
    _defineProperty(this, "xmlKeys", {
      "xmlns:w16cid": "xmlns:w16cid",
      "xmlns:mc": "xmlns:mc",
      "mc:Ignorable": "mc:Ignorable"
    });
  }
};
var CommentsIds = class extends XmlComponent {
  constructor(commentIdsData) {
    super("w16cid:commentsIds");
    this.root.push(new CommentsIdsAttributes({
      "xmlns:w16cid": "http://schemas.microsoft.com/office/word/2016/wordml/cid",
      "xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
      "mc:Ignorable": "w16cid"
    }));
    for (const data of commentIdsData) this.root.push(new CommentId(data));
  }
};
var EndnoteReference = class extends EmptyElement {
  constructor() {
    super("w:endnoteRef");
  }
};
var Tab = class extends EmptyElement {
  constructor() {
    super("w:tab");
  }
};
var LineRuleType = {
  /** Line spacing is at least the specified value */
  AT_LEAST: "atLeast",
  /** Writes `exactly`, which isn't a value the schema allows, so Word ignores it. Use {@link LineRuleType.EXACT} for an exact line height. */
  EXACTLY: "exactly",
  /** Line spacing is exactly the specified value */
  EXACT: "exact",
  /** Line spacing is automatically determined based on content */
  AUTO: "auto"
};
var createSpacing = ({ after, before, line, lineRule, beforeAutoSpacing, afterAutoSpacing }) => new BuilderElement({
  name: "w:spacing",
  attributes: {
    after: {
      key: "w:after",
      value: wholeNumber(after)
    },
    before: {
      key: "w:before",
      value: wholeNumber(before)
    },
    line: {
      key: "w:line",
      value: wholeNumber(line)
    },
    lineRule: {
      key: "w:lineRule",
      value: lineRule
    },
    beforeAutoSpacing: {
      key: "w:beforeAutospacing",
      value: beforeAutoSpacing
    },
    afterAutoSpacing: {
      key: "w:afterAutospacing",
      value: afterAutoSpacing
    }
  }
});
var createParagraphStyle = (styleId) => new BuilderElement({
  name: "w:pStyle",
  attributes: { val: {
    key: "w:val",
    value: styleId
  } }
});
var TabStopType = {
  /** Left-aligned tab stop */
  LEFT: "left",
  /** Right-aligned tab stop */
  RIGHT: "right",
  /** Center-aligned tab stop */
  CENTER: "center",
  /** Bar tab stop - inserts a vertical bar at the position */
  BAR: "bar",
  /** Clears a tab stop at the specified position */
  CLEAR: "clear",
  /** Decimal-aligned tab stop - aligns on decimal point */
  DECIMAL: "decimal",
  /** End-aligned tab stop (right-to-left equivalent) */
  END: "end",
  /** List tab stop for numbered lists */
  NUM: "num",
  /** Start-aligned tab stop (left-to-right equivalent) */
  START: "start"
};
var createTabStopItem = ({ type, position, leader }) => new BuilderElement({
  name: "w:tab",
  attributes: {
    val: {
      key: "w:val",
      value: type
    },
    pos: {
      key: "w:pos",
      value: signedTwipsMeasureValue(position)
    },
    leader: {
      key: "w:leader",
      value: leader
    }
  }
});
var createTabStop = (tabDefinitions) => new BuilderElement({
  name: "w:tabs",
  children: tabDefinitions.map((tabDefinition) => createTabStopItem(tabDefinition))
});
var NumberProperties = class extends XmlComponent {
  constructor(numberId, indentLevel) {
    super("w:numPr");
    this.root.push(new IndentLevel(indentLevel));
    this.root.push(new NumberId(numberId));
  }
};
var IndentLevel = class extends XmlComponent {
  constructor(level) {
    super("w:ilvl");
    if (level > 9) throw new Error("Level cannot be greater than 9. Read more here: https://answers.microsoft.com/en-us/msoffice/forum/all/does-word-support-more-than-9-list-levels/d130fdcd-1781-446d-8c84-c6c79124e4d7");
    this.root.push(new Attributes({ val: level }));
  }
};
var NumberId = class extends XmlComponent {
  constructor(id) {
    super("w:numId");
    this.root.push(new Attributes({ val: typeof id === "string" ? `{${id}}` : id }));
  }
};
var FileChild = class extends XmlComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(
      this,
      /** Marker property identifying this as a FileChild */
      "fileChild",
      /* @__PURE__ */ Symbol()
    );
  }
};
var BookmarkStartAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", {
      id: "w:id",
      name: "w:name"
    });
  }
};
var BookmarkEndAttributes = class extends XmlAttributeComponent {
  constructor(..._args2) {
    super(..._args2);
    _defineProperty(this, "xmlKeys", { id: "w:id" });
  }
};
var Bookmark = class Bookmark2 {
  constructor(options) {
    _defineProperty(this, "start", void 0);
    _defineProperty(this, "children", void 0);
    _defineProperty(this, "end", void 0);
    const linkId = bookmarkUniqueNumericId();
    this.start = new BookmarkStart(options.id, linkId);
    this.children = options.children;
    this.end = new BookmarkEnd(linkId);
  }
  /**
  * The components written in this bookmark's place: its start, its children and its end. A bookmark in its
  * children is written the same way, so one bookmark can hold another.
  *
  * @internal
  */
  get writtenAs() {
    return [
      this.start,
      ...this.children.flatMap((child2) => child2 instanceof Bookmark2 ? child2.writtenAs : [child2]),
      this.end
    ];
  }
};
var BookmarkStart = class extends XmlComponent {
  constructor(id, linkId) {
    super("w:bookmarkStart");
    const attributes = new BookmarkStartAttributes({
      name: id,
      id: linkId
    });
    this.root.push(attributes);
  }
};
var BookmarkEnd = class extends XmlComponent {
  constructor(linkId) {
    super("w:bookmarkEnd");
    const attributes = new BookmarkEndAttributes({ id: linkId });
    this.root.push(attributes);
  }
};
var HyperlinkAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", {
      id: "r:id",
      history: "w:history",
      anchor: "w:anchor",
      tooltip: "w:tooltip"
    });
  }
};
var ConcreteHyperlink = class extends XmlComponent {
  /**
  * @param children - Inline content of the hyperlink
  * @param relationshipId - Id of the external relationship, without the rId prefix
  * @param anchor - Bookmark name or external URL fragment
  * @param externalLink - The full address of an external hyperlink, so the relationship id is kept alongside its anchor
  * @param tooltip - Text shown when the pointer is over the hyperlink, written as `w:tooltip`
  */
  constructor(children, relationshipId, anchor, externalLink, tooltip) {
    super("w:hyperlink");
    _defineProperty(this, "linkId", void 0);
    _defineProperty(this, "drawingLink", void 0);
    this.linkId = relationshipId;
    this.drawingLink = anchor ? new DrawingLink(externalLink !== null && externalLink !== void 0 ? externalLink : `#${anchor}`) : void 0;
    const attributes = new HyperlinkAttributes({
      history: 1,
      anchor: anchor ? anchor : void 0,
      id: !anchor || externalLink !== void 0 ? `rId${this.linkId}` : void 0,
      tooltip
    });
    this.root.push(attributes);
    for (const child2 of children) {
      if (child2 instanceof Bookmark) {
        this.root.push(...child2.writtenAs);
        continue;
      }
      this.root.push(child2);
    }
  }
  /**
  * Creates the `a:hlinkClick` of a picture in the hyperlink, which links to the same address or bookmark.
  *
  * The hyperlink decides which relationship its pictures use, rather than the pictures reading `linkId`, because only it
  * knows whether that relationship has lost the fragment to `w:anchor`. The picture's relationship is added as the
  * picture is written, through the context's relationships, so it lands in the part the picture is in, both when
  * packing and when patching.
  *
  * @param context - The context the picture is written in, whose relationships get the picture's link if it has its own
  * @param declareNamespace - Declares the DrawingML namespace, for elements outside `a:graphic` such as `wp:docPr`
  */
  createDrawingClick(context, declareNamespace) {
    if (!this.drawingLink) return createHyperlinkClick(this.linkId, declareNamespace);
    this.drawingLink.addRelationship(context);
    return this.drawingLink.createClick(declareNamespace);
  }
};
var InternalHyperlink = class extends ConcreteHyperlink {
  constructor(options) {
    super(options.children, uniqueId(), options.anchor, void 0, options.tooltip);
  }
};
var ExternalHyperlink = class extends XmlComponent {
  constructor(options) {
    super("w:externalHyperlink");
    _defineProperty(this, "options", void 0);
    this.options = options;
  }
};
var createOutlineLevel = (level) => new BuilderElement({
  name: "w:outlineLvl",
  attributes: { val: {
    key: "w:val",
    value: level
  } }
});
var PageReferenceFieldInstruction = class extends XmlComponent {
  constructor(bookmarkId, options = {}) {
    super("w:instrText");
    this.root.push(new TextAttributes({ space: SpaceType.PRESERVE }));
    let instruction = `PAGEREF ${bookmarkId}`;
    if (options.hyperlink) instruction = `${instruction} \\h`;
    if (options.useRelativePosition) instruction = `${instruction} \\p`;
    this.root.push(instruction);
  }
};
var PageReference = class extends Run {
  constructor(bookmarkId, options = {}) {
    super({ children: [
      createBeginDirtyWithoutPageNumbers(),
      new PageReferenceFieldInstruction(bookmarkId, options),
      createSeparate(),
      createEnd()
    ] });
  }
};
var MAX_ANCHOR_LENGTH = 255;
var externalHyperlinkTarget = (link) => {
  const index = link.indexOf("#");
  const fragmentLength = link.length - index - 1;
  return index > 0 && fragmentLength > 0 && fragmentLength <= MAX_ANCHOR_LENGTH ? {
    target: link.slice(0, index),
    anchor: link.slice(index + 1)
  } : { target: link };
};
var listKey = (reference, instance, restartedListId) => restartedListId === void 0 ? `${reference}-${instance}` : `${reference}-restart ${restartedListId}`;
var BULLET_LIST_REFERENCE = "default-bullet-numbering";
var createFontRelationship = ({ id, fontKey, subsetted }, name) => new BuilderElement({
  name,
  attributes: _objectSpread2({ id: {
    key: "r:id",
    value: id
  } }, fontKey ? { fontKey: {
    key: "w:fontKey",
    value: `{${fontKey.toUpperCase()}}`
  } } : {}),
  children: [...subsetted ? [new OnOffElement("w:subsetted", subsetted)] : []]
});
var createFont = ({ name, altName, panose1, charset, family, notTrueType, pitch, sig, embedRegular, embedBold, embedItalic, embedBoldItalic }) => new BuilderElement({
  name: "w:font",
  attributes: { name: {
    key: "w:name",
    value: name
  } },
  children: [
    ...altName ? [createStringElement("w:altName", altName)] : [],
    ...panose1 ? [createStringElement("w:panose1", panose1)] : [],
    ...charset ? [createStringElement("w:charset", charset)] : [],
    ...family ? [createStringElement("w:family", family)] : [],
    ...notTrueType ? [new OnOffElement("w:notTrueType", notTrueType)] : [],
    ...pitch ? [createStringElement("w:pitch", pitch)] : [],
    ...sig ? [new BuilderElement({
      name: "w:sig",
      attributes: {
        usb0: {
          key: "w:usb0",
          value: sig.usb0
        },
        usb1: {
          key: "w:usb1",
          value: sig.usb1
        },
        usb2: {
          key: "w:usb2",
          value: sig.usb2
        },
        usb3: {
          key: "w:usb3",
          value: sig.usb3
        },
        csb0: {
          key: "w:csb0",
          value: sig.csb0
        },
        csb1: {
          key: "w:csb1",
          value: sig.csb1
        }
      }
    })] : [],
    ...embedRegular ? [createFontRelationship(embedRegular, "w:embedRegular")] : [],
    ...embedBold ? [createFontRelationship(embedBold, "w:embedBold")] : [],
    ...embedItalic ? [createFontRelationship(embedItalic, "w:embedItalic")] : [],
    ...embedBoldItalic ? [createFontRelationship(embedBoldItalic, "w:embedBoldItalic")] : []
  ]
});
var createEmbeddedFont = ({ name, characterSet, embedRegular, embedBold, embedItalic, embedBoldItalic }) => createFont({
  name,
  sig: {
    usb0: "E0002AFF",
    usb1: "C000247B",
    usb2: "00000009",
    usb3: "00000000",
    csb0: "000001FF",
    csb1: "00000000"
  },
  charset: characterSet,
  family: "auto",
  pitch: "variable",
  embedRegular,
  embedBold,
  embedItalic,
  embedBoldItalic
});
var createFontTable = (fonts) => new BuilderElement({
  name: "w:fonts",
  attributes: {
    mc: {
      key: "xmlns:mc",
      value: "http://schemas.openxmlformats.org/markup-compatibility/2006"
    },
    r: {
      key: "xmlns:r",
      value: "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
    },
    w: {
      key: "xmlns:w",
      value: "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
    },
    w14: {
      key: "xmlns:w14",
      value: "http://schemas.microsoft.com/office/word/2010/wordml"
    },
    w15: {
      key: "xmlns:w15",
      value: "http://schemas.microsoft.com/office/word/2012/wordml"
    },
    w16cex: {
      key: "xmlns:w16cex",
      value: "http://schemas.microsoft.com/office/word/2018/wordml/cex"
    },
    w16cid: {
      key: "xmlns:w16cid",
      value: "http://schemas.microsoft.com/office/word/2016/wordml/cid"
    },
    w16: {
      key: "xmlns:w16",
      value: "http://schemas.microsoft.com/office/word/2018/wordml"
    },
    w16sdtdh: {
      key: "xmlns:w16sdtdh",
      value: "http://schemas.microsoft.com/office/word/2020/wordml/sdtdatahash"
    },
    w16se: {
      key: "xmlns:w16se",
      value: "http://schemas.microsoft.com/office/word/2015/wordml/symex"
    },
    Ignorable: {
      key: "mc:Ignorable",
      value: "w14 w15 w16se w16cid w16 w16cex w16sdtdh"
    }
  },
  children: fonts.map(createEmbeddedFont)
});
var FACES = [
  {
    option: "data",
    element: "embedRegular",
    bold: false,
    italic: false
  },
  {
    option: "bold",
    element: "embedBold",
    bold: true,
    italic: false
  },
  {
    option: "italic",
    element: "embedItalic",
    bold: false,
    italic: true
  },
  {
    option: "boldItalic",
    element: "embedBoldItalic",
    bold: true,
    italic: true
  }
];
var FontWrapper = class {
  constructor(options) {
    _defineProperty(this, "options", void 0);
    _defineProperty(this, "fontTable", void 0);
    _defineProperty(this, "relationships", void 0);
    _defineProperty(
      this,
      /** @deprecated Use `files`, which has the file and key of each face a font embeds, not only the regular face's key */
      "fontOptionsWithKey",
      []
    );
    _defineProperty(
      this,
      /** The files of the faces the fonts embed, in order: the Nth is `fonts/font<N>.odttf`, with the relationship `rId<N>` */
      "files",
      []
    );
    this.options = options;
    const faces = options.map((font) => FACES.flatMap(({ option, element, bold, italic }) => {
      const data = font[option];
      return data ? [{
        element,
        file: {
          name: font.name,
          data,
          bold,
          italic,
          fontKey: uniqueUuid()
        }
      }] : [];
    }));
    this.files = faces.flatMap((ofFont) => ofFont.map(({ file }) => file));
    this.fontOptionsWithKey = options.map((font, index) => _objectSpread2(_objectSpread2({}, font), {}, { fontKey: faces[index][0].file.fontKey }));
    this.fontTable = createFontTable(options.map((font, index) => _objectSpread2({
      name: font.name,
      characterSet: font.characterSet
    }, Object.fromEntries(faces[index].map(({ element, file }) => [element, {
      id: `rId${this.files.indexOf(file) + 1}`,
      fontKey: file.fontKey
    }])))));
    this.relationships = new Relationships();
    for (let i3 = 0; i3 < this.files.length; i3++) this.relationships.addRelationship(i3 + 1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/font", `fonts/font${i3 + 1}.odttf`);
  }
  get View() {
    return this.fontTable;
  }
  get Relationships() {
    return this.relationships;
  }
};
var createWordWrap = (breakInsideWords) => breakInsideWords ? new BuilderElement({
  name: "w:wordWrap",
  attributes: { val: {
    key: "w:val",
    value: 0
  } }
}) : new OnOffElement("w:wordWrap");
var createFrameProperties = (options) => {
  var _options$space, _options$space2;
  return new BuilderElement({
    name: "w:framePr",
    attributes: {
      anchorLock: {
        key: "w:anchorLock",
        value: options.anchorLock
      },
      dropCap: {
        key: "w:dropCap",
        value: options.dropCap
      },
      width: {
        key: "w:w",
        value: wholeNumber(options.width)
      },
      height: {
        key: "w:h",
        value: wholeNumber(options.height)
      },
      x: {
        key: "w:x",
        value: options.position ? wholeNumber(options.position.x) : void 0
      },
      y: {
        key: "w:y",
        value: options.position ? wholeNumber(options.position.y) : void 0
      },
      anchorHorizontal: {
        key: "w:hAnchor",
        value: options.anchor.horizontal
      },
      anchorVertical: {
        key: "w:vAnchor",
        value: options.anchor.vertical
      },
      spaceHorizontal: {
        key: "w:hSpace",
        value: wholeNumber((_options$space = options.space) === null || _options$space === void 0 ? void 0 : _options$space.horizontal)
      },
      spaceVertical: {
        key: "w:vSpace",
        value: wholeNumber((_options$space2 = options.space) === null || _options$space2 === void 0 ? void 0 : _options$space2.vertical)
      },
      rule: {
        key: "w:hRule",
        value: options.rule
      },
      alignmentX: {
        key: "w:xAlign",
        value: options.alignment ? options.alignment.x : void 0
      },
      alignmentY: {
        key: "w:yAlign",
        value: options.alignment ? options.alignment.y : void 0
      },
      lines: {
        key: "w:lines",
        value: wholeNumber(options.lines)
      },
      wrap: {
        key: "w:wrap",
        value: options.wrap
      }
    }
  });
};
var currentRestartedLists = /* @__PURE__ */ new WeakMap();
var restartedListIds = uniqueNumericIdCreator();
var RIGHT_TO_LEFT_ALIGNMENTS = {
  left: "right",
  right: "left"
};
var ParagraphProperties = class extends IgnoreIfEmptyXmlComponent {
  /**
  * Creates paragraph properties.
  *
  * @param options - The paragraph formatting to emit
  * @param config - Controls how the element is assembled; see {@link IParagraphPropertiesConfig}
  */
  constructor(options, { implicitListParagraphStyle = true, inListOrder = true } = {}) {
    super("w:pPr", options === null || options === void 0 ? void 0 : options.includeIfEmpty);
    _defineProperty(this, "numbering", void 0);
    _defineProperty(
      this,
      /** The paragraph's `w:numPr`, which is written again with its list's id each time the paragraph is written */
      "numberProperties",
      void 0
    );
    if (!options) return this;
    if (options.style) this.push(createParagraphStyle(options.style));
    else if (options.heading) this.push(createParagraphStyle(options.heading));
    else if (implicitListParagraphStyle && (options.bullet || options.numbering && !options.numbering.custom)) this.push(createParagraphStyle("ListParagraph"));
    if (options.keepNext !== void 0) this.push(new OnOffElement("w:keepNext", options.keepNext));
    if (options.keepLines !== void 0) this.push(new OnOffElement("w:keepLines", options.keepLines));
    if (options.pageBreakBefore !== void 0) this.push(new OnOffElement("w:pageBreakBefore", options.pageBreakBefore));
    if (options.frame) this.push(createFrameProperties(options.frame));
    if (options.widowControl !== void 0) this.push(new OnOffElement("w:widowControl", options.widowControl));
    if (options.bullet) this.push(new NumberProperties(listKey(BULLET_LIST_REFERENCE, 0), options.bullet.level));
    if (options.numbering) {
      const { reference: list, instance, level, restart } = options.numbering;
      const reference = typeof list === "string" ? list : list.reference;
      const numberProperties = new NumberProperties(listKey(reference, instance !== null && instance !== void 0 ? instance : 0), level);
      this.numbering = {
        reference,
        level,
        instance,
        restartedListId: restart && inListOrder && instance === void 0 ? restartedListIds() : void 0,
        definition: typeof list === "string" ? void 0 : list
      };
      this.numberProperties = numberProperties;
      this.push(numberProperties);
    } else if (options.numbering === false) this.push(new NumberProperties(0, 0));
    if (options.suppressLineNumbers !== void 0) this.push(new OnOffElement("w:suppressLineNumbers", options.suppressLineNumbers));
    if (options.thematicBreak) this.push(new ThematicBreak(options.border));
    else if (options.border) this.push(new Border(options.border));
    if (options.shading) this.push(createShading(options.shading));
    const tabDefinitions = [
      ...options.rightTabStop !== void 0 ? [{
        type: TabStopType.RIGHT,
        position: options.rightTabStop
      }] : [],
      ...options.tabStops ? options.tabStops : [],
      ...options.leftTabStop !== void 0 ? [{
        type: TabStopType.LEFT,
        position: options.leftTabStop
      }] : []
    ];
    if (tabDefinitions.length > 0) this.push(createTabStop(tabDefinitions));
    if (options.wordWrap !== void 0) this.push(createWordWrap(options.wordWrap));
    if (options.overflowPunctuation !== void 0) this.push(new OnOffElement("w:overflowPunct", options.overflowPunctuation));
    if (options.autoSpaceLatinAndEastAsianText !== void 0) this.push(new OnOffElement("w:autoSpaceDE", options.autoSpaceLatinAndEastAsianText));
    if (options.autoSpaceEastAsianText !== void 0) this.push(new OnOffElement("w:autoSpaceDN", options.autoSpaceEastAsianText));
    if (options.bidirectional !== void 0) this.push(new OnOffElement("w:bidi", options.bidirectional));
    if (options.spacing) this.push(createSpacing(options.spacing));
    if (options.indent) this.push(createIndent(options.indent));
    if (options.contextualSpacing !== void 0) this.push(new OnOffElement("w:contextualSpacing", options.contextualSpacing));
    if (options.alignment) this.push(createAlignment(options.bidirectional && RIGHT_TO_LEFT_ALIGNMENTS[options.alignment] || options.alignment));
    if (options.outlineLevel !== void 0) this.push(createOutlineLevel(options.outlineLevel));
    if (options.run) this.push(new ParagraphRunProperties(options.run));
    if (options.revision) this.push(new ParagraphPropertiesChange(options.revision));
  }
  /**
  * Adds a property element to the paragraph properties.
  *
  * @param item - The XML component to add to the paragraph properties
  */
  push(item) {
    this.root.push(item);
  }
  /**
  * Adds the section properties (`w:sectPr`) of the section this paragraph ends.
  *
  * They go after the paragraph's run properties and before its revision (`w:pPrChange`),
  * the order CT_PPr gives them.
  *
  * @param sectionProperties - The properties of the section the paragraph ends
  */
  addSectionProperties(sectionProperties) {
    const revisionIndex = this.root.findIndex((item) => item instanceof ParagraphPropertiesChange);
    if (revisionIndex === -1) {
      this.root.push(sectionProperties);
      return;
    }
    this.root.splice(revisionIndex, 0, sectionProperties);
  }
  /**
  * Removes the section properties added with {@link addSectionProperties}.
  *
  * @param sectionProperties - The properties of the section to remove
  */
  removeSectionProperties(sectionProperties) {
    const index = this.root.indexOf(sectionProperties);
    if (index !== -1) this.root.splice(index, 1);
  }
  /**
  * Prepares the paragraph properties for XML serialization.
  *
  * This method works out which list instance a numbered paragraph is in, from where it is in its part when it
  * leaves out `instance`, and creates the concrete numbering instance for it before the properties are converted to XML.
  *
  * @param context - The XML context containing document and file information
  * @returns The prepared XML object, or undefined if the component should be ignored
  */
  prepForXml(context) {
    var _this$numbering;
    if (this.numbering) {
      var _this$numbering$resta, _currentRestartedList;
      const { reference, level, instance = 0, definition } = this.numbering;
      const restartedListId = this.numbering.instance === void 0 ? (_this$numbering$resta = this.numbering.restartedListId) !== null && _this$numbering$resta !== void 0 ? _this$numbering$resta : (_currentRestartedList = currentRestartedLists.get(context)) === null || _currentRestartedList === void 0 ? void 0 : _currentRestartedList.get(reference) : void 0;
      if (!(context.viewWrapper instanceof FontWrapper)) context.file.Numbering.createConcreteNumberingInstance(reference, instance, definition, restartedListId);
      const numberProperties = new NumberProperties(listKey(reference, instance, restartedListId), level);
      this.root.splice(this.root.indexOf(this.numberProperties), 1, numberProperties);
      this.numberProperties = numberProperties;
    }
    const result = super.prepForXml(context);
    if (((_this$numbering = this.numbering) === null || _this$numbering === void 0 ? void 0 : _this$numbering.restartedListId) !== void 0) {
      var _currentRestartedList2;
      currentRestartedLists.set(context, new Map([...(_currentRestartedList2 = currentRestartedLists.get(context)) !== null && _currentRestartedList2 !== void 0 ? _currentRestartedList2 : [], [this.numbering.reference, this.numbering.restartedListId]]));
    }
    return result;
  }
};
var ParagraphPropertiesChange = class extends XmlComponent {
  constructor(options) {
    super("w:pPrChange");
    this.root.push(new ChangeAttributes({
      id: options.id,
      author: options.author,
      date: options.date
    }));
    this.root.push(new ParagraphProperties(_objectSpread2(_objectSpread2({}, options), {}, {
      run: void 0,
      includeIfEmpty: true
    }), { inListOrder: false }));
  }
};
var Paragraph = class Paragraph2 extends FileChild {
  constructor(options) {
    super("w:p");
    _defineProperty(
      this,
      /** The options the paragraph was made with. A paragraph made from a string has it as its `text` */
      "options",
      void 0
    );
    _defineProperty(this, "properties", void 0);
    _defineProperty(this, "alignment", void 0);
    _defineProperty(this, "concreteHyperlinks", /* @__PURE__ */ new Map());
    this.options = typeof options === "string" ? { text: options } : options;
    if (typeof options === "string") {
      this.alignment = {};
      this.properties = new ParagraphProperties({});
      this.root.push(this.properties);
      this.root.push(new TextRun(options));
      return this;
    }
    this.alignment = {
      alignment: options.alignment,
      bidirectional: options.bidirectional
    };
    this.properties = new ParagraphProperties(options);
    this.root.push(this.properties);
    if (options.text) this.root.push(new TextRun(options.text));
    if (options.children) for (const child2 of options.children) {
      if (child2 instanceof Bookmark) {
        this.root.push(...child2.writtenAs);
        continue;
      }
      this.root.push(child2);
    }
  }
  prepForXml(context) {
    const children = [...this.root];
    for (const [index, element] of children.entries()) if (elementOf(element) === "w:externalHyperlink") this.root[index] = this.concreteHyperlinkFor(element, context);
    try {
      return super.prepForXml(context);
    } finally {
      for (const [index, element] of children.entries()) this.root[index] = element;
    }
  }
  /**
  * The hyperlink an external hyperlink is written as, with its relationship added to the part being written.
  *
  * It is made once for each relationship list, so writing the paragraph to the same part again reuses it and adds no
  * second relationship. A part with other relationships, such as a document patched before, gets a new id, so the id
  * can't be one the part already has.
  */
  concreteHyperlinkFor(externalHyperlink, context) {
    var _this$concreteHyperli;
    const relationships = context.viewWrapper.Relationships;
    const byRelationships = (_this$concreteHyperli = this.concreteHyperlinks.get(externalHyperlink)) !== null && _this$concreteHyperli !== void 0 ? _this$concreteHyperli : /* @__PURE__ */ new WeakMap();
    this.concreteHyperlinks.set(externalHyperlink, byRelationships);
    const written = byRelationships.get(relationships);
    if (written) return written;
    const { options } = externalHyperlink;
    const { target, anchor } = externalHyperlinkTarget(options.link);
    const hyperlink = new ConcreteHyperlink(options.children, uniqueId(), anchor, options.link, options.tooltip);
    relationships.addRelationship(hyperlink.linkId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", target, TargetModeType.EXTERNAL);
    byRelationships.set(relationships, hyperlink);
    return hyperlink;
  }
  /**
  * Ends a section at this paragraph by adding the section's properties to the paragraph's properties,
  * as Word does with the last paragraph of each section but the last.
  *
  * The body adds them only while it is written and removes them afterwards with
  * {@link removeSectionProperties}, so the same paragraph can be used in other documents.
  *
  * @internal
  * @param sectionProperties - The properties of the section the paragraph ends
  */
  addSectionProperties(sectionProperties) {
    this.properties.addSectionProperties(sectionProperties);
  }
  /**
  * Removes the section properties added with {@link addSectionProperties}.
  *
  * @internal
  * @param sectionProperties - The properties of the section to remove
  */
  removeSectionProperties(sectionProperties) {
    this.properties.removeSectionProperties(sectionProperties);
  }
  /**
  * The paragraph's alignment and direction, which a table gives the empty paragraphs of the cells it adds below a
  * cell merged down rows (`rowSpan`), so that the merged cell is aligned as one.
  *
  * @internal
  */
  get Alignment() {
    return this.alignment;
  }
  /**
  * Makes a new paragraph with the paragraph's options and these, which take the place of its own, such as to indent
  * the paragraphs a parser made. The paragraph itself is left as it is, and the new one has the same children.
  *
  * Each option given replaces the paragraph's whole option: to keep the rest of its spacing, give
  * `spacing: { ...paragraph.options.spacing, before: 240 }`. An option given as `undefined` is removed.
  *
  * @example
  * ```typescript
  * const indented = paragraphs.map((paragraph) => paragraph.with({ indent: { left: 720, right: 720 } }));
  * ```
  */
  with(options) {
    return new Paragraph2(_objectSpread2(_objectSpread2({}, this.options), options));
  }
  addRunToFront(run) {
    this.root.splice(1, 0, run);
    return this;
  }
};
var VerticalAlignTable = {
  TOP: "top",
  CENTER: "center",
  BOTTOM: "bottom"
};
var VerticalAlignSection = _objectSpread2(_objectSpread2({}, VerticalAlignTable), {}, { BOTH: "both" });
var createVerticalAlign = (value) => new BuilderElement({
  name: "w:vAlign",
  attributes: { verticalAlign: {
    key: "w:val",
    value
  } }
});
var createColumns = ({ space, count, separate, equalWidth, children }) => new BuilderElement({
  name: "w:cols",
  attributes: {
    space: {
      key: "w:space",
      value: space === void 0 ? void 0 : twipsMeasureValue(space)
    },
    count: {
      key: "w:num",
      value: count === void 0 ? void 0 : decimalNumber(count)
    },
    separate: {
      key: "w:sep",
      value: separate
    },
    equalWidth: {
      key: "w:equalWidth",
      value: equalWidth
    }
  },
  children: !equalWidth && children ? children : void 0
});
var createDocumentGrid = ({ type, linePitch, charSpace }) => new BuilderElement({
  name: "w:docGrid",
  attributes: {
    type: {
      key: "w:type",
      value: type
    },
    linePitch: {
      key: "w:linePitch",
      value: decimalNumber(linePitch)
    },
    charSpace: {
      key: "w:charSpace",
      value: charSpace ? decimalNumber(charSpace) : void 0
    }
  }
});
var HeaderFooterReferenceType = {
  /** Specifies that this header or footer shall appear on every page in this section which is not overridden with a specific `even` or `first` page header/footer. In a section with all three types specified, this type shall be used on all odd numbered pages (counting from the `first` page in the section, not the section numbering). */
  DEFAULT: "default",
  /** Specifies that this header or footer shall appear on the first page in this section. The appearance of this header or footer is contingent on the setting of the `titlePg` element (§2.10.6). */
  FIRST: "first",
  /** Specifies that this header or footer shall appear on all even numbered pages in this section (counting from the first page in the section, not the section numbering). The appearance of this header or footer is contingent on the setting of the `evenAndOddHeaders` element (§2.10.1). */
  EVEN: "even"
};
var HeaderFooterType = {
  HEADER: "w:headerReference",
  FOOTER: "w:footerReference"
};
var createHeaderFooterReference = (type, options) => new BuilderElement({
  name: type,
  attributes: {
    type: {
      key: "w:type",
      value: options.type || HeaderFooterReferenceType.DEFAULT
    },
    id: {
      key: "r:id",
      value: `rId${options.id}`
    }
  }
});
var createLineNumberType = ({ countBy, start, restart, distance }) => new BuilderElement({
  name: "w:lnNumType",
  attributes: {
    countBy: {
      key: "w:countBy",
      value: countBy === void 0 ? void 0 : decimalNumber(countBy)
    },
    start: {
      key: "w:start",
      value: start === void 0 ? void 0 : decimalNumber(start)
    },
    restart: {
      key: "w:restart",
      value: restart
    },
    distance: {
      key: "w:distance",
      value: distance === void 0 ? void 0 : twipsMeasureValue(distance)
    }
  }
});
var createNoteProperties = ({ name, position, numberFormat, start, restart }) => new BuilderElement({
  name,
  children: [
    ...position === void 0 ? [] : [new BuilderElement({
      name: "w:pos",
      attributes: { val: {
        key: "w:val",
        value: position
      } }
    })],
    ...numberFormat ? [new BuilderElement({
      name: "w:numFmt",
      attributes: {
        val: {
          key: "w:val",
          value: numberFormat.type
        },
        format: {
          key: "w:format",
          value: numberFormat.format
        }
      }
    })] : [],
    ...start === void 0 ? [] : [new BuilderElement({
      name: "w:numStart",
      attributes: { val: {
        key: "w:val",
        value: decimalNumber(start)
      } }
    })],
    ...restart === void 0 ? [] : [new BuilderElement({
      name: "w:numRestart",
      attributes: { val: {
        key: "w:val",
        value: restart
      } }
    })]
  ]
});
var createFootnoteProperties = (options) => createNoteProperties(_objectSpread2({ name: "w:footnotePr" }, options));
var createEndnoteProperties = (options) => createNoteProperties(_objectSpread2({ name: "w:endnotePr" }, options));
var PageBordersAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", {
      display: "w:display",
      offsetFrom: "w:offsetFrom",
      zOrder: "w:zOrder"
    });
  }
};
var PageBorders = class extends IgnoreIfEmptyXmlComponent {
  constructor(options) {
    super("w:pgBorders");
    if (!options) return this;
    if (options.pageBorders) this.root.push(new PageBordersAttributes({
      display: options.pageBorders.display,
      offsetFrom: options.pageBorders.offsetFrom,
      zOrder: options.pageBorders.zOrder
    }));
    else this.root.push(new PageBordersAttributes({}));
    if (options.pageBorderTop) this.root.push(createBorderElement("w:top", options.pageBorderTop));
    if (options.pageBorderLeft) this.root.push(createBorderElement("w:left", options.pageBorderLeft));
    if (options.pageBorderBottom) this.root.push(createBorderElement("w:bottom", options.pageBorderBottom));
    if (options.pageBorderRight) this.root.push(createBorderElement("w:right", options.pageBorderRight));
  }
};
var createPageMargin = (top, right, bottom, left, header, footer, gutter) => new BuilderElement({
  name: "w:pgMar",
  attributes: {
    top: {
      key: "w:top",
      value: signedTwipsMeasureValue(top)
    },
    right: {
      key: "w:right",
      value: twipsMeasureValue(right)
    },
    bottom: {
      key: "w:bottom",
      value: signedTwipsMeasureValue(bottom)
    },
    left: {
      key: "w:left",
      value: twipsMeasureValue(left)
    },
    header: {
      key: "w:header",
      value: twipsMeasureValue(header)
    },
    footer: {
      key: "w:footer",
      value: twipsMeasureValue(footer)
    },
    gutter: {
      key: "w:gutter",
      value: twipsMeasureValue(gutter)
    }
  }
});
var PageNumberSeparator = {
  /** Hyphen separator (-) */
  HYPHEN: "hyphen",
  /** Period separator (.) */
  PERIOD: "period",
  /** Colon separator (:) */
  COLON: "colon",
  /** Em dash separator (—) */
  EM_DASH: "emDash",
  /** En dash separator (–), written as `enDash` */
  EN_DASH: "endash"
};
var createPageNumberType = ({ start, formatType, separator, chapterHeadingLevel }) => new BuilderElement({
  name: "w:pgNumType",
  attributes: {
    start: {
      key: "w:start",
      value: start === void 0 ? void 0 : decimalNumber(start)
    },
    formatType: {
      key: "w:fmt",
      value: formatType
    },
    separator: {
      key: "w:chapSep",
      value: separator === PageNumberSeparator.EN_DASH ? "enDash" : separator
    },
    chapterHeadingLevel: {
      key: "w:chapStyle",
      value: chapterHeadingLevel === void 0 ? void 0 : decimalNumber(chapterHeadingLevel)
    }
  }
});
var PageOrientation = {
  /**
  * ## Portrait Mode
  *
  * Specifies that pages in this section shall be printed in portrait mode.
  */
  PORTRAIT: "portrait",
  /**
  * ## Landscape Mode
  *
  * Specifies that pages in this section shall be printed in landscape mode, which prints the page contents with a 90 degree rotation with respect to the normal page orientation.
  */
  LANDSCAPE: "landscape"
};
var createPageSize = ({ width, height, orientation, code }) => {
  const widthTwips = twipsMeasureValue(width);
  const heightTwips = twipsMeasureValue(height);
  return new BuilderElement({
    name: "w:pgSz",
    attributes: {
      width: {
        key: "w:w",
        value: orientation === PageOrientation.LANDSCAPE ? heightTwips : widthTwips
      },
      height: {
        key: "w:h",
        value: orientation === PageOrientation.LANDSCAPE ? widthTwips : heightTwips
      },
      orientation: {
        key: "w:orient",
        value: orientation
      },
      code: {
        key: "w:code",
        value: code
      }
    }
  });
};
var PageTextDirectionAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", { val: "w:val" });
  }
};
var PageTextDirection = class extends XmlComponent {
  constructor(value) {
    super("w:textDirection");
    this.root.push(new PageTextDirectionAttributes({ val: value }));
  }
};
var createSectionType = (value) => new BuilderElement({
  name: "w:type",
  attributes: { val: {
    key: "w:val",
    value
  } }
});
var sectionMarginDefaults = {
  /** Top margin: 1440 twips (1 inch) */
  TOP: 1440,
  /** Right margin: 1440 twips (1 inch) */
  RIGHT: 1440,
  /** Bottom margin: 1440 twips (1 inch) */
  BOTTOM: 1440,
  /** Left margin: 1440 twips (1 inch) */
  LEFT: 1440,
  /** Header margin from top: 708 twips (0.5 inches) */
  HEADER: 708,
  /** Footer margin from bottom: 708 twips (0.5 inches) */
  FOOTER: 708,
  /** Gutter margin for binding: 0 twips */
  GUTTER: 0
};
var sectionPageSizeDefaults = {
  /** Page width: 11906 twips (8.27 inches, 210mm) */
  WIDTH: 11906,
  /** Page height: 16838 twips (11.69 inches, 297mm) */
  HEIGHT: 16838,
  /** Page orientation: portrait */
  ORIENTATION: PageOrientation.PORTRAIT
};
var SectionProperties = class SectionProperties2 extends XmlComponent {
  constructor({ page: { size: { width = sectionPageSizeDefaults.WIDTH, height = sectionPageSizeDefaults.HEIGHT, orientation = sectionPageSizeDefaults.ORIENTATION, code } = {}, margin: { top = sectionMarginDefaults.TOP, right = sectionMarginDefaults.RIGHT, bottom = sectionMarginDefaults.BOTTOM, left = sectionMarginDefaults.LEFT, header = sectionMarginDefaults.HEADER, footer = sectionMarginDefaults.FOOTER, gutter = sectionMarginDefaults.GUTTER } = {}, pageNumbers = {}, borders, textDirection } = {}, grid: { linePitch = 360, charSpace, type: gridType } = {}, headerWrapperGroup = {}, footerWrapperGroup = {}, lineNumbers, titlePage, verticalAlign, column, type, footnoteProperties, endnoteProperties, revision } = {}) {
    super("w:sectPr");
    _defineProperty(
      this,
      /**
      * Width, in twips, available to block-level content in this section.
      *
      * This is the page width (accounting for orientation) minus the left and right
      * margins and the gutter. When the section is laid out in several columns, it is
      * the width of a single column. Percentage table widths are resolved against it.
      */
      "availableTextWidth",
      void 0
    );
    this.availableTextWidth = SectionProperties2.calculateAvailableTextWidth({
      pageWidth: orientation === PageOrientation.LANDSCAPE ? height : width,
      left,
      right,
      gutter,
      column
    });
    this.addHeaderFooterGroup(HeaderFooterType.HEADER, headerWrapperGroup);
    this.addHeaderFooterGroup(HeaderFooterType.FOOTER, footerWrapperGroup);
    if (footnoteProperties) this.root.push(createFootnoteProperties(footnoteProperties));
    if (endnoteProperties) this.root.push(createEndnoteProperties(endnoteProperties));
    if (type) this.root.push(createSectionType(type));
    this.root.push(createPageSize({
      width,
      height,
      orientation,
      code
    }));
    this.root.push(createPageMargin(top, right, bottom, left, header, footer, gutter));
    if (borders) this.root.push(new PageBorders(borders));
    if (lineNumbers) this.root.push(createLineNumberType(lineNumbers));
    this.root.push(createPageNumberType(pageNumbers));
    if (column) this.root.push(createColumns(column));
    if (verticalAlign) this.root.push(createVerticalAlign(verticalAlign));
    if (titlePage !== void 0) this.root.push(new OnOffElement("w:titlePg", titlePage));
    if (textDirection) this.root.push(new PageTextDirection(textDirection));
    this.root.push(createDocumentGrid({
      linePitch,
      charSpace,
      type: gridType
    }));
    if (revision) this.root.push(new SectionPropertiesChange(revision));
  }
  /**
  * Width, in twips, available to block-level content (paragraphs and tables) in this section.
  *
  * Page width minus the left and right margins and the gutter, divided among the
  * section's columns when there is more than one. Tables use this to resolve
  * percentage widths into the absolute twip grid that Google Docs, Apple Pages and
  * other consumers lay tables out from.
  *
  * @example
  * ```typescript
  * // A4 portrait with 1 inch margins
  * new SectionProperties().AvailableTextWidth; // 11906 - 1440 - 1440 = 9026
  * ```
  */
  get AvailableTextWidth() {
    return this.availableTextWidth;
  }
  static calculateAvailableTextWidth({ pageWidth, left, right, gutter, column }) {
    var _column$count, _column$space;
    const textWidth = universalMeasureToTwips(pageWidth) - universalMeasureToTwips(left) - universalMeasureToTwips(right) - universalMeasureToTwips(gutter);
    const columnCount = (_column$count = column === null || column === void 0 ? void 0 : column.count) !== null && _column$count !== void 0 ? _column$count : 1;
    if (columnCount <= 1) return textWidth;
    return (textWidth - universalMeasureToTwips((_column$space = column === null || column === void 0 ? void 0 : column.space) !== null && _column$space !== void 0 ? _column$space : 720) * (columnCount - 1)) / columnCount;
  }
  addHeaderFooterGroup(type, group) {
    if (group.default) this.root.push(createHeaderFooterReference(type, {
      type: HeaderFooterReferenceType.DEFAULT,
      id: group.default.View.ReferenceId
    }));
    if (group.first) this.root.push(createHeaderFooterReference(type, {
      type: HeaderFooterReferenceType.FIRST,
      id: group.first.View.ReferenceId
    }));
    if (group.even) this.root.push(createHeaderFooterReference(type, {
      type: HeaderFooterReferenceType.EVEN,
      id: group.even.View.ReferenceId
    }));
  }
};
var SectionPropertiesChange = class extends XmlComponent {
  constructor(options) {
    super("w:sectPrChange");
    this.root.push(new ChangeAttributes({
      id: options.id,
      author: options.author,
      date: options.date
    }));
    this.root.push(new SectionProperties(options));
  }
};
var Body = class extends XmlComponent {
  constructor({ pageNumbers } = {}) {
    super("w:body");
    _defineProperty(this, "sections", []);
    _defineProperty(
      this,
      /**
      * Section properties that were moved into a paragraph at the end of their section
      * by {@link addSection}, keyed by that paragraph. Used to find the section that
      * governs a given child of the body, and to write each section's properties into
      * its paragraph while the body is written.
      */
      "sectionParagraphs",
      /* @__PURE__ */ new Map()
    );
    _defineProperty(this, "headingBookmarkIds", new HeadingBookmarkIds());
    _defineProperty(this, "pageNumbers", void 0);
    this.pageNumbers = pageNumbers;
  }
  /**
  * Finds the section properties that govern a top-level child of the body.
  *
  * A section's properties are stored after its content (either in the closing
  * paragraph of the section or, for the last section, at the end of the body), so
  * the governing section is the first one found at or after the child. When no
  * child is given (or it is not a direct child of the body), the first section is
  * returned.
  *
  * @param child - A direct child of the body (paragraph, table, etc.)
  * @returns The governing section properties, or undefined if the body has no sections
  */
  getSectionPropertiesFor(child2) {
    const start = child2 ? Math.max(this.root.indexOf(child2), 0) : 0;
    for (let i3 = start; i3 < this.root.length; i3++) {
      const component = this.root[i3];
      if (component instanceof SectionProperties) return component;
      const section = this.sectionParagraphs.get(component);
      if (section) return section;
    }
    return this.sections[this.sections.length - 1];
  }
  /**
  * Adds new section properties to the document body.
  *
  * Creates a new section by moving the previous section's properties into the last
  * paragraph of that section, and then adding the new section as the current section.
  * When that section doesn't end with a paragraph of its own (it ends with a table, or
  * it is empty), an empty paragraph is added to hold its properties.
  *
  * According to the OOXML specification:
  * - Section properties for all sections except the last must be stored in a paragraph's
  *   properties (pPr/sectPr) at the end of each section
  * - The last section's properties are stored as a direct child of the body element (w:body/w:sectPr)
  *
  * @param options - Section properties configuration (page size, margins, headers, footers, etc.)
  */
  addSection(options) {
    const currentSection = this.sections.pop();
    const lastParagraph = this.lastParagraphOfSection();
    if (currentSection && lastParagraph) this.sectionParagraphs.set(lastParagraph, currentSection);
    else {
      const sectionParagraph = this.createSectionParagraph();
      this.root.push(sectionParagraph);
      if (currentSection) this.sectionParagraphs.set(sectionParagraph, currentSection);
    }
    this.sections.push(new SectionProperties(options));
  }
  /**
  * Prepares the body element for XML serialization.
  *
  * Ensures that the last section's properties are placed as a direct child of the body
  * element, as required by the OOXML specification. Once the body is written, its tables
  * of contents are filled in from its headings, and, when the body has a page number
  * estimator, its page references are given their page numbers. Its SEQ fields are given
  * their numbers after the tables of contents are filled in, as Word leaves a heading's SEQ
  * number out of its entry.
  *
  * @param context - The XML serialization context
  * @returns The prepared XML object or undefined
  */
  prepForXml(context) {
    var _this$pageNumbers;
    if (this.sections.length === 1) {
      this.root.splice(0, 1);
      this.root.push(this.sections.pop());
    }
    for (const [paragraph, section] of this.sectionParagraphs) paragraph.addSectionProperties(section);
    let xml;
    try {
      xml = super.prepForXml(context);
    } finally {
      for (const [paragraph, section] of this.sectionParagraphs) paragraph.removeSectionProperties(section);
    }
    const listNumbers = (_this$pageNumbers = this.pageNumbers) === null || _this$pageNumbers === void 0 ? void 0 : _this$pageNumbers.listNumbers;
    fillTablesOfContents(xml, context, this.headingBookmarkIds, listNumbers && ((body) => listNumbers(body, context)));
    if (this.pageNumbers) {
      fillSequenceNumbers(xml, context);
      fillPageNumbers(xml, context, this.pageNumbers);
    }
    return xml;
  }
  /**
  * Adds a block-level component to the body.
  *
  * This method is used internally by the Document class to add paragraphs,
  * tables, and other block-level elements to the document body.
  *
  * @param component - The XML component to add (paragraph, table, etc.)
  */
  push(component) {
    const section = component instanceof Paragraph ? this.sectionParagraphs.get(component) : void 0;
    if (section) {
      const sectionParagraph = this.createSectionParagraph();
      this.root.splice(this.root.indexOf(component) + 1, 0, sectionParagraph);
      this.sectionParagraphs.delete(component);
      this.sectionParagraphs.set(sectionParagraph, section);
    }
    this.root.push(component);
  }
  /**
  * The paragraph the current section ends with, which can hold its properties.
  *
  * There is none when the section ends with something other than a paragraph, or is empty:
  * its last child is then the placeholder at the start of the body (removed when the body is
  * written) or the paragraph that ends the section before, which has properties of its own.
  */
  lastParagraphOfSection() {
    const last = this.root[this.root.length - 1];
    return last instanceof Paragraph && last !== this.root[0] && !this.sectionParagraphs.has(last) && this.root.indexOf(last) === this.root.length - 1 ? last : void 0;
  }
  /**
  * An empty paragraph to end a section that has no paragraph of its own to end it. The section's
  * properties are written into it with the others, when the body is written.
  */
  createSectionParagraph() {
    return new Paragraph({});
  }
};
var WidthType = {
  /** Auto. */
  AUTO: "auto",
  /** Value is in twentieths of a point */
  DXA: "dxa",
  /** No (empty) value. */
  NIL: "nil",
  /** Value is in percentage. */
  PERCENTAGE: "pct"
};
var createTableWidthElement = (name, { type = WidthType.AUTO, size }) => {
  let tableWidthValue = readNumberString(size);
  if (type === WidthType.PERCENTAGE && typeof tableWidthValue === "number") tableWidthValue = Math.round(tableWidthValue * 50);
  return new BuilderElement({
    name,
    attributes: {
      type: {
        key: "w:type",
        value: type
      },
      size: {
        key: "w:w",
        value: measurementOrPercentValue(tableWidthValue)
      }
    }
  });
};
var DEFAULT_AVAILABLE_WIDTH = sectionPageSizeDefaults.WIDTH - sectionMarginDefaults.LEFT - sectionMarginDefaults.RIGHT - sectionMarginDefaults.GUTTER;
var columnSpanOf = (cell) => cell.options.columnSpan || 1;
var resolvePreferredWidth = (width, referenceWidth) => {
  if (!width) return;
  const { type = WidthType.AUTO, size } = width;
  if (type !== WidthType.PERCENTAGE && type !== WidthType.DXA) return;
  const twips = typeof size === "number" ? type === WidthType.PERCENTAGE ? size / 100 * referenceWidth : size : size.endsWith("%") ? Number(size.slice(0, -1)) / 100 * referenceWidth : universalMeasureToTwips(size);
  return twips > 0 ? twips : void 0;
};
var resolveTableWidth = (width, availableWidth) => {
  var _resolvePreferredWidt;
  return (_resolvePreferredWidt = resolvePreferredWidth(width, availableWidth)) !== null && _resolvePreferredWidt !== void 0 ? _resolvePreferredWidt : availableWidth;
};
var countGridColumns = (rows) => Math.max(0, ...rows.map((row2) => row2.cells.reduce((count, cell) => count + columnSpanOf(cell), 0)));
var resolveColumnWidths = ({ rows, width, availableWidth }) => {
  const columnCount = countGridColumns(rows);
  if (columnCount === 0) return [];
  const tableWidth = resolveTableWidth(width, availableWidth);
  const widths = Array.from({ length: columnCount }, () => void 0);
  const spanningCells = [];
  for (const row2 of rows) {
    let column = 0;
    for (const cell of row2.cells) {
      const span = columnSpanOf(cell);
      const cellWidth = resolvePreferredWidth(cell.options.width, tableWidth);
      if (cellWidth !== void 0) {
        if (span === 1) {
          var _column, _widths$_column;
          (_widths$_column = widths[_column = column]) !== null && _widths$_column !== void 0 || (widths[_column] = cellWidth);
        } else spanningCells.push({
          start: column,
          span,
          width: cellWidth
        });
      }
      column += span;
    }
  }
  for (const { start, span, width: cellWidth } of spanningCells) {
    const columns = Array.from({ length: span }, (_, i3) => start + i3).filter((column) => column < columnCount);
    const unresolvedSpanColumns = columns.filter((column) => widths[column] === void 0);
    const remaining = cellWidth - columns.reduce((sum, column) => {
      var _widths$column;
      return sum + ((_widths$column = widths[column]) !== null && _widths$column !== void 0 ? _widths$column : 0);
    }, 0);
    if (unresolvedSpanColumns.length > 0 && remaining > 0) for (const column of unresolvedSpanColumns) widths[column] = remaining / unresolvedSpanColumns.length;
  }
  const unresolvedColumns = widths.flatMap((columnWidth, column) => columnWidth === void 0 ? [column] : []);
  if (unresolvedColumns.length > 0) {
    const remaining = tableWidth - widths.reduce((sum, columnWidth) => sum + (columnWidth !== null && columnWidth !== void 0 ? columnWidth : 0), 0);
    const share = remaining > 0 ? remaining / unresolvedColumns.length : tableWidth / columnCount;
    for (const column of unresolvedColumns) widths[column] = share;
  }
  return widths.map((columnWidth) => Math.round(columnWidth));
};
var createGridCol = (width) => new BuilderElement({
  name: "w:gridCol",
  attributes: width !== void 0 ? { width: {
    key: "w:w",
    value: twipsMeasureValue(width)
  } } : void 0
});
var TableGrid = class extends XmlComponent {
  constructor(widths, revision) {
    super("w:tblGrid");
    for (const width of widths) this.root.push(createGridCol(width));
    if (revision) this.root.push(new TableGridChange(revision));
  }
};
var TableGridChangeAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", { id: "w:id" });
  }
};
var TableGridChange = class extends XmlComponent {
  constructor(options) {
    super("w:tblGridChange");
    this.root.push(new TableGridChangeAttributes({ id: options.id }));
    this.root.push(new TableGrid(options.columnWidths));
  }
};
var InsertedTableRow = class extends XmlComponent {
  constructor(options) {
    super("w:ins");
    this.root.push(new ChangeAttributes({
      id: options.id,
      author: options.author,
      date: options.date
    }));
  }
};
var DeletedTableRow = class extends XmlComponent {
  constructor(options) {
    super("w:del");
    this.root.push(new ChangeAttributes({
      id: options.id,
      author: options.author,
      date: options.date
    }));
  }
};
var InsertedTableCell = class extends XmlComponent {
  constructor(options) {
    super("w:cellIns");
    this.root.push(new ChangeAttributes({
      id: options.id,
      author: options.author,
      date: options.date
    }));
  }
};
var DeletedTableCell = class extends XmlComponent {
  constructor(options) {
    super("w:cellDel");
    this.root.push(new ChangeAttributes({
      id: options.id,
      author: options.author,
      date: options.date
    }));
  }
};
var CellMergeAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", {
      id: "w:id",
      author: "w:author",
      date: "w:date",
      verticalMerge: "w:vMerge",
      verticalMergeOriginal: "w:vMergeOrig"
    });
  }
};
var CellMerge = class extends XmlComponent {
  constructor(options) {
    super("w:cellMerge");
    this.root.push(new CellMergeAttributes(options));
  }
};
var buildMarginChildren = ({ marginUnitType = WidthType.DXA, top, left, bottom, right }) => [
  {
    name: "w:top",
    size: top
  },
  {
    name: "w:left",
    size: left
  },
  {
    name: "w:bottom",
    size: bottom
  },
  {
    name: "w:right",
    size: right
  }
].filter((entry) => entry.size !== void 0).map(({ name, size }) => createTableWidthElement(name, {
  type: marginUnitType,
  size
}));
var createTableCellMargin = (options) => {
  const children = buildMarginChildren(options);
  if (children.length === 0) return;
  return new BuilderElement({
    name: "w:tblCellMar",
    children
  });
};
var createCellMargin = (options) => {
  const children = buildMarginChildren(options);
  if (children.length === 0) return;
  return new BuilderElement({
    name: "w:tcMar",
    children
  });
};
var TableCellBorders = class extends IgnoreIfEmptyXmlComponent {
  constructor(options) {
    super("w:tcBorders");
    if (options.top) this.root.push(createBorderElement("w:top", options.top));
    if (options.start) this.root.push(createBorderElement("w:start", options.start));
    if (options.left) this.root.push(createBorderElement("w:left", options.left));
    if (options.bottom) this.root.push(createBorderElement("w:bottom", options.bottom));
    if (options.end) this.root.push(createBorderElement("w:end", options.end));
    if (options.right) this.root.push(createBorderElement("w:right", options.right));
    if (options.diagonalDown) this.root.push(createBorderElement("w:tl2br", options.diagonalDown));
    if (options.diagonalUp) this.root.push(createBorderElement("w:tr2bl", options.diagonalUp));
  }
};
var GridSpanAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", { val: "w:val" });
  }
};
var GridSpan = class extends XmlComponent {
  constructor(value) {
    super("w:gridSpan");
    this.root.push(new GridSpanAttributes({ val: decimalNumber(value) }));
  }
};
var VerticalMergeType = {
  /**
  * Cell that is merged with upper one.
  * This cell continues a vertical merge started by a cell above it.
  */
  CONTINUE: "continue",
  /**
  * Cell that is starting the vertical merge.
  * This cell begins a new vertical merge region.
  */
  RESTART: "restart"
};
var VerticalMergeAttributes = class extends XmlAttributeComponent {
  constructor(..._args2) {
    super(..._args2);
    _defineProperty(this, "xmlKeys", { val: "w:val" });
  }
};
var VerticalMerge = class extends XmlComponent {
  constructor(value) {
    super("w:vMerge");
    this.root.push(new VerticalMergeAttributes({ val: value }));
  }
};
var TDirectionAttributes = class extends XmlAttributeComponent {
  constructor(..._args3) {
    super(..._args3);
    _defineProperty(this, "xmlKeys", { val: "w:val" });
  }
};
var TDirection = class extends XmlComponent {
  constructor(value) {
    super("w:textDirection");
    this.root.push(new TDirectionAttributes({ val: value }));
  }
};
var TableCellProperties = class extends IgnoreIfEmptyXmlComponent {
  constructor(options) {
    super("w:tcPr", options.includeIfEmpty);
    _defineProperty(this, "hasWidth", void 0);
    _defineProperty(this, "hasColumnWidth", false);
    this.hasWidth = options.width !== void 0;
    if (options.width) this.root.push(createTableWidthElement("w:tcW", options.width));
    if (options.columnSpan) this.root.push(new GridSpan(options.columnSpan));
    if (options.verticalMerge) this.root.push(new VerticalMerge(options.verticalMerge));
    else if (options.rowSpan && options.rowSpan > 1) this.root.push(new VerticalMerge(VerticalMergeType.RESTART));
    if (options.borders) this.root.push(new TableCellBorders(options.borders));
    if (options.shading) this.root.push(createShading(options.shading));
    if (options.wrapText === false) this.root.push(new OnOffElement("w:noWrap"));
    if (options.margins) {
      const cellMargin = createCellMargin(options.margins);
      if (cellMargin) this.root.push(cellMargin);
    }
    if (options.textDirection) this.root.push(new TDirection(options.textDirection));
    if (options.verticalAlign) this.root.push(createVerticalAlign(options.verticalAlign));
    if (options.insertion) this.root.push(new InsertedTableCell(options.insertion));
    if (options.deletion) this.root.push(new DeletedTableCell(options.deletion));
    if (options.cellMerge) this.root.push(new CellMerge(options.cellMerge));
    if (options.revision) this.root.push(new TableCellPropertiesChange(options.revision));
  }
  /**
  * Gives a cell without a width of its own the width of the table's columns it spans, in twips.
  *
  * @internal
  */
  setColumnWidth(twips) {
    if (this.hasWidth) return;
    this.root.splice(0, this.hasColumnWidth ? 1 : 0, createTableWidthElement("w:tcW", {
      size: twips,
      type: WidthType.DXA
    }));
    this.hasColumnWidth = true;
  }
};
var TableCellPropertiesChange = class extends XmlComponent {
  constructor(options) {
    super("w:tcPrChange");
    this.root.push(new ChangeAttributes({
      id: options.id,
      author: options.author,
      date: options.date
    }));
    this.root.push(new TableCellProperties(_objectSpread2(_objectSpread2({}, options), {}, { includeIfEmpty: true })));
  }
};
var TableCell = class extends XmlComponent {
  constructor(options) {
    super("w:tc");
    _defineProperty(
      this,
      /**
      * The options the cell was created with.
      *
      * Its borders and shading are declared with hex colors, as they were before they took colors of the document's
      * theme, so that code reading them still compiles. A cell given a theme color has it here as it was given.
      */
      "options",
      void 0
    );
    _defineProperty(this, "properties", void 0);
    this.options = options;
    this.properties = new TableCellProperties(options);
    this.root.push(this.properties);
    for (const child2 of options.children) this.root.push(child2);
  }
  /**
  * Gives the cell, unless it has a width of its own, the width of the table's columns it spans, in twips.
  *
  * @internal
  */
  setColumnWidth(twips) {
    this.properties.setColumnWidth(twips);
  }
  prepForXml(context) {
    if (elementOf(this.root[this.root.length - 1]) !== "w:p") this.root.push(new Paragraph({}));
    return super.prepForXml(context);
  }
};
var createOnOffOnlyElement = (name, value) => value ? new OnOffElement(name) : new StringValueElement(name, "off");
var CellSpacingType = {
  /** Value is in twentieths of a point */
  DXA: "dxa",
  /** No (empty) value. */
  NIL: "nil"
};
var createTableCellSpacing = ({ type = CellSpacingType.DXA, value }) => new BuilderElement({
  name: "w:tblCellSpacing",
  attributes: {
    type: {
      key: "w:type",
      value: type
    },
    value: {
      key: "w:w",
      value: measurementOrPercentValue(value)
    }
  }
});
var NONE_BORDER = {
  style: BorderStyle.NONE,
  size: 0,
  color: "auto"
};
var DEFAULT_BORDER = {
  style: BorderStyle.SINGLE,
  size: 4,
  color: "auto"
};
var TableBorders = class extends IgnoreIfEmptyXmlComponent {
  constructor(options, { fillMissingSides = true } = {}) {
    super("w:tblBorders");
    const sides = [
      ["w:top", options.top],
      ["w:left", options.left],
      ["w:bottom", options.bottom],
      ["w:right", options.right],
      ["w:insideH", options.insideHorizontal],
      ["w:insideV", options.insideVertical]
    ];
    for (const [elementName, border] of sides) {
      const resolved = border !== null && border !== void 0 ? border : fillMissingSides ? DEFAULT_BORDER : void 0;
      if (resolved) this.root.push(createBorderElement(elementName, resolved));
    }
  }
};
_defineProperty(TableBorders, "NONE", {
  top: NONE_BORDER,
  bottom: NONE_BORDER,
  left: NONE_BORDER,
  right: NONE_BORDER,
  insideHorizontal: NONE_BORDER,
  insideVertical: NONE_BORDER
});
var RelativeHorizontalPosition = {
  CENTER: "center",
  INSIDE: "inside",
  LEFT: "left",
  OUTSIDE: "outside",
  RIGHT: "right"
};
var RelativeVerticalPosition = {
  CENTER: "center",
  INSIDE: "inside",
  BOTTOM: "bottom",
  OUTSIDE: "outside",
  /**
  * In line with the text, with no text beside it. Word places a floating table lined up inline at the top of the
  * paragraph after it, with text beside it, so the table is written in line with the text instead.
  */
  INLINE: "inline",
  TOP: "top"
};
var createTableFloatProperties = ({ horizontalAnchor, verticalAnchor, absoluteHorizontalPosition, relativeHorizontalPosition, absoluteVerticalPosition, relativeVerticalPosition, bottomFromText, topFromText, leftFromText, rightFromText }) => new BuilderElement({
  name: "w:tblpPr",
  attributes: {
    leftFromText: {
      key: "w:leftFromText",
      value: leftFromText === void 0 ? void 0 : twipsMeasureValue(leftFromText)
    },
    rightFromText: {
      key: "w:rightFromText",
      value: rightFromText === void 0 ? void 0 : twipsMeasureValue(rightFromText)
    },
    topFromText: {
      key: "w:topFromText",
      value: topFromText === void 0 ? void 0 : twipsMeasureValue(topFromText)
    },
    bottomFromText: {
      key: "w:bottomFromText",
      value: bottomFromText === void 0 ? void 0 : twipsMeasureValue(bottomFromText)
    },
    absoluteHorizontalPosition: {
      key: "w:tblpX",
      value: absoluteHorizontalPosition === void 0 ? void 0 : signedTwipsMeasureValue(absoluteHorizontalPosition)
    },
    absoluteVerticalPosition: {
      key: "w:tblpY",
      value: absoluteVerticalPosition === void 0 ? void 0 : signedTwipsMeasureValue(absoluteVerticalPosition)
    },
    horizontalAnchor: {
      key: "w:horzAnchor",
      value: horizontalAnchor
    },
    relativeHorizontalPosition: {
      key: "w:tblpXSpec",
      value: relativeHorizontalPosition
    },
    relativeVerticalPosition: {
      key: "w:tblpYSpec",
      value: relativeVerticalPosition
    },
    verticalAnchor: {
      key: "w:vertAnchor",
      value: verticalAnchor
    }
  }
});
var createTableLayout = (type) => new BuilderElement({
  name: "w:tblLayout",
  attributes: { type: {
    key: "w:type",
    value: type
  } }
});
var createTableLook = ({ firstRow, lastRow, firstColumn, lastColumn, noHBand, noVBand }) => new BuilderElement({
  name: "w:tblLook",
  attributes: {
    firstRow: {
      key: "w:firstRow",
      value: firstRow
    },
    lastRow: {
      key: "w:lastRow",
      value: lastRow
    },
    firstColumn: {
      key: "w:firstColumn",
      value: firstColumn
    },
    lastColumn: {
      key: "w:lastColumn",
      value: lastColumn
    },
    noHBand: {
      key: "w:noHBand",
      value: noHBand
    },
    noVBand: {
      key: "w:noVBand",
      value: noVBand
    }
  }
});
var createTableOverlap = (overlap) => new BuilderElement({
  name: "w:tblOverlap",
  attributes: { val: {
    key: "w:val",
    value: overlap
  } }
});
var INLINE_ALIGNMENTS = {
  [RelativeHorizontalPosition.LEFT]: AlignmentType.LEFT,
  [RelativeHorizontalPosition.CENTER]: AlignmentType.CENTER,
  [RelativeHorizontalPosition.RIGHT]: AlignmentType.RIGHT
};
var TableProperties = class extends IgnoreIfEmptyXmlComponent {
  constructor(options) {
    var _options$float, _options$alignment, _options$float2;
    super("w:tblPr", options.includeIfEmpty);
    if (options.style) this.root.push(new StringValueElement("w:tblStyle", options.style));
    const inline = ((_options$float = options.float) === null || _options$float === void 0 ? void 0 : _options$float.relativeVerticalPosition) === RelativeVerticalPosition.INLINE;
    const float = inline ? void 0 : options.float;
    if (float) this.root.push(createTableFloatProperties(float));
    if (float === null || float === void 0 ? void 0 : float.overlap) this.root.push(createTableOverlap(float.overlap));
    if (options.visuallyRightToLeft !== void 0) this.root.push(createOnOffOnlyElement("w:bidiVisual", options.visuallyRightToLeft));
    if (options.width) this.root.push(createTableWidthElement("w:tblW", options.width));
    const alignment = (_options$alignment = options.alignment) !== null && _options$alignment !== void 0 ? _options$alignment : inline && ((_options$float2 = options.float) === null || _options$float2 === void 0 ? void 0 : _options$float2.relativeHorizontalPosition) ? INLINE_ALIGNMENTS[options.float.relativeHorizontalPosition] : void 0;
    if (alignment) this.root.push(createAlignment(alignment));
    if (options.cellSpacing) this.root.push(createTableCellSpacing(options.cellSpacing));
    if (options.indent) this.root.push(createTableWidthElement("w:tblInd", options.indent));
    if (options.borders) this.root.push(new TableBorders(options.borders, { fillMissingSides: !options.style }));
    if (options.shading) this.root.push(createShading(options.shading));
    if (options.layout) this.root.push(createTableLayout(options.layout));
    if (options.cellMargin) {
      const cellMargin = createTableCellMargin(options.cellMargin);
      if (cellMargin) this.root.push(cellMargin);
    }
    if (options.tableLook) this.root.push(createTableLook(options.tableLook));
    if (options.revision) this.root.push(new TablePropertiesChange(options.revision));
  }
};
var TablePropertiesChange = class extends XmlComponent {
  constructor(options) {
    super("w:tblPrChange");
    this.root.push(new ChangeAttributes({
      id: options.id,
      author: options.author,
      date: options.date
    }));
    this.root.push(new TableProperties(_objectSpread2(_objectSpread2({}, options), {}, { includeIfEmpty: true })));
  }
};
var createTableRowHeight = (value, rule) => new BuilderElement({
  name: "w:trHeight",
  attributes: {
    value: {
      key: "w:val",
      value: twipsMeasureValue(value)
    },
    rule: {
      key: "w:hRule",
      value: rule
    }
  }
});
var TableRowProperties = class extends IgnoreIfEmptyXmlComponent {
  constructor(options) {
    super("w:trPr", options.includeIfEmpty);
    if (options.cantSplit !== void 0) this.root.push(createOnOffOnlyElement("w:cantSplit", options.cantSplit));
    if (options.tableHeader !== void 0) this.root.push(createOnOffOnlyElement("w:tblHeader", options.tableHeader));
    if (options.height) this.root.push(createTableRowHeight(options.height.value, options.height.rule));
    if (options.cellSpacing) this.root.push(createTableCellSpacing(options.cellSpacing));
    if (options.insertion) this.root.push(new InsertedTableRow(options.insertion));
    if (options.deletion) this.root.push(new DeletedTableRow(options.deletion));
    if (options.revision) this.root.push(new TableRowPropertiesChange(options.revision));
  }
};
var TableRowPropertiesChange = class extends XmlComponent {
  constructor(options) {
    super("w:trPrChange");
    this.root.push(new ChangeAttributes({
      id: options.id,
      author: options.author,
      date: options.date
    }));
    this.root.push(new TableRowProperties(_objectSpread2(_objectSpread2({}, options), {}, { includeIfEmpty: true })));
  }
};
var childrenOf = (element, name) => {
  const content = element[name];
  return Array.isArray(content) ? content : [];
};
var nameOf$2 = (element) => Object.keys(element)[0];
var withKeepNext = (paragraph, keepNext) => {
  const children = childrenOf(paragraph, "w:p");
  const properties = children.find((child2) => nameOf$2(child2) === "w:pPr");
  if (!properties) return { "w:p": [{ "w:pPr": [keepNext] }, ...children] };
  const settings = childrenOf(properties, "w:pPr");
  if (settings.some((setting) => nameOf$2(setting) === "w:keepNext")) return paragraph;
  const before = settings.filter((setting) => nameOf$2(setting) === "w:pStyle").length;
  const newProperties = { "w:pPr": [
    ...settings.slice(0, before),
    keepNext,
    ...settings.slice(before)
  ] };
  return { "w:p": children.map((child2) => child2 === properties ? newProperties : child2) };
};
var TableRow = class extends XmlComponent {
  constructor(options) {
    super("w:tr");
    _defineProperty(this, "options", void 0);
    this.options = options;
    this.root.push(new TableRowProperties(options));
    for (const child2 of options.children) this.root.push(child2);
  }
  prepForXml(context) {
    if (this.cells.length === 0) return;
    const xml = super.prepForXml(context);
    if (!xml || this.options.keepNext === void 0) return xml;
    const keepNext = new OnOffElement("w:keepNext", this.options.keepNext).prepForXml(context);
    return { "w:tr": childrenOf(xml, "w:tr").map((child2) => nameOf$2(child2) === "w:tc" ? { "w:tc": childrenOf(child2, "w:tc").map((content) => nameOf$2(content) === "w:p" ? withKeepNext(content, keepNext) : content) } : child2) };
  }
  get CellCount() {
    return this.options.children.length;
  }
  get cells() {
    return this.root.filter((xmlComponent) => elementOf(xmlComponent) === "w:tc");
  }
  addCellToIndex(cell, index) {
    this.root.splice(index + 1, 0, cell);
  }
  addCellToColumnIndex(cell, columnIndex) {
    const rootIndex = this.columnIndexToRootIndex(columnIndex, true);
    this.addCellToIndex(cell, rootIndex - 1);
  }
  rootIndexToColumnIndex(rootIndex) {
    if (rootIndex < 1 || rootIndex >= this.root.length) throw new Error(`cell 'rootIndex' should between 1 to ${this.root.length - 1}`);
    let colIdx = 0;
    for (let rootIdx = 1; rootIdx < rootIndex; rootIdx++) {
      const cell = this.root[rootIdx];
      colIdx += cell.options.columnSpan || 1;
    }
    return colIdx;
  }
  columnIndexToRootIndex(columnIndex, allowEndNewCell = false) {
    if (columnIndex < 0) throw new Error(`cell 'columnIndex' should not less than zero`);
    let colIdx = 0;
    let rootIdx = 1;
    while (colIdx <= columnIndex) {
      if (rootIdx >= this.root.length) {
        if (allowEndNewCell) return this.root.length;
        else throw new Error(`cell 'columnIndex' should not great than ${colIdx - 1}`);
      }
      const cell = this.root[rootIdx];
      rootIdx += 1;
      colIdx += cell && cell.options.columnSpan || 1;
    }
    return rootIdx - 1;
  }
};
var Table = class Table2 extends FileChild {
  constructor({ rows, width, columnWidths, columnWidthsRevision, margins, indent, float, layout, style, borders, alignment, visuallyRightToLeft, tableLook, cellSpacing, revision }) {
    var _this$columnWidths;
    super("w:tbl");
    _defineProperty(this, "rows", void 0);
    _defineProperty(this, "width", void 0);
    _defineProperty(this, "columnWidths", void 0);
    _defineProperty(this, "columnWidthsRevision", void 0);
    _defineProperty(
      this,
      /**
      * Grid column widths in twips: the explicit `columnWidths`, or the widths derived
      * from the table and cell widths (re-resolved against the actual page or parent
      * cell every time the table is serialized).
      */
      "resolvedColumnWidths",
      void 0
    );
    this.rows = rows;
    this.width = width !== null && width !== void 0 ? width : { size: 100 };
    this.columnWidths = columnWidths === null || columnWidths === void 0 ? void 0 : columnWidths.map((columnWidth) => readNumberString(columnWidth));
    this.columnWidthsRevision = columnWidthsRevision;
    rows.forEach((row2, rowIndex) => {
      if (rowIndex === rows.length - 1) return;
      let columnIndex = 0;
      row2.cells.forEach((cell) => {
        if (cell.options.rowSpan && cell.options.rowSpan > 1) {
          const lastChild = cell.options.children[cell.options.children.length - 1];
          const continueCell = new TableCell({
            rowSpan: cell.options.rowSpan - 1,
            columnSpan: cell.options.columnSpan,
            width: cell.options.width,
            borders: cell.options.borders,
            shading: cell.options.shading,
            margins: cell.options.margins,
            textDirection: cell.options.textDirection,
            verticalAlign: cell.options.verticalAlign,
            children: lastChild instanceof Paragraph ? [new Paragraph(lastChild.Alignment)] : [],
            verticalMerge: VerticalMergeType.CONTINUE
          });
          rows[rowIndex + 1].addCellToColumnIndex(continueCell, columnIndex);
        }
        columnIndex += cell.options.columnSpan || 1;
      });
    });
    this.setCellWidths(DEFAULT_AVAILABLE_WIDTH);
    this.resolvedColumnWidths = (_this$columnWidths = this.columnWidths) !== null && _this$columnWidths !== void 0 ? _this$columnWidths : resolveColumnWidths({
      rows,
      width: this.width,
      availableWidth: DEFAULT_AVAILABLE_WIDTH
    });
    this.root.push(new TableProperties({
      borders: style ? borders : borders !== null && borders !== void 0 ? borders : {},
      width: this.width,
      indent,
      float,
      layout,
      style,
      alignment,
      cellMargin: margins,
      visuallyRightToLeft,
      tableLook,
      cellSpacing,
      revision
    }));
    this.root.push(new TableGrid(this.resolvedColumnWidths, columnWidthsRevision));
    for (const row2 of rows) this.root.push(row2);
  }
  /**
  * Widths of the grid columns in twips, as they will be written to `w:tblGrid`.
  *
  * These are the explicit `columnWidths` when given, otherwise the widths derived
  * from the table and cell widths. Derived widths are resolved against the page (or
  * the parent cell for nested tables) during serialization, so before that they
  * reflect the default page size.
  */
  get ColumnWidths() {
    return this.resolvedColumnWidths;
  }
  /**
  * Width in twips, according to the grid, of a cell in one of this table's rows.
  *
  * Used by nested tables to resolve their own widths against the cell they sit in.
  *
  * @param row - A row of this table
  * @param cell - A cell of that row
  * @returns The summed width of the grid columns the cell spans, or undefined if the cell cannot be located on the grid
  */
  getCellWidth(row2, cell) {
    const { cells } = row2;
    const cellIndex = cells.indexOf(cell);
    if (cellIndex === -1) return;
    const start = cells.slice(0, cellIndex).reduce((column, previous) => column + (previous.options.columnSpan || 1), 0);
    const columns = this.resolvedColumnWidths.slice(start, start + (cell.options.columnSpan || 1));
    return columns.length === 0 ? void 0 : columns.reduce((sum, columnWidth) => sum + columnWidth, 0);
  }
  /**
  * Resolves derived grid column widths against the width actually available to the
  * table (the section's text width, or the parent cell for nested tables) before
  * serializing.
  */
  prepForXml(context) {
    this.setCellWidths(this.resolveAvailableWidth(context));
    if (this.columnWidths === void 0) {
      this.resolvedColumnWidths = resolveColumnWidths({
        rows: this.rows,
        width: this.width,
        availableWidth: this.resolveAvailableWidth(context)
      });
      const gridIndex = this.root.findIndex((component) => component instanceof TableGrid);
      this.root[gridIndex] = new TableGrid(this.resolvedColumnWidths, this.columnWidthsRevision);
    }
    return super.prepForXml(context);
  }
  /**
  * Gives each cell without a width of its own the width of the `columnWidths` it spans, as Word sizes the columns of
  * cells without a width to their content, whatever the grid says. When the table's width is wider than the columns
  * add up to, they are scaled up to fill it, as Word and LibreOffice lay them out, so columns given as proportions
  * keep them.
  */
  setCellWidths(availableWidth) {
    var _resolvePreferredWidt;
    if (this.columnWidths === void 0) return;
    const total = this.columnWidths.reduce((sum, columnWidth) => sum + columnWidth, 0);
    const tableWidth = (_resolvePreferredWidt = resolvePreferredWidth(this.width, availableWidth)) !== null && _resolvePreferredWidt !== void 0 ? _resolvePreferredWidt : 0;
    const scale = total > 0 && tableWidth > total ? tableWidth / total : 1;
    for (const row2 of this.rows) {
      let column = 0;
      for (const cell of row2.cells) {
        const span = cell.options.columnSpan || 1;
        const spanned = this.columnWidths.slice(column, column + span);
        const cellWidth = Math.round(spanned.reduce((sum, columnWidth) => sum + columnWidth, 0) * scale);
        if (spanned.length === span && cellWidth > 0) cell.setColumnWidth(cellWidth);
        column += span;
      }
    }
  }
  /**
  * Finds the width in twips available to this table from the serialization context:
  * the parent cell for a nested table, otherwise the text width of the section the
  * table belongs to (the first section for headers, footers and other parts). Falls
  * back to the default page when the context carries no document.
  */
  resolveAvailableWidth(context) {
    var _context$file, _stack, _section$AvailableTex;
    const { stack } = context;
    const cell = stack[stack.length - 1];
    const row2 = stack[stack.length - 2];
    const parentTable = stack[stack.length - 3];
    if (cell instanceof TableCell && row2 instanceof TableRow && parentTable instanceof Table2) {
      const cellWidth = parentTable.getCellWidth(row2, cell);
      if (cellWidth !== void 0) return cellWidth;
    }
    const bodyIndex = stack.findIndex((component) => component instanceof Body);
    const documentBody = (_context$file = context.file) === null || _context$file === void 0 || (_context$file = _context$file.Document) === null || _context$file === void 0 ? void 0 : _context$file.View.Body;
    const section = bodyIndex >= 0 ? stack[bodyIndex].getSectionPropertiesFor((_stack = stack[bodyIndex + 1]) !== null && _stack !== void 0 ? _stack : this) : documentBody === null || documentBody === void 0 ? void 0 : documentBody.getSectionPropertiesFor();
    return (_section$AvailableTex = section === null || section === void 0 ? void 0 : section.AvailableTextWidth) !== null && _section$AvailableTex !== void 0 ? _section$AvailableTex : DEFAULT_AVAILABLE_WIDTH;
  }
};
var AppPropertiesAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", {
      xmlns: "xmlns",
      vt: "xmlns:vt"
    });
  }
};
var AppProperties = class extends XmlComponent {
  constructor() {
    super("Properties");
    this.root.push(new AppPropertiesAttributes({
      xmlns: "http://schemas.openxmlformats.org/officeDocument/2006/extended-properties",
      vt: "http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"
    }));
  }
};
var ContentTypeAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", { xmlns: "xmlns" });
  }
};
var createDefault = (contentType, extension) => new BuilderElement({
  name: "Default",
  attributes: {
    contentType: {
      key: "ContentType",
      value: contentType
    },
    extension: {
      key: "Extension",
      value: extension
    }
  }
});
var createOverride = (contentType, partName) => new BuilderElement({
  name: "Override",
  attributes: {
    contentType: {
      key: "ContentType",
      value: contentType
    },
    partName: {
      key: "PartName",
      value: partName
    }
  }
});
var ContentTypes = class extends XmlComponent {
  /**
  * @param options.macros - Whether the document has VBA macros, which makes its main part a macro-enabled document
  * and adds the VBA project (word/vbaProject.bin)
  */
  constructor({ macros = false } = {}) {
    super("Types");
    this.root.push(new ContentTypeAttributes({ xmlns: "http://schemas.openxmlformats.org/package/2006/content-types" }));
    this.root.push(createDefault("image/png", "png"));
    this.root.push(createDefault("image/jpeg", "jpeg"));
    this.root.push(createDefault("image/jpeg", "jpg"));
    this.root.push(createDefault("image/bmp", "bmp"));
    this.root.push(createDefault("image/gif", "gif"));
    this.root.push(createDefault("image/svg+xml", "svg"));
    this.root.push(createDefault("application/vnd.openxmlformats-package.relationships+xml", "rels"));
    this.root.push(createDefault("application/xml", "xml"));
    this.root.push(createDefault("application/vnd.openxmlformats-officedocument.obfuscatedFont", "odttf"));
    this.root.push(createOverride(macros ? "application/vnd.ms-word.document.macroEnabled.main+xml" : "application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml", "/word/document.xml"));
    this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml", "/word/styles.xml"));
    this.root.push(createOverride("application/vnd.openxmlformats-package.core-properties+xml", "/docProps/core.xml"));
    this.root.push(createOverride("application/vnd.openxmlformats-officedocument.custom-properties+xml", "/docProps/custom.xml"));
    this.root.push(createOverride("application/vnd.openxmlformats-officedocument.extended-properties+xml", "/docProps/app.xml"));
    this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml", "/word/numbering.xml"));
    this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.footnotes+xml", "/word/footnotes.xml"));
    this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.endnotes+xml", "/word/endnotes.xml"));
    this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml", "/word/settings.xml"));
    this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.fontTable+xml", "/word/fontTable.xml"));
    this.root.push(createOverride("application/vnd.openxmlformats-officedocument.theme+xml", "/word/theme/theme1.xml"));
    if (macros) this.root.push(createOverride("application/vnd.ms-office.vbaProject", "/word/vbaProject.bin"));
  }
  /**
  * Registers the comments part in the content types.
  */
  addComments() {
    this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.comments+xml", "/word/comments.xml"));
  }
  /**
  * Registers the commentsExtended part in the content types.
  */
  addCommentsExtended() {
    this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.commentsExtended+xml", "/word/commentsExtended.xml"));
  }
  /**
  * Registers the commentsIds part in the content types.
  */
  addCommentsIds() {
    this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.commentsIds+xml", "/word/commentsIds.xml"));
  }
  /**
  * Registers a footer part in the content types.
  *
  * @param index - Footer index number (e.g., 1 for footer1.xml)
  */
  addFooter(index) {
    this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml", `/word/footer${index}.xml`));
  }
  /**
  * Registers a part by its name, such as a chart or an embedded workbook that a drawing adds to the package.
  *
  * @param contentType - The part's content type
  * @param partName - The part's name, from the root of the package, such as "/word/charts/chart1.xml"
  */
  addOverride(contentType, partName) {
    this.root.push(createOverride(contentType, partName));
  }
  /**
  * Registers a header part in the content types.
  *
  * @param index - Header index number (e.g., 1 for header1.xml)
  */
  addHeader(index) {
    this.root.push(createOverride("application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml", `/word/header${index}.xml`));
  }
};
var DocumentAttributeNamespaces = {
  wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
  mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
  o: "urn:schemas-microsoft-com:office:office",
  r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
  m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
  v: "urn:schemas-microsoft-com:vml",
  wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
  wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
  w10: "urn:schemas-microsoft-com:office:word",
  w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
  w14: "http://schemas.microsoft.com/office/word/2010/wordml",
  w15: "http://schemas.microsoft.com/office/word/2012/wordml",
  wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
  wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
  wne: "http://schemas.microsoft.com/office/word/2006/wordml",
  wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
  cp: "http://schemas.openxmlformats.org/package/2006/metadata/core-properties",
  dc: "http://purl.org/dc/elements/1.1/",
  dcterms: "http://purl.org/dc/terms/",
  dcmitype: "http://purl.org/dc/dcmitype/",
  xsi: "http://www.w3.org/2001/XMLSchema-instance",
  cx: "http://schemas.microsoft.com/office/drawing/2014/chartex",
  cx1: "http://schemas.microsoft.com/office/drawing/2015/9/8/chartex",
  cx2: "http://schemas.microsoft.com/office/drawing/2015/10/21/chartex",
  cx3: "http://schemas.microsoft.com/office/drawing/2016/5/9/chartex",
  cx4: "http://schemas.microsoft.com/office/drawing/2016/5/10/chartex",
  cx5: "http://schemas.microsoft.com/office/drawing/2016/5/11/chartex",
  cx6: "http://schemas.microsoft.com/office/drawing/2016/5/12/chartex",
  cx7: "http://schemas.microsoft.com/office/drawing/2016/5/13/chartex",
  cx8: "http://schemas.microsoft.com/office/drawing/2016/5/14/chartex",
  aink: "http://schemas.microsoft.com/office/drawing/2016/ink",
  am3d: "http://schemas.microsoft.com/office/drawing/2017/model3d",
  w16cex: "http://schemas.microsoft.com/office/word/2018/wordml/cex",
  w16cid: "http://schemas.microsoft.com/office/word/2016/wordml/cid",
  w16: "http://schemas.microsoft.com/office/word/2018/wordml",
  w16sdtdh: "http://schemas.microsoft.com/office/word/2020/wordml/sdtdatahash",
  w16se: "http://schemas.microsoft.com/office/word/2015/wordml/symex"
};
var DocumentAttributes = class extends XmlAttributeComponent {
  constructor(ns, Ignorable) {
    super(_objectSpread2({ Ignorable }, Object.fromEntries(ns.map((n) => [n, DocumentAttributeNamespaces[n]]))));
    _defineProperty(this, "xmlKeys", _objectSpread2({ Ignorable: "mc:Ignorable" }, Object.fromEntries(Object.keys(DocumentAttributeNamespaces).map((key) => [key, `xmlns:${key}`]))));
  }
};
var CoreProperties = class extends XmlComponent {
  constructor(options) {
    super("cp:coreProperties");
    this.root.push(new DocumentAttributes([
      "cp",
      "dc",
      "dcterms",
      "dcmitype",
      "xsi"
    ]));
    if (options.title) this.root.push(new StringContainer("dc:title", options.title));
    if (options.subject) this.root.push(new StringContainer("dc:subject", options.subject));
    if (options.creator) this.root.push(new StringContainer("dc:creator", options.creator));
    if (options.keywords) this.root.push(new StringContainer("cp:keywords", options.keywords));
    if (options.description) this.root.push(new StringContainer("dc:description", options.description));
    if (options.lastModifiedBy) this.root.push(new StringContainer("cp:lastModifiedBy", options.lastModifiedBy));
    if (options.revision) this.root.push(new StringContainer("cp:revision", String(options.revision)));
    this.root.push(new TimestampElement("dcterms:created"));
    this.root.push(new TimestampElement("dcterms:modified"));
  }
};
var TimestampElementProperties = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", { type: "xsi:type" });
  }
};
var TimestampElement = class extends XmlComponent {
  constructor(name) {
    super(name);
    this.root.push(new TimestampElementProperties({ type: "dcterms:W3CDTF" }));
    this.root.push(dateTimeValue(/* @__PURE__ */ new Date()));
  }
};
var CustomPropertiesAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", {
      xmlns: "xmlns",
      vt: "xmlns:vt"
    });
  }
};
var CustomPropertyAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", {
      formatId: "fmtid",
      pid: "pid",
      name: "name"
    });
  }
};
var CustomProperty = class extends XmlComponent {
  constructor(id, properties) {
    super("property");
    this.root.push(new CustomPropertyAttributes({
      formatId: "{D5CDD505-2E9C-101B-9397-08002B2CF9AE}",
      pid: id.toString(),
      name: properties.name
    }));
    this.root.push(new CustomPropertyValue(properties.value));
  }
};
var CustomPropertyValue = class extends XmlComponent {
  constructor(value) {
    super("vt:lpwstr");
    this.root.push(value);
  }
};
var CustomProperties = class extends XmlComponent {
  constructor(properties) {
    super("Properties");
    _defineProperty(this, "nextId", void 0);
    _defineProperty(this, "properties", []);
    this.root.push(new CustomPropertiesAttributes({
      xmlns: "http://schemas.openxmlformats.org/officeDocument/2006/custom-properties",
      vt: "http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"
    }));
    this.nextId = 2;
    for (const property of properties) this.addCustomProperty(property);
  }
  prepForXml(context) {
    this.root.splice(1, this.root.length - 1, ...this.properties.map(({ element }) => element));
    return super.prepForXml(context);
  }
  /**
  * Adds a property, or replaces the one added before whose name is the same without regard to case, as Word
  * compares them. The property replaced keeps its place and ID, as `patchDocument`'s custom properties replace a
  * template's.
  */
  addCustomProperty(property) {
    const index = this.properties.findIndex(({ name }) => name.toLowerCase() === property.name.toLowerCase());
    const id = index === -1 ? this.nextId++ : this.properties[index].id;
    const added = {
      name: property.name,
      id,
      element: new CustomProperty(id, property)
    };
    if (index === -1) this.properties.push(added);
    else this.properties[index] = added;
  }
};
var createSourcesProperties = (itemId) => new BuilderElement({
  name: "ds:datastoreItem",
  attributes: {
    itemId: {
      key: "ds:itemID",
      value: itemId
    },
    namespace: {
      key: "xmlns:ds",
      value: "http://schemas.openxmlformats.org/officeDocument/2006/customXml"
    }
  },
  children: [new BuilderElement({
    name: "ds:schemaRefs",
    children: [new BuilderElement({
      name: "ds:schemaRef",
      attributes: { uri: {
        key: "ds:uri",
        value: "http://schemas.openxmlformats.org/officeDocument/2006/bibliography"
      } }
    })]
  })]
});
var EVENT_ELEMENTS = {
  new: "wne:eventDocNew",
  open: "wne:eventDocOpen",
  close: "wne:eventDocClose",
  sync: "wne:eventDocSync",
  xmlAfterInsert: "wne:eventDocXmlAfterInsert",
  xmlBeforeDelete: "wne:eventDocXmlBeforeDelete",
  contentControlAfterAdd: "wne:eventDocContentControlAfterInsert",
  contentControlBeforeDelete: "wne:eventDocContentControlBeforeDelete",
  contentControlOnExit: "wne:eventDocContentControlOnExit",
  contentControlOnEnter: "wne:eventDocContentControlOnEnter",
  contentControlBeforeStoreUpdate: "wne:eventDocStoreUpdate",
  contentControlBeforeContentUpdate: "wne:eventDocContentControlContentUpdate",
  buildingBlockInsert: "wne:eventDocBuildingBlockAfterInsert"
};
var createMacroEvents = (events) => new BuilderElement({
  name: "wne:vbaSuppData",
  attributes: { namespace: {
    key: "xmlns:wne",
    value: "http://schemas.microsoft.com/office/word/2006/wordml"
  } },
  children: [new BuilderElement({
    name: "wne:docEvents",
    children: Object.entries(EVENT_ELEMENTS).filter(([event]) => events.includes(event)).map(([, name]) => new BuilderElement({ name }))
  })]
});
var DocumentBackground = class extends XmlComponent {
  /**
  * @throws If a color isn't valid, or `color` is a theme color and `themeColor`, `themeShade` or `themeTint` is given
  */
  constructor({ color, themeColor, themeShade, themeTint }) {
    super("w:background");
    if (typeof color === "object" && (themeColor !== void 0 || themeShade !== void 0 || themeTint !== void 0)) throw new Error("Invalid background. Expected a theme color in color, or themeColor, themeShade and themeTint, not both");
    this.root.push(new ColorAttributeComponent([
      {
        keys: COLOR_ATTRIBUTES,
        color
      },
      {
        key: "w:themeColor",
        value: themeColor
      },
      {
        key: "w:themeShade",
        value: themeShade === void 0 ? void 0 : uCharHexNumber(themeShade)
      },
      {
        key: "w:themeTint",
        value: themeTint === void 0 ? void 0 : uCharHexNumber(themeTint)
      }
    ]));
  }
};
var Document = class extends XmlComponent {
  constructor(options) {
    super("w:document");
    _defineProperty(this, "body", void 0);
    this.root.push(new DocumentAttributes([
      "wpc",
      "mc",
      "o",
      "r",
      "m",
      "v",
      "wp14",
      "wp",
      "w10",
      "w",
      "w14",
      "w15",
      "wpg",
      "wpi",
      "wne",
      "wps",
      "cx",
      "cx1",
      "cx2",
      "cx3",
      "cx4",
      "cx5",
      "cx6",
      "cx7",
      "cx8",
      "aink",
      "am3d",
      "w16cex",
      "w16cid",
      "w16",
      "w16sdtdh",
      "w16se"
    ], "w14 w15 wp14"));
    this.body = new Body({ pageNumbers: options.pageNumbers });
    if (options.background) this.root.push(new DocumentBackground(options.background));
    this.root.push(this.body);
  }
  /**
  * Adds a block-level element to the document body.
  *
  * @param item - The element to add (paragraph, table, table of contents, hyperlink, or any other file child)
  * @returns The Document instance for method chaining
  */
  add(item) {
    this.body.push(item);
    return this;
  }
  /**
  * Gets the document body element.
  *
  * @returns The Body instance containing all document content
  */
  get Body() {
    return this.body;
  }
};
var DocumentWrapper = class {
  constructor(options) {
    _defineProperty(this, "document", void 0);
    _defineProperty(this, "relationships", void 0);
    this.document = new Document(options);
    this.relationships = new Relationships();
  }
  get View() {
    return this.document;
  }
  get Relationships() {
    return this.relationships;
  }
};
var ContinuationSeperator = class extends XmlComponent {
  constructor() {
    super("w:continuationSeparator");
  }
};
var ContinuationSeperatorRun = class extends Run {
  constructor() {
    super({});
    this.root.push(new ContinuationSeperator());
  }
};
var Seperator = class extends XmlComponent {
  constructor() {
    super("w:separator");
  }
};
var SeperatorRun = class extends Run {
  constructor() {
    super({});
    this.root.push(new Seperator());
  }
};
var FirstNoteParagraph = class extends XmlComponent {
  /**
  * @param paragraph - The note's first paragraph, which may be from another copy of docx
  * @param mark - The run that shows the note's number
  */
  constructor(paragraph, mark) {
    super("w:p");
    _defineProperty(this, "paragraph", void 0);
    _defineProperty(this, "mark", void 0);
    this.paragraph = paragraph;
    this.mark = mark;
  }
  prepForXml(context) {
    const content = this.paragraph.prepForXml(context)["w:p"];
    const children = Array.isArray(content) ? content : [];
    const index = children.length > 0 && "w:pPr" in children[0] ? 1 : 0;
    return { "w:p": [
      ...children.slice(0, index),
      this.mark.prepForXml(context),
      ...children.slice(index)
    ] };
  }
};
var withNoteMark = (children, mark) => {
  if (children.length === 0) return [];
  const [first, ...rest] = children;
  return elementOf(first) === "w:p" ? [new FirstNoteParagraph(first, mark), ...rest] : [new Paragraph({ children: [mark] }), ...children];
};
var EndnoteAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", {
      type: "w:type",
      id: "w:id"
    });
  }
};
var EndnoteRefRun = class extends Run {
  constructor() {
    super({ style: "EndnoteReference" });
    this.root.push(new EndnoteReference());
  }
};
var EndnoteType = {
  SEPARATOR: "separator",
  CONTINUATION_SEPARATOR: "continuationSeparator"
};
var Endnote = class extends XmlComponent {
  constructor(options) {
    super("w:endnote");
    this.root.push(new EndnoteAttributes({
      type: options.type,
      id: options.id
    }));
    this.root.push(...withNoteMark(options.children, new EndnoteRefRun()));
  }
};
var EndnotesAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", {
      wpc: "xmlns:wpc",
      mc: "xmlns:mc",
      o: "xmlns:o",
      r: "xmlns:r",
      m: "xmlns:m",
      v: "xmlns:v",
      wp14: "xmlns:wp14",
      wp: "xmlns:wp",
      w10: "xmlns:w10",
      w: "xmlns:w",
      w14: "xmlns:w14",
      w15: "xmlns:w15",
      wpg: "xmlns:wpg",
      wpi: "xmlns:wpi",
      wne: "xmlns:wne",
      wps: "xmlns:wps",
      Ignorable: "mc:Ignorable"
    });
  }
};
var Endnotes = class extends XmlComponent {
  constructor() {
    super("w:endnotes");
    _defineProperty(this, "ownNotes", /* @__PURE__ */ new Map());
    _defineProperty(this, "highestId", 0);
    this.root.push(new EndnotesAttributes({
      wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
      o: "urn:schemas-microsoft-com:office:office",
      r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
      m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
      v: "urn:schemas-microsoft-com:vml",
      wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
      wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
      w10: "urn:schemas-microsoft-com:office:word",
      w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
      w14: "http://schemas.microsoft.com/office/word/2010/wordml",
      w15: "http://schemas.microsoft.com/office/word/2012/wordml",
      wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
      wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
      wne: "http://schemas.microsoft.com/office/word/2006/wordml",
      wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
      Ignorable: "w14 w15 wp14"
    }));
    const begin = new Endnote({
      id: -1,
      type: EndnoteType.SEPARATOR,
      children: [new Paragraph({
        spacing: {
          after: 0,
          line: 240,
          lineRule: LineRuleType.AUTO
        },
        children: [new SeperatorRun()]
      })]
    });
    this.root.push(begin);
    const spacing = new Endnote({
      id: 0,
      type: EndnoteType.CONTINUATION_SEPARATOR,
      children: [new Paragraph({
        spacing: {
          after: 0,
          line: 240,
          lineRule: LineRuleType.AUTO
        },
        children: [new ContinuationSeperatorRun()]
      })]
    });
    this.root.push(spacing);
  }
  createEndnote(id, paragraph) {
    const endnote = new Endnote({
      id,
      children: paragraph
    });
    this.root.push(endnote);
    if (Number.isFinite(id)) this.highestId = Math.max(this.highestId, Math.floor(id));
  }
  /**
  * The id of the endnote that a reference run brings with it, which is added to the endnotes the first time the run
  * is written, with an id no other endnote has. Word has endnotes only in a document's body, so a run written
  * anywhere else, such as in a header, has none, and its endnote isn't added.
  *
  * @internal
  * @param reference - The run, which has the same endnote each time it is written
  * @param endnote - The endnote's content
  * @param context - The context the run is written in
  * @returns The endnote's id, or undefined outside the document's body
  */
  idOf(reference, endnote, context) {
    if (context.viewWrapper !== context.file.Document) return;
    const existing = this.ownNotes.get(reference);
    if (existing !== void 0) return existing;
    const id = this.highestId + 1;
    this.createEndnote(id, endnote.children);
    this.ownNotes.set(reference, id);
    return id;
  }
  /**
  * Formats the endnotes, with the page numbers worked out for their document written into their fields, when the
  * document's body is written with an estimate of its pages.
  */
  prepForXml(context) {
    const xml = super.prepForXml(context);
    fillPartPageNumbers(xml, context);
    return xml;
  }
};
var EndnotesWrapper = class {
  constructor() {
    _defineProperty(this, "endnotes", void 0);
    _defineProperty(this, "relationships", void 0);
    this.endnotes = new Endnotes();
    this.relationships = new Relationships();
  }
  get View() {
    return this.endnotes;
  }
  get Relationships() {
    return this.relationships;
  }
};
var FooterAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", {
      wpc: "xmlns:wpc",
      mc: "xmlns:mc",
      o: "xmlns:o",
      r: "xmlns:r",
      m: "xmlns:m",
      v: "xmlns:v",
      wp14: "xmlns:wp14",
      wp: "xmlns:wp",
      w10: "xmlns:w10",
      w: "xmlns:w",
      w14: "xmlns:w14",
      w15: "xmlns:w15",
      wpg: "xmlns:wpg",
      wpi: "xmlns:wpi",
      wne: "xmlns:wne",
      wps: "xmlns:wps",
      cp: "xmlns:cp",
      dc: "xmlns:dc",
      dcterms: "xmlns:dcterms",
      dcmitype: "xmlns:dcmitype",
      xsi: "xmlns:xsi",
      type: "xsi:type"
    });
  }
};
var Footer$1 = class extends InitializableXmlComponent {
  constructor(referenceNumber, initContent) {
    super("w:ftr", initContent);
    _defineProperty(this, "refId", void 0);
    this.refId = referenceNumber;
    if (!initContent) this.root.push(new FooterAttributes({
      wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
      o: "urn:schemas-microsoft-com:office:office",
      r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
      m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
      v: "urn:schemas-microsoft-com:vml",
      wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
      wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
      w10: "urn:schemas-microsoft-com:office:word",
      w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
      w14: "http://schemas.microsoft.com/office/word/2010/wordml",
      w15: "http://schemas.microsoft.com/office/word/2012/wordml",
      wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
      wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
      wne: "http://schemas.microsoft.com/office/word/2006/wordml",
      wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape"
    }));
  }
  get ReferenceId() {
    return this.refId;
  }
  add(item) {
    this.root.push(item);
  }
  /**
  * Formats the footer, with the page numbers worked out for its document written into its fields, when the document's
  * body is written with an estimate of its pages.
  */
  prepForXml(context) {
    const xml = super.prepForXml(context);
    fillPartPageNumbers(xml, context, this.refId);
    return xml;
  }
};
var FooterWrapper = class {
  constructor(media, referenceId, initContent) {
    _defineProperty(this, "media", void 0);
    _defineProperty(this, "footer", void 0);
    _defineProperty(this, "relationships", void 0);
    this.media = media;
    this.footer = new Footer$1(referenceId, initContent);
    this.relationships = new Relationships();
  }
  add(item) {
    this.footer.add(item);
  }
  addChildElement(childElement) {
    this.footer.addChildElement(childElement);
  }
  get View() {
    return this.footer;
  }
  get Relationships() {
    return this.relationships;
  }
  get Media() {
    return this.media;
  }
};
var FootnoteAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", {
      type: "w:type",
      id: "w:id"
    });
  }
};
var FootnoteRef = class extends XmlComponent {
  constructor() {
    super("w:footnoteRef");
  }
};
var FootnoteRefRun = class extends Run {
  constructor() {
    super({ style: "FootnoteReference" });
    this.root.push(new FootnoteRef());
  }
};
var FootnoteType = {
  /** Separator line between body text and footnotes */
  SEPERATOR: "separator",
  /** Continuation separator for footnotes spanning pages */
  CONTINUATION_SEPERATOR: "continuationSeparator"
};
var Footnote = class extends XmlComponent {
  constructor(options) {
    super("w:footnote");
    this.root.push(new FootnoteAttributes({
      type: options.type,
      id: options.id
    }));
    this.root.push(...withNoteMark(options.children, new FootnoteRefRun()));
  }
};
var FootnotesAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", {
      wpc: "xmlns:wpc",
      mc: "xmlns:mc",
      o: "xmlns:o",
      r: "xmlns:r",
      m: "xmlns:m",
      v: "xmlns:v",
      wp14: "xmlns:wp14",
      wp: "xmlns:wp",
      w10: "xmlns:w10",
      w: "xmlns:w",
      w14: "xmlns:w14",
      w15: "xmlns:w15",
      wpg: "xmlns:wpg",
      wpi: "xmlns:wpi",
      wne: "xmlns:wne",
      wps: "xmlns:wps",
      Ignorable: "mc:Ignorable"
    });
  }
};
var FootNotes = class extends XmlComponent {
  constructor() {
    super("w:footnotes");
    _defineProperty(this, "ownNotes", /* @__PURE__ */ new Map());
    _defineProperty(this, "highestId", 0);
    this.root.push(new FootnotesAttributes({
      wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
      o: "urn:schemas-microsoft-com:office:office",
      r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
      m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
      v: "urn:schemas-microsoft-com:vml",
      wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
      wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
      w10: "urn:schemas-microsoft-com:office:word",
      w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
      w14: "http://schemas.microsoft.com/office/word/2010/wordml",
      w15: "http://schemas.microsoft.com/office/word/2012/wordml",
      wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
      wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
      wne: "http://schemas.microsoft.com/office/word/2006/wordml",
      wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
      Ignorable: "w14 w15 wp14"
    }));
    const begin = new Footnote({
      id: -1,
      type: FootnoteType.SEPERATOR,
      children: [new Paragraph({
        spacing: {
          after: 0,
          line: 240,
          lineRule: LineRuleType.AUTO
        },
        children: [new SeperatorRun()]
      })]
    });
    this.root.push(begin);
    const spacing = new Footnote({
      id: 0,
      type: FootnoteType.CONTINUATION_SEPERATOR,
      children: [new Paragraph({
        spacing: {
          after: 0,
          line: 240,
          lineRule: LineRuleType.AUTO
        },
        children: [new ContinuationSeperatorRun()]
      })]
    });
    this.root.push(spacing);
  }
  /**
  * Creates and adds a new footnote to the collection.
  *
  * @param id - Unique numeric identifier for the footnote
  * @param paragraph - The paragraphs and tables that make up the footnote content
  */
  createFootNote(id, paragraph) {
    const footnote = new Footnote({
      id,
      children: paragraph
    });
    this.root.push(footnote);
    if (Number.isFinite(id)) this.highestId = Math.max(this.highestId, Math.floor(id));
  }
  /**
  * The id of the footnote that a reference run brings with it, which is added to the footnotes the first time the
  * run is written, with an id no other footnote has. Word has footnotes only in a document's body, so a run written
  * anywhere else, such as in a header, has none, and its footnote isn't added.
  *
  * @internal
  * @param reference - The run, which has the same footnote each time it is written
  * @param footnote - The footnote's content
  * @param context - The context the run is written in
  * @returns The footnote's id, or undefined outside the document's body
  */
  idOf(reference, footnote, context) {
    if (context.viewWrapper !== context.file.Document) return;
    const existing = this.ownNotes.get(reference);
    if (existing !== void 0) return existing;
    const id = this.highestId + 1;
    this.createFootNote(id, footnote.children);
    this.ownNotes.set(reference, id);
    return id;
  }
  /**
  * Formats the footnotes, with the page numbers worked out for their document written into their fields, when the
  * document's body is written with an estimate of its pages.
  */
  prepForXml(context) {
    const xml = super.prepForXml(context);
    fillPartPageNumbers(xml, context);
    return xml;
  }
};
var FootnotesWrapper = class {
  constructor() {
    _defineProperty(this, "footnotess", void 0);
    _defineProperty(this, "relationships", void 0);
    this.footnotess = new FootNotes();
    this.relationships = new Relationships();
  }
  get View() {
    return this.footnotess;
  }
  get Relationships() {
    return this.relationships;
  }
};
var HeaderAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", {
      wpc: "xmlns:wpc",
      mc: "xmlns:mc",
      o: "xmlns:o",
      r: "xmlns:r",
      m: "xmlns:m",
      v: "xmlns:v",
      wp14: "xmlns:wp14",
      wp: "xmlns:wp",
      w10: "xmlns:w10",
      w: "xmlns:w",
      w14: "xmlns:w14",
      w15: "xmlns:w15",
      wpg: "xmlns:wpg",
      wpi: "xmlns:wpi",
      wne: "xmlns:wne",
      wps: "xmlns:wps",
      cp: "xmlns:cp",
      dc: "xmlns:dc",
      dcterms: "xmlns:dcterms",
      dcmitype: "xmlns:dcmitype",
      xsi: "xmlns:xsi",
      type: "xsi:type",
      cx: "xmlns:cx",
      cx1: "xmlns:cx1",
      cx2: "xmlns:cx2",
      cx3: "xmlns:cx3",
      cx4: "xmlns:cx4",
      cx5: "xmlns:cx5",
      cx6: "xmlns:cx6",
      cx7: "xmlns:cx7",
      cx8: "xmlns:cx8",
      w16cid: "xmlns:w16cid",
      w16se: "xmlns:w16se"
    });
  }
};
var Header$1 = class extends InitializableXmlComponent {
  constructor(referenceNumber, initContent) {
    super("w:hdr", initContent);
    _defineProperty(this, "refId", void 0);
    this.refId = referenceNumber;
    if (!initContent) this.root.push(new HeaderAttributes({
      wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
      o: "urn:schemas-microsoft-com:office:office",
      r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
      m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
      v: "urn:schemas-microsoft-com:vml",
      wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
      wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
      w10: "urn:schemas-microsoft-com:office:word",
      w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
      w14: "http://schemas.microsoft.com/office/word/2010/wordml",
      w15: "http://schemas.microsoft.com/office/word/2012/wordml",
      wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
      wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
      wne: "http://schemas.microsoft.com/office/word/2006/wordml",
      wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
      cx: "http://schemas.microsoft.com/office/drawing/2014/chartex",
      cx1: "http://schemas.microsoft.com/office/drawing/2015/9/8/chartex",
      cx2: "http://schemas.microsoft.com/office/drawing/2015/10/21/chartex",
      cx3: "http://schemas.microsoft.com/office/drawing/2016/5/9/chartex",
      cx4: "http://schemas.microsoft.com/office/drawing/2016/5/10/chartex",
      cx5: "http://schemas.microsoft.com/office/drawing/2016/5/11/chartex",
      cx6: "http://schemas.microsoft.com/office/drawing/2016/5/12/chartex",
      cx7: "http://schemas.microsoft.com/office/drawing/2016/5/13/chartex",
      cx8: "http://schemas.microsoft.com/office/drawing/2016/5/14/chartex",
      w16cid: "http://schemas.microsoft.com/office/word/2016/wordml/cid",
      w16se: "http://schemas.microsoft.com/office/word/2015/wordml/symex"
    }));
  }
  get ReferenceId() {
    return this.refId;
  }
  add(item) {
    this.root.push(item);
  }
  /**
  * Formats the header, with the page numbers worked out for its document written into its fields, when the document's
  * body is written with an estimate of its pages.
  */
  prepForXml(context) {
    const xml = super.prepForXml(context);
    fillPartPageNumbers(xml, context, this.refId);
    return xml;
  }
};
var HeaderWrapper = class {
  constructor(media, referenceId, initContent) {
    _defineProperty(this, "media", void 0);
    _defineProperty(this, "header", void 0);
    _defineProperty(this, "relationships", void 0);
    this.media = media;
    this.header = new Header$1(referenceId, initContent);
    this.relationships = new Relationships();
  }
  add(item) {
    this.header.add(item);
    return this;
  }
  addChildElement(childElement) {
    this.header.addChildElement(childElement);
  }
  get View() {
    return this.header;
  }
  get Relationships() {
    return this.relationships;
  }
  get Media() {
    return this.media;
  }
};
var sequentialMediaPaths = () => {
  const counts = /* @__PURE__ */ new Map();
  return (extension) => {
    var _counts$get;
    const count = ((_counts$get = counts.get(extension)) !== null && _counts$get !== void 0 ? _counts$get : 0) + 1;
    counts.set(extension, count);
    return `media/image${count}.${extension}`;
  };
};
var Media = class {
  /**
  * @param takePath - Gives each image its path under word/, by its extension, so that it doesn't take the path of
  * another part of the package, such as a template's image. Default numbers them by type, media/image1.png,
  * media/image2.png and so on
  */
  constructor(takePath = sequentialMediaPaths()) {
    _defineProperty(this, "map", /* @__PURE__ */ new Map());
    _defineProperty(this, "takePath", void 0);
    this.takePath = takePath;
  }
  /**
  * Adds an image to the media collection, once: an image added again under the same key, such as one used in the
  * body and in a header, keeps the file name it was given the first time.
  *
  * @param key - Unique identifier for this image, which the XML refers to it by until it is packed
  * @param mediaData - Complete image data including type, transformation, and raw data
  */
  addImage(key, mediaData) {
    if (this.map.has(key)) return;
    const path = this.takePath(mediaData.type);
    this.map.set(key, _objectSpread2(_objectSpread2({}, mediaData), {}, { fileName: path.slice(path.lastIndexOf("/") + 1) }));
  }
  /**
  * Gets all images as an array, in the order they were added, each with the file name it is written with.
  *
  * @returns Read-only array of all media data in the collection
  */
  get Array() {
    return Array.from(this.map.values());
  }
  /**
  * Gets all images with the keys they were added under, in the order they were added.
  *
  * @returns Read-only array of each image's key and media data, whose file name is the one it is written with
  */
  get Entries() {
    return Array.from(this.map.entries());
  }
};
var LevelFormat = {
  /** Decimal numbering (1, 2, 3...). */
  DECIMAL: "decimal",
  /** Uppercase roman numerals (I, II, III...). */
  UPPER_ROMAN: "upperRoman",
  /** Lowercase roman numerals (i, ii, iii...). */
  LOWER_ROMAN: "lowerRoman",
  /** Uppercase letters (A, B, C...). */
  UPPER_LETTER: "upperLetter",
  /** Lowercase letters (a, b, c...). */
  LOWER_LETTER: "lowerLetter",
  /** Ordinal numbers (1st, 2nd, 3rd...). */
  ORDINAL: "ordinal",
  /** Cardinal text (one, two, three...). */
  CARDINAL_TEXT: "cardinalText",
  /** Ordinal text (first, second, third...). */
  ORDINAL_TEXT: "ordinalText",
  /** Hexadecimal numbering. */
  HEX: "hex",
  /** Chicago Manual of Style numbering. */
  CHICAGO: "chicago",
  /** Ideograph digital numbering. */
  IDEOGRAPH__DIGITAL: "ideographDigital",
  /** Japanese counting system. */
  JAPANESE_COUNTING: "japaneseCounting",
  /** Japanese aiueo ordering. */
  AIUEO: "aiueo",
  /** Japanese iroha ordering. */
  IROHA: "iroha",
  /** Full-width decimal numbering. */
  DECIMAL_FULL_WIDTH: "decimalFullWidth",
  /** Half-width decimal numbering. */
  DECIMAL_HALF_WIDTH: "decimalHalfWidth",
  /** Japanese legal numbering. */
  JAPANESE_LEGAL: "japaneseLegal",
  /** Japanese digital ten thousand numbering. */
  JAPANESE_DIGITAL_TEN_THOUSAND: "japaneseDigitalTenThousand",
  /** Decimal numbers enclosed in circles. */
  DECIMAL_ENCLOSED_CIRCLE: "decimalEnclosedCircle",
  /** Full-width decimal numbering variant 2. */
  DECIMAL_FULL_WIDTH2: "decimalFullWidth2",
  /** Full-width aiueo ordering. */
  AIUEO_FULL_WIDTH: "aiueoFullWidth",
  /** Full-width iroha ordering. */
  IROHA_FULL_WIDTH: "irohaFullWidth",
  /** Decimal with leading zeros. */
  DECIMAL_ZERO: "decimalZero",
  /** Bullet points. */
  BULLET: "bullet",
  /** Korean ganada ordering. */
  GANADA: "ganada",
  /** Korean chosung ordering. */
  CHOSUNG: "chosung",
  /** Decimal enclosed with fullstop. */
  DECIMAL_ENCLOSED_FULLSTOP: "decimalEnclosedFullstop",
  /** Decimal enclosed in parentheses. */
  DECIMAL_ENCLOSED_PARENTHESES: "decimalEnclosedParen",
  /** Decimal enclosed in circles (Chinese). */
  DECIMAL_ENCLOSED_CIRCLE_CHINESE: "decimalEnclosedCircleChinese",
  /** Ideograph enclosed in circles. */
  IDEOGRAPH_ENCLOSED_CIRCLE: "ideographEnclosedCircle",
  /** Traditional ideograph numbering. */
  IDEOGRAPH_TRADITIONAL: "ideographTraditional",
  /** Ideograph zodiac numbering. */
  IDEOGRAPH_ZODIAC: "ideographZodiac",
  /** Traditional ideograph zodiac numbering. */
  IDEOGRAPH_ZODIAC_TRADITIONAL: "ideographZodiacTraditional",
  /** Taiwanese counting system. */
  TAIWANESE_COUNTING: "taiwaneseCounting",
  /** Traditional ideograph legal numbering. */
  IDEOGRAPH_LEGAL_TRADITIONAL: "ideographLegalTraditional",
  /** Taiwanese counting thousand system. */
  TAIWANESE_COUNTING_THOUSAND: "taiwaneseCountingThousand",
  /** Taiwanese digital numbering. */
  TAIWANESE_DIGITAL: "taiwaneseDigital",
  /** Chinese counting system. */
  CHINESE_COUNTING: "chineseCounting",
  /** Simplified Chinese legal numbering. */
  CHINESE_LEGAL_SIMPLIFIED: "chineseLegalSimplified",
  /** Chinese counting thousand system. */
  CHINESE_COUNTING_THOUSAND: "chineseCountingThousand",
  /** Korean digital numbering. */
  KOREAN_DIGITAL: "koreanDigital",
  /** Korean counting system. */
  KOREAN_COUNTING: "koreanCounting",
  /** Korean legal numbering. */
  KOREAN_LEGAL: "koreanLegal",
  /** Korean digital numbering variant 2. */
  KOREAN_DIGITAL2: "koreanDigital2",
  /** Vietnamese counting system. */
  VIETNAMESE_COUNTING: "vietnameseCounting",
  /** Russian lowercase numbering. */
  RUSSIAN_LOWER: "russianLower",
  /** Russian uppercase numbering. */
  RUSSIAN_UPPER: "russianUpper",
  /** No numbering. */
  NONE: "none",
  /** Number enclosed in dashes. */
  NUMBER_IN_DASH: "numberInDash",
  /** Hebrew numbering variant 1. */
  HEBREW1: "hebrew1",
  /** Hebrew numbering variant 2. */
  HEBREW2: "hebrew2",
  /** Arabic alpha numbering. */
  ARABIC_ALPHA: "arabicAlpha",
  /** Arabic abjad numbering. */
  ARABIC_ABJAD: "arabicAbjad",
  /** Hindi vowels. */
  HINDI_VOWELS: "hindiVowels",
  /** Hindi consonants. */
  HINDI_CONSONANTS: "hindiConsonants",
  /** Hindi numbers. */
  HINDI_NUMBERS: "hindiNumbers",
  /** Hindi counting system. */
  HINDI_COUNTING: "hindiCounting",
  /** Thai letters. */
  THAI_LETTERS: "thaiLetters",
  /** Thai numbers. */
  THAI_NUMBERS: "thaiNumbers",
  /** Thai counting system. */
  THAI_COUNTING: "thaiCounting",
  /** Thai Baht text. */
  BAHT_TEXT: "bahtText",
  /** Dollar text. */
  DOLLAR_TEXT: "dollarText",
  /** Custom numbering format. */
  CUSTOM: "custom"
};
var LevelAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", {
      ilvl: "w:ilvl",
      tentative: "w:tentative"
    });
  }
};
var NumberFormat$1 = class extends XmlComponent {
  constructor(value) {
    super("w:numFmt");
    this.root.push(new Attributes({ val: value }));
  }
};
var LevelText = class extends XmlComponent {
  constructor(value) {
    super("w:lvlText");
    this.root.push(new Attributes({ val: value }));
  }
};
var levelAlignment = (value) => {
  switch (value) {
    case AlignmentType.CENTER:
      return "center";
    case AlignmentType.END:
    case AlignmentType.RIGHT:
      return "right";
    default:
      return "left";
  }
};
var LevelJc = class extends XmlComponent {
  constructor(value) {
    super("w:lvlJc");
    this.root.push(new Attributes({ val: levelAlignment(value) }));
  }
};
var Suffix = class extends XmlComponent {
  constructor(value) {
    super("w:suff");
    this.root.push(new Attributes({ val: value }));
  }
};
var IsLegalNumberingStyle = class extends XmlComponent {
  constructor() {
    super("w:isLgl");
  }
};
var LevelBase = class extends XmlComponent {
  /**
  * Creates a new numbering level.
  *
  * @param options - Level configuration options
  * @throws Error if level is greater than 9 (Word limitation)
  */
  constructor({ level, format, text, alignment = AlignmentType.START, start = 1, style, suffix, isLegalNumberingStyle }) {
    super("w:lvl");
    _defineProperty(this, "paragraphProperties", void 0);
    _defineProperty(this, "runProperties", void 0);
    this.root.push(new NumberValueElement("w:start", decimalNumber(start)));
    if (format) this.root.push(new NumberFormat$1(format));
    if (style === null || style === void 0 ? void 0 : style.style) this.root.push(createParagraphStyle(style.style));
    if (isLegalNumberingStyle) this.root.push(new IsLegalNumberingStyle());
    if (suffix) this.root.push(new Suffix(suffix));
    if (text) this.root.push(new LevelText(text));
    this.root.push(new LevelJc(alignment));
    this.paragraphProperties = new ParagraphProperties(style && style.paragraph, {
      implicitListParagraphStyle: false,
      inListOrder: false
    });
    this.runProperties = new RunProperties((style === null || style === void 0 ? void 0 : style.run) && _objectSpread2(_objectSpread2({}, style.run), {}, {
      highlight: void 0,
      math: void 0,
      revision: void 0
    }));
    this.root.push(this.paragraphProperties);
    this.root.push(this.runProperties);
    if (level > 9) throw new Error("Level cannot be greater than 9. Read more here: https://answers.microsoft.com/en-us/msoffice/forum/all/does-word-support-more-than-9-list-levels/d130fdcd-1781-446d-8c84-c6c79124e4d7");
    this.root.push(new LevelAttributes({
      ilvl: decimalNumber(level),
      tentative: 1
    }));
  }
};
var Level = class extends LevelBase {
};
var MultiLevelType = class extends XmlComponent {
  /**
  * Creates a new multi-level type specification.
  *
  * @param value - The multi-level type: "singleLevel", "multilevel", or "hybridMultilevel"
  */
  constructor(value) {
    super("w:multiLevelType");
    this.root.push(new Attributes({ val: value }));
  }
};
var AbstractNumberingAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", {
      abstractNumId: "w:abstractNumId",
      restartNumberingAfterBreak: "w15:restartNumberingAfterBreak"
    });
  }
};
var AbstractNumbering = class extends XmlComponent {
  /**
  * Creates a new abstract numbering definition.
  *
  * @param id - Unique identifier for this abstract numbering definition
  * @param levelOptions - Array of level definitions (up to 9 levels)
  */
  constructor(id, levelOptions) {
    super("w:abstractNum");
    _defineProperty(
      this,
      /** The unique identifier for this abstract numbering definition. */
      "id",
      void 0
    );
    this.root.push(new AbstractNumberingAttributes({
      abstractNumId: decimalNumber(id),
      restartNumberingAfterBreak: 0
    }));
    this.root.push(new MultiLevelType("hybridMultilevel"));
    this.id = id;
    for (const option of levelOptions) this.root.push(new Level(option));
  }
};
var AbstractNumId = class extends XmlComponent {
  constructor(value) {
    super("w:abstractNumId");
    this.root.push(new Attributes({ val: value }));
  }
};
var NumAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", { numId: "w:numId" });
  }
};
var ConcreteNumbering = class extends XmlComponent {
  /**
  * Creates a new concrete numbering instance.
  *
  * @param options - Configuration options for the numbering instance
  */
  constructor(options) {
    super("w:num");
    _defineProperty(
      this,
      /** The unique identifier for this numbering instance. */
      "numId",
      void 0
    );
    _defineProperty(
      this,
      /** The reference name for this numbering instance. */
      "reference",
      void 0
    );
    _defineProperty(
      this,
      /** The instance number for tracking multiple uses. */
      "instance",
      void 0
    );
    _defineProperty(
      this,
      /** For a list a paragraph restarts, the id of that restart, as {@link IConcreteNumberingOptions.restartedListId} describes. */
      "restartedListId",
      void 0
    );
    this.numId = options.numId;
    this.reference = options.reference;
    this.instance = options.instance;
    this.restartedListId = options.restartedListId;
    this.root.push(new NumAttributes({ numId: decimalNumber(options.numId) }));
    this.root.push(new AbstractNumId(decimalNumber(options.abstractNumId)));
    if (options.overrideLevels && options.overrideLevels.length) for (const level of options.overrideLevels) this.root.push(new LevelOverride(level.num, level.start));
  }
};
var LevelOverrideAttributes = class extends XmlAttributeComponent {
  constructor(..._args2) {
    super(..._args2);
    _defineProperty(this, "xmlKeys", { ilvl: "w:ilvl" });
  }
};
var LevelOverride = class extends XmlComponent {
  /**
  * Creates a new level override.
  *
  * @param levelNum - The level number to override (0-8)
  * @param start - Optional starting number for the level
  */
  constructor(levelNum, start) {
    super("w:lvlOverride");
    this.root.push(new LevelOverrideAttributes({ ilvl: levelNum }));
    if (start !== void 0) this.root.push(new StartOverride(start));
  }
};
var StartOverrideAttributes = class extends XmlAttributeComponent {
  constructor(..._args3) {
    super(..._args3);
    _defineProperty(this, "xmlKeys", { val: "w:val" });
  }
};
var StartOverride = class extends XmlComponent {
  /**
  * Creates a new start override.
  *
  * @param start - The starting number
  */
  constructor(start) {
    super("w:startOverride");
    this.root.push(new StartOverrideAttributes({ val: start }));
  }
};
var NAMESPACES$1 = [
  "wpc",
  "mc",
  "o",
  "r",
  "m",
  "v",
  "wp14",
  "wp",
  "w10",
  "w",
  "w14",
  "w15",
  "wpg",
  "wpi",
  "wne",
  "wps"
];
var IGNORABLE = [
  "w14",
  "w15",
  "wp14"
];
var withoutPictureBullets = (element) => element.elements === void 0 ? element : _objectSpread2(_objectSpread2({}, element), {}, { elements: element.elements.filter((child2) => child2.name !== "w:lvlPicBulletId").map(withoutPictureBullets) });
var readExternalNumbering = (xml) => {
  var _parseXml$elements, _root$elements;
  const root = (_parseXml$elements = parseXml(xml).elements) === null || _parseXml$elements === void 0 ? void 0 : _parseXml$elements.find((element) => element.name === "w:numbering");
  if (root === void 0) throw new Error("externalNumbering has no numbering element (w:numbering). Give it the contents of a numbering.xml");
  const children = (_root$elements = root.elements) !== null && _root$elements !== void 0 ? _root$elements : [];
  return {
    attributes: root.attributes,
    definitions: children.filter((element) => element.name === "w:abstractNum").map(withoutPictureBullets),
    lists: children.filter((element) => element.name === "w:num").map(withoutPictureBullets)
  };
};
var highestIdOf = (elements, attribute2) => elements.reduce((highest, element) => Math.max(highest, Number(element.attributes[attribute2])), 0);
var rootAttributesOf = (external) => {
  var _external$attributes$, _external$attributes;
  return external === void 0 ? new DocumentAttributes(NAMESPACES$1, IGNORABLE.join(" ")) : new ImportedRootElementAttributes(_objectSpread2(_objectSpread2(_objectSpread2({}, Object.fromEntries(NAMESPACES$1.map((prefix) => [`xmlns:${prefix}`, DocumentAttributeNamespaces[prefix]]))), external.attributes), {}, { "mc:Ignorable": [.../* @__PURE__ */ new Set([...String((_external$attributes$ = (_external$attributes = external.attributes) === null || _external$attributes === void 0 ? void 0 : _external$attributes["mc:Ignorable"]) !== null && _external$attributes$ !== void 0 ? _external$attributes$ : "").split(" "), ...IGNORABLE])].filter((prefix) => prefix !== "").join(" ") }));
};
var Numbering = class extends XmlComponent {
  /**
  * Creates a new numbering definition collection.
  *
  * Initializes the numbering with a default bullet list configuration and
  * any custom numbering configurations provided in the options.
  *
  * @param options - Configuration options for numbering definitions
  * @param externalNumbering - The contents of a numbering part made elsewhere, such as the `numbering.xml` of a Word
  * document, whose definitions and lists are written with their own ids, so styles that refer to its lists, such as
  * that document's, keep their numbering. docx's own definitions and lists are given the ids after theirs
  */
  constructor(options, externalNumbering) {
    super("w:numbering");
    _defineProperty(this, "abstractNumberingMap", /* @__PURE__ */ new Map());
    _defineProperty(this, "concreteNumberingMap", /* @__PURE__ */ new Map());
    _defineProperty(this, "referenceConfigMap", /* @__PURE__ */ new Map());
    _defineProperty(this, "abstractNumUniqueNumericId", void 0);
    _defineProperty(this, "concreteNumUniqueNumericId", void 0);
    _defineProperty(this, "externalDefinitions", void 0);
    _defineProperty(this, "externalLists", void 0);
    const external = externalNumbering === void 0 ? void 0 : readExternalNumbering(externalNumbering);
    const { definitions = [], lists = [] } = external !== null && external !== void 0 ? external : {};
    this.root.push(rootAttributesOf(external));
    this.externalDefinitions = definitions.map((element) => convertToXmlComponent(element));
    this.externalLists = lists.map((element) => convertToXmlComponent(element));
    const highestListId = highestIdOf(lists, "w:numId");
    this.abstractNumUniqueNumericId = abstractNumUniqueNumericIdGen(highestIdOf(definitions, "w:abstractNumId"));
    this.concreteNumUniqueNumericId = concreteNumUniqueNumericIdGen(highestListId);
    const abstractNumbering = new AbstractNumbering(this.abstractNumUniqueNumericId(), [
      {
        level: 0,
        format: LevelFormat.BULLET,
        text: "\u25CF",
        alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: {
          left: convertInchesToTwip(0.5),
          hanging: convertInchesToTwip(0.25)
        } } }
      },
      {
        level: 1,
        format: LevelFormat.BULLET,
        text: "\u25CB",
        alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: {
          left: convertInchesToTwip(1),
          hanging: convertInchesToTwip(0.25)
        } } }
      },
      {
        level: 2,
        format: LevelFormat.BULLET,
        text: "\u25A0",
        alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: {
          left: 2160,
          hanging: convertInchesToTwip(0.25)
        } } }
      },
      {
        level: 3,
        format: LevelFormat.BULLET,
        text: "\u25CF",
        alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: {
          left: 2880,
          hanging: convertInchesToTwip(0.25)
        } } }
      },
      {
        level: 4,
        format: LevelFormat.BULLET,
        text: "\u25CB",
        alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: {
          left: 3600,
          hanging: convertInchesToTwip(0.25)
        } } }
      },
      {
        level: 5,
        format: LevelFormat.BULLET,
        text: "\u25A0",
        alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: {
          left: 4320,
          hanging: convertInchesToTwip(0.25)
        } } }
      },
      {
        level: 6,
        format: LevelFormat.BULLET,
        text: "\u25CF",
        alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: {
          left: 5040,
          hanging: convertInchesToTwip(0.25)
        } } }
      },
      {
        level: 7,
        format: LevelFormat.BULLET,
        text: "\u25CF",
        alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: {
          left: 5760,
          hanging: convertInchesToTwip(0.25)
        } } }
      },
      {
        level: 8,
        format: LevelFormat.BULLET,
        text: "\u25CF",
        alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: {
          left: 6480,
          hanging: convertInchesToTwip(0.25)
        } } }
      }
    ]);
    this.concreteNumberingMap.set(BULLET_LIST_REFERENCE, new ConcreteNumbering({
      numId: highestListId + 1,
      abstractNumId: abstractNumbering.id,
      reference: BULLET_LIST_REFERENCE,
      instance: 0,
      overrideLevels: [{
        num: 0,
        start: 1
      }]
    }));
    this.abstractNumberingMap.set(BULLET_LIST_REFERENCE, abstractNumbering);
    for (const con of options.config) {
      this.abstractNumberingMap.set(con.reference, new AbstractNumbering(this.abstractNumUniqueNumericId(), con.levels));
      this.referenceConfigMap.set(con.reference, con.levels);
    }
  }
  /**
  * Prepares the numbering definitions for XML serialization.
  *
  * Adds all abstract and concrete numbering definitions to the XML tree.
  *
  * @param context - The XML context
  * @returns The prepared XML object
  */
  prepForXml(context) {
    this.root.splice(1, this.root.length - 1, ...this.externalDefinitions, ...this.abstractNumberingMap.values(), ...this.externalLists, ...this.concreteNumberingMap.values());
    return super.prepForXml(context);
  }
  /**
  * Creates a concrete numbering instance from an abstract numbering definition.
  *
  * This method creates a new concrete numbering instance that references an
  * abstract numbering definition. It's used internally when paragraphs reference
  * numbering configurations.
  *
  * @param reference - The reference name of the abstract numbering definition
  * @param instance - The instance number for this concrete numbering
  * @param definition - The list's definition, for a list a paragraph gives its own definition of. It is added with
  * its reference, unless the numbering already has a list with that reference, such as one of the document's
  * `numbering` option, which is kept
  * @param restartedListId - For a list a paragraph starts again with `restart`, the id of that restart. The list is
  * then that restart's own, not the `instance`'s
  */
  createConcreteNumberingInstance(reference, instance, definition, restartedListId) {
    var _this$referenceConfig;
    if (definition && !this.abstractNumberingMap.has(definition.reference)) {
      this.abstractNumberingMap.set(definition.reference, new AbstractNumbering(this.abstractNumUniqueNumericId(), definition.levels));
      this.referenceConfigMap.set(definition.reference, definition.levels);
    }
    const abstractNumbering = this.abstractNumberingMap.get(reference);
    if (!abstractNumbering) return;
    const fullReference = listKey(reference, instance, restartedListId);
    if (this.concreteNumberingMap.has(fullReference)) return;
    const referenceConfigLevels = (_this$referenceConfig = this.referenceConfigMap.get(reference)) !== null && _this$referenceConfig !== void 0 ? _this$referenceConfig : [{ level: 0 }];
    const concreteNumberingSettings = {
      numId: this.concreteNumUniqueNumericId(),
      abstractNumId: abstractNumbering.id,
      reference,
      instance,
      restartedListId,
      overrideLevels: referenceConfigLevels.map(({ level, start = 1 }) => ({
        num: level,
        start: decimalNumber(start)
      }))
    };
    this.concreteNumberingMap.set(fullReference, new ConcreteNumbering(concreteNumberingSettings));
  }
  /**
  * Gets all concrete numbering instances.
  *
  * @returns An array of all concrete numbering instances
  */
  get ConcreteNumbering() {
    return Array.from(this.concreteNumberingMap.values());
  }
  /**
  * Gets all reference configurations.
  *
  * @returns An array of all numbering reference configurations
  */
  get ReferenceConfig() {
    return Array.from(this.referenceConfigMap.values());
  }
};
var PackageParts = class {
  /**
  * @param contentTypes - Where each part's content type is added
  * @param existingPaths - The paths under word/ of the parts the package already has, such as a template's charts
  * and images, which new parts don't take
  */
  constructor(contentTypes, existingPaths = /* @__PURE__ */ new Set()) {
    _defineProperty(this, "contentTypes", void 0);
    _defineProperty(this, "paths", /* @__PURE__ */ new Map());
    _defineProperty(this, "taken", void 0);
    _defineProperty(this, "folders", /* @__PURE__ */ new WeakMap());
    this.contentTypes = contentTypes;
    this.taken = new Set(existingPaths);
  }
  /**
  * Adds a part, and its content type, once.
  *
  * @returns The part's path under word/, such as "charts/chart1.xml"
  */
  add(part) {
    const added = this.paths.get(part);
    if (added !== void 0) return added;
    const { folder, name, extension, contentType } = part.options;
    const path = this.takePath(folder, name, extension);
    this.paths.set(part, path);
    this.contentTypes.addOverride(contentType, `/word/${path}`);
    return path;
  }
  /**
  * Takes the lowest-numbered path in a folder that nothing has yet, so that nothing else is written there: the
  * package's own parts, the parts added, and the document's images, which `Media` names with this, as Word names
  * them: media/image1.png, media/image2.png and so on.
  *
  * @param folder - The folder under word/, such as "media"
  * @param name - The start of the file name, such as "image"
  * @param extension - The file name's extension, such as "png"
  * @returns The path under word/, such as "media/image1.png"
  */
  takePath(folder, name, extension) {
    let index = 1;
    while (this.taken.has(`${folder}/${name}${index}.${extension}`)) index++;
    const path = `${folder}/${name}${index}.${extension}`;
    this.taken.add(path);
    return path;
  }
  /**
  * Each part added, with its path under word/, in the order they were added.
  *
  * A part related as an OLE object is listed too, though the parts are typed as they were before a part could be:
  * `File`, whose type is public, has these parts, and the compiler only writes their content.
  */
  get Array() {
    return [...this.paths].map(([part, path]) => ({
      part,
      path
    }));
  }
  /**
  * Creates the relationships of a part whose XML is being written, so the parts its XML refers to are found from its
  * folder.
  *
  * @param path - The part's path under word/
  */
  createRelationships(path) {
    const relationships = new Relationships();
    this.folders.set(relationships, path.slice(0, path.indexOf("/")));
    return relationships;
  }
  /**
  * The target of a relationship to a part, relative to the part the relationships are from. The document, headers,
  * footers, footnotes, endnotes and comments are all in word/.
  *
  * @param path - The part's path under word/
  */
  getTarget(relationships, path) {
    const from = this.folders.get(relationships);
    if (from === void 0) return path;
    return path.startsWith(`${from}/`) ? path.slice(from.length + 1) : `../${path}`;
  }
};
var createCompatibilitySetting = (version) => new BuilderElement({
  name: "w:compatSetting",
  attributes: {
    version: {
      key: "w:val",
      value: version
    },
    name: {
      key: "w:name",
      value: "compatibilityMode"
    },
    uri: {
      key: "w:uri",
      value: "http://schemas.microsoft.com/office/word"
    }
  }
});
var Compatibility = class extends XmlComponent {
  constructor(options) {
    super("w:compat");
    if (options.useSingleBorderforContiguousCells) this.root.push(new OnOffElement("w:useSingleBorderforContiguousCells", options.useSingleBorderforContiguousCells));
    if (options.wordPerfectJustification) this.root.push(new OnOffElement("w:wpJustification", options.wordPerfectJustification));
    if (options.noTabStopForHangingIndent) this.root.push(new OnOffElement("w:noTabHangInd", options.noTabStopForHangingIndent));
    if (options.noLeading) this.root.push(new OnOffElement("w:noLeading", options.noLeading));
    if (options.spaceForUnderline) this.root.push(new OnOffElement("w:spaceForUL", options.spaceForUnderline));
    if (options.noColumnBalance) this.root.push(new OnOffElement("w:noColumnBalance", options.noColumnBalance));
    if (options.balanceSingleByteDoubleByteWidth) this.root.push(new OnOffElement("w:balanceSingleByteDoubleByteWidth", options.balanceSingleByteDoubleByteWidth));
    if (options.noExtraLineSpacing) this.root.push(new OnOffElement("w:noExtraLineSpacing", options.noExtraLineSpacing));
    if (options.doNotLeaveBackslashAlone) this.root.push(new OnOffElement("w:doNotLeaveBackslashAlone", options.doNotLeaveBackslashAlone));
    if (options.underlineTrailingSpaces) this.root.push(new OnOffElement("w:ulTrailSpace", options.underlineTrailingSpaces));
    if (options.doNotExpandShiftReturn) this.root.push(new OnOffElement("w:doNotExpandShiftReturn", options.doNotExpandShiftReturn));
    if (options.spacingInWholePoints) this.root.push(new OnOffElement("w:spacingInWholePoints", options.spacingInWholePoints));
    if (options.lineWrapLikeWord6) this.root.push(new OnOffElement("w:lineWrapLikeWord6", options.lineWrapLikeWord6));
    if (options.printBodyTextBeforeHeader) this.root.push(new OnOffElement("w:printBodyTextBeforeHeader", options.printBodyTextBeforeHeader));
    if (options.printColorsBlack) this.root.push(new OnOffElement("w:printColBlack", options.printColorsBlack));
    if (options.spaceWidth) this.root.push(new OnOffElement("w:wpSpaceWidth", options.spaceWidth));
    if (options.showBreaksInFrames) this.root.push(new OnOffElement("w:showBreaksInFrames", options.showBreaksInFrames));
    if (options.subFontBySize) this.root.push(new OnOffElement("w:subFontBySize", options.subFontBySize));
    if (options.suppressBottomSpacing) this.root.push(new OnOffElement("w:suppressBottomSpacing", options.suppressBottomSpacing));
    if (options.suppressTopSpacing) this.root.push(new OnOffElement("w:suppressTopSpacing", options.suppressTopSpacing));
    if (options.suppressSpacingAtTopOfPage) this.root.push(new OnOffElement("w:suppressSpacingAtTopOfPage", options.suppressSpacingAtTopOfPage));
    if (options.suppressTopSpacingWP) this.root.push(new OnOffElement("w:suppressTopSpacingWP", options.suppressTopSpacingWP));
    if (options.suppressSpBfAfterPgBrk) this.root.push(new OnOffElement("w:suppressSpBfAfterPgBrk", options.suppressSpBfAfterPgBrk));
    if (options.swapBordersFacingPages) this.root.push(new OnOffElement("w:swapBordersFacingPages", options.swapBordersFacingPages));
    if (options.convertMailMergeEsc) this.root.push(new OnOffElement("w:convMailMergeEsc", options.convertMailMergeEsc));
    if (options.truncateFontHeightsLikeWP6) this.root.push(new OnOffElement("w:truncateFontHeightsLikeWP6", options.truncateFontHeightsLikeWP6));
    if (options.macWordSmallCaps) this.root.push(new OnOffElement("w:mwSmallCaps", options.macWordSmallCaps));
    if (options.usePrinterMetrics) this.root.push(new OnOffElement("w:usePrinterMetrics", options.usePrinterMetrics));
    if (options.doNotSuppressParagraphBorders) this.root.push(new OnOffElement("w:doNotSuppressParagraphBorders", options.doNotSuppressParagraphBorders));
    if (options.wrapTrailSpaces) this.root.push(new OnOffElement("w:wrapTrailSpaces", options.wrapTrailSpaces));
    if (options.footnoteLayoutLikeWW8) this.root.push(new OnOffElement("w:footnoteLayoutLikeWW8", options.footnoteLayoutLikeWW8));
    if (options.shapeLayoutLikeWW8) this.root.push(new OnOffElement("w:shapeLayoutLikeWW8", options.shapeLayoutLikeWW8));
    if (options.alignTablesRowByRow) this.root.push(new OnOffElement("w:alignTablesRowByRow", options.alignTablesRowByRow));
    if (options.forgetLastTabAlignment) this.root.push(new OnOffElement("w:forgetLastTabAlignment", options.forgetLastTabAlignment));
    if (options.adjustLineHeightInTable) this.root.push(new OnOffElement("w:adjustLineHeightInTable", options.adjustLineHeightInTable));
    if (options.autoSpaceLikeWord95) this.root.push(new OnOffElement("w:autoSpaceLikeWord95", options.autoSpaceLikeWord95));
    if (options.noSpaceRaiseLower) this.root.push(new OnOffElement("w:noSpaceRaiseLower", options.noSpaceRaiseLower));
    if (options.doNotUseHTMLParagraphAutoSpacing) this.root.push(new OnOffElement("w:doNotUseHTMLParagraphAutoSpacing", options.doNotUseHTMLParagraphAutoSpacing));
    if (options.layoutRawTableWidth) this.root.push(new OnOffElement("w:layoutRawTableWidth", options.layoutRawTableWidth));
    if (options.layoutTableRowsApart) this.root.push(new OnOffElement("w:layoutTableRowsApart", options.layoutTableRowsApart));
    if (options.useWord97LineBreakRules) this.root.push(new OnOffElement("w:useWord97LineBreakRules", options.useWord97LineBreakRules));
    if (options.doNotBreakWrappedTables) this.root.push(new OnOffElement("w:doNotBreakWrappedTables", options.doNotBreakWrappedTables));
    if (options.doNotSnapToGridInCell) this.root.push(new OnOffElement("w:doNotSnapToGridInCell", options.doNotSnapToGridInCell));
    if (options.selectFieldWithFirstOrLastCharacter) this.root.push(new OnOffElement("w:selectFldWithFirstOrLastChar", options.selectFieldWithFirstOrLastCharacter));
    if (options.applyBreakingRules) this.root.push(new OnOffElement("w:applyBreakingRules", options.applyBreakingRules));
    if (options.doNotWrapTextWithPunctuation) this.root.push(new OnOffElement("w:doNotWrapTextWithPunct", options.doNotWrapTextWithPunctuation));
    if (options.doNotUseEastAsianBreakRules) this.root.push(new OnOffElement("w:doNotUseEastAsianBreakRules", options.doNotUseEastAsianBreakRules));
    if (options.useWord2002TableStyleRules) this.root.push(new OnOffElement("w:useWord2002TableStyleRules", options.useWord2002TableStyleRules));
    if (options.growAutofit) this.root.push(new OnOffElement("w:growAutofit", options.growAutofit));
    if (options.useFELayout) this.root.push(new OnOffElement("w:useFELayout", options.useFELayout));
    if (options.useNormalStyleForList) this.root.push(new OnOffElement("w:useNormalStyleForList", options.useNormalStyleForList));
    if (options.doNotUseIndentAsNumberingTabStop) this.root.push(new OnOffElement("w:doNotUseIndentAsNumberingTabStop", options.doNotUseIndentAsNumberingTabStop));
    if (options.useAlternateEastAsianLineBreakRules) this.root.push(new OnOffElement("w:useAltKinsokuLineBreakRules", options.useAlternateEastAsianLineBreakRules));
    if (options.allowSpaceOfSameStyleInTable) this.root.push(new OnOffElement("w:allowSpaceOfSameStyleInTable", options.allowSpaceOfSameStyleInTable));
    if (options.doNotSuppressIndentation) this.root.push(new OnOffElement("w:doNotSuppressIndentation", options.doNotSuppressIndentation));
    if (options.doNotAutofitConstrainedTables) this.root.push(new OnOffElement("w:doNotAutofitConstrainedTables", options.doNotAutofitConstrainedTables));
    if (options.autofitToFirstFixedWidthCell) this.root.push(new OnOffElement("w:autofitToFirstFixedWidthCell", options.autofitToFirstFixedWidthCell));
    if (options.underlineTabInNumberingList) this.root.push(new OnOffElement("w:underlineTabInNumList", options.underlineTabInNumberingList));
    if (options.displayHangulFixedWidth) this.root.push(new OnOffElement("w:displayHangulFixedWidth", options.displayHangulFixedWidth));
    if (options.splitPgBreakAndParaMark) this.root.push(new OnOffElement("w:splitPgBreakAndParaMark", options.splitPgBreakAndParaMark));
    if (options.doNotVerticallyAlignCellWithSp) this.root.push(new OnOffElement("w:doNotVertAlignCellWithSp", options.doNotVerticallyAlignCellWithSp));
    if (options.doNotBreakConstrainedForcedTable) this.root.push(new OnOffElement("w:doNotBreakConstrainedForcedTable", options.doNotBreakConstrainedForcedTable));
    if (options.ignoreVerticalAlignmentInTextboxes) this.root.push(new OnOffElement("w:doNotVertAlignInTxbx", options.ignoreVerticalAlignmentInTextboxes));
    if (options.useAnsiKerningPairs) this.root.push(new OnOffElement("w:useAnsiKerningPairs", options.useAnsiKerningPairs));
    if (options.cachedColumnBalance) this.root.push(new OnOffElement("w:cachedColBalance", options.cachedColumnBalance));
    if (options.version) this.root.push(createCompatibilitySetting(options.version));
  }
};
var PROTECTION_PASSWORD_SPIN_COUNT = 1e5;
var MAX_PASSWORD_LENGTH = 15;
var INITIAL_CODES = [
  57840,
  7439,
  52380,
  33984,
  4364,
  3600,
  61902,
  12606,
  6258,
  57657,
  54287,
  34041,
  10252,
  43370,
  20163
];
var ENCRYPTION_MATRIX = [
  [
    44796,
    19929,
    39858,
    10053,
    20106,
    40212,
    10761
  ],
  [
    31585,
    63170,
    64933,
    60267,
    50935,
    40399,
    11199
  ],
  [
    17763,
    35526,
    1453,
    2906,
    5812,
    11624,
    23248
  ],
  [
    885,
    1770,
    3540,
    7080,
    14160,
    28320,
    56640
  ],
  [
    55369,
    41139,
    20807,
    41614,
    21821,
    43642,
    17621
  ],
  [
    28485,
    56970,
    44341,
    19019,
    38038,
    14605,
    29210
  ],
  [
    60195,
    50791,
    40175,
    10751,
    21502,
    43004,
    24537
  ],
  [
    18387,
    36774,
    3949,
    7898,
    15796,
    31592,
    63184
  ],
  [
    47201,
    24803,
    49606,
    37805,
    14203,
    28406,
    56812
  ],
  [
    17824,
    35648,
    1697,
    3394,
    6788,
    13576,
    27152
  ],
  [
    43601,
    17539,
    35078,
    557,
    1114,
    2228,
    4456
  ],
  [
    30388,
    60776,
    51953,
    34243,
    7079,
    14158,
    28316
  ],
  [
    14128,
    28256,
    56512,
    43425,
    17251,
    34502,
    7597
  ],
  [
    13105,
    26210,
    52420,
    35241,
    883,
    1766,
    3532
  ],
  [
    4129,
    8258,
    16516,
    33032,
    4657,
    9314,
    18628
  ]
];
var rotateLeft15 = (value) => value >> 14 & 1 | value << 1 & 32767;
var legacyPasswordKey = (password) => {
  const bytes = password.slice(0, MAX_PASSWORD_LENGTH).split("").map((character) => {
    const code = character.charCodeAt(0);
    return (code & 255) !== 0 ? code & 255 : code >> 8 & 255;
  });
  const highOrderWord = bytes.reduce((word, byte, index) => ENCRYPTION_MATRIX[MAX_PASSWORD_LENGTH - bytes.length + index].reduce((current, code, bit) => byte >> bit & 1 ? current ^ code : current, word), INITIAL_CODES[bytes.length - 1]);
  const lowOrderWord = (rotateLeft15(bytes.reduceRight((word, byte) => rotateLeft15(word) ^ byte, 0)) ^ bytes.length ^ 52811) & 65535;
  return [
    lowOrderWord & 255,
    lowOrderWord >> 8,
    highOrderWord & 255,
    highOrderWord >> 8
  ].map((byte) => byte.toString(16).toUpperCase().padStart(2, "0")).join("");
};
var hashProtectionPassword = (password, salt, spinCount) => {
  const key = [...legacyPasswordKey(password)].flatMap((character) => [character.charCodeAt(0), 0]);
  let digest = sha256(Uint8Array.from([...salt, ...key]));
  const block = new Uint8Array(digest.length + 4);
  const view = new DataView(block.buffer);
  for (let iteration = 0; iteration < spinCount; iteration++) {
    block.set(digest);
    view.setUint32(digest.length, iteration, true);
    digest = sha256(block);
  }
  return Array.from(digest);
};
var randomSalt = (length) => {
  var _globalThis$crypto;
  const bytes = new Uint8Array(length);
  if (typeof ((_globalThis$crypto = globalThis.crypto) === null || _globalThis$crypto === void 0 ? void 0 : _globalThis$crypto.getRandomValues) === "function") {
    globalThis.crypto.getRandomValues(bytes);
    return [...bytes];
  }
  return [...bytes].map(() => Math.floor(Math.random() * 256));
};
var DocumentProtectionAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", {
      edit: "w:edit",
      enforcement: "w:enforcement",
      cryptProviderType: "w:cryptProviderType",
      cryptAlgorithmClass: "w:cryptAlgorithmClass",
      cryptAlgorithmType: "w:cryptAlgorithmType",
      cryptAlgorithmSid: "w:cryptAlgorithmSid",
      cryptSpinCount: "w:cryptSpinCount",
      hash: "w:hash",
      salt: "w:salt"
    });
  }
};
var toBase64 = (bytes) => btoa(String.fromCharCode(...bytes));
var DocumentProtection = class extends XmlComponent {
  constructor({ type, password }) {
    super("w:documentProtection");
    if (password === void 0 || password === "") {
      this.root.push(new DocumentProtectionAttributes({
        edit: type,
        enforcement: true
      }));
      return;
    }
    const salt = randomSalt(16);
    this.root.push(new DocumentProtectionAttributes({
      edit: type,
      enforcement: true,
      cryptProviderType: "rsaAES",
      cryptAlgorithmClass: "hash",
      cryptAlgorithmType: "typeAny",
      cryptAlgorithmSid: 12,
      cryptSpinCount: PROTECTION_PASSWORD_SPIN_COUNT,
      hash: toBase64(hashProtectionPassword(password, salt, PROTECTION_PASSWORD_SPIN_COUNT)),
      salt: toBase64(salt)
    }));
  }
};
var MultiplePagesType = {
  /**
  * ## Normal
  *
  * Each page printed on a sheet of its own, with the same margins on every page. Word's default, which writes nothing.
  */
  NORMAL: "normal",
  /**
  * ## Mirror margins
  *
  * Pages printed on both sides of the paper, facing each other, as in a book. The left margin and the gutter are on
  * the inside of each page: on the left of odd pages and on the right of even ones (`w:mirrorMargins`).
  */
  MIRROR_MARGINS: "mirrorMargins",
  /**
  * ## 2 pages per sheet
  *
  * Two pages printed on each sheet of paper, one above the other on a sheet the right way up (`w:printTwoOnOne`).
  * Word for Windows prints each page on half of the section's page size, and Word for Mac on the whole of it.
  */
  TWO_PAGES_PER_SHEET: "twoPagesPerSheet",
  /**
  * ## Book fold
  *
  * Pages printed two to each side of a sheet, in the order that makes a booklet when the sheets are folded in half
  * (`w:bookFoldPrinting`). Word for Windows prints each page on half of the section's page size, which it turns
  * sideways, and Word for Mac on the whole of it.
  */
  BOOK_FOLD: "bookFold",
  /**
  * ## Reverse book fold
  *
  * A booklet folded the other way round, for text that runs from right to left (`w:bookFoldRevPrinting`). Word for
  * Windows only offers it when a language written from right to left is turned on, and Word for Mac doesn't offer it.
  */
  REVERSE_BOOK_FOLD: "reverseBookFold"
};
var createMultiplePages = ({ type, sheetsPerBooklet }) => {
  const bookFold = type === MultiplePagesType.BOOK_FOLD || type === MultiplePagesType.REVERSE_BOOK_FOLD;
  return {
    mirrorMargins: type === MultiplePagesType.MIRROR_MARGINS ? [new OnOffElement("w:mirrorMargins", true)] : [],
    bookFold: bookFold ? [new OnOffElement(type === MultiplePagesType.BOOK_FOLD ? "w:bookFoldPrinting" : "w:bookFoldRevPrinting", true), ...sheetsPerBooklet === void 0 ? [] : [new NumberValueElement("w:bookFoldPrintingSheets", wholeNumber(sheetsPerBooklet))]] : [],
    twoPagesPerSheet: type === MultiplePagesType.TWO_PAGES_PER_SHEET ? [new OnOffElement("w:printTwoOnOne", true)] : []
  };
};
var SettingsAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", {
      wpc: "xmlns:wpc",
      mc: "xmlns:mc",
      o: "xmlns:o",
      r: "xmlns:r",
      m: "xmlns:m",
      v: "xmlns:v",
      wp14: "xmlns:wp14",
      wp: "xmlns:wp",
      w10: "xmlns:w10",
      w: "xmlns:w",
      w14: "xmlns:w14",
      w15: "xmlns:w15",
      wpg: "xmlns:wpg",
      wpi: "xmlns:wpi",
      wne: "xmlns:wne",
      wps: "xmlns:wps",
      Ignorable: "mc:Ignorable"
    });
  }
};
var Settings = class extends XmlComponent {
  constructor(options) {
    var _options$multiplePage, _options$defaultTabSt, _options$hyphenation, _options$hyphenation2, _options$hyphenation3, _options$hyphenation4, _options$compatibilit, _ref, _options$compatibilit2, _options$compatibilit3;
    super("w:settings");
    this.root.push(new SettingsAttributes({
      wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
      o: "urn:schemas-microsoft-com:office:office",
      r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
      m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
      v: "urn:schemas-microsoft-com:vml",
      wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
      wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
      w10: "urn:schemas-microsoft-com:office:word",
      w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
      w14: "http://schemas.microsoft.com/office/word/2010/wordml",
      w15: "http://schemas.microsoft.com/office/word/2012/wordml",
      wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
      wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
      wne: "http://schemas.microsoft.com/office/word/2006/wordml",
      wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
      Ignorable: "w14 w15 wp14"
    }));
    this.root.push(new OnOffElement("w:displayBackgroundShape", true));
    if (options.embedFonts !== void 0) this.root.push(new OnOffElement("w:embedTrueTypeFonts", options.embedFonts));
    const multiplePages = createMultiplePages((_options$multiplePage = options.multiplePages) !== null && _options$multiplePage !== void 0 ? _options$multiplePage : { type: "normal" });
    this.root.push(...multiplePages.mirrorMargins);
    if (options.trackRevisions !== void 0) this.root.push(new OnOffElement("w:trackRevisions", options.trackRevisions));
    if (options.protection !== void 0) this.root.push(new DocumentProtection(options.protection));
    this.root.push(new NumberValueElement("w:defaultTabStop", wholeNumber((_options$defaultTabSt = options.defaultTabStop) !== null && _options$defaultTabSt !== void 0 ? _options$defaultTabSt : 720)));
    if (((_options$hyphenation = options.hyphenation) === null || _options$hyphenation === void 0 ? void 0 : _options$hyphenation.autoHyphenation) !== void 0) this.root.push(new OnOffElement("w:autoHyphenation", options.hyphenation.autoHyphenation));
    if (((_options$hyphenation2 = options.hyphenation) === null || _options$hyphenation2 === void 0 ? void 0 : _options$hyphenation2.consecutiveHyphenLimit) !== void 0) this.root.push(new NumberValueElement("w:consecutiveHyphenLimit", wholeNumber(options.hyphenation.consecutiveHyphenLimit)));
    if (((_options$hyphenation3 = options.hyphenation) === null || _options$hyphenation3 === void 0 ? void 0 : _options$hyphenation3.hyphenationZone) !== void 0) this.root.push(new NumberValueElement("w:hyphenationZone", wholeNumber(options.hyphenation.hyphenationZone)));
    if (((_options$hyphenation4 = options.hyphenation) === null || _options$hyphenation4 === void 0 ? void 0 : _options$hyphenation4.doNotHyphenateCaps) !== void 0) this.root.push(new OnOffElement("w:doNotHyphenateCaps", options.hyphenation.doNotHyphenateCaps));
    if (options.evenAndOddHeaders !== void 0) this.root.push(new OnOffElement("w:evenAndOddHeaders", options.evenAndOddHeaders));
    this.root.push(...multiplePages.bookFold, ...multiplePages.twoPagesPerSheet);
    if (options.updateFields !== void 0) this.root.push(new OnOffElement("w:updateFields", options.updateFields));
    this.root.push(new Compatibility(_objectSpread2(_objectSpread2({}, (_options$compatibilit = options.compatibility) !== null && _options$compatibilit !== void 0 ? _options$compatibilit : {}), {}, { version: (_ref = (_options$compatibilit2 = (_options$compatibilit3 = options.compatibility) === null || _options$compatibilit3 === void 0 ? void 0 : _options$compatibilit3.version) !== null && _options$compatibilit2 !== void 0 ? _options$compatibilit2 : options.compatibilityModeVersion) !== null && _ref !== void 0 ? _ref : 15 })));
    if (options.themeFontLanguage !== void 0) this.root.push(createLanguageComponent(options.themeFontLanguage, "w:themeFontLang"));
  }
};
var ComponentAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", { val: "w:val" });
  }
};
var Name = class extends XmlComponent {
  constructor(value) {
    super("w:name");
    this.root.push(new ComponentAttributes({ val: value }));
  }
};
var UiPriority = class extends XmlComponent {
  constructor(value) {
    super("w:uiPriority");
    this.root.push(new ComponentAttributes({ val: decimalNumber(value) }));
  }
};
var StyleAttributes = class extends XmlAttributeComponent {
  constructor(..._args) {
    super(..._args);
    _defineProperty(this, "xmlKeys", {
      type: "w:type",
      styleId: "w:styleId",
      default: "w:default",
      customStyle: "w:customStyle"
    });
  }
};
var Style = class extends XmlComponent {
  constructor(attributes, options) {
    super("w:style");
    this.root.push(new StyleAttributes(attributes));
    if (options.name) this.root.push(new Name(options.name));
    if (options.basedOn && options.basedOn !== attributes.styleId) this.root.push(new StringValueElement("w:basedOn", options.basedOn));
    if (options.next) this.root.push(new StringValueElement("w:next", options.next));
    if (options.link) this.root.push(new StringValueElement("w:link", options.link));
    if (options.uiPriority !== void 0) this.root.push(new UiPriority(options.uiPriority));
    if (options.semiHidden !== void 0) this.root.push(new OnOffElement("w:semiHidden", options.semiHidden));
    if (options.unhideWhenUsed !== void 0) this.root.push(new OnOffElement("w:unhideWhenUsed", options.unhideWhenUsed));
    if (options.quickFormat !== void 0) this.root.push(new OnOffElement("w:qFormat", options.quickFormat));
  }
};
var StyleForParagraph = class extends Style {
  constructor(options) {
    super({
      type: "paragraph",
      styleId: options.id
    }, options);
    _defineProperty(this, "paragraphProperties", void 0);
    _defineProperty(this, "runProperties", void 0);
    this.paragraphProperties = new ParagraphProperties(options.paragraph, {
      implicitListParagraphStyle: false,
      inListOrder: false
    });
    this.runProperties = new RunProperties(options.run);
    this.root.push(this.paragraphProperties);
    this.root.push(this.runProperties);
  }
};
var StyleForCharacter = class extends Style {
  constructor(options) {
    super({
      type: "character",
      styleId: options.id
    }, _objectSpread2({
      uiPriority: 99,
      unhideWhenUsed: true
    }, options));
    _defineProperty(this, "runProperties", void 0);
    this.runProperties = new RunProperties(options.run);
    this.root.push(this.runProperties);
  }
};
var _excluded$4 = [
  "paragraph",
  "run",
  "table"
];
var TableStyleProperties = class extends IgnoreIfEmptyXmlComponent {
  constructor({ alignment, cellSpacing, indent, borders, shading, margins }) {
    super("w:tblPr");
    if (alignment) this.root.push(createAlignment(alignment));
    if (cellSpacing) this.root.push(createTableCellSpacing(cellSpacing));
    if (indent) this.root.push(createTableWidthElement("w:tblInd", indent));
    if (borders) this.root.push(new TableBorders(borders, { fillMissingSides: false }));
    if (shading) this.root.push(createShading(shading));
    if (margins) {
      const cellMargin = createTableCellMargin(margins);
      if (cellMargin) this.root.push(cellMargin);
    }
  }
};
var StyleForTable = class extends Style {
  constructor(_ref) {
    let { paragraph, run, table: table2 } = _ref, options = _objectWithoutProperties(_ref, _excluded$4);
    super({
      type: "table",
      styleId: options.id
    }, options);
    this.root.push(new ParagraphProperties(paragraph, {
      implicitListParagraphStyle: false,
      inListOrder: false
    }));
    this.root.push(new RunProperties(run));
    this.root.push(new TableStyleProperties(table2 !== null && table2 !== void 0 ? table2 : {}));
  }
};
var HeadingStyle = class extends StyleForParagraph {
  constructor(options) {
    super(_objectSpread2({
      basedOn: "Normal",
      next: "Normal",
      quickFormat: true
    }, options));
  }
};
var TitleStyle = class extends HeadingStyle {
  constructor(options) {
    super(_objectSpread2({
      id: "Title",
      name: "Title"
    }, options));
  }
};
var Heading1Style = class extends HeadingStyle {
  constructor(options) {
    super(_objectSpread2({
      id: "Heading1",
      name: "heading 1"
    }, options));
  }
};
var Heading2Style = class extends HeadingStyle {
  constructor(options) {
    super(_objectSpread2({
      id: "Heading2",
      name: "heading 2"
    }, options));
  }
};
var Heading3Style = class extends HeadingStyle {
  constructor(options) {
    super(_objectSpread2({
      id: "Heading3",
      name: "heading 3"
    }, options));
  }
};
var Heading4Style = class extends HeadingStyle {
  constructor(options) {
    super(_objectSpread2({
      id: "Heading4",
      name: "heading 4"
    }, options));
  }
};
var Heading5Style = class extends HeadingStyle {
  constructor(options) {
    super(_objectSpread2({
      id: "Heading5",
      name: "heading 5"
    }, options));
  }
};
var Heading6Style = class extends HeadingStyle {
  constructor(options) {
    super(_objectSpread2({
      id: "Heading6",
      name: "heading 6"
    }, options));
  }
};
var StrongStyle = class extends HeadingStyle {
  constructor(options) {
    super(_objectSpread2({
      id: "Strong",
      name: "Strong"
    }, options));
  }
};
var ListParagraph = class extends StyleForParagraph {
  constructor(options) {
    super(_objectSpread2({
      id: "ListParagraph",
      name: "List Paragraph",
      basedOn: "Normal",
      quickFormat: true
    }, options));
  }
};
var CaptionStyle = class extends StyleForParagraph {
  constructor(options) {
    super(_objectSpread2({
      id: "Caption",
      name: "caption",
      basedOn: "Normal",
      next: "Normal",
      uiPriority: 35,
      semiHidden: true,
      unhideWhenUsed: true,
      quickFormat: true,
      paragraph: { spacing: { after: 200 } },
      run: {
        italics: true,
        color: { theme: "dark2" },
        size: 18
      }
    }, options));
  }
};
var BibliographyStyle = class extends StyleForParagraph {
  constructor(options) {
    super(_objectSpread2({
      id: "Bibliography",
      name: "Bibliography",
      basedOn: "Normal",
      next: "Normal",
      uiPriority: 37,
      unhideWhenUsed: true
    }, options));
  }
};
var tableOfContentsStyles = /* @__PURE__ */ new WeakSet();
var isDefaultTableOfContentsStyle = (style) => tableOfContentsStyles.has(style);
var TableOfContentsStyle = class extends StyleForParagraph {
  /**
  * @param level - The level of the entries, 1 to 9
  * @param levelIndent - How much more each level is indented than the level above, in twips
  */
  constructor(level, levelIndent) {
    super({
      id: `TOC${level}`,
      name: `toc ${level}`,
      basedOn: "Normal",
      next: "Normal",
      uiPriority: 39,
      semiHidden: true,
      unhideWhenUsed: true,
      paragraph: _objectSpread2({ spacing: { after: 100 } }, level > 1 ? { indent: { left: (level - 1) * levelIndent } } : {})
    });
  }
  prepForXml(context) {
    const xml = super.prepForXml(context);
    tableOfContentsStyles.add(xml);
    return xml;
  }
};
var FootnoteText = class extends StyleForParagraph {
  constructor(options) {
    super(_objectSpread2({
      id: "FootnoteText",
      name: "footnote text",
      link: "FootnoteTextChar",
      basedOn: "Normal",
      uiPriority: 99,
      semiHidden: true,
      unhideWhenUsed: true,
      paragraph: { spacing: {
        after: 0,
        line: 240,
        lineRule: LineRuleType.AUTO
      } },
      run: { size: 20 }
    }, options));
  }
};
var FootnoteReferenceStyle = class extends StyleForCharacter {
  constructor(options) {
    super(_objectSpread2({
      id: "FootnoteReference",
      name: "footnote reference",
      basedOn: "DefaultParagraphFont",
      semiHidden: true,
      run: { superScript: true }
    }, options));
  }
};
var FootnoteTextChar = class extends StyleForCharacter {
  constructor(options) {
    super(_objectSpread2({
      id: "FootnoteTextChar",
      name: "Footnote Text Char",
      basedOn: "DefaultParagraphFont",
      link: "FootnoteText",
      semiHidden: true,
      run: { size: 20 }
    }, options));
  }
};
var EndnoteText = class extends StyleForParagraph {
  constructor(options) {
    super(_objectSpread2({
      id: "EndnoteText",
      name: "endnote text",
      link: "EndnoteTextChar",
      basedOn: "Normal",
      uiPriority: 99,
      semiHidden: true,
      unhideWhenUsed: true,
      paragraph: { spacing: {
        after: 0,
        line: 240,
        lineRule: LineRuleType.AUTO
      } },
      run: { size: 20 }
    }, options));
  }
};
var EndnoteReferenceStyle = class extends StyleForCharacter {
  constructor(options) {
    super(_objectSpread2({
      id: "EndnoteReference",
      name: "endnote reference",
      basedOn: "DefaultParagraphFont",
      semiHidden: true,
      run: { superScript: true }
    }, options));
  }
};
var EndnoteTextChar = class extends StyleForCharacter {
  constructor(options) {
    super(_objectSpread2({
      id: "EndnoteTextChar",
      name: "Endnote Text Char",
      basedOn: "DefaultParagraphFont",
      link: "EndnoteText",
      semiHidden: true,
      run: { size: 20 }
    }, options));
  }
};
var HyperlinkStyle = class extends StyleForCharacter {
  constructor(options) {
    super(_objectSpread2({
      id: "Hyperlink",
      name: "Hyperlink",
      basedOn: "DefaultParagraphFont",
      run: {
        color: "0563C1",
        underline: { type: UnderlineType.SINGLE }
      }
    }, options));
  }
};
var LineNumberStyle = class extends StyleForCharacter {
  constructor(options) {
    super(_objectSpread2({
      id: "LineNumber",
      name: "line number",
      basedOn: "DefaultParagraphFont",
      semiHidden: true
    }, options));
  }
};
var DefaultParagraphFontStyle = class extends StyleForCharacter {
  constructor() {
    super({
      id: "DefaultParagraphFont",
      name: "Default Paragraph Font",
      uiPriority: 1,
      semiHidden: true
    });
  }
};
var NormalTableStyle = class extends Style {
  constructor() {
    super({
      type: "table",
      styleId: "TableNormal",
      default: true
    }, {
      name: "Normal Table",
      uiPriority: 99,
      semiHidden: true,
      unhideWhenUsed: true
    });
    this.root.push(new TableProperties({
      indent: {
        size: 0,
        type: WidthType.DXA
      },
      cellMargin: {
        top: 0,
        left: 108,
        bottom: 0,
        right: 108
      }
    }));
  }
};
var nameOf$1 = (child2) => typeof child2 === "object" ? Object.keys(child2)[0] : void 0;
var attributesOf = (style) => {
  var _flat$find;
  return (_flat$find = [style["w:style"]].flat().find((part) => part._attr)) === null || _flat$find === void 0 ? void 0 : _flat$find._attr;
};
var styleIdOf = (style) => {
  var _attributesOf;
  return (_attributesOf = attributesOf(style)) === null || _attributesOf === void 0 ? void 0 : _attributesOf["w:styleId"];
};
var styleNameOf = (style) => {
  var _flat$find2;
  const name = (_flat$find2 = [style["w:style"]].flat().find((part) => nameOf$1(part) === "w:name")) === null || _flat$find2 === void 0 || (_flat$find2 = _flat$find2["w:name"]) === null || _flat$find2 === void 0 || (_flat$find2 = _flat$find2._attr) === null || _flat$find2 === void 0 ? void 0 : _flat$find2["w:val"];
  return name === void 0 ? void 0 : String(name).toLowerCase();
};
var isStyleOfType = (child2, type) => {
  var _attributesOf$wType, _attributesOf2;
  return nameOf$1(child2) === "w:style" && ((_attributesOf$wType = (_attributesOf2 = attributesOf(child2)) === null || _attributesOf2 === void 0 ? void 0 : _attributesOf2["w:type"]) !== null && _attributesOf$wType !== void 0 ? _attributesOf$wType : "paragraph") === type;
};
var isParagraphStyle = (child2) => isStyleOfType(child2, "paragraph");
var isDefaultStyleOfType = (child2, type) => {
  const attributes = isStyleOfType(child2, type) ? attributesOf(child2) : void 0;
  return (attributes === null || attributes === void 0 ? void 0 : attributes["w:default"]) !== void 0 && ![
    "0",
    "false",
    "off"
  ].includes(String(attributes["w:default"]));
};
var DEFAULT_STYLE_IDS = {
  paragraph: "Normal",
  character: "DefaultParagraphFont",
  table: "TableNormal"
};
var markedAsDefault = (style) => ({ "w:style": [style["w:style"]].flat().map((part) => part._attr ? { _attr: _objectSpread2(_objectSpread2({}, part._attr), {}, { "w:default": "1" }) } : part) });
var Styles = class extends XmlComponent {
  constructor(options) {
    super("w:styles");
    if (options.initialStyles) this.root.push(options.initialStyles);
    if (options.importedStyles) for (const style of options.importedStyles) this.root.push(style);
    if (options.paragraphStyles) for (const style of options.paragraphStyles) this.root.push(new StyleForParagraph(style));
    if (options.characterStyles) for (const style of options.characterStyles) this.root.push(new StyleForCharacter(style));
    if (options.tableStyles) for (const style of options.tableStyles) this.root.push(new StyleForTable(style));
  }
  /**
  * Writes the styles in the schema's order: the document defaults, the latent styles, then the styles. A style id
  * can only be used once, so a style replaces an earlier one with its id. That way external styles replace docx's
  * default styles, and paragraph, character and table styles replace the default and imported ones. docx's TOC 1 to
  * TOC 9 styles are also replaced by a paragraph style with their name, such as a template's in another language, with
  * an id of its own. Of several document defaults, or several latent styles, the last is kept. Normal is marked as the
  * default paragraph style when no paragraph style is, Default Paragraph Font as the default character style when no
  * character style is, and Normal Table as the default table style when no table style is.
  */
  prepForXml(context) {
    const xml = super.prepForXml(context);
    const children = xml["w:styles"];
    if (!Array.isArray(children)) return xml;
    const named = (name) => children.filter((child2) => nameOf$1(child2) === name);
    const ids = children.map((child2) => nameOf$1(child2) === "w:style" ? styleIdOf(child2) : void 0);
    const unique = children.filter((child2, index) => ![
      "_attr",
      "w:docDefaults",
      "w:latentStyles"
    ].includes(nameOf$1(child2)) && (ids[index] === void 0 || ids.lastIndexOf(ids[index]) === index));
    const otherNames = new Set(unique.filter((child2) => isParagraphStyle(child2) && !isDefaultTableOfContentsStyle(child2)).map(styleNameOf));
    const kept = unique.filter((child2) => !isDefaultTableOfContentsStyle(child2) || !otherNames.has(styleNameOf(child2)));
    const unmarked = Object.entries(DEFAULT_STYLE_IDS).filter(([type]) => !kept.some((child2) => isDefaultStyleOfType(child2, type)));
    const styles = kept.map((child2) => unmarked.some(([type, id]) => isStyleOfType(child2, type) && styleIdOf(child2) === id) ? markedAsDefault(child2) : child2);
    return { "w:styles": [
      ...named("_attr"),
      ...named("w:docDefaults").slice(-1),
      ...named("w:latentStyles").slice(-1),
      ...styles
    ] };
  }
};
var ParagraphPropertiesDefaults = class extends XmlComponent {
  constructor(options) {
    super("w:pPrDefault");
    this.root.push(new ParagraphProperties(options, {
      implicitListParagraphStyle: false,
      inListOrder: false
    }));
  }
};
var RunPropertiesDefaults = class extends XmlComponent {
  constructor(options) {
    super("w:rPrDefault");
    this.root.push(new RunProperties(options));
  }
};
var DocumentDefaults = class extends XmlComponent {
  constructor(options) {
    super("w:docDefaults");
    _defineProperty(this, "runPropertiesDefaults", void 0);
    _defineProperty(this, "paragraphPropertiesDefaults", void 0);
    this.runPropertiesDefaults = new RunPropertiesDefaults(options.run);
    this.paragraphPropertiesDefaults = new ParagraphPropertiesDefaults(options.paragraph);
    this.root.push(this.runPropertiesDefaults);
    this.root.push(this.paragraphPropertiesDefaults);
  }
};
var ExternalStylesFactory = class {
  /**
  * Creates new Styles based on the given XML data.
  *
  * Parses the styles XML and converts them to XmlComponent instances.
  *
  * Example content from styles.xml:
  * ```xml
  * <?xml version="1.0"?>
  * <w:styles xmlns:mc="some schema" ...>
  *   <w:style w:type="paragraph" w:styleId="Heading1">
  *     <w:name w:val="heading 1"/>
  *     ...
  *   </w:style>
  *   <w:style w:type="paragraph" w:styleId="Heading2">
  *     <w:name w:val="heading 2"/>
  *     ...
  *   </w:style>
  *   <w:docDefaults>...</w:docDefaults>
  * </w:styles>
  * ```
  *
  * @param xmlData - XML string containing styles data from styles.xml
  * @returns Styles object containing all parsed styles
  * @throws Error if styles element cannot be found in the XML
  */
  newInstance(xmlData) {
    const xmlObj = parseXml(xmlData);
    let stylesXmlElement;
    for (const xmlElm of xmlObj.elements || []) if (xmlElm.name === "w:styles") stylesXmlElement = xmlElm;
    if (stylesXmlElement === void 0) throw new Error("can not find styles element");
    const stylesElements = stylesXmlElement.elements || [];
    return {
      initialStyles: new ImportedRootElementAttributes(stylesXmlElement.attributes),
      importedStyles: stylesElements.map((childElm) => convertToXmlComponent(childElm))
    };
  }
};
var tableOfContentsLevelIndentOf = (options) => {
  var _options$document;
  const size = (_options$document = options.document) === null || _options$document === void 0 || (_options$document = _options$document.run) === null || _options$document === void 0 ? void 0 : _options$document.size;
  if (size === void 0) return 200;
  return Math.round(typeof size === "number" ? size * 10 : universalMeasureToTwips(size));
};
var createTableOfContentsStyles = (levelIndent) => ({
  tableOfContents1: new TableOfContentsStyle(1, levelIndent),
  tableOfContents2: new TableOfContentsStyle(2, levelIndent),
  tableOfContents3: new TableOfContentsStyle(3, levelIndent),
  tableOfContents4: new TableOfContentsStyle(4, levelIndent),
  tableOfContents5: new TableOfContentsStyle(5, levelIndent),
  tableOfContents6: new TableOfContentsStyle(6, levelIndent),
  tableOfContents7: new TableOfContentsStyle(7, levelIndent),
  tableOfContents8: new TableOfContentsStyle(8, levelIndent),
  tableOfContents9: new TableOfContentsStyle(9, levelIndent)
});
var createDefaultStyles = (options = {}) => {
  var _options$document2;
  return _objectSpread2(_objectSpread2({
    normal: new StyleForParagraph({
      id: "Normal",
      name: "Normal",
      quickFormat: true
    }),
    defaultParagraphFont: new DefaultParagraphFontStyle(),
    normalTable: new NormalTableStyle(),
    document: new DocumentDefaults((_options$document2 = options.document) !== null && _options$document2 !== void 0 ? _options$document2 : {}),
    title: new TitleStyle(_objectSpread2({ run: { size: 56 } }, options.title)),
    heading1: new Heading1Style(_objectSpread2({ run: {
      color: "2E74B5",
      size: 32
    } }, options.heading1)),
    heading2: new Heading2Style(_objectSpread2({ run: {
      color: "2E74B5",
      size: 26
    } }, options.heading2)),
    heading3: new Heading3Style(_objectSpread2({ run: {
      color: "1F4D78",
      size: 24
    } }, options.heading3)),
    heading4: new Heading4Style(_objectSpread2({ run: {
      color: "2E74B5",
      italics: true
    } }, options.heading4)),
    heading5: new Heading5Style(_objectSpread2({ run: { color: "2E74B5" } }, options.heading5)),
    heading6: new Heading6Style(_objectSpread2({ run: { color: "1F4D78" } }, options.heading6)),
    strong: new StrongStyle(_objectSpread2({ run: { bold: true } }, options.strong)),
    listParagraph: new ListParagraph(options.listParagraph || {}),
    caption: new CaptionStyle(options.caption || {}),
    bibliography: new BibliographyStyle(options.bibliography || {})
  }, createTableOfContentsStyles(tableOfContentsLevelIndentOf(options))), {}, {
    hyperlink: new HyperlinkStyle(options.hyperlink || {}),
    footnoteReference: new FootnoteReferenceStyle(options.footnoteReference || {}),
    footnoteText: new FootnoteText(options.footnoteText || {}),
    footnoteTextChar: new FootnoteTextChar(options.footnoteTextChar || {}),
    endnoteReference: new EndnoteReferenceStyle(options.endnoteReference || {}),
    endnoteText: new EndnoteText(options.endnoteText || {}),
    endnoteTextChar: new EndnoteTextChar(options.endnoteTextChar || {}),
    lineNumber: new LineNumberStyle(options.lineNumber || {})
  });
};
var DefaultStylesFactory = class {
  newInstance(options = {}) {
    return {
      initialStyles: new DocumentAttributes([
        "mc",
        "r",
        "w",
        "w14",
        "w15"
      ], "w14 w15"),
      importedStyles: Object.values(createDefaultStyles(options))
    };
  }
};
var OFFICE_FONTS = {
  headings: {
    latin: "Calibri Light",
    panose: "020F0302020204030204"
  },
  body: {
    latin: "Calibri",
    panose: "020F0502020204030204"
  }
};
var OFFICE_SCRIPT_FONTS = [
  [
    "Jpan",
    "\u6E38\u30B4\u30B7\u30C3\u30AF Light",
    "\u6E38\u660E\u671D"
  ],
  ["Hang", "\uB9D1\uC740 \uACE0\uB515"],
  [
    "Hans",
    "\u7B49\u7EBF Light",
    "\u7B49\u7EBF"
  ],
  ["Hant", "\u65B0\u7D30\u660E\u9AD4"],
  [
    "Arab",
    "Times New Roman",
    "Arial"
  ],
  [
    "Hebr",
    "Times New Roman",
    "Arial"
  ],
  [
    "Thai",
    "Angsana New",
    "Cordia New"
  ],
  ["Ethi", "Nyala"],
  ["Beng", "Vrinda"],
  ["Gujr", "Shruti"],
  [
    "Khmr",
    "MoolBoran",
    "DaunPenh"
  ],
  ["Knda", "Tunga"],
  ["Guru", "Raavi"],
  ["Cans", "Euphemia"],
  ["Cher", "Plantagenet Cherokee"],
  ["Yiii", "Microsoft Yi Baiti"],
  ["Tibt", "Microsoft Himalaya"],
  ["Thaa", "MV Boli"],
  ["Deva", "Mangal"],
  ["Telu", "Gautami"],
  ["Taml", "Latha"],
  ["Syrc", "Estrangelo Edessa"],
  ["Orya", "Kalinga"],
  ["Mlym", "Kartika"],
  ["Laoo", "DokChampa"],
  ["Sinh", "Iskoola Pota"],
  ["Mong", "Mongolian Baiti"],
  [
    "Viet",
    "Times New Roman",
    "Arial"
  ],
  ["Uigh", "Microsoft Uighur"],
  ["Geor", "Sylfaen"],
  ["Armn", "Arial"],
  ["Bugi", "Leelawadee UI"],
  ["Bopo", "Microsoft JhengHei"],
  ["Java", "Javanese Text"],
  ["Lisu", "Segoe UI"],
  ["Mymr", "Myanmar Text"],
  ["Nkoo", "Ebrima"],
  ["Olck", "Nirmala UI"],
  ["Osma", "Ebrima"],
  ["Phag", "Phagspa"],
  ["Syrn", "Estrangelo Edessa"],
  ["Syrj", "Estrangelo Edessa"],
  ["Syre", "Estrangelo Edessa"],
  ["Sora", "Nirmala UI"],
  ["Tale", "Microsoft Tai Le"],
  ["Talu", "Microsoft New Tai Lue"],
  ["Tfng", "Ebrima"]
];
var createTextFont = (name, typeface, panose) => new BuilderElement({
  name,
  attributes: {
    typeface: {
      key: "typeface",
      value: typeface
    },
    panose: {
      key: "panose",
      value: panose
    }
  }
});
var themeLatinFont = (use, fonts) => {
  const font = fonts[use];
  const latin = typeof font === "string" ? font : font === null || font === void 0 ? void 0 : font.latin;
  return latin !== null && latin !== void 0 ? latin : OFFICE_FONTS[use].latin;
};
var themeScriptFonts = (use, scripts = {}) => {
  const office = OFFICE_SCRIPT_FONTS.map(([script, headings, body = headings]) => {
    var _scripts$script;
    return [script, (_scripts$script = scripts[script]) !== null && _scripts$script !== void 0 ? _scripts$script : use === "headings" ? headings : body];
  });
  const officeScripts = new Set(office.map(([script]) => script));
  return [...office, ...Object.entries(scripts).filter(([script]) => !officeScripts.has(script))];
};
var createFontCollection = (use, fonts) => {
  const font = fonts[use];
  const { eastAsia = "", complexScript = "", scripts } = typeof font === "object" ? font : {};
  const latin = themeLatinFont(use, fonts);
  const office = OFFICE_FONTS[use];
  return new BuilderElement({
    name: use === "headings" ? "a:majorFont" : "a:minorFont",
    children: [
      createTextFont("a:latin", latin, latin === office.latin ? office.panose : void 0),
      createTextFont("a:ea", eastAsia),
      createTextFont("a:cs", complexScript),
      ...themeScriptFonts(use, scripts).map(([script, typeface]) => new BuilderElement({
        name: "a:font",
        attributes: {
          script: {
            key: "script",
            value: script
          },
          typeface: {
            key: "typeface",
            value: typeface
          }
        }
      }))
    ]
  });
};
var createFontScheme = (name, fonts = {}) => new BuilderElement({
  name: "a:fontScheme",
  attributes: { name: {
    key: "name",
    value: name
  } },
  children: [createFontCollection("headings", fonts), createFontCollection("body", fonts)]
});
var createStyleColor = (changes = []) => new BuilderElement({
  name: "a:schemeClr",
  attributes: { value: {
    key: "val",
    value: "phClr"
  } },
  children: changes.map(([name, value]) => new BuilderElement({
    name: `a:${name}`,
    attributes: { value: {
      key: "val",
      value
    } }
  }))
});
var createSolidFill = (changes) => new BuilderElement({
  name: "a:solidFill",
  children: [createStyleColor(changes)]
});
var createGradientFill = (stops) => new BuilderElement({
  name: "a:gradFill",
  attributes: { rotateWithShape: {
    key: "rotWithShape",
    value: true
  } },
  children: [new BuilderElement({
    name: "a:gsLst",
    children: stops.map((changes, index) => new BuilderElement({
      name: "a:gs",
      attributes: { position: {
        key: "pos",
        value: index * 5e4
      } },
      children: [createStyleColor(changes)]
    }))
  }), new BuilderElement({
    name: "a:lin",
    attributes: {
      angle: {
        key: "ang",
        value: 54e5
      },
      scaled: {
        key: "scaled",
        value: false
      }
    }
  })]
});
var createLine = (width) => new BuilderElement({
  name: "a:ln",
  attributes: {
    width: {
      key: "w",
      value: width
    },
    cap: {
      key: "cap",
      value: "flat"
    },
    compound: {
      key: "cmpd",
      value: "sng"
    },
    alignment: {
      key: "algn",
      value: "ctr"
    }
  },
  children: [
    createSolidFill(),
    new BuilderElement({
      name: "a:prstDash",
      attributes: { value: {
        key: "val",
        value: "solid"
      } }
    }),
    new BuilderElement({
      name: "a:miter",
      attributes: { limit: {
        key: "lim",
        value: 8e5
      } }
    })
  ]
});
var createEffectStyle = (effects) => new BuilderElement({
  name: "a:effectStyle",
  children: [new BuilderElement({
    name: "a:effectLst",
    children: effects
  })]
});
var createShadow = () => new BuilderElement({
  name: "a:outerShdw",
  attributes: {
    blurRadius: {
      key: "blurRad",
      value: 57150
    },
    distance: {
      key: "dist",
      value: 19050
    },
    direction: {
      key: "dir",
      value: 54e5
    },
    alignment: {
      key: "algn",
      value: "ctr"
    },
    rotateWithShape: {
      key: "rotWithShape",
      value: false
    }
  },
  children: [new BuilderElement({
    name: "a:srgbClr",
    attributes: { value: {
      key: "val",
      value: "000000"
    } },
    children: [new BuilderElement({
      name: "a:alpha",
      attributes: { value: {
        key: "val",
        value: 63e3
      } }
    })]
  })]
});
var createFormatScheme = () => new BuilderElement({
  name: "a:fmtScheme",
  attributes: { name: {
    key: "name",
    value: "Office"
  } },
  children: [
    new BuilderElement({
      name: "a:fillStyleLst",
      children: [
        createSolidFill(),
        createGradientFill([
          [
            ["lumMod", 11e4],
            ["satMod", 105e3],
            ["tint", 67e3]
          ],
          [
            ["lumMod", 105e3],
            ["satMod", 103e3],
            ["tint", 73e3]
          ],
          [
            ["lumMod", 105e3],
            ["satMod", 109e3],
            ["tint", 81e3]
          ]
        ]),
        createGradientFill([
          [
            ["satMod", 103e3],
            ["lumMod", 102e3],
            ["tint", 94e3]
          ],
          [
            ["satMod", 11e4],
            ["lumMod", 1e5],
            ["shade", 1e5]
          ],
          [
            ["lumMod", 99e3],
            ["satMod", 12e4],
            ["shade", 78e3]
          ]
        ])
      ]
    }),
    new BuilderElement({
      name: "a:lnStyleLst",
      children: [
        createLine(6350),
        createLine(12700),
        createLine(19050)
      ]
    }),
    new BuilderElement({
      name: "a:effectStyleLst",
      children: [
        createEffectStyle([]),
        createEffectStyle([]),
        createEffectStyle([createShadow()])
      ]
    }),
    new BuilderElement({
      name: "a:bgFillStyleLst",
      children: [
        createSolidFill(),
        createSolidFill([["tint", 95e3], ["satMod", 17e4]]),
        createGradientFill([
          [
            ["tint", 93e3],
            ["satMod", 15e4],
            ["shade", 98e3],
            ["lumMod", 102e3]
          ],
          [
            ["tint", 98e3],
            ["satMod", 13e4],
            ["shade", 9e4],
            ["lumMod", 103e3]
          ],
          [["shade", 63e3], ["satMod", 12e4]]
        ])
      ]
    })
  ]
});
var Theme = class extends XmlComponent {
  constructor({ name = "Office Theme", colors, fonts } = {}) {
    super("a:theme");
    _defineProperty(this, "colors", void 0);
    this.colors = themeColorValues(colors);
    this.root.push(new NextAttributeComponent({
      namespace: {
        key: "xmlns:a",
        value: "http://schemas.openxmlformats.org/drawingml/2006/main"
      },
      name: {
        key: "name",
        value: name
      }
    }));
    this.root.push(new BuilderElement({
      name: "a:themeElements",
      children: [
        createColorScheme(colors ? name : "Office", colors),
        createFontScheme(fonts ? name : "Office", fonts),
        createFormatScheme()
      ]
    }));
    this.root.push(new BuilderElement({ name: "a:objectDefaults" }));
    this.root.push(new BuilderElement({ name: "a:extraClrSchemeLst" }));
  }
  /**
  * The hex color of each of the theme's colors. The system's window text and window colors are black and white.
  */
  get Colors() {
    return this.colors;
  }
};
var relationshipsPathOf = (path) => {
  const slash = path.lastIndexOf("/");
  return `${path.slice(0, slash + 1)}_rels/${path.slice(slash + 1)}.rels`;
};
var isRelationshipsPath = (path) => /\.rels$/i.test(path);
var sourceOfRelationships = (path) => path.replace(/(^|\/)_rels\/([^/]*)\.rels$/i, "$1$2");
var folderOf = (path) => path.slice(0, path.lastIndexOf("/") + 1);
var resolveTarget = (from, target) => {
  const normalized = target.replace(/\\/g, "/");
  return (normalized.startsWith("/") ? normalized : `${folderOf(from)}${normalized}`).split("/").reduce((segments, segment) => {
    if (segment === "" || segment === ".") return segments;
    return segment === ".." ? segments.slice(0, -1) : [...segments, segment];
  }, []).join("/");
};
var relativeTarget = (from, to) => {
  const folders = folderOf(from).split("/").filter(Boolean);
  const segments = to.split("/");
  const common = folders.findIndex((folder, index) => index >= segments.length - 1 || segments[index] !== folder);
  const shared = common === -1 ? folders.length : common;
  return [...folders.slice(shared).map(() => ".."), ...segments.slice(shared)].join("/");
};
var isSamePart = (path, other) => path.toLowerCase() === other.toLowerCase();
var pathIn = (path, ...packages) => {
  if (packages.some((parts) => parts.has(path))) return path;
  for (const parts of packages) for (const key of parts.keys()) if (isSamePart(key, path)) return key;
  return path;
};
var u82 = Uint8Array;
var u162 = Uint16Array;
var i322 = Int32Array;
var fleb2 = new u82([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  0,
  0,
  0
]);
var fdeb2 = new u82([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  0,
  0
]);
var clim2 = new u82([
  16,
  17,
  18,
  0,
  8,
  7,
  9,
  6,
  10,
  5,
  11,
  4,
  12,
  3,
  13,
  2,
  14,
  1,
  15
]);
var freb2 = function(eb, start) {
  var b = new u162(31);
  for (var i3 = 0; i3 < 31; ++i3) b[i3] = start += 1 << eb[i3 - 1];
  var r = new i322(b[30]);
  for (var i3 = 1; i3 < 30; ++i3) for (var j = b[i3]; j < b[i3 + 1]; ++j) r[j] = j - b[i3] << 5 | i3;
  return {
    b,
    r
  };
};
var _a2 = freb2(fleb2, 2);
var fl2 = _a2.b;
var revfl2 = _a2.r;
fl2[28] = 258, revfl2[258] = 28;
var _b2 = freb2(fdeb2, 0);
var fd2 = _b2.b;
var revfd2 = _b2.r;
var rev2 = new u162(32768);
for (i2 = 0; i2 < 32768; ++i2) {
  x2 = (i2 & 43690) >> 1 | (i2 & 21845) << 1;
  x2 = (x2 & 52428) >> 2 | (x2 & 13107) << 2;
  x2 = (x2 & 61680) >> 4 | (x2 & 3855) << 4;
  rev2[i2] = ((x2 & 65280) >> 8 | (x2 & 255) << 8) >> 1;
}
var x2;
var i2;
var hMap2 = (function(cd, mb, r) {
  var s = cd.length;
  var i3 = 0;
  var l = new u162(mb);
  for (; i3 < s; ++i3) if (cd[i3]) ++l[cd[i3] - 1];
  var le = new u162(mb);
  for (i3 = 1; i3 < mb; ++i3) le[i3] = le[i3 - 1] + l[i3 - 1] << 1;
  var co;
  if (r) {
    co = new u162(1 << mb);
    var rvb = 15 - mb;
    for (i3 = 0; i3 < s; ++i3) if (cd[i3]) {
      var sv = i3 << 4 | cd[i3];
      var r_1 = mb - cd[i3];
      var v = le[cd[i3] - 1]++ << r_1;
      for (var m = v | (1 << r_1) - 1; v <= m; ++v) co[rev2[v] >> rvb] = sv;
    }
  } else {
    co = new u162(s);
    for (i3 = 0; i3 < s; ++i3) if (cd[i3]) co[i3] = rev2[le[cd[i3] - 1]++] >> 15 - cd[i3];
  }
  return co;
});
var flt2 = new u82(288);
for (i2 = 0; i2 < 144; ++i2) flt2[i2] = 8;
var i2;
for (i2 = 144; i2 < 256; ++i2) flt2[i2] = 9;
var i2;
for (i2 = 256; i2 < 280; ++i2) flt2[i2] = 7;
var i2;
for (i2 = 280; i2 < 288; ++i2) flt2[i2] = 8;
var i2;
var fdt2 = new u82(32);
for (i2 = 0; i2 < 32; ++i2) fdt2[i2] = 5;
var i2;
var flm2 = /* @__PURE__ */ hMap2(flt2, 9, 0);
var flrm2 = /* @__PURE__ */ hMap2(flt2, 9, 1);
var fdm2 = /* @__PURE__ */ hMap2(fdt2, 5, 0);
var fdrm2 = /* @__PURE__ */ hMap2(fdt2, 5, 1);
var max2 = function(a) {
  var m = a[0];
  for (var i3 = 1; i3 < a.length; ++i3) if (a[i3] > m) m = a[i3];
  return m;
};
var bits2 = function(d, p, m) {
  var o = p / 8 | 0;
  return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
};
var bits162 = function(d, p) {
  var o = p / 8 | 0;
  return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
};
var shft2 = function(p) {
  return (p + 7) / 8 | 0;
};
var slc2 = function(v, s, e) {
  if (s == null || s < 0) s = 0;
  if (e == null || e > v.length) e = v.length;
  return new u82(v.subarray(s, e));
};
var ec2 = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  "no callback",
  "invalid UTF-8 data",
  "extra field too long",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data"
];
var err2 = function(ind, msg, nt) {
  var e = new Error(msg || ec2[ind]);
  e.code = ind;
  if (Error.captureStackTrace) Error.captureStackTrace(e, err2);
  if (!nt) throw e;
  return e;
};
var inflt2 = function(dat, st, buf, dict) {
  var sl = dat.length, dl = dict ? dict.length : 0;
  if (!sl || st.f && !st.l) return buf || new u82(0);
  var noBuf = !buf;
  var resize = noBuf || st.i != 2;
  var noSt = st.i;
  if (noBuf) buf = new u82(sl * 3);
  var cbuf = function(l2) {
    var bl = buf.length;
    if (l2 > bl) {
      var nbuf = new u82(Math.max(bl * 2, l2));
      nbuf.set(buf);
      buf = nbuf;
    }
  };
  var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
  var tbts = sl * 8;
  do {
    if (!lm) {
      final = bits2(dat, pos, 1);
      var type = bits2(dat, pos + 1, 3);
      pos += 3;
      if (!type) {
        var s = shft2(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
        if (t > sl) {
          if (noSt) err2(0);
          break;
        }
        if (resize) cbuf(bt + l);
        buf.set(dat.subarray(s, t), bt);
        st.b = bt += l, st.p = pos = t * 8, st.f = final;
        continue;
      } else if (type == 1) lm = flrm2, dm = fdrm2, lbt = 9, dbt = 5;
      else if (type == 2) {
        var hLit = bits2(dat, pos, 31) + 257, hcLen = bits2(dat, pos + 10, 15) + 4;
        var tl = hLit + bits2(dat, pos + 5, 31) + 1;
        pos += 14;
        var ldt = new u82(tl);
        var clt = new u82(19);
        for (var i3 = 0; i3 < hcLen; ++i3) clt[clim2[i3]] = bits2(dat, pos + i3 * 3, 7);
        pos += hcLen * 3;
        var clb = max2(clt), clbmsk = (1 << clb) - 1;
        var clm = hMap2(clt, clb, 1);
        for (var i3 = 0; i3 < tl; ) {
          var r = clm[bits2(dat, pos, clbmsk)];
          pos += r & 15;
          var s = r >> 4;
          if (s < 16) ldt[i3++] = s;
          else {
            var c = 0, n = 0;
            if (s == 16) n = 3 + bits2(dat, pos, 3), pos += 2, c = ldt[i3 - 1];
            else if (s == 17) n = 3 + bits2(dat, pos, 7), pos += 3;
            else if (s == 18) n = 11 + bits2(dat, pos, 127), pos += 7;
            while (n--) ldt[i3++] = c;
          }
        }
        var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
        lbt = max2(lt);
        dbt = max2(dt);
        lm = hMap2(lt, lbt, 1);
        dm = hMap2(dt, dbt, 1);
      } else err2(1);
      if (pos > tbts) {
        if (noSt) err2(0);
        break;
      }
    }
    if (resize) cbuf(bt + 131072);
    var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
    var lpos = pos;
    for (; ; lpos = pos) {
      var c = lm[bits162(dat, pos) & lms], sym = c >> 4;
      pos += c & 15;
      if (pos > tbts) {
        if (noSt) err2(0);
        break;
      }
      if (!c) err2(2);
      if (sym < 256) buf[bt++] = sym;
      else if (sym == 256) {
        lpos = pos, lm = null;
        break;
      } else {
        var add = sym - 254;
        if (sym > 264) {
          var i3 = sym - 257, b = fleb2[i3];
          add = bits2(dat, pos, (1 << b) - 1) + fl2[i3];
          pos += b;
        }
        var d = dm[bits162(dat, pos) & dms], dsym = d >> 4;
        if (!d) err2(3);
        pos += d & 15;
        var dt = fd2[dsym];
        if (dsym > 3) {
          var b = fdeb2[dsym];
          dt += bits162(dat, pos) & (1 << b) - 1, pos += b;
        }
        if (pos > tbts) {
          if (noSt) err2(0);
          break;
        }
        if (resize) cbuf(bt + 131072);
        var end = bt + add;
        if (bt < dt) {
          var shift = dl - dt, dend = Math.min(dt, end);
          if (shift + bt < 0) err2(3);
          for (; bt < dend; ++bt) buf[bt] = dict[shift + bt];
        }
        for (; bt < end; ++bt) buf[bt] = buf[bt - dt];
      }
    }
    st.l = lm, st.p = lpos, st.b = bt, st.f = final;
    if (lm) final = 1, st.m = lbt, st.d = dm, st.n = dbt;
  } while (!final);
  return bt != buf.length && noBuf ? slc2(buf, 0, bt) : buf.subarray(0, bt);
};
var wbits2 = function(d, p, v) {
  v <<= p & 7;
  var o = p / 8 | 0;
  d[o] |= v;
  d[o + 1] |= v >> 8;
};
var wbits162 = function(d, p, v) {
  v <<= p & 7;
  var o = p / 8 | 0;
  d[o] |= v;
  d[o + 1] |= v >> 8;
  d[o + 2] |= v >> 16;
};
var hTree2 = function(d, mb) {
  var t = [];
  for (var i3 = 0; i3 < d.length; ++i3) if (d[i3]) t.push({
    s: i3,
    f: d[i3]
  });
  var s = t.length;
  var t2 = t.slice();
  if (!s) return {
    t: et2,
    l: 0
  };
  if (s == 1) {
    var v = new u82(t[0].s + 1);
    v[t[0].s] = 1;
    return {
      t: v,
      l: 1
    };
  }
  t.sort(function(a, b) {
    return a.f - b.f;
  });
  t.push({
    s: -1,
    f: 25001
  });
  var l = t[0], r = t[1], i0 = 0, i1 = 1, i22 = 2;
  t[0] = {
    s: -1,
    f: l.f + r.f,
    l,
    r
  };
  while (i1 != s - 1) {
    l = t[t[i0].f < t[i22].f ? i0++ : i22++];
    r = t[i0 != i1 && t[i0].f < t[i22].f ? i0++ : i22++];
    t[i1++] = {
      s: -1,
      f: l.f + r.f,
      l,
      r
    };
  }
  var maxSym = t2[0].s;
  for (var i3 = 1; i3 < s; ++i3) if (t2[i3].s > maxSym) maxSym = t2[i3].s;
  var tr2 = new u162(maxSym + 1);
  var mbt = ln2(t[i1 - 1], tr2, 0);
  if (mbt > mb) {
    var i3 = 0, dt = 0;
    var lft = mbt - mb, cst = 1 << lft;
    t2.sort(function(a, b) {
      return tr2[b.s] - tr2[a.s] || a.f - b.f;
    });
    for (; i3 < s; ++i3) {
      var i2_1 = t2[i3].s;
      if (tr2[i2_1] > mb) {
        dt += cst - (1 << mbt - tr2[i2_1]);
        tr2[i2_1] = mb;
      } else break;
    }
    dt >>= lft;
    while (dt > 0) {
      var i2_2 = t2[i3].s;
      if (tr2[i2_2] < mb) dt -= 1 << mb - tr2[i2_2]++ - 1;
      else ++i3;
    }
    for (; i3 >= 0 && dt; --i3) {
      var i2_3 = t2[i3].s;
      if (tr2[i2_3] == mb) {
        --tr2[i2_3];
        ++dt;
      }
    }
    mbt = mb;
  }
  return {
    t: new u82(tr2),
    l: mbt
  };
};
var ln2 = function(n, l, d) {
  return n.s == -1 ? Math.max(ln2(n.l, l, d + 1), ln2(n.r, l, d + 1)) : l[n.s] = d;
};
var lc2 = function(c) {
  var s = c.length;
  while (s && !c[--s]) ;
  var cl = new u162(++s);
  var cli = 0, cln = c[0], cls = 1;
  var w = function(v) {
    cl[cli++] = v;
  };
  for (var i3 = 1; i3 <= s; ++i3) if (c[i3] == cln && i3 != s) ++cls;
  else {
    if (!cln && cls > 2) {
      for (; cls > 138; cls -= 138) w(32754);
      if (cls > 2) {
        w(cls > 10 ? cls - 11 << 5 | 28690 : cls - 3 << 5 | 12305);
        cls = 0;
      }
    } else if (cls > 3) {
      w(cln), --cls;
      for (; cls > 6; cls -= 6) w(8304);
      if (cls > 2) w(cls - 3 << 5 | 8208), cls = 0;
    }
    while (cls--) w(cln);
    cls = 1;
    cln = c[i3];
  }
  return {
    c: cl.subarray(0, cli),
    n: s
  };
};
var clen2 = function(cf, cl) {
  var l = 0;
  for (var i3 = 0; i3 < cl.length; ++i3) l += cf[i3] * cl[i3];
  return l;
};
var wfblk2 = function(out, pos, dat) {
  var s = dat.length;
  var o = shft2(pos + 2);
  out[o] = s & 255;
  out[o + 1] = s >> 8;
  out[o + 2] = out[o] ^ 255;
  out[o + 3] = out[o + 1] ^ 255;
  for (var i3 = 0; i3 < s; ++i3) out[o + i3 + 4] = dat[i3];
  return (o + 4 + s) * 8;
};
var wblk2 = function(dat, out, final, syms, lf, df, eb, li, bs, bl, p) {
  wbits2(out, p++, final);
  ++lf[256];
  var _a3 = hTree2(lf, 15), dlt = _a3.t, mlb = _a3.l;
  var _b3 = hTree2(df, 15), ddt = _b3.t, mdb = _b3.l;
  var _c = lc2(dlt), lclt = _c.c, nlc = _c.n;
  var _d = lc2(ddt), lcdt = _d.c, ndc = _d.n;
  var lcfreq = new u162(19);
  for (var i3 = 0; i3 < lclt.length; ++i3) ++lcfreq[lclt[i3] & 31];
  for (var i3 = 0; i3 < lcdt.length; ++i3) ++lcfreq[lcdt[i3] & 31];
  var _e = hTree2(lcfreq, 7), lct = _e.t, mlcb = _e.l;
  var nlcc = 19;
  for (; nlcc > 4 && !lct[clim2[nlcc - 1]]; --nlcc) ;
  var flen = bl + 5 << 3;
  var ftlen = clen2(lf, flt2) + clen2(df, fdt2) + eb;
  var dtlen = clen2(lf, dlt) + clen2(df, ddt) + eb + 14 + 3 * nlcc + clen2(lcfreq, lct) + 2 * lcfreq[16] + 3 * lcfreq[17] + 7 * lcfreq[18];
  if (bs >= 0 && flen <= ftlen && flen <= dtlen) return wfblk2(out, p, dat.subarray(bs, bs + bl));
  var lm, ll, dm, dl;
  wbits2(out, p, 1 + (dtlen < ftlen)), p += 2;
  if (dtlen < ftlen) {
    lm = hMap2(dlt, mlb, 0), ll = dlt, dm = hMap2(ddt, mdb, 0), dl = ddt;
    var llm = hMap2(lct, mlcb, 0);
    wbits2(out, p, nlc - 257);
    wbits2(out, p + 5, ndc - 1);
    wbits2(out, p + 10, nlcc - 4);
    p += 14;
    for (var i3 = 0; i3 < nlcc; ++i3) wbits2(out, p + 3 * i3, lct[clim2[i3]]);
    p += 3 * nlcc;
    var lcts = [lclt, lcdt];
    for (var it = 0; it < 2; ++it) {
      var clct = lcts[it];
      for (var i3 = 0; i3 < clct.length; ++i3) {
        var len = clct[i3] & 31;
        wbits2(out, p, llm[len]), p += lct[len];
        if (len > 15) wbits2(out, p, clct[i3] >> 5 & 127), p += clct[i3] >> 12;
      }
    }
  } else lm = flm2, ll = flt2, dm = fdm2, dl = fdt2;
  for (var i3 = 0; i3 < li; ++i3) {
    var sym = syms[i3];
    if (sym > 255) {
      var len = sym >> 18 & 31;
      wbits162(out, p, lm[len + 257]), p += ll[len + 257];
      if (len > 7) wbits2(out, p, sym >> 23 & 31), p += fleb2[len];
      var dst = sym & 31;
      wbits162(out, p, dm[dst]), p += dl[dst];
      if (dst > 3) wbits162(out, p, sym >> 5 & 8191), p += fdeb2[dst];
    } else wbits162(out, p, lm[sym]), p += ll[sym];
  }
  wbits162(out, p, lm[256]);
  return p + ll[256];
};
var deo2 = /* @__PURE__ */ new i322([
  65540,
  131080,
  131088,
  131104,
  262176,
  1048704,
  1048832,
  2114560,
  2117632
]);
var et2 = /* @__PURE__ */ new u82(0);
var dflt2 = function(dat, lvl, plvl, pre, post, st) {
  var s = st.z || dat.length;
  var o = new u82(pre + s + 5 * (1 + Math.ceil(s / 7e3)) + post);
  var w = o.subarray(pre, o.length - post);
  var lst = st.l;
  var pos = (st.r || 0) & 7;
  if (lvl) {
    if (pos) w[0] = st.r >> 3;
    var opt = deo2[lvl - 1];
    var n = opt >> 13, c = opt & 8191;
    var msk_1 = (1 << plvl) - 1;
    var prev = st.p || new u162(32768), head = st.h || new u162(msk_1 + 1);
    var bs1_1 = Math.ceil(plvl / 3), bs2_1 = 2 * bs1_1;
    var hsh = function(i4) {
      return (dat[i4] ^ dat[i4 + 1] << bs1_1 ^ dat[i4 + 2] << bs2_1) & msk_1;
    };
    var syms = new i322(25e3);
    var lf = new u162(288), df = new u162(32);
    var lc_1 = 0, eb = 0, i3 = st.i || 0, li = 0, wi = st.w || 0, bs = 0;
    for (; i3 + 2 < s; ++i3) {
      var hv = hsh(i3);
      var imod = i3 & 32767, pimod = head[hv];
      prev[imod] = pimod;
      head[hv] = imod;
      if (wi <= i3) {
        var rem = s - i3;
        if ((lc_1 > 7e3 || li > 24576) && (rem > 423 || !lst)) {
          pos = wblk2(dat, w, 0, syms, lf, df, eb, li, bs, i3 - bs, pos);
          li = lc_1 = eb = 0, bs = i3;
          for (var j = 0; j < 286; ++j) lf[j] = 0;
          for (var j = 0; j < 30; ++j) df[j] = 0;
        }
        var l = 2, d = 0, ch_1 = c, dif = imod - pimod & 32767;
        if (rem > 2 && hv == hsh(i3 - dif)) {
          var maxn = Math.min(n, rem) - 1;
          var maxd = Math.min(32767, i3);
          var ml = Math.min(258, rem);
          while (dif <= maxd && --ch_1 && imod != pimod) {
            if (dat[i3 + l] == dat[i3 + l - dif]) {
              var nl = 0;
              for (; nl < ml && dat[i3 + nl] == dat[i3 + nl - dif]; ++nl) ;
              if (nl > l) {
                l = nl, d = dif;
                if (nl > maxn) break;
                var mmd = Math.min(dif, nl - 2);
                var md = 0;
                for (var j = 0; j < mmd; ++j) {
                  var ti = i3 - dif + j & 32767;
                  var cd = ti - prev[ti] & 32767;
                  if (cd > md) md = cd, pimod = ti;
                }
              }
            }
            imod = pimod, pimod = prev[imod];
            dif += imod - pimod & 32767;
          }
        }
        if (d) {
          syms[li++] = 268435456 | revfl2[l] << 18 | revfd2[d];
          var lin = revfl2[l] & 31, din = revfd2[d] & 31;
          eb += fleb2[lin] + fdeb2[din];
          ++lf[257 + lin];
          ++df[din];
          wi = i3 + l;
          ++lc_1;
        } else {
          syms[li++] = dat[i3];
          ++lf[dat[i3]];
        }
      }
    }
    for (i3 = Math.max(i3, wi); i3 < s; ++i3) {
      syms[li++] = dat[i3];
      ++lf[dat[i3]];
    }
    pos = wblk2(dat, w, lst, syms, lf, df, eb, li, bs, i3 - bs, pos);
    if (!lst) {
      st.r = pos & 7 | w[pos / 8 | 0] << 3;
      pos -= 7;
      st.h = head, st.p = prev, st.i = i3, st.w = wi;
    }
  } else {
    for (var i3 = st.w || 0; i3 < s + lst; i3 += 65535) {
      var e = i3 + 65535;
      if (e >= s) {
        w[pos / 8 | 0] = lst;
        e = s;
      }
      pos = wfblk2(w, pos + 1, dat.subarray(i3, e));
    }
    st.i = s;
  }
  return slc2(o, 0, pre + shft2(pos) + post);
};
var crct2 = /* @__PURE__ */ (function() {
  var t = /* @__PURE__ */ new Int32Array(256);
  for (var i3 = 0; i3 < 256; ++i3) {
    var c = i3, k = 9;
    while (--k) c = (c & 1 && -306674912) ^ c >>> 1;
    t[i3] = c;
  }
  return t;
})();
var crc2 = function() {
  var c = -1;
  return {
    p: function(d) {
      var cr = c;
      for (var i3 = 0; i3 < d.length; ++i3) cr = crct2[cr & 255 ^ d[i3]] ^ cr >>> 8;
      c = cr;
    },
    d: function() {
      return ~c;
    }
  };
};
var dopt2 = function(dat, opt, pre, post, st) {
  if (!st) {
    st = { l: 1 };
    if (opt.dictionary) {
      var dict = opt.dictionary.subarray(-32768);
      var newDat = new u82(dict.length + dat.length);
      newDat.set(dict);
      newDat.set(dat, dict.length);
      dat = newDat;
      st.w = dict.length;
    }
  }
  return dflt2(dat, opt.level == null ? 6 : opt.level, opt.mem == null ? st.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(dat.length))) * 1.5) : 20 : 12 + opt.mem, pre, post, st);
};
var mrg2 = function(a, b) {
  var o = {};
  for (var k in a) o[k] = a[k];
  for (var k in b) o[k] = b[k];
  return o;
};
var b22 = function(d, b) {
  return d[b] | d[b + 1] << 8;
};
var b42 = function(d, b) {
  return (d[b] | d[b + 1] << 8 | d[b + 2] << 16 | d[b + 3] << 24) >>> 0;
};
var b82 = function(d, b) {
  return b42(d, b) + b42(d, b + 4) * 4294967296;
};
var wbytes2 = function(d, b, v) {
  for (; v; ++b) d[b] = v, v >>>= 8;
};
function deflateSync2(data, opts) {
  return dopt2(data, opts || {}, 0, 0);
}
function inflateSync2(data, opts) {
  return inflt2(data, { i: 2 }, opts && opts.out, opts && opts.dictionary);
}
var fltn2 = function(d, p, t, o) {
  for (var k in d) {
    var val = d[k], n = p + k, op = o;
    if (Array.isArray(val)) op = mrg2(o, val[1]), val = val[0];
    if (ArrayBuffer.isView(val)) t[n] = [val, op];
    else {
      t[n += "/"] = [new u82(0), op];
      fltn2(val, n, t, o);
    }
  }
};
var te2 = typeof TextEncoder != "undefined" && /* @__PURE__ */ new TextEncoder();
var td2 = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
try {
  td2.decode(et2, { stream: true });
} catch (e) {
}
var dutf82 = function(d) {
  for (var r = "", i3 = 0; ; ) {
    var c = d[i3++];
    var eb = (c > 127) + (c > 223) + (c > 239);
    if (i3 + eb > d.length) return {
      s: r,
      r: slc2(d, i3 - 1)
    };
    if (!eb) r += String.fromCharCode(c);
    else if (eb == 3) c = ((c & 15) << 18 | (d[i3++] & 63) << 12 | (d[i3++] & 63) << 6 | d[i3++] & 63) - 65536, r += String.fromCharCode(55296 | c >> 10, 56320 | c & 1023);
    else if (eb & 1) r += String.fromCharCode((c & 31) << 6 | d[i3++] & 63);
    else r += String.fromCharCode((c & 15) << 12 | (d[i3++] & 63) << 6 | d[i3++] & 63);
  }
};
function strToU82(str2, latin1) {
  if (latin1) {
    var ar_1 = new u82(str2.length);
    for (var i3 = 0; i3 < str2.length; ++i3) ar_1[i3] = str2.charCodeAt(i3);
    return ar_1;
  }
  if (te2) return te2.encode(str2);
  var l = str2.length;
  var ar = new u82(str2.length + (str2.length >> 1));
  var ai = 0;
  var w = function(v) {
    ar[ai++] = v;
  };
  for (var i3 = 0; i3 < l; ++i3) {
    if (ai + 5 > ar.length) {
      var n = new u82(ai + 8 + (l - i3 << 1));
      n.set(ar);
      ar = n;
    }
    var c = str2.charCodeAt(i3);
    if (c < 128 || latin1) w(c);
    else if (c < 2048) w(192 | c >> 6), w(128 | c & 63);
    else if (c > 55295 && c < 57344) c = 65536 + (c & 1047552) | str2.charCodeAt(++i3) & 1023, w(240 | c >> 18), w(128 | c >> 12 & 63), w(128 | c >> 6 & 63), w(128 | c & 63);
    else w(224 | c >> 12), w(128 | c >> 6 & 63), w(128 | c & 63);
  }
  return slc2(ar, 0, ai);
}
function strFromU82(dat, latin1) {
  if (latin1) {
    var r = "";
    for (var i3 = 0; i3 < dat.length; i3 += 16384) r += String.fromCharCode.apply(null, dat.subarray(i3, i3 + 16384));
    return r;
  } else if (td2) return td2.decode(dat);
  else {
    var _a3 = dutf82(dat), s = _a3.s, r = _a3.r;
    if (r.length) err2(8);
    return s;
  }
}
var slzh2 = function(d, b) {
  return b + 30 + b22(d, b + 26) + b22(d, b + 28);
};
var zh2 = function(d, b, z) {
  var fnl = b22(d, b + 28), efl = b22(d, b + 30), fn = strFromU82(d.subarray(b + 46, b + 46 + fnl), !(b22(d, b + 8) & 2048)), es = b + 46 + fnl;
  var _a3 = z64hs2(d, es, efl, z, b42(d, b + 20), b42(d, b + 24), b42(d, b + 42)), sc = _a3[0], su = _a3[1], off = _a3[2];
  return [
    b22(d, b + 10),
    sc,
    su,
    fn,
    es + efl + b22(d, b + 32),
    off
  ];
};
var z64hs2 = function(d, b, l, z, sc, su, off) {
  var nsc = sc == 4294967295, nsu = su == 4294967295, noff = off == 4294967295, e = b + l;
  var nf = nsc + nsu + noff;
  if (z && nf) {
    for (; b + 4 < e; b += 4 + b22(d, b + 2)) if (b22(d, b) == 1) return [
      nsc ? b82(d, b + 4 + 8 * nsu) : sc,
      nsu ? b82(d, b + 4) : su,
      noff ? b82(d, b + 4 + 8 * (nsu + nsc)) : off,
      1
    ];
    if (z < 2) err2(13);
  }
  return [
    sc,
    su,
    off,
    0
  ];
};
var exfl2 = function(ex) {
  var le = 0;
  if (ex) for (var k in ex) {
    var l = ex[k].length;
    if (l > 65535) err2(9);
    le += l + 4;
  }
  return le;
};
var wzh2 = function(d, b, f, fn, u2, c, ce, co) {
  var fl3 = fn.length, ex = f.extra, col = co && co.length;
  var exl = exfl2(ex);
  wbytes2(d, b, ce != null ? 33639248 : 67324752), b += 4;
  if (ce != null) d[b++] = 20, d[b++] = f.os;
  d[b] = 20, b += 2;
  d[b++] = f.flag << 1 | (c < 0 && 8), d[b++] = u2 && 8;
  d[b++] = f.compression & 255, d[b++] = f.compression >> 8;
  var dt = new Date(f.mtime == null ? Date.now() : f.mtime), y = dt.getFullYear() - 1980;
  if (y < 0 || y > 119) err2(10);
  wbytes2(d, b, y << 25 | dt.getMonth() + 1 << 21 | dt.getDate() << 16 | dt.getHours() << 11 | dt.getMinutes() << 5 | dt.getSeconds() >> 1), b += 4;
  if (c != -1) {
    wbytes2(d, b, f.crc);
    wbytes2(d, b + 4, c < 0 ? -c - 2 : c);
    wbytes2(d, b + 8, f.size);
  }
  wbytes2(d, b + 12, fl3);
  wbytes2(d, b + 14, exl), b += 16;
  if (ce != null) {
    wbytes2(d, b, col);
    wbytes2(d, b + 6, f.attrs);
    wbytes2(d, b + 10, ce), b += 14;
  }
  d.set(fn, b);
  b += fl3;
  if (exl) for (var k in ex) {
    var exf = ex[k], l = exf.length;
    wbytes2(d, b, +k);
    wbytes2(d, b + 2, l);
    d.set(exf, b + 4), b += 4 + l;
  }
  if (col) d.set(co, b), b += col;
  return b;
};
var wzf2 = function(o, b, c, d, e) {
  wbytes2(o, b, 101010256);
  wbytes2(o, b + 8, c);
  wbytes2(o, b + 10, c);
  wbytes2(o, b + 12, d);
  wbytes2(o, b + 16, e);
};
function zipSync2(data, opts) {
  if (!opts) opts = {};
  var r = {};
  var files = [];
  fltn2(data, "", r, opts);
  var o = 0;
  var tot = 0;
  for (var fn in r) {
    var _a3 = r[fn], file = _a3[0], p = _a3[1];
    var compression = p.level == 0 ? 0 : 8;
    var f = strToU82(fn), s = f.length;
    var com = p.comment, m = com && strToU82(com), ms = m && m.length;
    var exl = exfl2(p.extra);
    if (s > 65535) err2(11);
    var d = compression ? deflateSync2(file, p) : file, l = d.length;
    var c = crc2();
    c.p(file);
    files.push(mrg2(p, {
      size: file.length,
      crc: c.d(),
      c: d,
      f,
      m,
      u: s != fn.length || m && com.length != ms,
      o,
      compression
    }));
    o += 30 + s + exl + l;
    tot += 76 + 2 * (s + exl) + (ms || 0) + l;
  }
  var out = new u82(tot + 22), oe = o, cdl = tot - o;
  for (var i3 = 0; i3 < files.length; ++i3) {
    var f = files[i3];
    wzh2(out, f.o, f, f.f, f.u, f.c.length);
    var badd = 30 + f.f.length + exfl2(f.extra);
    out.set(f.c, f.o + badd);
    wzh2(out, o, f, f.f, f.u, f.c.length, f.o, f.m), o += 16 + badd + (f.m ? f.m.length : 0);
  }
  wzf2(out, o, files.length, cdl, oe);
  return out;
}
function unzipSync2(data, opts) {
  var files = {};
  var e = data.length - 22;
  for (; b42(data, e) != 101010256; --e) if (!e || data.length - e > 65558) err2(13);
  var c = b22(data, e + 8);
  if (!c) return {};
  var o = b42(data, e + 16);
  var z = b42(data, e - 20) == 117853008;
  if (z) {
    var ze = b42(data, e - 12);
    z = b42(data, ze) == 101075792;
    if (z) {
      c = b42(data, ze + 32);
      o = b42(data, ze + 48);
    }
  }
  var fltr = opts && opts.filter;
  for (var i3 = 0; i3 < c; ++i3) {
    var _a3 = zh2(data, o, z), c_2 = _a3[0], sc = _a3[1], su = _a3[2], fn = _a3[3], no = _a3[4], b = slzh2(data, _a3[5]);
    o = no;
    if (!fltr || fltr({
      name: fn,
      size: sc,
      originalSize: su,
      compression: c_2
    })) {
      if (!c_2) files[fn] = slc2(data, b, b + sc);
      else if (c_2 == 8) files[fn] = inflateSync2(data.subarray(b, b + sc), { out: new u82(su) });
      else err2(14, "unknown compression type " + c_2);
    }
  }
  return files;
}
var bytesOf$2 = (data) => typeof data === "string" ? encodeUtf8(data) : ArrayBuffer.isView(data) ? new Uint8Array(data.buffer, data.byteOffset, data.byteLength) : new Uint8Array(data);
var zipFiles = (files) => zipSync2(Object.fromEntries([...files].map(([path, data]) => [path, bytesOf$2(data)])));
var MAX_DEFLATE_RATIO = 1032;
var wrongSize = (path) => /* @__PURE__ */ new Error(`Corrupted zip: ${path} isn't the size the zip file gives it`);
var unzipFiles = (data, include = () => true) => {
  const sizes = /* @__PURE__ */ new Map();
  let compressed = 0;
  const files = unzipSync2(data, { filter: ({ name, size, originalSize }) => {
    if (name.endsWith("/") || !include(name)) return false;
    compressed += size;
    if (compressed > data.length || originalSize > size * MAX_DEFLATE_RATIO) throw wrongSize(name);
    sizes.set(name, originalSize);
    return true;
  } });
  const wrong = Object.entries(files).find(([path, file]) => file.length !== sizes.get(path));
  if (wrong !== void 0) throw wrongSize(wrong[0]);
  return new Map(Object.entries(files));
};
var binaryStringOf = (data) => {
  let text = "";
  for (let start = 0; start < data.length; start += 32768) text += String.fromCharCode(...data.subarray(start, start + 32768));
  return text;
};
var unsupported = (type) => /* @__PURE__ */ new Error(`${type} is not supported by this platform`);
var OUTPUTS = {
  uint8array: (data) => data,
  arraybuffer: (data) => data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength),
  array: (data) => Array.from(data),
  string: binaryStringOf,
  binarystring: binaryStringOf,
  base64: (data) => btoa(binaryStringOf(data)),
  blob: (data, mimeType) => {
    if (typeof Blob === "undefined") throw unsupported("blob");
    return new Blob([data], { type: mimeType });
  },
  nodebuffer: (data) => {
    if (typeof Buffer === "undefined") throw unsupported("nodebuffer");
    return Buffer.from(data.buffer, data.byteOffset, data.byteLength);
  },
  text: () => {
    throw unsupported("text");
  }
};
var zipOutput = (data, type, mimeType) => {
  const output = Object.prototype.hasOwnProperty.call(OUTPUTS, type.toLowerCase()) ? OUTPUTS[type.toLowerCase()] : void 0;
  if (output === void 0) throw unsupported(type);
  return output(data, mimeType);
};
var COLOR_NAMES = /* @__PURE__ */ new Map([
  ["dk1", "dark1"],
  ["lt1", "light1"],
  ["dk2", "dark2"],
  ["lt2", "light2"],
  ["accent1", "accent1"],
  ["accent2", "accent2"],
  ["accent3", "accent3"],
  ["accent4", "accent4"],
  ["accent5", "accent5"],
  ["accent6", "accent6"],
  ["hlink", "hyperlink"],
  ["folHlink", "followedHyperlink"]
]);
var DEFAULT_SYSTEM_COLORS = /* @__PURE__ */ new Map([["dark1", "windowText"], ["light1", "window"]]);
var THEME_TYPES = /* @__PURE__ */ new Set(["http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme", "http://purl.oclc.org/ooxml/officeDocument/relationships/theme"]);
var localName$1 = (element) => {
  var _element$name$slice, _element$name;
  return (_element$name$slice = element === null || element === void 0 || (_element$name = element.name) === null || _element$name === void 0 ? void 0 : _element$name.slice(element.name.indexOf(":") + 1)) !== null && _element$name$slice !== void 0 ? _element$name$slice : "";
};
var childElements = (element) => {
  var _element$elements$fil, _element$elements;
  return (_element$elements$fil = element === null || element === void 0 || (_element$elements = element.elements) === null || _element$elements === void 0 ? void 0 : _element$elements.filter((item) => item.type === "element")) !== null && _element$elements$fil !== void 0 ? _element$elements$fil : [];
};
var child = (element, name) => childElements(element).find((item) => localName$1(item) === name);
var attribute = (element, name) => {
  var _element$attributes;
  const value = element === null || element === void 0 || (_element$attributes = element.attributes) === null || _element$attributes === void 0 ? void 0 : _element$attributes[name];
  return value === void 0 ? void 0 : String(value);
};
var decode$1 = (bytes) => new TextDecoder(bytes[0] === 255 && bytes[1] === 254 ? "utf-16le" : bytes[0] === 254 && bytes[1] === 255 ? "utf-16be" : "utf-8").decode(bytes);
var relatedPart = (files, from, types) => {
  const relationships = files.get(relationshipsPathOf(from));
  const target = attribute(relationships && childElements(child(parseXml(decode$1(relationships)), "Relationships")).find((item) => {
    var _attribute;
    return types.has((_attribute = attribute(item, "Type")) !== null && _attribute !== void 0 ? _attribute : "");
  }), "Target");
  return target === void 0 ? void 0 : resolveTarget(from, target);
};
var themePathOf = (files, part) => relatedPart(files, part, THEME_TYPES);
var colorValue = (name, color, withSystemColors) => {
  const [value] = childElements(color);
  const hex = localName$1(value) === "srgbClr" ? attribute(value, "val") : localName$1(value) === "sysClr" && (withSystemColors || attribute(value, "val") !== DEFAULT_SYSTEM_COLORS.get(name)) ? attribute(value, "lastClr") : void 0;
  return hex !== void 0 && /^[0-9A-Fa-f]{6}$/.test(hex) ? hex.toUpperCase() : void 0;
};
var readColors = (scheme, withSystemColors = false) => Object.fromEntries(childElements(scheme).flatMap((color) => {
  const name = COLOR_NAMES.get(localName$1(color));
  const value = name && colorValue(name, color, withSystemColors);
  return name && value ? [[name, value]] : [];
}));
var readThemeColorValues = (xml) => {
  const [root] = childElements(parseXml(xml));
  const scheme = localName$1(root) === "theme" ? child(child(root, "themeElements"), "clrScheme") : void 0;
  return scheme ? readColors(scheme, true) : {};
};
var COMPOUND_FILE_SIGNATURE = [
  208,
  207,
  17,
  224,
  161,
  177,
  26,
  225
];
var File = class {
  constructor(options) {
    var _options$creator, _options$revision, _options$lastModified, _options$comments, _options$customProper, _this$macros, _options$features, _options$features2, _options$fonts, _options$theme, _options$hyphenation, _options$hyphenation2, _options$hyphenation3, _options$hyphenation4, _options$fonts2;
    _defineProperty(this, "currentRelationshipId", 1);
    _defineProperty(this, "documentWrapper", void 0);
    _defineProperty(this, "headers", []);
    _defineProperty(this, "footers", []);
    _defineProperty(this, "coreProperties", void 0);
    _defineProperty(this, "numbering", void 0);
    _defineProperty(this, "media", void 0);
    _defineProperty(this, "fileRelationships", void 0);
    _defineProperty(this, "footnotesWrapper", void 0);
    _defineProperty(this, "endnotesWrapper", void 0);
    _defineProperty(this, "settings", void 0);
    _defineProperty(this, "contentTypes", void 0);
    _defineProperty(this, "customProperties", void 0);
    _defineProperty(this, "appProperties", void 0);
    _defineProperty(this, "styles", void 0);
    _defineProperty(this, "comments", void 0);
    _defineProperty(
      this,
      /** Extended comment data for reply threading and resolved state (word/commentsExtended.xml). */
      "commentsExtended",
      void 0
    );
    _defineProperty(
      this,
      /** Durable comment id mapping (word/commentsIds.xml). */
      "commentsIds",
      void 0
    );
    _defineProperty(this, "fontWrapper", void 0);
    _defineProperty(this, "theme", void 0);
    _defineProperty(this, "packageParts", void 0);
    _defineProperty(this, "macros", void 0);
    _defineProperty(this, "bibliography", void 0);
    if (options.macros !== void 0) {
      const { project, events = [] } = options.macros;
      const bytes = project instanceof Uint8Array ? project : new Uint8Array(project);
      if (!COMPOUND_FILE_SIGNATURE.every((byte, index) => bytes[index] === byte)) throw new Error("macros.project isn't a VBA project. Use createMacros from docx/macros, or the word/vbaProject.bin in a .docm rather than the .docm itself");
      const relationships = new Relationships();
      if (events.length > 0) relationships.addRelationship(1, "http://schemas.microsoft.com/office/2006/relationships/wordVbaData", "vbaData.xml");
      this.macros = {
        project: bytes,
        events: events.length > 0 ? createMacroEvents(events) : void 0,
        relationships
      };
    }
    this.coreProperties = new CoreProperties(_objectSpread2(_objectSpread2({}, options), {}, {
      creator: (_options$creator = options.creator) !== null && _options$creator !== void 0 ? _options$creator : "Un-named",
      revision: (_options$revision = options.revision) !== null && _options$revision !== void 0 ? _options$revision : 1,
      lastModifiedBy: (_options$lastModified = options.lastModifiedBy) !== null && _options$lastModified !== void 0 ? _options$lastModified : "Un-named"
    }));
    this.numbering = new Numbering(options.numbering ? options.numbering : { config: [] }, options.externalNumbering);
    this.comments = new Comments((_options$comments = options.comments) !== null && _options$comments !== void 0 ? _options$comments : { children: [] });
    if (this.comments.ThreadData) this.commentsExtended = new CommentsExtended(this.comments.ThreadData);
    if (this.comments.CommentIdsData) this.commentsIds = new CommentsIds(this.comments.CommentIdsData);
    this.fileRelationships = new Relationships();
    this.customProperties = new CustomProperties((_options$customProper = options.customProperties) !== null && _options$customProper !== void 0 ? _options$customProper : []);
    this.appProperties = new AppProperties();
    this.footnotesWrapper = new FootnotesWrapper();
    this.endnotesWrapper = new EndnotesWrapper();
    this.contentTypes = new ContentTypes({ macros: this.macros !== void 0 });
    if (((_this$macros = this.macros) === null || _this$macros === void 0 ? void 0 : _this$macros.events) !== void 0) this.contentTypes.addOverride("application/vnd.ms-word.vbaData+xml", "/word/vbaData.xml");
    if (options.bibliography !== void 0) {
      const relationships = new Relationships();
      relationships.addRelationship(1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/customXmlProps", "itemProps1.xml");
      this.bibliography = {
        sources: options.bibliography.sources,
        properties: createSourcesProperties(`{${uniqueUuid().toUpperCase()}}`),
        relationships
      };
      this.contentTypes.addOverride("application/vnd.openxmlformats-officedocument.customXmlProperties+xml", "/customXml/itemProps1.xml");
    }
    this.packageParts = new PackageParts(this.contentTypes);
    this.documentWrapper = new DocumentWrapper({
      background: options.background,
      pageNumbers: options.pageNumbers
    });
    this.settings = new Settings({
      compatibilityModeVersion: options.compatabilityModeVersion,
      compatibility: options.compatibility,
      evenAndOddHeaders: options.evenAndOddHeaderAndFooters ? true : false,
      trackRevisions: (_options$features = options.features) === null || _options$features === void 0 ? void 0 : _options$features.trackRevisions,
      updateFields: (_options$features2 = options.features) === null || _options$features2 === void 0 ? void 0 : _options$features2.updateFields,
      embedFonts: ((_options$fonts = options.fonts) === null || _options$fonts === void 0 ? void 0 : _options$fonts.length) ? true : void 0,
      defaultTabStop: options.defaultTabStop,
      protection: options.protection,
      multiplePages: options.multiplePages,
      themeFontLanguage: (_options$theme = options.theme) === null || _options$theme === void 0 ? void 0 : _options$theme.fontLanguage,
      hyphenation: {
        autoHyphenation: (_options$hyphenation = options.hyphenation) === null || _options$hyphenation === void 0 ? void 0 : _options$hyphenation.autoHyphenation,
        hyphenationZone: (_options$hyphenation2 = options.hyphenation) === null || _options$hyphenation2 === void 0 ? void 0 : _options$hyphenation2.hyphenationZone,
        consecutiveHyphenLimit: (_options$hyphenation3 = options.hyphenation) === null || _options$hyphenation3 === void 0 ? void 0 : _options$hyphenation3.consecutiveHyphenLimit,
        doNotHyphenateCaps: (_options$hyphenation4 = options.hyphenation) === null || _options$hyphenation4 === void 0 ? void 0 : _options$hyphenation4.doNotHyphenateCaps
      }
    });
    this.media = new Media((extension) => this.packageParts.takePath("media", "image", extension));
    if (options.externalStyles !== void 0) {
      var _options$styles$defau, _options$styles, _options$styles2, _options$styles3, _options$styles4;
      const given = (_options$styles$defau = (_options$styles = options.styles) === null || _options$styles === void 0 ? void 0 : _options$styles.default) !== null && _options$styles$defau !== void 0 ? _options$styles$defau : {};
      const defaultStyles = Object.entries(createDefaultStyles(given));
      const isGiven = ([key]) => given[key] !== void 0;
      const externalStyles = new ExternalStylesFactory().newInstance(options.externalStyles);
      this.styles = new Styles(_objectSpread2(_objectSpread2({}, externalStyles), {}, {
        paragraphStyles: (_options$styles2 = options.styles) === null || _options$styles2 === void 0 ? void 0 : _options$styles2.paragraphStyles,
        characterStyles: (_options$styles3 = options.styles) === null || _options$styles3 === void 0 ? void 0 : _options$styles3.characterStyles,
        tableStyles: (_options$styles4 = options.styles) === null || _options$styles4 === void 0 ? void 0 : _options$styles4.tableStyles,
        importedStyles: [
          ...defaultStyles.filter((entry) => !isGiven(entry)).map(([, style]) => style),
          ...externalStyles.importedStyles,
          ...defaultStyles.filter(isGiven).map(([, style]) => style)
        ]
      }));
    } else if (options.styles) {
      const defaultStyles = new DefaultStylesFactory().newInstance(options.styles.default);
      this.styles = new Styles(_objectSpread2(_objectSpread2({}, defaultStyles), options.styles));
    } else {
      const stylesFactory = new DefaultStylesFactory();
      this.styles = new Styles(stylesFactory.newInstance());
    }
    this.addDefaultRelationships();
    for (const section of options.sections) this.addSection(section);
    if (options.footnotes) for (const key in options.footnotes) this.footnotesWrapper.View.createFootNote(parseFloat(key), options.footnotes[key].children);
    if (options.endnotes) for (const key in options.endnotes) this.endnotesWrapper.View.createEndnote(parseFloat(key), options.endnotes[key].children);
    this.fontWrapper = new FontWrapper((_options$fonts2 = options.fonts) !== null && _options$fonts2 !== void 0 ? _options$fonts2 : []);
    this.theme = new Theme(options.theme);
    this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme", "theme/theme1.xml");
    if (this.macros !== void 0) this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.microsoft.com/office/2006/relationships/vbaProject", "vbaProject.bin");
    if (this.bibliography !== void 0) this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/customXml", "../customXml/item1.xml");
  }
  addSection({ headers = {}, footers = {}, children, properties }) {
    this.documentWrapper.View.Body.addSection(_objectSpread2(_objectSpread2({}, properties), {}, {
      headerWrapperGroup: {
        default: headers.default ? this.createHeader(headers.default) : void 0,
        first: headers.first ? this.createHeader(headers.first) : void 0,
        even: headers.even ? this.createHeader(headers.even) : void 0
      },
      footerWrapperGroup: {
        default: footers.default ? this.createFooter(footers.default) : void 0,
        first: footers.first ? this.createFooter(footers.first) : void 0,
        even: footers.even ? this.createFooter(footers.even) : void 0
      }
    }));
    for (const child2 of children) this.documentWrapper.View.add(child2);
  }
  createHeader(header) {
    const wrapper = new HeaderWrapper(this.media, this.currentRelationshipId++);
    for (const child2 of header.options.children) wrapper.add(child2);
    this.addHeaderToDocument(wrapper);
    return wrapper;
  }
  createFooter(footer) {
    const wrapper = new FooterWrapper(this.media, this.currentRelationshipId++);
    for (const child2 of footer.options.children) wrapper.add(child2);
    this.addFooterToDocument(wrapper);
    return wrapper;
  }
  addHeaderToDocument(header, type = HeaderFooterReferenceType.DEFAULT) {
    this.headers.push({
      header,
      type
    });
    this.documentWrapper.Relationships.addRelationship(header.View.ReferenceId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/header", `header${this.headers.length}.xml`);
    this.contentTypes.addHeader(this.headers.length);
  }
  addFooterToDocument(footer, type = HeaderFooterReferenceType.DEFAULT) {
    this.footers.push({
      footer,
      type
    });
    this.documentWrapper.Relationships.addRelationship(footer.View.ReferenceId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer", `footer${this.footers.length}.xml`);
    this.contentTypes.addFooter(this.footers.length);
  }
  addDefaultRelationships() {
    this.fileRelationships.addRelationship(1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument", "word/document.xml");
    this.fileRelationships.addRelationship(2, "http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties", "docProps/core.xml");
    this.fileRelationships.addRelationship(3, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties", "docProps/app.xml");
    this.fileRelationships.addRelationship(4, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/custom-properties", "docProps/custom.xml");
    this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles", "styles.xml");
    this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering", "numbering.xml");
    this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/footnotes", "footnotes.xml");
    this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/endnotes", "endnotes.xml");
    this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings", "settings.xml");
    if (!this.comments.IsEmpty) {
      this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/comments", "comments.xml");
      this.contentTypes.addComments();
    }
    if (this.commentsExtended) {
      this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.microsoft.com/office/2011/relationships/commentsExtended", "commentsExtended.xml");
      this.contentTypes.addCommentsExtended();
    }
    if (this.commentsIds) {
      this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.microsoft.com/office/2016/09/relationships/commentsIds", "commentsIds.xml");
      this.contentTypes.addCommentsIds();
    }
  }
  get Document() {
    return this.documentWrapper;
  }
  get Styles() {
    return this.styles;
  }
  get CoreProperties() {
    return this.coreProperties;
  }
  get Numbering() {
    return this.numbering;
  }
  get Media() {
    return this.media;
  }
  get FileRelationships() {
    return this.fileRelationships;
  }
  get Headers() {
    return this.headers.map((item) => item.header);
  }
  get Footers() {
    return this.footers.map((item) => item.footer);
  }
  get ContentTypes() {
    return this.contentTypes;
  }
  get CustomProperties() {
    return this.customProperties;
  }
  get AppProperties() {
    return this.appProperties;
  }
  get FootNotes() {
    return this.footnotesWrapper;
  }
  get Endnotes() {
    return this.endnotesWrapper;
  }
  get Settings() {
    return this.settings;
  }
  get Comments() {
    return this.comments;
  }
  /** Extended comments part for reply threading. Undefined when no comment threads exist. */
  get CommentsExtended() {
    return this.commentsExtended;
  }
  /** Durable comment id part. Undefined when no comment carries a durableId. */
  get CommentsIds() {
    return this.commentsIds;
  }
  get FontTable() {
    return this.fontWrapper;
  }
  /** The document's theme (word/theme/theme1.xml). */
  get Theme() {
    return this.theme;
  }
  /** The parts that drawings, such as charts, add to the package when it is written. */
  get PackageParts() {
    return this.packageParts;
  }
  /**
  * The document's macros, when it has any: its VBA project (word/vbaProject.bin), the events of the document it
  * handles (word/vbaData.xml), and the project's relationships, to the events.
  */
  get Macros() {
    return this.macros;
  }
  /**
  * The document's sources, when it has a bibliography: the part they're in (customXml/item1.xml), its properties
  * (customXml/itemProps1.xml), and its relationships, to its properties.
  */
  get Bibliography() {
    return this.bibliography;
  }
};
var obfuscatedStartOffset = 0;
var obfuscatedEndOffset = 32;
var guidSize = 32;
var obfuscate = (buf, fontKey) => {
  const guid = fontKey.replace(/-/g, "");
  if (guid.length !== guidSize) throw new Error(`Error: Cannot extract GUID from font filename: ${fontKey}`);
  const hexNumbers = guid.replace(/(..)/g, "$1 ").trim().split(" ").map((hexString) => parseInt(hexString, 16));
  hexNumbers.reverse();
  const obfuscatedBytes = buf.slice(obfuscatedStartOffset, obfuscatedEndOffset).map((byte, i3) => byte ^ hexNumbers[i3 % hexNumbers.length]);
  const out = new Uint8Array(obfuscatedStartOffset + obfuscatedBytes.length + Math.max(0, buf.length - obfuscatedEndOffset));
  out.set(buf.slice(0, obfuscatedStartOffset));
  out.set(obfuscatedBytes, obfuscatedStartOffset);
  out.set(buf.slice(obfuscatedEndOffset), obfuscatedStartOffset + obfuscatedBytes.length);
  return out;
};
var Formatter = class {
  /**
  * Formats an XML component into a serializable object.
  *
  * @param input - The XML component to format
  * @param context - The context containing file state and relationships
  * @returns A serializable XML object structure
  * @throws Error if the component cannot be formatted correctly
  */
  format(input, context = { stack: [] }) {
    const output = input.prepForXml(context);
    if (output) return output;
    else throw Error("XMLComponent did not format correctly");
  }
};
var TAG$2 = /<(w:bookmarkStart|w:bookmarkEnd)(?=[\s/>])[^>]*>/g;
var ID$2 = /(\sw:id=")(-?\d+)(")/;
var createBookmarkNumbering = () => {
  let lastId = 0;
  const open = /* @__PURE__ */ new Map();
  return (xml) => xml.replace(TAG$2, (tag, name) => {
    var _open$get;
    const match = ID$2.exec(tag);
    if (!match) return tag;
    const id = Number(match[2]);
    const started = (_open$get = open.get(id)) !== null && _open$get !== void 0 ? _open$get : [];
    if (name === "w:bookmarkEnd" && started.length > 0) {
      open.set(id, started.slice(0, -1));
      return tag.replace(ID$2, `$1${started[started.length - 1]}$3`);
    }
    lastId++;
    if (name === "w:bookmarkStart") open.set(id, [...started, lastId]);
    return tag.replace(ID$2, `$1${lastId}$3`);
  });
};
var TAG$1 = /<(\/?)(wp:inline|wp:anchor|wp:docPr|wps:cNvPr|wpg:cNvPr|pic:cNvPr|a:stCxn|a:endCxn)(?=[\s/>])[^>]*>/g;
var ID$1 = /(\s)id="(\d+)"/;
var createDrawingNumbering = () => {
  let lastId = 0;
  return (xml) => {
    const newIds = /* @__PURE__ */ new Map();
    const drawings = [];
    const ends = [];
    for (const { 0: tag, 1: closing, 2: name, index: offset } of xml.matchAll(TAG$1)) {
      var _ID$exec;
      if (name === "wp:inline" || name === "wp:anchor") {
        if (closing) drawings.pop();
        else drawings.push(/* @__PURE__ */ new Map());
        continue;
      }
      const shapes = drawings[drawings.length - 1];
      const id = Number((_ID$exec = ID$1.exec(tag)) === null || _ID$exec === void 0 ? void 0 : _ID$exec[2]);
      if (closing || !shapes || !Number.isInteger(id) || name === "pic:cNvPr" && id === 0) continue;
      if (name === "a:stCxn" || name === "a:endCxn") {
        ends.push({
          offset,
          shapes,
          id
        });
        continue;
      }
      lastId++;
      newIds.set(offset, lastId);
      if (name !== "wp:docPr" && !shapes.has(id)) shapes.set(id, lastId);
    }
    for (const { offset, shapes, id } of ends) {
      const shape = shapes.get(id);
      if (shape !== void 0) newIds.set(offset, shape);
    }
    return newIds.size === 0 ? xml : xml.replace(TAG$1, (tag, _closing, _name, offset) => {
      const id = newIds.get(offset);
      return id === void 0 ? tag : tag.replace(ID$1, `$1id="${id}"`);
    });
  };
};
var TAG = /<w:fitText(?=[\s/>])[^>]*>/g;
var ID = /(\sw:id=")(-\d+)(")/;
var createFitTextNumbering = () => {
  const newIds = /* @__PURE__ */ new Map();
  return (xml) => xml.replace(TAG, (tag) => tag.replace(ID, (_match, before, id, after) => {
    var _newIds$get;
    const newId = (_newIds$get = newIds.get(Number(id))) !== null && _newIds$get !== void 0 ? _newIds$get : -(newIds.size + 1);
    newIds.set(Number(id), newId);
    return `${before}${newId}${after}`;
  }));
};
var PLACEHOLDER = /\{([^{}]+)\}/g;
var replacePlaceholders = (xmlData, values) => values.size === 0 ? xmlData : xmlData.replace(PLACEHOLDER, (placeholder, key) => {
  var _values$get;
  return (_values$get = values.get(key)) !== null && _values$get !== void 0 ? _values$get : placeholder;
});
var findPlaceholders = (xmlData) => new Set(Array.from(xmlData.matchAll(PLACEHOLDER), ([, key]) => key));
var ImageReplacer = class {
  /**
  * Replaces image placeholder tokens with relationship IDs.
  *
  * @param xmlData - The XML string containing image placeholders
  * @param images - The images the XML refers to, in the order their relationships are numbered
  * @param offset - Starting offset for relationship IDs
  * @returns XML string with placeholders replaced by relationship IDs
  */
  replace(xmlData, images, offset) {
    return replacePlaceholders(xmlData, new Map(images.map((image, i3) => [image.key, (offset + i3).toString()])));
  }
  /**
  * Finds the images referenced in the XML content.
  *
  * @param xmlData - The XML string to search for image references
  * @param media - The media collection to search within
  * @returns The images found in the XML, in the order they were added to the media
  */
  getMediaData(xmlData, media) {
    const placeholders = findPlaceholders(xmlData);
    return media.Entries.filter(([key]) => placeholders.has(key)).map(([key, { fileName }]) => ({
      key,
      fileName
    }));
  }
};
var LIST_ID = /(<w:numId w:val=")\{([^"]*)\}"/g;
var NumberingReplacer = class {
  /**
  * Replaces numbering placeholder tokens with actual numbering IDs.
  *
  * Placeholder format: {reference-instance} where reference identifies the
  * numbering definition and instance is the specific usage.
  *
  * @param xmlData - The XML string containing numbering placeholders
  * @param concreteNumberings - Array of concrete numbering instances to replace
  * @returns XML string with placeholders replaced by numbering IDs
  * @throws If a placeholder's list isn't in the numbering, as Word can't open a document with an id it can't read
  */
  replace(xmlData, concreteNumberings) {
    const numIds = new Map(concreteNumberings.map(({ reference, instance, restartedListId, numId }) => [escapeAttribute(listKey(reference, instance, restartedListId)), numId]));
    return xmlData.replace(LIST_ID, (_, start, escapedKey) => {
      const numId = numIds.get(escapedKey);
      if (numId === void 0) {
        const reference = decodeEntities(escapedKey).replace(/-(restart )?\d+$/, "");
        throw new Error(`A paragraph or style uses the numbering "${reference}", which isn't in the numbering option. Add it there with its levels`);
      }
      return `${start}${numId}"`;
    });
  }
};
var formatter$4 = new Formatter();
var xmlifyPart = (file, content, prettify, relationships, standalone = true) => stringifyXmlable(formatter$4.format(content, {
  viewWrapper: {
    View: content,
    Relationships: relationships
  },
  file,
  stack: []
}), {
  indent: prettify,
  declaration: standalone ? {
    standalone: "yes",
    encoding: "UTF-8"
  } : { encoding: "UTF-8" }
});
var xmlifyPackagePart = (file, part, path, prettify) => {
  const { content } = part.options;
  if (content instanceof Uint8Array) return [{
    data: content,
    path: `word/${path}`
  }];
  if ("files" in content) return [{
    data: zipFiles(content.files.map(({ path: filePath, content: fileContent }) => [filePath, fileContent instanceof Uint8Array ? fileContent : xmlifyPart(file, fileContent, prettify, new Relationships())])),
    path: `word/${path}`
  }];
  const relationships = file.PackageParts.createRelationships(path);
  const data = xmlifyPart(file, content, prettify, relationships);
  const folder = path.slice(0, path.lastIndexOf("/"));
  const name = path.slice(path.lastIndexOf("/") + 1);
  return [{
    data,
    path: `word/${path}`
  }, ...relationships.RelationshipCount > 0 ? [{
    data: xmlifyPart(file, relationships, prettify, relationships, false),
    path: `word/${folder}/_rels/${name}.rels`
  }] : []];
};
var xmlifyPackageParts = (file, prettify, from = 0) => {
  const parts = file.PackageParts.Array.slice(from);
  if (parts.length === 0) return [];
  return [...parts.flatMap(({ part, path }) => xmlifyPackagePart(file, part, path, prettify)), ...xmlifyPackageParts(file, prettify, from + parts.length)];
};
var _excluded$1 = ["PackageParts"];
var Compiler = class {
  /**
  * Creates a new Compiler instance.
  *
  * Initializes the formatter and replacer utilities used during compilation.
  */
  constructor() {
    _defineProperty(this, "formatter", void 0);
    _defineProperty(this, "imageReplacer", void 0);
    _defineProperty(this, "numberingReplacer", void 0);
    this.formatter = new Formatter();
    this.imageReplacer = new ImageReplacer();
    this.numberingReplacer = new NumberingReplacer();
  }
  /**
  * Compiles a File object into the files of the complete OOXML package, which the Packer zips.
  *
  * This method orchestrates the entire compilation process:
  * - Converts all document components to XML
  * - Manages image and numbering placeholder replacements
  * - Creates relationship files
  * - Packages fonts and media files
  *
  * @param file - The document to compile
  * @param prettifyXml - Optional XML formatting style
  * @param overrides - Optional custom XML file overrides
  * @returns The package's files by their paths, in the order they are zipped
  */
  compile(file, prettifyXml, overrides = []) {
    const _this$xmlifyFile = this.xmlifyFile(file, prettifyXml), { PackageParts: packageParts } = _this$xmlifyFile, xmlifiedFileMapping = _objectWithoutProperties(_this$xmlifyFile, _excluded$1);
    const xmlifiedFiles = Object.values(xmlifiedFileMapping).flatMap((obj) => Array.isArray(obj) ? obj : [obj]);
    return new Map([
      ...xmlifiedFiles.map(({ path, data }) => [path, data]),
      ...packageParts.map(({ path, data }) => [path, data]),
      ...overrides.map(({ path, data }) => [path, data]),
      ...file.Macros === void 0 ? [] : [["word/vbaProject.bin", file.Macros.project]],
      ...file.Media.Array.map((data) => [`word/media/${data.fileName}`, data.data]),
      ...file.FontTable.files.map(({ data: buffer, fontKey }, i3) => [`word/fonts/font${i3 + 1}.odttf`, obfuscate(buffer, fontKey)])
    ]);
  }
  xmlifyFile(file, prettify) {
    var _file$Macros;
    const documentXmlData = stringifyXmlable(this.formatter.format(file.Document.View, {
      viewWrapper: file.Document,
      file,
      stack: []
    }), {
      indent: prettify,
      declaration: {
        standalone: "yes",
        encoding: "UTF-8"
      }
    });
    const commentXmlData = stringifyXmlable(this.formatter.format(file.Comments, {
      viewWrapper: {
        View: file.Comments,
        Relationships: file.Comments.Relationships
      },
      file,
      stack: []
    }), {
      indent: prettify,
      declaration: {
        standalone: "yes",
        encoding: "UTF-8"
      }
    });
    const footnoteXmlData = stringifyXmlable(this.formatter.format(file.FootNotes.View, {
      viewWrapper: file.FootNotes,
      file,
      stack: []
    }), {
      indent: prettify,
      declaration: {
        standalone: "yes",
        encoding: "UTF-8"
      }
    });
    const endnoteXmlData = stringifyXmlable(this.formatter.format(file.Endnotes.View, {
      viewWrapper: file.Endnotes,
      file,
      stack: []
    }), {
      indent: prettify,
      declaration: { encoding: "UTF-8" }
    });
    const documentRelationshipCount = file.Document.Relationships.RelationshipCount + 1;
    const commentRelationshipCount = file.Comments.Relationships.RelationshipCount + 1;
    const footnoteRelationshipCount = file.FootNotes.Relationships.RelationshipCount + 1;
    const endnoteRelationshipCount = file.Endnotes.Relationships.RelationshipCount + 1;
    const numberDrawings = createDrawingNumbering();
    const numberBookmarks = createBookmarkNumbering();
    const numberFitText = createFitTextNumbering();
    const numberIds = (xml) => numberFitText(numberBookmarks(numberDrawings(xml)));
    const documentMediaDatas = this.imageReplacer.getMediaData(documentXmlData, file.Media);
    const commentMediaDatas = this.imageReplacer.getMediaData(commentXmlData, file.Media);
    const footnoteMediaDatas = this.imageReplacer.getMediaData(footnoteXmlData, file.Media);
    const endnoteMediaDatas = this.imageReplacer.getMediaData(endnoteXmlData, file.Media);
    return _objectSpread2(_objectSpread2(_objectSpread2(_objectSpread2(_objectSpread2(_objectSpread2({
      Relationships: {
        data: (() => {
          const relationships = Relationships.copy(file.Document.Relationships);
          documentMediaDatas.forEach((mediaData, i3) => {
            relationships.addRelationship(documentRelationshipCount + i3, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${mediaData.fileName}`);
          });
          relationships.addRelationship(relationships.RelationshipCount + 1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/fontTable", "fontTable.xml");
          return stringifyXmlable(this.formatter.format(relationships, {
            viewWrapper: file.Document,
            file,
            stack: []
          }), {
            indent: prettify,
            declaration: { encoding: "UTF-8" }
          });
        })(),
        path: "word/_rels/document.xml.rels"
      },
      Document: {
        data: (() => {
          const xmlData = this.imageReplacer.replace(numberIds(documentXmlData), documentMediaDatas, documentRelationshipCount);
          return this.numberingReplacer.replace(xmlData, file.Numbering.ConcreteNumbering);
        })(),
        path: "word/document.xml"
      },
      Styles: {
        data: (() => {
          const xmlStyles = stringifyXmlable(this.formatter.format(file.Styles, {
            viewWrapper: file.Document,
            file,
            stack: []
          }), {
            indent: prettify,
            declaration: {
              standalone: "yes",
              encoding: "UTF-8"
            }
          });
          return this.numberingReplacer.replace(numberFitText(xmlStyles), file.Numbering.ConcreteNumbering);
        })(),
        path: "word/styles.xml"
      },
      Properties: {
        data: stringifyXmlable(this.formatter.format(file.CoreProperties, {
          viewWrapper: file.Document,
          file,
          stack: []
        }), {
          indent: prettify,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "docProps/core.xml"
      },
      FileRelationships: {
        data: stringifyXmlable(this.formatter.format(file.FileRelationships, {
          viewWrapper: file.Document,
          file,
          stack: []
        }), {
          indent: prettify,
          declaration: { encoding: "UTF-8" }
        }),
        path: "_rels/.rels"
      },
      HeaderRelationships: file.Headers.map((headerWrapper, index) => {
        const xmlData = stringifyXmlable(this.formatter.format(headerWrapper.View, {
          viewWrapper: headerWrapper,
          file,
          stack: []
        }), {
          indent: prettify,
          declaration: { encoding: "UTF-8" }
        });
        const mediaDatas = this.imageReplacer.getMediaData(xmlData, file.Media);
        const relationships = Relationships.copy(headerWrapper.Relationships);
        mediaDatas.forEach((mediaData, i3) => {
          relationships.addRelationship(i3, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${mediaData.fileName}`);
        });
        return {
          data: stringifyXmlable(this.formatter.format(relationships, {
            viewWrapper: headerWrapper,
            file,
            stack: []
          }), {
            indent: prettify,
            declaration: { encoding: "UTF-8" }
          }),
          path: `word/_rels/header${index + 1}.xml.rels`
        };
      }),
      FooterRelationships: file.Footers.map((footerWrapper, index) => {
        const xmlData = stringifyXmlable(this.formatter.format(footerWrapper.View, {
          viewWrapper: footerWrapper,
          file,
          stack: []
        }), {
          indent: prettify,
          declaration: { encoding: "UTF-8" }
        });
        const mediaDatas = this.imageReplacer.getMediaData(xmlData, file.Media);
        const relationships = Relationships.copy(footerWrapper.Relationships);
        mediaDatas.forEach((mediaData, i3) => {
          relationships.addRelationship(i3, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${mediaData.fileName}`);
        });
        return {
          data: stringifyXmlable(this.formatter.format(relationships, {
            viewWrapper: footerWrapper,
            file,
            stack: []
          }), {
            indent: prettify,
            declaration: { encoding: "UTF-8" }
          }),
          path: `word/_rels/footer${index + 1}.xml.rels`
        };
      }),
      Headers: file.Headers.map((headerWrapper, index) => {
        const tempXmlData = stringifyXmlable(this.formatter.format(headerWrapper.View, {
          viewWrapper: headerWrapper,
          file,
          stack: []
        }), {
          indent: prettify,
          declaration: { encoding: "UTF-8" }
        });
        const mediaDatas = this.imageReplacer.getMediaData(tempXmlData, file.Media);
        const xmlData = this.imageReplacer.replace(numberIds(tempXmlData), mediaDatas, 0);
        return {
          data: this.numberingReplacer.replace(xmlData, file.Numbering.ConcreteNumbering),
          path: `word/header${index + 1}.xml`
        };
      }),
      Footers: file.Footers.map((footerWrapper, index) => {
        const tempXmlData = stringifyXmlable(this.formatter.format(footerWrapper.View, {
          viewWrapper: footerWrapper,
          file,
          stack: []
        }), {
          indent: prettify,
          declaration: { encoding: "UTF-8" }
        });
        const mediaDatas = this.imageReplacer.getMediaData(tempXmlData, file.Media);
        const xmlData = this.imageReplacer.replace(numberIds(tempXmlData), mediaDatas, 0);
        return {
          data: this.numberingReplacer.replace(xmlData, file.Numbering.ConcreteNumbering),
          path: `word/footer${index + 1}.xml`
        };
      }),
      CustomProperties: {
        data: stringifyXmlable(this.formatter.format(file.CustomProperties, {
          viewWrapper: file.Document,
          file,
          stack: []
        }), {
          indent: prettify,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "docProps/custom.xml"
      },
      AppProperties: {
        data: stringifyXmlable(this.formatter.format(file.AppProperties, {
          viewWrapper: file.Document,
          file,
          stack: []
        }), {
          indent: prettify,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "docProps/app.xml"
      },
      FootNotes: {
        data: (() => {
          const xmlData = this.imageReplacer.replace(numberIds(footnoteXmlData), footnoteMediaDatas, footnoteRelationshipCount);
          return this.numberingReplacer.replace(xmlData, file.Numbering.ConcreteNumbering);
        })(),
        path: "word/footnotes.xml"
      },
      FootNotesRelationships: {
        data: (() => {
          const relationships = Relationships.copy(file.FootNotes.Relationships);
          footnoteMediaDatas.forEach((mediaData, i3) => {
            relationships.addRelationship(footnoteRelationshipCount + i3, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${mediaData.fileName}`);
          });
          return stringifyXmlable(this.formatter.format(relationships, {
            viewWrapper: file.FootNotes,
            file,
            stack: []
          }), {
            indent: prettify,
            declaration: { encoding: "UTF-8" }
          });
        })(),
        path: "word/_rels/footnotes.xml.rels"
      },
      Endnotes: {
        data: (() => {
          const xmlData = this.imageReplacer.replace(numberIds(endnoteXmlData), endnoteMediaDatas, endnoteRelationshipCount);
          return this.numberingReplacer.replace(xmlData, file.Numbering.ConcreteNumbering);
        })(),
        path: "word/endnotes.xml"
      },
      EndnotesRelationships: {
        data: (() => {
          const relationships = Relationships.copy(file.Endnotes.Relationships);
          endnoteMediaDatas.forEach((mediaData, i3) => {
            relationships.addRelationship(endnoteRelationshipCount + i3, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${mediaData.fileName}`);
          });
          return stringifyXmlable(this.formatter.format(relationships, {
            viewWrapper: file.Endnotes,
            file,
            stack: []
          }), {
            indent: prettify,
            declaration: { encoding: "UTF-8" }
          });
        })(),
        path: "word/_rels/endnotes.xml.rels"
      },
      Settings: {
        data: stringifyXmlable(this.formatter.format(file.Settings, {
          viewWrapper: file.Document,
          file,
          stack: []
        }), {
          indent: prettify,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "word/settings.xml"
      }
    }, file.Comments.IsEmpty ? {} : {
      Comments: {
        data: (() => {
          const xmlData = this.imageReplacer.replace(numberIds(commentXmlData), commentMediaDatas, commentRelationshipCount);
          return this.numberingReplacer.replace(xmlData, file.Numbering.ConcreteNumbering);
        })(),
        path: "word/comments.xml"
      },
      CommentsRelationships: {
        data: (() => {
          const relationships = Relationships.copy(file.Comments.Relationships);
          commentMediaDatas.forEach((mediaData, i3) => {
            relationships.addRelationship(commentRelationshipCount + i3, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${mediaData.fileName}`);
          });
          return stringifyXmlable(this.formatter.format(relationships, {
            viewWrapper: {
              View: file.Comments,
              Relationships: file.Comments.Relationships
            },
            file,
            stack: []
          }), {
            indent: prettify,
            declaration: { encoding: "UTF-8" }
          });
        })(),
        path: "word/_rels/comments.xml.rels"
      }
    }), file.CommentsExtended ? { CommentsExtended: {
      data: stringifyXmlable(this.formatter.format(file.CommentsExtended, {
        viewWrapper: {
          View: file.CommentsExtended,
          Relationships: file.Comments.Relationships
        },
        file,
        stack: []
      }), {
        indent: prettify,
        declaration: {
          standalone: "yes",
          encoding: "UTF-8"
        }
      }),
      path: "word/commentsExtended.xml"
    } } : {}), file.CommentsIds ? { CommentsIds: {
      data: stringifyXmlable(this.formatter.format(file.CommentsIds, {
        viewWrapper: {
          View: file.CommentsIds,
          Relationships: file.Comments.Relationships
        },
        file,
        stack: []
      }), {
        indent: prettify,
        declaration: {
          standalone: "yes",
          encoding: "UTF-8"
        }
      }),
      path: "word/commentsIds.xml"
    } } : {}), {}, {
      FontTable: {
        data: stringifyXmlable(this.formatter.format(file.FontTable.View, {
          viewWrapper: file.Document,
          file,
          stack: []
        }), {
          indent: prettify,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "word/fontTable.xml"
      },
      FontTableRelationships: {
        data: (() => stringifyXmlable(this.formatter.format(file.FontTable.Relationships, {
          viewWrapper: file.Document,
          file,
          stack: []
        }), {
          indent: prettify,
          declaration: { encoding: "UTF-8" }
        }))(),
        path: "word/_rels/fontTable.xml.rels"
      },
      Theme: {
        data: stringifyXmlable(this.formatter.format(file.Theme, {
          viewWrapper: file.Document,
          file,
          stack: []
        }), {
          indent: prettify,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "word/theme/theme1.xml"
      }
    }, ((_file$Macros = file.Macros) === null || _file$Macros === void 0 ? void 0 : _file$Macros.events) ? {
      MacroEvents: {
        data: stringifyXmlable(this.formatter.format(file.Macros.events, {
          viewWrapper: file.Document,
          file,
          stack: []
        }), {
          indent: prettify,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "word/vbaData.xml"
      },
      MacroRelationships: {
        data: stringifyXmlable(this.formatter.format(file.Macros.relationships, {
          viewWrapper: file.Document,
          file,
          stack: []
        }), {
          indent: prettify,
          declaration: { encoding: "UTF-8" }
        }),
        path: "word/_rels/vbaProject.bin.rels"
      }
    } : {}), file.Bibliography ? {
      BibliographySources: {
        data: stringifyXmlable(this.formatter.format(file.Bibliography.sources, {
          viewWrapper: file.Document,
          file,
          stack: []
        }), {
          indent: prettify,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "customXml/item1.xml"
      },
      BibliographySourcesProperties: {
        data: stringifyXmlable(this.formatter.format(file.Bibliography.properties, {
          viewWrapper: file.Document,
          file,
          stack: []
        }), {
          indent: prettify,
          declaration: {
            standalone: "no",
            encoding: "UTF-8"
          }
        }),
        path: "customXml/itemProps1.xml"
      },
      BibliographySourcesRelationships: {
        data: stringifyXmlable(this.formatter.format(file.Bibliography.relationships, {
          viewWrapper: file.Document,
          file,
          stack: []
        }), {
          indent: prettify,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "customXml/_rels/item1.xml.rels"
      }
    } : {}), {}, {
      PackageParts: xmlifyPackageParts(file, prettify),
      Numbering: {
        data: numberFitText(stringifyXmlable(this.formatter.format(file.Numbering, {
          viewWrapper: file.Document,
          file,
          stack: []
        }), {
          indent: prettify,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        })),
        path: "word/numbering.xml"
      },
      ContentTypes: {
        data: stringifyXmlable(this.formatter.format(file.ContentTypes, {
          viewWrapper: file.Document,
          file,
          stack: []
        }), {
          indent: prettify,
          declaration: { encoding: "UTF-8" }
        }),
        path: "[Content_Types].xml"
      }
    });
  }
};
var import_events = (/* @__PURE__ */ __commonJSMin(((exports, module) => {
  var R = typeof Reflect === "object" ? Reflect : null;
  var ReflectApply = R && typeof R.apply === "function" ? R.apply : function ReflectApply2(target, receiver, args) {
    return Function.prototype.apply.call(target, receiver, args);
  };
  var ReflectOwnKeys;
  if (R && typeof R.ownKeys === "function") ReflectOwnKeys = R.ownKeys;
  else if (Object.getOwnPropertySymbols) ReflectOwnKeys = function ReflectOwnKeys2(target) {
    return Object.getOwnPropertyNames(target).concat(Object.getOwnPropertySymbols(target));
  };
  else ReflectOwnKeys = function ReflectOwnKeys2(target) {
    return Object.getOwnPropertyNames(target);
  };
  function ProcessEmitWarning(warning) {
    if (console && console.warn) console.warn(warning);
  }
  var NumberIsNaN = Number.isNaN || function NumberIsNaN2(value) {
    return value !== value;
  };
  function EventEmitter() {
    EventEmitter.init.call(this);
  }
  module.exports = EventEmitter;
  module.exports.once = once;
  EventEmitter.EventEmitter = EventEmitter;
  EventEmitter.prototype._events = void 0;
  EventEmitter.prototype._eventsCount = 0;
  EventEmitter.prototype._maxListeners = void 0;
  var defaultMaxListeners = 10;
  function checkListener(listener) {
    if (typeof listener !== "function") throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof listener);
  }
  Object.defineProperty(EventEmitter, "defaultMaxListeners", {
    enumerable: true,
    get: function() {
      return defaultMaxListeners;
    },
    set: function(arg) {
      if (typeof arg !== "number" || arg < 0 || NumberIsNaN(arg)) throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + arg + ".");
      defaultMaxListeners = arg;
    }
  });
  EventEmitter.init = function() {
    if (this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) {
      this._events = /* @__PURE__ */ Object.create(null);
      this._eventsCount = 0;
    }
    this._maxListeners = this._maxListeners || void 0;
  };
  EventEmitter.prototype.setMaxListeners = function setMaxListeners(n) {
    if (typeof n !== "number" || n < 0 || NumberIsNaN(n)) throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + n + ".");
    this._maxListeners = n;
    return this;
  };
  function _getMaxListeners(that) {
    if (that._maxListeners === void 0) return EventEmitter.defaultMaxListeners;
    return that._maxListeners;
  }
  EventEmitter.prototype.getMaxListeners = function getMaxListeners() {
    return _getMaxListeners(this);
  };
  EventEmitter.prototype.emit = function emit(type) {
    var args = [];
    for (var i3 = 1; i3 < arguments.length; i3++) args.push(arguments[i3]);
    var doError = type === "error";
    var events = this._events;
    if (events !== void 0) doError = doError && events.error === void 0;
    else if (!doError) return false;
    if (doError) {
      var er;
      if (args.length > 0) er = args[0];
      if (er instanceof Error) throw er;
      var err3 = /* @__PURE__ */ new Error("Unhandled error." + (er ? " (" + er.message + ")" : ""));
      err3.context = er;
      throw err3;
    }
    var handler = events[type];
    if (handler === void 0) return false;
    if (typeof handler === "function") ReflectApply(handler, this, args);
    else {
      var len = handler.length;
      var listeners = arrayClone(handler, len);
      for (var i3 = 0; i3 < len; ++i3) ReflectApply(listeners[i3], this, args);
    }
    return true;
  };
  function _addListener(target, type, listener, prepend) {
    var m;
    var events;
    var existing;
    checkListener(listener);
    events = target._events;
    if (events === void 0) {
      events = target._events = /* @__PURE__ */ Object.create(null);
      target._eventsCount = 0;
    } else {
      if (events.newListener !== void 0) {
        target.emit("newListener", type, listener.listener ? listener.listener : listener);
        events = target._events;
      }
      existing = events[type];
    }
    if (existing === void 0) {
      existing = events[type] = listener;
      ++target._eventsCount;
    } else {
      if (typeof existing === "function") existing = events[type] = prepend ? [listener, existing] : [existing, listener];
      else if (prepend) existing.unshift(listener);
      else existing.push(listener);
      m = _getMaxListeners(target);
      if (m > 0 && existing.length > m && !existing.warned) {
        existing.warned = true;
        var w = /* @__PURE__ */ new Error("Possible EventEmitter memory leak detected. " + existing.length + " " + String(type) + " listeners added. Use emitter.setMaxListeners() to increase limit");
        w.name = "MaxListenersExceededWarning";
        w.emitter = target;
        w.type = type;
        w.count = existing.length;
        ProcessEmitWarning(w);
      }
    }
    return target;
  }
  EventEmitter.prototype.addListener = function addListener(type, listener) {
    return _addListener(this, type, listener, false);
  };
  EventEmitter.prototype.on = EventEmitter.prototype.addListener;
  EventEmitter.prototype.prependListener = function prependListener(type, listener) {
    return _addListener(this, type, listener, true);
  };
  function onceWrapper() {
    if (!this.fired) {
      this.target.removeListener(this.type, this.wrapFn);
      this.fired = true;
      if (arguments.length === 0) return this.listener.call(this.target);
      return this.listener.apply(this.target, arguments);
    }
  }
  function _onceWrap(target, type, listener) {
    var state = {
      fired: false,
      wrapFn: void 0,
      target,
      type,
      listener
    };
    var wrapped = onceWrapper.bind(state);
    wrapped.listener = listener;
    state.wrapFn = wrapped;
    return wrapped;
  }
  EventEmitter.prototype.once = function once2(type, listener) {
    checkListener(listener);
    this.on(type, _onceWrap(this, type, listener));
    return this;
  };
  EventEmitter.prototype.prependOnceListener = function prependOnceListener(type, listener) {
    checkListener(listener);
    this.prependListener(type, _onceWrap(this, type, listener));
    return this;
  };
  EventEmitter.prototype.removeListener = function removeListener(type, listener) {
    var list, events, position, i3, originalListener;
    checkListener(listener);
    events = this._events;
    if (events === void 0) return this;
    list = events[type];
    if (list === void 0) return this;
    if (list === listener || list.listener === listener) {
      if (--this._eventsCount === 0) this._events = /* @__PURE__ */ Object.create(null);
      else {
        delete events[type];
        if (events.removeListener) this.emit("removeListener", type, list.listener || listener);
      }
    } else if (typeof list !== "function") {
      position = -1;
      for (i3 = list.length - 1; i3 >= 0; i3--) if (list[i3] === listener || list[i3].listener === listener) {
        originalListener = list[i3].listener;
        position = i3;
        break;
      }
      if (position < 0) return this;
      if (position === 0) list.shift();
      else spliceOne(list, position);
      if (list.length === 1) events[type] = list[0];
      if (events.removeListener !== void 0) this.emit("removeListener", type, originalListener || listener);
    }
    return this;
  };
  EventEmitter.prototype.off = EventEmitter.prototype.removeListener;
  EventEmitter.prototype.removeAllListeners = function removeAllListeners(type) {
    var listeners, events = this._events, i3;
    if (events === void 0) return this;
    if (events.removeListener === void 0) {
      if (arguments.length === 0) {
        this._events = /* @__PURE__ */ Object.create(null);
        this._eventsCount = 0;
      } else if (events[type] !== void 0) {
        if (--this._eventsCount === 0) this._events = /* @__PURE__ */ Object.create(null);
        else delete events[type];
      }
      return this;
    }
    if (arguments.length === 0) {
      var keys = Object.keys(events);
      var key;
      for (i3 = 0; i3 < keys.length; ++i3) {
        key = keys[i3];
        if (key === "removeListener") continue;
        this.removeAllListeners(key);
      }
      this.removeAllListeners("removeListener");
      this._events = /* @__PURE__ */ Object.create(null);
      this._eventsCount = 0;
      return this;
    }
    listeners = events[type];
    if (typeof listeners === "function") this.removeListener(type, listeners);
    else if (listeners !== void 0) for (i3 = listeners.length - 1; i3 >= 0; i3--) this.removeListener(type, listeners[i3]);
    return this;
  };
  function _listeners(target, type, unwrap) {
    var events = target._events;
    if (events === void 0) return [];
    var evlistener = events[type];
    if (evlistener === void 0) return [];
    if (typeof evlistener === "function") return unwrap ? [evlistener.listener || evlistener] : [evlistener];
    return unwrap ? unwrapListeners(evlistener) : arrayClone(evlistener, evlistener.length);
  }
  EventEmitter.prototype.listeners = function listeners(type) {
    return _listeners(this, type, true);
  };
  EventEmitter.prototype.rawListeners = function rawListeners(type) {
    return _listeners(this, type, false);
  };
  EventEmitter.listenerCount = function(emitter, type) {
    if (typeof emitter.listenerCount === "function") return emitter.listenerCount(type);
    else return listenerCount.call(emitter, type);
  };
  EventEmitter.prototype.listenerCount = listenerCount;
  function listenerCount(type) {
    var events = this._events;
    if (events !== void 0) {
      var evlistener = events[type];
      if (typeof evlistener === "function") return 1;
      else if (evlistener !== void 0) return evlistener.length;
    }
    return 0;
  }
  EventEmitter.prototype.eventNames = function eventNames() {
    return this._eventsCount > 0 ? ReflectOwnKeys(this._events) : [];
  };
  function arrayClone(arr, n) {
    var copy = new Array(n);
    for (var i3 = 0; i3 < n; ++i3) copy[i3] = arr[i3];
    return copy;
  }
  function spliceOne(list, index) {
    for (; index + 1 < list.length; index++) list[index] = list[index + 1];
    list.pop();
  }
  function unwrapListeners(arr) {
    var ret = new Array(arr.length);
    for (var i3 = 0; i3 < ret.length; ++i3) ret[i3] = arr[i3].listener || arr[i3];
    return ret;
  }
  function once(emitter, name) {
    return new Promise(function(resolve, reject) {
      function errorListener(err3) {
        emitter.removeListener(name, resolver);
        reject(err3);
      }
      function resolver() {
        if (typeof emitter.removeListener === "function") emitter.removeListener("error", errorListener);
        resolve([].slice.call(arguments));
      }
      eventTargetAgnosticAddListener(emitter, name, resolver, { once: true });
      if (name !== "error") addErrorHandlerIfEventEmitter(emitter, errorListener, { once: true });
    });
  }
  function addErrorHandlerIfEventEmitter(emitter, handler, flags) {
    if (typeof emitter.on === "function") eventTargetAgnosticAddListener(emitter, "error", handler, flags);
  }
  function eventTargetAgnosticAddListener(emitter, name, listener, flags) {
    if (typeof emitter.on === "function") {
      if (flags.once) emitter.once(name, listener);
      else emitter.on(name, listener);
    } else if (typeof emitter.addEventListener === "function") emitter.addEventListener(name, function wrapListener(arg) {
      if (flags.once) emitter.removeEventListener(name, wrapListener);
      listener(arg);
    });
    else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof emitter);
  }
})))();
var Stream = class extends import_events.EventEmitter {
  pipe(destination, options) {
    const source = this;
    const dest = destination;
    const ondata = (chunk) => {
      if (dest.writable) {
        if (false === dest.write(chunk) && source.pause) source.pause();
      }
    };
    source.on("data", ondata);
    const ondrain = () => {
      if (source.readable && source.resume) source.resume();
    };
    dest.on("drain", ondrain);
    if (!dest._isStdio && (!options || options.end !== false)) {
      source.on("end", onend);
      source.on("close", onclose);
    }
    let didOnEnd = false;
    function onend() {
      if (didOnEnd) return;
      didOnEnd = true;
      dest.end();
    }
    function onclose() {
      if (didOnEnd) return;
      didOnEnd = true;
      if (typeof dest.destroy === "function") dest.destroy();
    }
    function onerror(error) {
      cleanup();
      if (import_events.EventEmitter.listenerCount(this, "error") === 0) throw error;
    }
    source.on("error", onerror);
    dest.on("error", onerror);
    function cleanup() {
      source.removeListener("data", ondata);
      dest.removeListener("drain", ondrain);
      source.removeListener("end", onend);
      source.removeListener("close", onclose);
      source.removeListener("error", onerror);
      dest.removeListener("error", onerror);
      source.removeListener("end", cleanup);
      source.removeListener("close", cleanup);
      dest.removeListener("close", cleanup);
    }
    source.on("end", cleanup);
    source.on("close", cleanup);
    dest.on("close", cleanup);
    dest.emit("pipe", source);
    return dest;
  }
};
function asyncGeneratorStep(n, t, e, r, o, a, c) {
  try {
    var i3 = n[a](c), u2 = i3.value;
  } catch (n2) {
    e(n2);
    return;
  }
  i3.done ? t(u2) : Promise.resolve(u2).then(r, o);
}
function _asyncToGenerator(n) {
  return function() {
    var t = this, e = arguments;
    return new Promise(function(r, o) {
      var a = n.apply(t, e);
      function _next(n2) {
        asyncGeneratorStep(a, r, o, _next, _throw, "next", n2);
      }
      function _throw(n2) {
        asyncGeneratorStep(a, r, o, _next, _throw, "throw", n2);
      }
      _next(void 0);
    });
  };
}
var PrettifyType = {
  /** No prettification (smallest file size) */
  NONE: "",
  /** Indent with 2 spaces */
  WITH_2_BLANKS: "  ",
  /** Indent with 4 spaces */
  WITH_4_BLANKS: "    ",
  /** Indent with tab character */
  WITH_TAB: "	"
};
var convertPrettifyType = (prettify) => prettify === true ? PrettifyType.WITH_2_BLANKS : prettify === false ? void 0 : prettify;
var mimeTypeOf = (file) => file.Macros === void 0 ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document" : "application/vnd.ms-word.document.macroEnabled.12";
var Packer = class Packer2 {
  /**
  * Exports a document to the specified output format.
  *
  * @param file - The document to export
  * @param type - The output format type (e.g., "nodebuffer", "blob", "string")
  * @param prettify - Whether to prettify the XML output (boolean or PrettifyType)
  * @param overrides - Optional array of file overrides for custom XML content
  * @returns A promise resolving to the exported document in the specified format
  */
  static pack(_x, _x2, _x3) {
    var _this = this;
    return _asyncToGenerator(function* (file, type, prettify, overrides = []) {
      return zipOutput(zipFiles(_this.compiler.compile(file, convertPrettifyType(prettify), overrides)), type, mimeTypeOf(file));
    }).apply(this, arguments);
  }
  /**
  * Exports a document to a string representation.
  *
  * @param file - The document to export
  * @param prettify - Whether to prettify the XML output
  * @param overrides - Optional array of file overrides
  * @returns A promise resolving to the document as a string
  */
  static toString(file, prettify, overrides = []) {
    return Packer2.pack(file, "string", prettify, overrides);
  }
  /**
  * Exports a document to a Node.js Buffer.
  *
  * @param file - The document to export
  * @param prettify - Whether to prettify the XML output
  * @param overrides - Optional array of file overrides
  * @returns A promise resolving to the document as a Buffer
  */
  static toBuffer(file, prettify, overrides = []) {
    return Packer2.pack(file, "nodebuffer", prettify, overrides);
  }
  /**
  * Exports a document to a base64-encoded string.
  *
  * @param file - The document to export
  * @param prettify - Whether to prettify the XML output
  * @param overrides - Optional array of file overrides
  * @returns A promise resolving to the document as a base64 string
  */
  static toBase64String(file, prettify, overrides = []) {
    return Packer2.pack(file, "base64", prettify, overrides);
  }
  /**
  * Exports a document to a Blob (for browser environments).
  *
  * @param file - The document to export
  * @param prettify - Whether to prettify the XML output
  * @param overrides - Optional array of file overrides
  * @returns A promise resolving to the document as a Blob
  */
  static toBlob(file, prettify, overrides = []) {
    return Packer2.pack(file, "blob", prettify, overrides);
  }
  /**
  * Exports a document to an ArrayBuffer.
  *
  * @param file - The document to export
  * @param prettify - Whether to prettify the XML output
  * @param overrides - Optional array of file overrides
  * @returns A promise resolving to the document as an ArrayBuffer
  */
  static toArrayBuffer(file, prettify, overrides = []) {
    return Packer2.pack(file, "arraybuffer", prettify, overrides);
  }
  /**
  * Exports a document to a Node.js Stream.
  *
  * The stream gives the document as one Node.js Buffer, then ends. Where there's no Buffer, as in a browser, it
  * emits an `error` event instead, so use `toBlob` there.
  *
  * @param file - The document to export
  * @param prettify - Whether to prettify the XML output
  * @param overrides - Optional array of file overrides
  * @returns A readable stream containing the document data
  */
  static toStream(file, prettify, overrides = []) {
    const stream = new Stream();
    const files = this.compiler.compile(file, convertPrettifyType(prettify), overrides);
    new Promise((resolve) => setTimeout(resolve)).then(() => zipOutput(zipFiles(files), "nodebuffer", mimeTypeOf(file))).then((data) => {
      stream.emit("data", data);
      stream.emit("end");
    }, (error) => stream.emit("error", error));
    return stream;
  }
};
_defineProperty(Packer, "compiler", new Compiler());
var decodeUtf8 = (bytes) => new TextDecoder("utf-8", { ignoreBOM: true }).decode(bytes);
var toJson = (xmlData) => {
  return parseXml(xmlData, { keepWhitespaceText: true });
};
var createTextElementContents = (text) => text ? [{
  type: "text",
  text
}] : [];
var patchSpaceAttribute = (element) => _objectSpread2(_objectSpread2({}, element), {}, { attributes: { "xml:space": "preserve" } });
var localName = (element) => {
  var _element$name;
  return (_element$name = element.name) === null || _element$name === void 0 ? void 0 : _element$name.slice(element.name.indexOf(":") + 1);
};
var packageElementsOf = (part, root) => {
  var _part$elements, _element$elements;
  const element = (_part$elements = part.elements) === null || _part$elements === void 0 ? void 0 : _part$elements.find((child2) => localName(child2) === root);
  if (element === void 0) return {
    elements: [],
    nameOf: (name) => name
  };
  (_element$elements = element.elements) !== null && _element$elements !== void 0 || (element.elements = []);
  const prefix = element.name.slice(0, element.name.indexOf(":") + 1);
  return {
    elements: element.elements,
    nameOf: (name) => `${prefix}${name}`
  };
};
var getFirstLevelElements = (relationships, id) => {
  var _relationships$elemen, _parent$elements;
  const parent = (_relationships$elemen = relationships.elements) === null || _relationships$elemen === void 0 ? void 0 : _relationships$elemen.find((e) => e.name === id);
  if (parent === void 0) return [];
  (_parent$elements = parent.elements) !== null && _parent$elements !== void 0 || (parent.elements = []);
  return parent.elements;
};
var checkPlaceholderDelimiters = (delimiters) => {
  if (!(delimiters === null || delimiters === void 0 ? void 0 : delimiters.start.trim()) || !(delimiters === null || delimiters === void 0 ? void 0 : delimiters.end.trim())) throw new Error("Both start and end delimiters must be non-empty strings.");
};
var getIdFromRelationshipId = (relationshipId) => {
  const output = parseInt(relationshipId.substring(3), 10);
  return isNaN(output) ? 0 : output;
};
var getNextRelationshipIndex = (relationships) => packageElementsOf(relationships, "Relationships").elements.map((e) => {
  var _e$attributes$Id$toSt, _e$attributes;
  return getIdFromRelationshipId((_e$attributes$Id$toSt = (_e$attributes = e.attributes) === null || _e$attributes === void 0 || (_e$attributes = _e$attributes.Id) === null || _e$attributes === void 0 ? void 0 : _e$attributes.toString()) !== null && _e$attributes$Id$toSt !== void 0 ? _e$attributes$Id$toSt : "");
}).reduce((acc, curr) => Math.max(acc, curr), 0) + 1;
var appendRelationship = (relationships, id, type, target, targetMode) => {
  const { elements, nameOf: nameOf2 } = packageElementsOf(relationships, "Relationships");
  elements.push({
    attributes: {
      Id: `rId${id}`,
      Type: type,
      Target: target,
      TargetMode: targetMode
    },
    name: nameOf2("Relationship"),
    type: "element"
  });
  return elements;
};
var relationshipsOf = (relationships) => relationships === void 0 ? [] : packageElementsOf(relationships, "Relationships").elements.filter((element) => localName(element) === "Relationship");
var createRelationshipFile = () => ({
  declaration: { attributes: {
    version: "1.0",
    encoding: "UTF-8",
    standalone: "yes"
  } },
  elements: [{
    type: "element",
    name: "Relationships",
    attributes: { xmlns: "http://schemas.openxmlformats.org/package/2006/relationships" },
    elements: []
  }]
});
var formatter$3 = new Formatter();
var DOCUMENT_PATH$3 = "word/document.xml";
var FOOTNOTES = {
  path: "word/footnotes.xml",
  rootName: "w:footnotes",
  noteName: "w:footnote",
  referenceName: "w:footnoteReference",
  contentType: "application/vnd.openxmlformats-officedocument.wordprocessingml.footnotes+xml",
  relationshipType: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/footnotes",
  create: {
    part: () => new FootNotes(),
    mark: () => new FootnoteRefRun(),
    styles: () => [
      new FootnoteText({}),
      new FootnoteTextChar({}),
      new FootnoteReferenceStyle({})
    ]
  }
};
var ENDNOTES = {
  path: "word/endnotes.xml",
  rootName: "w:endnotes",
  noteName: "w:endnote",
  referenceName: "w:endnoteReference",
  contentType: "application/vnd.openxmlformats-officedocument.wordprocessingml.endnotes+xml",
  relationshipType: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/endnotes",
  create: {
    part: () => new Endnotes(),
    mark: () => new EndnoteRefRun(),
    styles: () => [
      new EndnoteText({}),
      new EndnoteTextChar({}),
      new EndnoteReferenceStyle({})
    ]
  }
};
var formatElement$1 = (component, context) => toJson(stringifyXmlable(formatter$3.format(component, context))).elements[0];
var findIds = (element, names) => {
  var _element$name, _element$attributes, _element$elements;
  const id = names.includes((_element$name = element.name) !== null && _element$name !== void 0 ? _element$name : "") ? Number((_element$attributes = element.attributes) === null || _element$attributes === void 0 ? void 0 : _element$attributes["w:id"]) : NaN;
  return [...Number.isInteger(id) ? [id] : [], ...((_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : []).flatMap((child2) => findIds(child2, names))];
};
var withMark = (content, mark) => {
  var _first$elements, _elements$;
  if (content.length === 0) return content;
  const [first, ...rest] = content;
  if (first.name !== "w:p") return [{
    type: "element",
    name: "w:p",
    elements: [mark]
  }, ...content];
  const elements = (_first$elements = first.elements) !== null && _first$elements !== void 0 ? _first$elements : [];
  const index = ((_elements$ = elements[0]) === null || _elements$ === void 0 ? void 0 : _elements$.name) === "w:pPr" ? 1 : 0;
  return [_objectSpread2(_objectSpread2({}, first), {}, { elements: [
    ...elements.slice(0, index),
    mark,
    ...elements.slice(index)
  ] }), ...rest];
};
var findOrAddPart = (parts, { path: defaultPath, relationshipType, contentType, create }, { createContext, addContentTypeOverride }) => {
  const relationship = relationshipsOf(parts.get(pathIn(relationshipsPathOf(DOCUMENT_PATH$3), parts))).find((element) => {
    var _element$attributes2;
    return ((_element$attributes2 = element.attributes) === null || _element$attributes2 === void 0 ? void 0 : _element$attributes2.Type) === relationshipType;
  });
  const path = pathIn(relationship ? resolveTarget(DOCUMENT_PATH$3, String(relationship.attributes.Target)) : defaultPath, parts);
  if (!parts.has(path)) {
    parts.set(path, {
      declaration: { attributes: {
        version: "1.0",
        encoding: "UTF-8",
        standalone: "yes"
      } },
      elements: [formatElement$1(create(), createContext(path))]
    });
    addContentTypeOverride(contentType, `/${path}`);
  }
  if (!relationship) createContext(DOCUMENT_PATH$3).viewWrapper.Relationships.addRelationship(uniqueId(), relationshipType, relativeTarget(DOCUMENT_PATH$3, path));
  return path;
};
var patchNotesOfKind = (kind, notes, parts, { createContext, addContentTypeOverride, renumberBookmarks, renumberDrawings, renumberFitText, renumberLists, useStyles }) => {
  const givenNotes = new Map(Object.entries(notes).map(([id, note]) => [Number(id), note]));
  const carriedIds = /* @__PURE__ */ new Map();
  let highestGivenId = [...givenNotes.keys()].filter(Number.isFinite).reduce((highest, id) => Math.max(highest, Math.floor(id)), 0);
  const noteOfId = /* @__PURE__ */ new Map();
  let highestId;
  const renumber = (element) => {
    var _element$attributes3, _highestId;
    const note = element.name === kind.referenceName ? givenNotes.get(Number((_element$attributes3 = element.attributes) === null || _element$attributes3 === void 0 ? void 0 : _element$attributes3["w:id"])) : void 0;
    if (note === void 0) return element.elements === void 0 ? element : _objectSpread2(_objectSpread2({}, element), {}, { elements: element.elements.map(renumber) });
    highestId = ((_highestId = highestId) !== null && _highestId !== void 0 ? _highestId : [...parts.values()].flatMap((part) => findIds(part, [kind.noteName, kind.referenceName])).reduce((highest, id) => Math.max(highest, id), 0)) + 1;
    noteOfId.set(highestId, note);
    return _objectSpread2(_objectSpread2({}, element), {}, { attributes: _objectSpread2(_objectSpread2({}, element.attributes), {}, { "w:id": String(highestId) }) });
  };
  const write2 = () => {
    if (noteOfId.size === 0) return;
    const path = findOrAddPart(parts, _objectSpread2(_objectSpread2({}, kind), {}, { create: kind.create.part }), {
      createContext,
      addContentTypeOverride
    });
    const context = createContext(path);
    const contentOfNote = new Map([...new Set(noteOfId.values())].map((note) => {
      const mark = formatElement$1(kind.create.mark(), context);
      return [note, useStyles(renumberLists(renumberFitText(renumberBookmarks(withMark(note.children.map((child2) => formatElement$1(child2, context)), mark)))))];
    }));
    getFirstLevelElements(parts.get(path), kind.rootName).push(...[...noteOfId].map(([id, note]) => ({
      type: "element",
      name: kind.noteName,
      attributes: { "w:id": String(id) },
      elements: [...renumberDrawings(contentOfNote.get(note))]
    })));
    const stylesPart = parts.get("word/styles.xml");
    if (stylesPart) {
      const styles = getFirstLevelElements(stylesPart, "w:styles");
      const styleIds = new Set(styles.map((style) => {
        var _style$attributes;
        return (_style$attributes = style.attributes) === null || _style$attributes === void 0 ? void 0 : _style$attributes["w:styleId"];
      }));
      styles.push(...kind.create.styles().map((style) => formatElement$1(style, context)).filter((style) => {
        var _style$attributes2;
        return !styleIds.has((_style$attributes2 = style.attributes) === null || _style$attributes2 === void 0 ? void 0 : _style$attributes2["w:styleId"]);
      }));
    }
  };
  const carry = (reference, note) => {
    const existing = carriedIds.get(reference);
    if (existing !== void 0) return existing;
    highestGivenId++;
    givenNotes.set(highestGivenId, note);
    carriedIds.set(reference, highestGivenId);
    return highestGivenId;
  };
  return {
    renumber: (elements) => elements.map(renumber),
    write: write2,
    carry
  };
};
var patchNotes = ({ footnotes = {}, endnotes = {} }, parts, helpers) => {
  const patchers = {
    footnotes: patchNotesOfKind(FOOTNOTES, footnotes, parts, helpers),
    endnotes: patchNotesOfKind(ENDNOTES, endnotes, parts, helpers)
  };
  return {
    carry: (kind, reference, note) => patchers[kind].carry(reference, note),
    renumber: (elements) => Object.values(patchers).reduce((renumbered, patcher) => patcher.renumber(renumbered), elements),
    write: () => {
      for (const patcher of Object.values(patchers)) patcher.write();
    }
  };
};
var RUN_CONTAINERS = /* @__PURE__ */ new Set([
  "w:hyperlink",
  "w:sdt",
  "w:sdtContent",
  "w:ins",
  "w:moveTo",
  "w:smartTag",
  "w:customXml",
  "w:fldSimple",
  "w:dir",
  "w:bdo"
]);
var runsIn = (element, path) => {
  var _element$elements;
  return ((_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : []).flatMap((child2, i3) => {
    var _child$name;
    if (child2.name === "w:r") return [{
      element: child2,
      path: [...path, i3]
    }];
    return RUN_CONTAINERS.has((_child$name = child2.name) !== null && _child$name !== void 0 ? _child$name : "") ? runsIn(child2, [...path, i3]) : [];
  });
};
var elementAtPath = (element, path) => path.reduce((parent, index) => parent.elements[index], element);
var renderParagraphNode = (node) => {
  if (node.element.name !== "w:p") throw new Error(`Invalid node type: ${node.element.name}`);
  if (!node.element.elements) return {
    text: "",
    runs: [],
    index: -1,
    pathToParagraph: []
  };
  let currentRunStringLength = 0;
  const runs = runsIn(node.element, []).map(({ element, path }) => {
    const renderedRunNode = renderRunNode(element, path, currentRunStringLength);
    currentRunStringLength += renderedRunNode.text.length;
    return renderedRunNode;
  });
  return {
    text: runs.reduce((acc, curr) => acc + curr.text, ""),
    runs,
    index: node.index,
    pathToParagraph: buildNodePath(node)
  };
};
var renderRunNode = (node, path, currentRunStringIndex) => {
  if (!node.elements) return {
    text: "",
    parts: [],
    path,
    start: currentRunStringIndex,
    end: currentRunStringIndex
  };
  let currentTextStringIndex = currentRunStringIndex;
  const parts = node.elements.map((element, i3) => {
    var _element$elements$0$t, _element$elements$0$t2;
    if (element.name !== "w:t" || !element.elements || element.elements.length === 0) return;
    const partText = (_element$elements$0$t = (_element$elements$0$t2 = element.elements[0].text) === null || _element$elements$0$t2 === void 0 ? void 0 : _element$elements$0$t2.toString()) !== null && _element$elements$0$t !== void 0 ? _element$elements$0$t : "";
    const start = currentTextStringIndex;
    currentTextStringIndex += partText.length;
    return {
      text: partText,
      index: i3,
      start,
      end: start + partText.length - 1
    };
  }).filter((e) => !!e).map((e) => e);
  return {
    text: parts.reduce((acc, curr) => acc + curr.text, ""),
    parts,
    path,
    start: currentRunStringIndex,
    end: parts.length > 0 ? parts[parts.length - 1].end : currentRunStringIndex
  };
};
var buildNodePath = (node) => node.parent ? [...buildNodePath(node.parent), node.index] : [node.index];
var TokenNotFoundError = class extends Error {
  constructor(token) {
    super(`Token ${token} not found`);
    this.name = "TokenNotFoundError";
  }
};
var findRunElementPathWithToken = (paragraphElement, token) => {
  const run = renderParagraphNode({
    element: paragraphElement,
    index: 0,
    parent: void 0
  }).runs.find(({ parts }) => parts.some(({ text }) => text.includes(token)));
  if (!run) throw new TokenNotFoundError(token);
  return run.path;
};
var splitRunElement = (runElement, token) => {
  var _runElement$elements$, _runElement$elements;
  let splitIndex = -1;
  const splitElements = (_runElement$elements$ = (_runElement$elements = runElement.elements) === null || _runElement$elements === void 0 ? void 0 : _runElement$elements.map((e, i3) => {
    if (splitIndex !== -1) return e;
    if (e.type === "element" && e.name === "w:t") {
      var _e$elements$0$text, _e$elements;
      const splitText = ((_e$elements$0$text = (_e$elements = e.elements) === null || _e$elements === void 0 || (_e$elements = _e$elements[0]) === null || _e$elements === void 0 ? void 0 : _e$elements.text) !== null && _e$elements$0$text !== void 0 ? _e$elements$0$text : "").split(token);
      const newElements = splitText.map((t) => _objectSpread2(_objectSpread2(_objectSpread2({}, e), patchSpaceAttribute(e)), {}, { elements: createTextElementContents(t) }));
      if (splitText.length > 1) splitIndex = i3;
      return newElements;
    } else return e;
  }).flat()) !== null && _runElement$elements$ !== void 0 ? _runElement$elements$ : [];
  return {
    left: _objectSpread2(_objectSpread2({}, JSON.parse(JSON.stringify(runElement))), {}, { elements: splitElements.slice(0, splitIndex + 1) }),
    right: _objectSpread2(_objectSpread2({}, JSON.parse(JSON.stringify(runElement))), {}, { elements: splitElements.slice(splitIndex + 1) })
  };
};
var elementsToWrapper = (wrapper) => {
  var _wrapper$element$elem, _wrapper$element$elem2;
  return (_wrapper$element$elem = (_wrapper$element$elem2 = wrapper.element.elements) === null || _wrapper$element$elem2 === void 0 ? void 0 : _wrapper$element$elem2.map((e, i3) => ({
    element: e,
    index: i3,
    parent: wrapper
  }))) !== null && _wrapper$element$elem !== void 0 ? _wrapper$element$elem : [];
};
var traverse = (node, isSearched2 = () => true) => {
  const renderedParagraphs = [];
  const queue = [...elementsToWrapper({
    element: node,
    index: 0,
    parent: void 0
  })];
  for (const currentNode of queue) {
    if (currentNode.element.name === "w:p") renderedParagraphs.push(renderParagraphNode(currentNode));
    for (const child2 of elementsToWrapper(currentNode)) if (isSearched2(child2.element)) queue.push(child2);
  }
  return renderedParagraphs;
};
var textIn = (element, texts) => {
  var _element$elements;
  const known = texts.get(element);
  if (known !== void 0) return known;
  const text = (element.name === "w:p" ? traverse({ elements: [element] }).map((paragraph) => paragraph.text) : ((_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : []).map((child2) => textIn(child2, texts))).join("\n");
  texts.set(element, text);
  return text;
};
var forgetTextsOnPath = (texts, node, path) => {
  let element = node;
  texts.delete(element);
  for (const index of path.slice(1)) {
    element = element.elements[index];
    texts.delete(element);
  }
};
var findLocationOfText = (node, text, texts) => {
  if (texts) textIn(node, texts);
  return traverse(node, (element) => {
    var _texts$get$includes, _texts$get;
    return (_texts$get$includes = texts === null || texts === void 0 || (_texts$get = texts.get(element)) === null || _texts$get === void 0 ? void 0 : _texts$get.includes(text)) !== null && _texts$get$includes !== void 0 ? _texts$get$includes : true;
  }).filter((p) => p.text.includes(text));
};
var shapeTypeIdOf = (element) => {
  var _element$attributes;
  return element.name === "v:shapetype" && ((_element$attributes = element.attributes) === null || _element$attributes === void 0 ? void 0 : _element$attributes.id) !== void 0 ? String(element.attributes.id) : void 0;
};
var findShapeTypeIds = (element) => {
  var _element$elements;
  const id = shapeTypeIdOf(element);
  return [...id === void 0 ? [] : [id], ...((_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : []).flatMap(findShapeTypeIds)];
};
var removeShapeTypesIn = (part) => {
  const idsInPart = new Set(findShapeTypeIds(part));
  const remove = (element) => {
    const id = shapeTypeIdOf(element);
    if (id !== void 0) {
      if (idsInPart.has(id)) return [];
      idsInPart.add(id);
      return [element];
    }
    return [element.elements === void 0 ? element : _objectSpread2(_objectSpread2({}, element), {}, { elements: element.elements.flatMap(remove) })];
  };
  return (elements) => elements.flatMap(remove);
};
var BODY_PATH = "word/document.xml";
var COMMENTS = {
  path: "word/comments.xml",
  relationshipType: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/comments",
  contentType: "application/vnd.openxmlformats-officedocument.wordprocessingml.comments+xml",
  create: () => new Comments({ children: [] })
};
var COMMENT_ELEMENTS = [
  "w:comment",
  "w:commentRangeStart",
  "w:commentRangeEnd",
  "w:commentReference"
];
var SPLIT_TOKEN$1 = "\uFFFF";
var isPlainTextControl = (element) => {
  var _element$elements;
  return element.name === "w:sdt" && !!((_element$elements = element.elements) === null || _element$elements === void 0 || (_element$elements = _element$elements.find((child2) => child2.name === "w:sdtPr")) === null || _element$elements === void 0 || (_element$elements = _element$elements.elements) === null || _element$elements === void 0 ? void 0 : _element$elements.some((property) => property.name === "w:text"));
};
var paragraphsWith = (body, text) => traverse(body).filter((paragraph) => paragraph.text.includes(text)).map(({ pathToParagraph }) => pathToParagraph.slice(1).reduce((chain, index) => [...chain, chain[chain.length - 1].elements[index]], [body])).filter((chain) => !chain.some((element) => element.name === "w:txbxContent" || isPlainTextControl(element))).map((chain) => chain[chain.length - 1]);
var renderParagraph = (paragraph) => renderParagraphNode({
  element: paragraph,
  index: 0,
  parent: void 0
});
var BREAKS = /* @__PURE__ */ new Set([
  "w:tab",
  "w:ptab",
  "w:br",
  "w:cr"
]);
var breaksIn = (paragraph, { runs }) => {
  const breaks = [];
  for (const { path, parts, start } of runs) {
    var _elementAtPath$elemen;
    const textLengthAt = new Map(parts.map(({ index, text }) => [index, text.length]));
    const elements = (_elementAtPath$elemen = elementAtPath(paragraph, path).elements) !== null && _elementAtPath$elemen !== void 0 ? _elementAtPath$elemen : [];
    let at = start;
    for (let index = 0; index < elements.length; index++) {
      var _textLengthAt$get;
      if (BREAKS.has(elements[index].name)) breaks.push(at);
      at += (_textLengthAt$get = textLengthAt.get(index)) !== null && _textLengthAt$get !== void 0 ? _textLengthAt$get : 0;
    }
  }
  return breaks;
};
var startsOf = (text, paragraphText, breaks) => {
  const starts = [];
  let next = 0;
  let start = paragraphText.indexOf(text);
  while (start !== -1) {
    while (next < breaks.length && breaks[next] <= start) next++;
    const end = start + text.length;
    if (next < breaks.length && breaks[next] < end) start = paragraphText.indexOf(text, start + 1);
    else {
      starts.push(start);
      start = paragraphText.indexOf(text, end);
    }
  }
  return starts;
};
var hasContent = (run) => run.elements.some((element) => {
  var _element$elements2;
  return element.type === "element" && element.name !== "w:rPr" && !(element.name === "w:t" && !((_element$elements2 = element.elements) === null || _element$elements2 === void 0 ? void 0 : _element$elements2.length));
});
var withoutBookmarks = (elements) => elements.filter(({ name }) => name !== "w:bookmarkStart" && name !== "w:bookmarkEnd").map((element) => element.elements ? _objectSpread2(_objectSpread2({}, element), {}, { elements: [...withoutBookmarks(element.elements)] }) : element);
var insertAtCharacter = (paragraph, index, side, elements) => {
  const [{ run, part }] = renderParagraph(paragraph).runs.flatMap((renderedRun) => renderedRun.parts.filter(({ start, end }) => start <= index && index <= end).map((textPart) => ({
    run: renderedRun,
    part: textPart
  })));
  const controlDepth = run.path.findIndex((_, depth) => isPlainTextControl(elementAtPath(paragraph, run.path.slice(0, depth + 1))));
  if (controlDepth !== -1) {
    const controlIndex = run.path[controlDepth];
    elementAtPath(paragraph, run.path.slice(0, controlDepth)).elements.splice(side === "before" ? controlIndex : controlIndex + 1, 0, ...elements);
    return;
  }
  const runElement = elementAtPath(paragraph, run.path);
  const offset = index - part.start + (side === "after" ? 1 : 0);
  runElement.elements[part.index].elements = createTextElementContents(part.text.slice(0, offset) + SPLIT_TOKEN$1 + part.text.slice(offset));
  const { left, right } = splitRunElement(runElement, SPLIT_TOKEN$1);
  const runProperties = runElement.elements.filter((element) => element.name === "w:rPr");
  const pieces = [
    left,
    ...elements,
    _objectSpread2(_objectSpread2({}, right), {}, { elements: [...runProperties, ...right.elements] })
  ];
  elementAtPath(paragraph, run.path.slice(0, -1)).elements.splice(run.path[run.path.length - 1], 1, ...pieces.filter((piece) => elements.includes(piece) || hasContent(piece)));
};
var commentIdsAfter = (parts) => {
  let highestId = [...parts.values()].flatMap((part) => findIds(part, COMMENT_ELEMENTS)).reduce((highest, id) => Math.max(highest, id), -1);
  return () => ++highestId;
};
var patchComments = (comments, parts, helpers) => {
  if (comments.some(({ text }) => !text)) throw new Error("A comment's text, which it is put on, must not be empty");
  if (comments.length === 0) return;
  const body = parts.get(BODY_PATH);
  const bodyContext = helpers.createContext(BODY_PATH);
  const nextId = commentIdsAfter(parts);
  const commentOfId = /* @__PURE__ */ new Map();
  for (const comment of comments) for (const paragraph of paragraphsWith(body, comment.text)) {
    const rendered = renderParagraph(paragraph);
    for (const start of startsOf(comment.text, rendered.text, breaksIn(paragraph, rendered))) {
      const id = nextId();
      commentOfId.set(id, comment);
      insertAtCharacter(paragraph, start + comment.text.length - 1, "after", [formatElement$1(new CommentRangeEnd(id), bodyContext), formatElement$1(new TextRun({ children: [new CommentReference(id)] }), bodyContext)]);
      insertAtCharacter(paragraph, start, "before", [formatElement$1(new CommentRangeStart(id), bodyContext)]);
    }
  }
  if (commentOfId.size === 0) return;
  helpers.markChanged(BODY_PATH);
  writeComments(commentOfId, parts, helpers);
};
var writeComments = (commentOfId, parts, helpers) => {
  const { createContext, renumberBookmarks, renumberDrawings, renumberFitText, renumberLists, useStyles } = helpers;
  const path = findOrAddPart(parts, COMMENTS, helpers);
  const context = createContext(path);
  const writtenOf = new Map([...new Set(commentOfId.values())].map((comment) => {
    var _written$elements;
    const { children, author, initials, date } = comment;
    const written = formatElement$1(new Comment({
      id: 0,
      children,
      author,
      initials,
      date
    }), context);
    const content = useStyles(renumberLists(renumberFitText(renumberBookmarks((_written$elements = written.elements) !== null && _written$elements !== void 0 ? _written$elements : []))));
    return [comment, _objectSpread2(_objectSpread2({}, written), {}, { elements: [...content] })];
  }));
  const removeShapeTypes = removeShapeTypesIn(parts.get(path));
  const firstIdOf = new Map([...commentOfId].reverse().map(([id, comment]) => [comment, id]));
  getFirstLevelElements(parts.get(path), "w:comments").push(...[...commentOfId].map(([id, comment]) => {
    const written = writtenOf.get(comment);
    const content = id === firstIdOf.get(comment) ? written.elements : withoutBookmarks(written.elements);
    return _objectSpread2(_objectSpread2({}, written), {}, {
      attributes: _objectSpread2(_objectSpread2({}, written.attributes), {}, { "w:id": String(id) }),
      elements: [...renumberDrawings(removeShapeTypes(content))]
    });
  }));
};
var PACKAGE_RELATIONSHIPS_PATH = "_rels/.rels";
var NAMESPACES = {
  cp: "http://schemas.openxmlformats.org/package/2006/metadata/core-properties",
  dc: "http://purl.org/dc/elements/1.1/"
};
var ELEMENTS = {
  title: {
    namespace: "dc",
    name: "title"
  },
  subject: {
    namespace: "dc",
    name: "subject"
  },
  creator: {
    namespace: "dc",
    name: "creator"
  },
  keywords: {
    namespace: "cp",
    name: "keywords"
  },
  description: {
    namespace: "dc",
    name: "description"
  },
  lastModifiedBy: {
    namespace: "cp",
    name: "lastModifiedBy"
  },
  revision: {
    namespace: "cp",
    name: "revision"
  }
};
var textOf = (value) => value === "" ? [] : [{
  type: "text",
  text: String(value)
}];
var prefixOf = (root, namespace, usualPrefix) => {
  var _Object$entries$find;
  const declaration = (_Object$entries$find = Object.entries(_objectSpread2({}, root.attributes)).find(([name, value]) => (name === "xmlns" || name.startsWith("xmlns:")) && value === namespace)) === null || _Object$entries$find === void 0 ? void 0 : _Object$entries$find[0];
  if (declaration === void 0) {
    var _root$attributes;
    let prefix = usualPrefix;
    for (let count = 1; ((_root$attributes = root.attributes) === null || _root$attributes === void 0 ? void 0 : _root$attributes[`xmlns:${prefix}`]) !== void 0; count++) prefix = `${usualPrefix}${count}`;
    root.attributes = _objectSpread2(_objectSpread2({}, root.attributes), {}, { [`xmlns:${prefix}`]: namespace });
    return `${prefix}:`;
  }
  return declaration === "xmlns" ? "" : `${declaration.slice(6)}:`;
};
var decode = (bytes) => {
  const encoding = bytes[0] === 255 && bytes[1] === 254 ? "utf-16le" : bytes[0] === 254 && bytes[1] === 255 ? "utf-16be" : "utf-8";
  return new TextDecoder(encoding).decode(bytes);
};
var readPart = (parts, binaryParts, path) => {
  var _part$declaration;
  const found = pathIn(path, parts, binaryParts);
  const bytes = binaryParts.get(found);
  if (bytes === void 0) return parts.get(found);
  const part = toJson(decode(bytes));
  if ((_part$declaration = part.declaration) === null || _part$declaration === void 0 ? void 0 : _part$declaration.attributes) part.declaration.attributes.encoding = "UTF-8";
  binaryParts.delete(found);
  parts.set(found, part);
  return part;
};
var CORE_PROPERTIES_PART = {
  relationshipType: "http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties",
  contentType: "application/vnd.openxmlformats-package.core-properties+xml",
  path: "docProps/core.xml",
  create: () => ({
    declaration: { attributes: {
      version: "1.0",
      encoding: "UTF-8",
      standalone: "yes"
    } },
    elements: [{
      type: "element",
      name: "cp:coreProperties",
      attributes: { "xmlns:cp": NAMESPACES.cp },
      elements: []
    }]
  })
};
var propertiesPathOf = (parts, binaryParts, { relationshipType, path }) => {
  var _readPart, _relationshipsOf$find;
  const relationshipsPath = pathIn(PACKAGE_RELATIONSHIPS_PATH, parts, binaryParts);
  const relationships = (_readPart = readPart(parts, binaryParts, relationshipsPath)) !== null && _readPart !== void 0 ? _readPart : createRelationshipFile();
  const target = (_relationshipsOf$find = relationshipsOf(relationships).find((relationship) => {
    var _relationship$attribu;
    return ((_relationship$attribu = relationship.attributes) === null || _relationship$attribu === void 0 ? void 0 : _relationship$attribu.Type) === relationshipType;
  })) === null || _relationshipsOf$find === void 0 || (_relationshipsOf$find = _relationshipsOf$find.attributes) === null || _relationshipsOf$find === void 0 ? void 0 : _relationshipsOf$find.Target;
  if (typeof target === "string") return pathIn(resolveTarget("", target), parts, binaryParts);
  appendRelationship(relationships, getNextRelationshipIndex(relationships), relationshipType, path);
  parts.set(relationshipsPath, relationships);
  return path;
};
var readPropertiesPart = (parts, binaryParts, propertiesPart, addContentTypeOverride) => {
  const path = propertiesPathOf(parts, binaryParts, propertiesPart);
  const existing = readPart(parts, binaryParts, path);
  if (existing !== void 0) return {
    path,
    part: existing
  };
  const part = propertiesPart.create();
  parts.set(path, part);
  addContentTypeOverride(propertiesPart.contentType, `/${path}`);
  return {
    path,
    part
  };
};
var patchCoreProperties = (parts, binaryParts, properties, { addContentTypeOverride }) => {
  var _part$elements, _root$elements;
  const { path, part } = readPropertiesPart(parts, binaryParts, CORE_PROPERTIES_PART, addContentTypeOverride);
  const root = (_part$elements = part.elements) === null || _part$elements === void 0 ? void 0 : _part$elements.find((element) => localName(element) === "coreProperties");
  if (root === void 0) throw new Error(`Could not find the core properties in ${path}`);
  (_root$elements = root.elements) !== null && _root$elements !== void 0 || (root.elements = []);
  for (const [key, { namespace, name }] of Object.entries(ELEMENTS)) {
    const value = properties[key];
    if (value === void 0) continue;
    const element = root.elements.find((item) => localName(item) === name);
    if (element) element.elements = textOf(value);
    else root.elements.push({
      type: "element",
      name: `${prefixOf(root, NAMESPACES[namespace], namespace)}${name}`,
      elements: textOf(value)
    });
  }
};
var formatter$2 = new Formatter();
var VARIANT_TYPES_NAMESPACE = "http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes";
var CUSTOM_PROPERTIES_PART = {
  relationshipType: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/custom-properties",
  contentType: "application/vnd.openxmlformats-officedocument.custom-properties+xml",
  path: "docProps/custom.xml",
  create: () => toJson(stringifyXmlable(formatter$2.format(new CustomProperties([])), { declaration: { standalone: "yes" } }))
};
var pidOf = (property) => {
  var _property$attributes;
  const pid = String((_property$attributes = property.attributes) === null || _property$attributes === void 0 ? void 0 : _property$attributes.pid).trim();
  return /^[+-]?\d+$/.test(pid) ? Number(pid) : 0;
};
var patchCustomProperties = (parts, binaryParts, properties, { addContentTypeOverride }) => {
  var _part$elements, _root$elements;
  const { path, part } = readPropertiesPart(parts, binaryParts, CUSTOM_PROPERTIES_PART, addContentTypeOverride);
  const root = (_part$elements = part.elements) === null || _part$elements === void 0 ? void 0 : _part$elements.find((element) => localName(element) === "Properties");
  if (root === void 0) throw new Error(`Could not find the custom properties in ${path}`);
  (_root$elements = root.elements) !== null && _root$elements !== void 0 || (root.elements = []);
  const prefix = root.name.slice(0, root.name.indexOf(":") + 1);
  const valuePrefix = prefixOf(root, VARIANT_TYPES_NAMESPACE, "vt");
  let nextPid = root.elements.reduce((highest, element) => Math.max(highest, pidOf(element)), 1) + 1;
  for (const property of properties) {
    const index = root.elements.findIndex((item) => {
      var _item$attributes;
      return localName(item) === "property" && ((_item$attributes = item.attributes) === null || _item$attributes === void 0 || (_item$attributes = _item$attributes.name) === null || _item$attributes === void 0 ? void 0 : _item$attributes.toString().toLowerCase()) === property.name.toLowerCase();
    });
    const replacedPid = index === -1 ? 0 : pidOf(root.elements[index]);
    const pid = replacedPid >= 2 ? replacedPid : nextPid++;
    const [element] = toJson(stringifyXmlable(formatter$2.format(new CustomProperty(pid, property)))).elements;
    element.name = `${prefix}${element.name}`;
    for (const value of element.elements) value.name = `${valuePrefix}${localName(value)}`;
    if (index === -1) root.elements.push(element);
    else root.elements[index] = element;
  }
};
var bookmarkIdOf = (element) => {
  var _element$attributes;
  if (element.name !== "w:bookmarkStart" && element.name !== "w:bookmarkEnd") return;
  const id = Number((_element$attributes = element.attributes) === null || _element$attributes === void 0 ? void 0 : _element$attributes["w:id"]);
  return Number.isInteger(id) ? id : void 0;
};
var findBookmarkIds = (element) => {
  var _element$elements;
  const id = bookmarkIdOf(element);
  return [...id === void 0 ? [] : [id], ...((_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : []).flatMap(findBookmarkIds)];
};
var renumberBookmarksAvoiding = (idsInDocument) => {
  const newIds = /* @__PURE__ */ new Map();
  let highestId = idsInDocument.reduce((highest, id) => Math.max(highest, id), 0);
  const newIdFor = (id) => {
    const knownId = newIds.get(id);
    if (knownId !== void 0) return knownId;
    highestId++;
    newIds.set(id, highestId);
    return highestId;
  };
  const renumber = (element) => {
    const id = bookmarkIdOf(element);
    return _objectSpread2(_objectSpread2(_objectSpread2({}, element), id === void 0 ? {} : { attributes: _objectSpread2(_objectSpread2({}, element.attributes), {}, { "w:id": String(newIdFor(id)) }) }), element.elements === void 0 ? {} : { elements: element.elements.map(renumber) });
  };
  return (elements) => elements.map(renumber);
};
var appendContentType = (element, contentType, extension) => {
  const { elements, nameOf: nameOf2 } = packageElementsOf(element, "Types");
  if (elements.some((el) => {
    var _el$attributes, _el$attributes2;
    return el.type === "element" && localName(el) === "Default" && (el === null || el === void 0 || (_el$attributes = el.attributes) === null || _el$attributes === void 0 ? void 0 : _el$attributes.ContentType) === contentType && (el === null || el === void 0 || (_el$attributes2 = el.attributes) === null || _el$attributes2 === void 0 ? void 0 : _el$attributes2.Extension) === extension;
  })) return;
  elements.push({
    attributes: {
      ContentType: contentType,
      Extension: extension
    },
    name: nameOf2("Default"),
    type: "element"
  });
};
var appendContentTypeOverride = (element, contentType, partName) => {
  const { elements, nameOf: nameOf2 } = packageElementsOf(element, "Types");
  if (elements.some((el) => {
    var _el$attributes3;
    return el.type === "element" && localName(el) === "Override" && isSamePart(String((_el$attributes3 = el.attributes) === null || _el$attributes3 === void 0 ? void 0 : _el$attributes3.PartName), partName);
  })) return;
  elements.push({
    attributes: {
      ContentType: contentType,
      PartName: partName
    },
    name: nameOf2("Override"),
    type: "element"
  });
};
var removeContentTypeOverride = (element, partName) => {
  var _element$elements;
  const types = (_element$elements = element.elements) === null || _element$elements === void 0 ? void 0 : _element$elements.find((el) => localName(el) === "Types");
  if ((types === null || types === void 0 ? void 0 : types.elements) === void 0) return;
  types.elements = types.elements.filter((el) => {
    var _el$attributes$PartNa, _el$attributes4;
    return !(localName(el) === "Override" && isSamePart(String((_el$attributes$PartNa = (_el$attributes4 = el.attributes) === null || _el$attributes4 === void 0 ? void 0 : _el$attributes4.PartName) !== null && _el$attributes$PartNa !== void 0 ? _el$attributes$PartNa : ""), partName));
  });
};
var DRAWINGS = /* @__PURE__ */ new Set(["wp:inline", "wp:anchor"]);
var ID_ELEMENTS = /* @__PURE__ */ new Set([
  "wp:docPr",
  "wps:cNvPr",
  "wpg:cNvPr",
  "pic:cNvPr"
]);
var REFERENCE_ELEMENTS = /* @__PURE__ */ new Set(["a:stCxn", "a:endCxn"]);
var idOf$1 = (element, names) => {
  var _element$name, _element$attributes;
  if (!names.has((_element$name = element.name) !== null && _element$name !== void 0 ? _element$name : "")) return;
  const id = Number((_element$attributes = element.attributes) === null || _element$attributes === void 0 ? void 0 : _element$attributes.id);
  return Number.isInteger(id) && !(element.name === "pic:cNvPr" && id === 0) ? id : void 0;
};
var findDrawingIds = (element) => {
  var _element$elements;
  const id = idOf$1(element, ID_ELEMENTS);
  return [...id === void 0 ? [] : [id], ...((_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : []).flatMap(findDrawingIds)];
};
var ownIdsOf = (drawing) => {
  const idsIn = (element) => {
    var _element$elements2;
    const id = idOf$1(element, ID_ELEMENTS);
    return [...id === void 0 ? [] : [id], ...((_element$elements2 = element.elements) !== null && _element$elements2 !== void 0 ? _element$elements2 : []).flatMap((child2) => {
      var _child$name;
      return DRAWINGS.has((_child$name = child2.name) !== null && _child$name !== void 0 ? _child$name : "") ? [] : idsIn(child2);
    })];
  };
  return idsIn(drawing);
};
var renumberDrawingsAvoiding = (idsInDocument) => {
  let highestId = idsInDocument.reduce((highest, id) => Math.max(highest, id), 0);
  const renumberDrawing = (drawing) => {
    const newIds = new Map([...new Set(ownIdsOf(drawing))].map((id) => [id, ++highestId]));
    const renumberIn = (element) => {
      var _element$name2, _idOf;
      if (element !== drawing && DRAWINGS.has((_element$name2 = element.name) !== null && _element$name2 !== void 0 ? _element$name2 : "")) return renumberDrawing(element);
      const id = (_idOf = idOf$1(element, ID_ELEMENTS)) !== null && _idOf !== void 0 ? _idOf : idOf$1(element, REFERENCE_ELEMENTS);
      const newId = id === void 0 ? void 0 : newIds.get(id);
      return _objectSpread2(_objectSpread2(_objectSpread2({}, element), newId === void 0 ? {} : { attributes: _objectSpread2(_objectSpread2({}, element.attributes), {}, { id: String(newId) }) }), element.elements === void 0 ? {} : { elements: element.elements.map(renumberIn) });
    };
    return renumberIn(drawing);
  };
  const renumber = (element) => {
    var _element$name3;
    return DRAWINGS.has((_element$name3 = element.name) !== null && _element$name3 !== void 0 ? _element$name3 : "") ? renumberDrawing(element) : _objectSpread2(_objectSpread2({}, element), element.elements === void 0 ? {} : { elements: element.elements.map(renumber) });
  };
  return (elements) => elements.map(renumber);
};
var fitTextIdOf = (element) => {
  var _element$attributes;
  if (element.name !== "w:fitText") return;
  const id = Number((_element$attributes = element.attributes) === null || _element$attributes === void 0 ? void 0 : _element$attributes["w:id"]);
  return Number.isInteger(id) && id < 0 ? id : void 0;
};
var findFitTextIds = (element) => {
  var _element$elements;
  const id = fitTextIdOf(element);
  return [...id === void 0 ? [] : [id], ...((_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : []).flatMap(findFitTextIds)];
};
var renumberFitTextAvoiding = (idsInDocument) => {
  const newIds = /* @__PURE__ */ new Map();
  let lowestId = idsInDocument.reduce((lowest, id) => Math.min(lowest, id), 0);
  const newIdFor = (id) => {
    const knownId = newIds.get(id);
    if (knownId !== void 0) return knownId;
    lowestId--;
    newIds.set(id, lowestId);
    return lowestId;
  };
  const renumber = (element) => {
    const id = fitTextIdOf(element);
    return _objectSpread2(_objectSpread2(_objectSpread2({}, element), id === void 0 ? {} : { attributes: _objectSpread2(_objectSpread2({}, element.attributes), {}, { "w:id": String(newIdFor(id)) }) }), element.elements === void 0 ? {} : { elements: element.elements.map(renumber) });
  };
  return (elements) => elements.map(renumber);
};
var formatter$1 = new Formatter();
var DOCUMENT_PATH$2 = "word/document.xml";
var NUMBERING_PATH = "word/numbering.xml";
var NUMBERING_CONTENT_TYPE = "application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml";
var NUMBERING_RELATIONSHIP = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering";
var OLDER_BULLET_NUM_ID = "1";
var formatElement = (component, context) => toJson(stringifyXmlable(formatter$1.format(component, context))).elements[0];
var highestOf = (ids) => ids.reduce((highest, id) => Math.max(highest, id), 0);
var patchNumbering = (numbering, parts, { createContext, addContentTypeOverride }) => {
  const newNumIds = /* @__PURE__ */ new Map();
  let highestNumId;
  const numberingRelationship = () => relationshipsOf(parts.get(pathIn(relationshipsPathOf(DOCUMENT_PATH$2), parts))).find((element) => {
    var _element$attributes;
    return ((_element$attributes = element.attributes) === null || _element$attributes === void 0 ? void 0 : _element$attributes.Type) === NUMBERING_RELATIONSHIP;
  });
  const numberingPath = (relationship = numberingRelationship()) => pathIn(relationship ? resolveTarget(DOCUMENT_PATH$2, String(relationship.attributes.Target)) : NUMBERING_PATH, parts);
  const idsInTemplate = (name, attribute2) => {
    var _parts$get;
    return getFirstLevelElements((_parts$get = parts.get(numberingPath())) !== null && _parts$get !== void 0 ? _parts$get : {}, "w:numbering").filter((element) => element.name === name).map((element) => Number(element.attributes[attribute2]));
  };
  const listOf = (numId) => {
    if (numId === OLDER_BULLET_NUM_ID) return numbering.ConcreteNumbering.find(({ reference }) => reference === BULLET_LIST_REFERENCE);
    if (!numId.startsWith("{")) return;
    const placeholder = escapeAttribute(numId);
    const list = numbering.ConcreteNumbering.find(({ reference, instance }) => placeholder === escapeAttribute(`{${reference}-${instance}}`));
    if (!list) {
      const reference = numId.slice(1, -1).replace(/-\d+$/, "");
      throw new Error(`A paragraph uses the numbering "${reference}", which isn't in the numbering option. Add it there with its levels, as in a Document`);
    }
    return list;
  };
  const newNumIdOf = (list) => {
    var _highestNumId;
    const knownId = newNumIds.get(list.numId);
    if (knownId !== void 0) return knownId;
    highestNumId = ((_highestNumId = highestNumId) !== null && _highestNumId !== void 0 ? _highestNumId : highestOf(idsInTemplate("w:num", "w:numId"))) + 1;
    newNumIds.set(list.numId, highestNumId);
    return highestNumId;
  };
  const renumber = (element) => {
    const list = element.name === "w:numId" ? listOf(String(element.attributes["w:val"])) : void 0;
    if (list === void 0) return element.elements === void 0 ? element : _objectSpread2(_objectSpread2({}, element), {}, { elements: element.elements.map(renumber) });
    return _objectSpread2(_objectSpread2({}, element), {}, { attributes: _objectSpread2(_objectSpread2({}, element.attributes), {}, { "w:val": String(newNumIdOf(list)) }) });
  };
  const findOrAddPart2 = (written) => {
    const relationship = numberingRelationship();
    const path = numberingPath(relationship);
    if (!parts.has(path)) {
      parts.set(path, {
        declaration: { attributes: {
          version: "1.0",
          encoding: "UTF-8",
          standalone: "yes"
        } },
        elements: [_objectSpread2(_objectSpread2({}, written), {}, { elements: [] })]
      });
      addContentTypeOverride(NUMBERING_CONTENT_TYPE, `/${path}`);
    }
    if (!relationship) createContext(DOCUMENT_PATH$2).viewWrapper.Relationships.addRelationship(uniqueId(), NUMBERING_RELATIONSHIP, relativeTarget(DOCUMENT_PATH$2, path));
    return path;
  };
  const write2 = () => {
    var _root$attributes$mcI, _root$attributes;
    if (newNumIds.size === 0) return;
    const written = formatElement(numbering, createContext(numberingPath()));
    const abstractNumIdOf = (list) => Number(list.elements.find((element) => element.name === "w:abstractNumId").attributes["w:val"]);
    const lists = written.elements.filter((element) => element.name === "w:num" && newNumIds.has(Number(element.attributes["w:numId"])));
    const highestAbstractNumId = highestOf(idsInTemplate("w:abstractNum", "w:abstractNumId"));
    const newAbstractNumIds = new Map([...new Set(lists.map(abstractNumIdOf))].map((id, index) => [id, highestAbstractNumId + index + 1]));
    const abstractLists = written.elements.flatMap((element) => {
      const newId = element.name === "w:abstractNum" ? newAbstractNumIds.get(Number(element.attributes["w:abstractNumId"])) : void 0;
      return newId === void 0 ? [] : [_objectSpread2(_objectSpread2({}, element), {}, { attributes: _objectSpread2(_objectSpread2({}, element.attributes), {}, { "w:abstractNumId": String(newId) }) })];
    });
    const path = findOrAddPart2(written);
    const root = parts.get(path).elements.find((element) => element.name === "w:numbering");
    root.attributes = _objectSpread2(_objectSpread2(_objectSpread2({}, Object.fromEntries(Object.entries(written.attributes).filter(([name]) => name.startsWith("xmlns:")))), root.attributes), {}, { "mc:Ignorable": [.../* @__PURE__ */ new Set([...String((_root$attributes$mcI = (_root$attributes = root.attributes) === null || _root$attributes === void 0 ? void 0 : _root$attributes["mc:Ignorable"]) !== null && _root$attributes$mcI !== void 0 ? _root$attributes$mcI : "").split(" "), ...String(written.attributes["mc:Ignorable"]).split(" ")])].filter((prefix) => prefix !== "").join(" ") });
    const elements = getFirstLevelElements(parts.get(path), "w:numbering");
    const firstIndexOf = (names) => {
      const index = elements.findIndex((element) => names.includes(element.name));
      return index === -1 ? elements.length : index;
    };
    elements.splice(firstIndexOf(["w:num", "w:numIdMacAtCleanup"]), 0, ...abstractLists);
    elements.splice(firstIndexOf(["w:numIdMacAtCleanup"]), 0, ...lists.map((list) => _objectSpread2(_objectSpread2({}, list), {}, {
      attributes: _objectSpread2(_objectSpread2({}, list.attributes), {}, { "w:numId": String(newNumIds.get(Number(list.attributes["w:numId"]))) }),
      elements: list.elements.map((element) => element.name === "w:abstractNumId" ? _objectSpread2(_objectSpread2({}, element), {}, { attributes: { "w:val": String(newAbstractNumIds.get(abstractNumIdOf(list))) } }) : element)
    })));
  };
  return {
    renumber: (elements) => elements.map(renumber),
    write: write2
  };
};
var formatter = new Formatter();
var STYLES_PATH$1 = "word/styles.xml";
var REFERENCES = /* @__PURE__ */ new Set([
  "w:pStyle",
  "w:rStyle",
  "w:tblStyle",
  "w:basedOn",
  "w:next",
  "w:link"
]);
var idOf = (style) => {
  var _style$attributes;
  return String((_style$attributes = style.attributes) === null || _style$attributes === void 0 ? void 0 : _style$attributes["w:styleId"]);
};
var nameOf = (style) => {
  var _style$elements;
  const name = (_style$elements = style.elements) === null || _style$elements === void 0 || (_style$elements = _style$elements.find((element) => element.name === "w:name")) === null || _style$elements === void 0 || (_style$elements = _style$elements.attributes) === null || _style$elements === void 0 ? void 0 : _style$elements["w:val"];
  return name === void 0 ? void 0 : String(name).toLowerCase();
};
var childOf$1 = (element, name) => {
  var _element$elements;
  return element === null || element === void 0 || (_element$elements = element.elements) === null || _element$elements === void 0 ? void 0 : _element$elements.find((child2) => child2.name === name);
};
var sizeIn = (runProperties) => {
  var _childOf;
  const size = Number((_childOf = childOf$1(runProperties, "w:sz")) === null || _childOf === void 0 || (_childOf = _childOf.attributes) === null || _childOf === void 0 ? void 0 : _childOf["w:val"]);
  return Number.isNaN(size) ? void 0 : size;
};
var normalSizeOf = (elements) => {
  var _styles$find, _sizeIn;
  const styles = elements.filter((element) => element.name === "w:style");
  const normal = (_styles$find = styles.find((style) => idOf(style) === "Normal")) !== null && _styles$find !== void 0 ? _styles$find : styles.find((style) => {
    var _style$attributes2;
    return ((_style$attributes2 = style.attributes) === null || _style$attributes2 === void 0 ? void 0 : _style$attributes2["w:type"]) === "paragraph" && nameOf(style) === "normal";
  });
  const defaults = elements.find((element) => element.name === "w:docDefaults");
  return (_sizeIn = sizeIn(childOf$1(normal, "w:rPr"))) !== null && _sizeIn !== void 0 ? _sizeIn : sizeIn(childOf$1(childOf$1(defaults, "w:rPrDefault"), "w:rPr"));
};
var formatDefaultStyles = (context, normalSize) => new Map(Object.values(createDefaultStyles({ document: { run: { size: normalSize } } })).map((style) => toJson(stringifyXmlable(formatter.format(style, context))).elements[0]).filter((style) => style.name === "w:style").map((style) => [idOf(style), style]));
var patchStyles = (parts, createContext) => {
  var _parts$get;
  const templateElements = getFirstLevelElements((_parts$get = parts.get(STYLES_PATH$1)) !== null && _parts$get !== void 0 ? _parts$get : {}, "w:styles");
  const templateStyles = templateElements.filter((element) => element.name === "w:style");
  const templateIds = new Set(templateStyles.map(idOf));
  let defaultStyles;
  const defaultStyleOf = (id) => {
    var _defaultStyles;
    (_defaultStyles = defaultStyles) !== null && _defaultStyles !== void 0 || (defaultStyles = formatDefaultStyles(createContext(STYLES_PATH$1), normalSizeOf(templateElements)));
    return defaultStyles.get(id);
  };
  const missingIds = /* @__PURE__ */ new Set();
  const idsInDocument = /* @__PURE__ */ new Map();
  const findIdInDocument = (id) => {
    const style = templateIds.has(id) ? void 0 : defaultStyleOf(id);
    if (style === void 0) return id;
    const sameStyle = templateStyles.find((templateStyle) => {
      var _templateStyle$attrib, _style$attributes3;
      return ((_templateStyle$attrib = templateStyle.attributes) === null || _templateStyle$attrib === void 0 ? void 0 : _templateStyle$attrib["w:type"]) === ((_style$attributes3 = style.attributes) === null || _style$attributes3 === void 0 ? void 0 : _style$attributes3["w:type"]) && nameOf(templateStyle) === nameOf(style);
    });
    if (sameStyle !== void 0) return idOf(sameStyle);
    missingIds.add(id);
    return id;
  };
  const idInDocument = (id) => {
    if (!idsInDocument.has(id)) idsInDocument.set(id, findIdInDocument(id));
    return idsInDocument.get(id);
  };
  const withIdsInDocument = (element) => {
    var _element$name;
    if (REFERENCES.has((_element$name = element.name) !== null && _element$name !== void 0 ? _element$name : "")) return _objectSpread2(_objectSpread2({}, element), {}, { attributes: _objectSpread2(_objectSpread2({}, element.attributes), {}, { "w:val": idInDocument(String(element.attributes["w:val"])) }) });
    return element.elements === void 0 ? element : _objectSpread2(_objectSpread2({}, element), {}, { elements: element.elements.map(withIdsInDocument) });
  };
  const write2 = () => {
    const stylesPart = parts.get(STYLES_PATH$1);
    if (!stylesPart) return;
    const styles = getFirstLevelElements(stylesPart, "w:styles");
    const ids = new Set(styles.map(idOf));
    for (const id of missingIds) if (!ids.has(id)) {
      ids.add(id);
      styles.push(withIdsInDocument(defaultStyleOf(id)));
    }
  };
  return {
    use: (elements) => elements.map(withIdsInDocument),
    write: write2
  };
};
var isUtf16 = (bytes) => bytes[0] === 255 && bytes[1] === 254 || bytes[0] === 254 && bytes[1] === 255;
var readThemeColors = (files) => {
  var _find;
  const path = themePathOf(files, "word/document.xml");
  const theme = path === void 0 ? void 0 : (_find = [...files].find(([name]) => isSamePart(name, path))) === null || _find === void 0 ? void 0 : _find[1];
  return theme === void 0 || isUtf16(theme) ? void 0 : themeColorValues(readThemeColorValues(decodeUtf8(theme)));
};
var imageReplacer = new ImageReplacer();
var UTF16LE = new Uint8Array([255, 254]);
var UTF16BE = new Uint8Array([254, 255]);
var DOCUMENT_PATH$1 = "word/document.xml";
var CONTENT_PART_ROOTS = /* @__PURE__ */ new Set([
  "w:document",
  "w:hdr",
  "w:ftr",
  "w:footnotes",
  "w:endnotes",
  "w:comments"
]);
var compareByteArrays = (a, b) => {
  if (a.length !== b.length) return false;
  for (let i3 = 0; i3 < a.length; i3++) if (a[i3] !== b[i3]) return false;
  return true;
};
var addNamespaces = (part) => {
  var _part$elements;
  const root = (_part$elements = part.elements) === null || _part$elements === void 0 ? void 0 : _part$elements.find((element) => {
    var _element$name;
    return CONTENT_PART_ROOTS.has((_element$name = element.name) !== null && _element$name !== void 0 ? _element$name : "");
  });
  if ((root === null || root === void 0 ? void 0 : root.attributes) === void 0) return;
  for (const ns of [
    "mc",
    "wp",
    "r",
    "w15",
    "m",
    "v",
    "o"
  ]) root.attributes[`xmlns:${ns}`] = DocumentAttributeNamespaces[ns];
  root.attributes["mc:Ignorable"] = `${root.attributes["mc:Ignorable"] || ""} w15`.trim();
};
var openPackage = (files, { footnotes, endnotes, numbering = { config: [] } } = {}) => {
  const themeColors = readThemeColors(files);
  const contentTypeOverrides = [];
  const addContentTypeOverride = (contentType, partName) => {
    contentTypeOverrides.push({
      contentType,
      partName
    });
  };
  const packageParts = new PackageParts({ addOverride: addContentTypeOverride }, new Set([...files.keys()].filter((path) => path.startsWith("word/")).map((path) => path.slice(5))));
  const file = {
    Media: new Media((extension) => packageParts.takePath("media", "image", extension)),
    Numbering: new Numbering(numbering),
    Theme: themeColors && { Colors: themeColors },
    FootNotes: { View: { idOf: (reference, note, context) => carryNote("footnotes", reference, note, context) } },
    Endnotes: { View: { idOf: (reference, note, context) => carryNote("endnotes", reference, note, context) } },
    PackageParts: packageParts
  };
  const parts = /* @__PURE__ */ new Map();
  const binaryParts = /* @__PURE__ */ new Map();
  for (const [path, bytes] of files) {
    const startBytes = bytes.slice(0, 2);
    if (compareByteArrays(startBytes, UTF16LE) || compareByteArrays(startBytes, UTF16BE) || !path.endsWith(".xml") && !isRelationshipsPath(path)) binaryParts.set(path, bytes);
    else parts.set(path, toJson(decodeUtf8(bytes)));
  }
  const parsedPaths = new Set(parts.keys());
  const changedPaths = /* @__PURE__ */ new Set();
  const markChanged = (path) => {
    changedPaths.add(path);
  };
  const renumberBookmarks = renumberBookmarksAvoiding([...parts.values()].flatMap(findBookmarkIds));
  const renumberDrawings = renumberDrawingsAvoiding([...parts.values()].flatMap(findDrawingIds));
  const renumberFitText = renumberFitTextAvoiding([...parts.values()].flatMap(findFitTextIds));
  const relationshipAdditions = [];
  const addRelationship = (relationship) => {
    relationshipAdditions.push(relationship);
  };
  const viewWrappers = /* @__PURE__ */ new Map();
  const viewWrapperOf = (path) => {
    const existing = viewWrappers.get(path);
    if (existing) return existing;
    const viewWrapper = { Relationships: { addRelationship: (id, type, target, targetMode) => addRelationship({
      path,
      id,
      type,
      target,
      targetMode
    }) } };
    viewWrappers.set(path, viewWrapper);
    return viewWrapper;
  };
  const createContext = (path) => ({
    file,
    viewWrapper: viewWrapperOf(path),
    stack: []
  });
  const styles = patchStyles(parts, createContext);
  const lists = patchNumbering(file.Numbering, parts, {
    createContext,
    addContentTypeOverride
  });
  const helpers = {
    createContext,
    addContentTypeOverride,
    markChanged,
    renumberBookmarks,
    renumberDrawings,
    renumberFitText,
    renumberLists: lists.renumber,
    useStyles: styles.use
  };
  const notes = patchNotes({
    footnotes,
    endnotes
  }, parts, helpers);
  const carryNote = (kind, reference, note, context) => context.viewWrapper === viewWrapperOf(DOCUMENT_PATH$1) ? notes.carry(kind, reference, note) : void 0;
  const prepareContentFor = (path) => {
    const removeShapeTypes = removeShapeTypesIn(parts.get(path));
    return (elements) => {
      markChanged(path);
      return styles.use(lists.renumber(notes.renumber(renumberFitText(renumberBookmarks(renumberDrawings(removeShapeTypes(elements)))))));
    };
  };
  const findOrAddRelationships = (path) => {
    var _parts$get;
    const relationshipsPath = pathIn(relationshipsPathOf(path), parts);
    const relationships = (_parts$get = parts.get(relationshipsPath)) !== null && _parts$get !== void 0 ? _parts$get : createRelationshipFile();
    parts.set(relationshipsPath, relationships);
    return relationships;
  };
  let hasMedia = false;
  const writePictures = () => {
    const additions = [];
    for (const [path, part] of parts) {
      const images = viewWrappers.has(path) ? imageReplacer.getMediaData(JSON.stringify(part), file.Media) : [];
      if (images.length > 0) additions.push({
        path,
        images
      });
    }
    hasMedia = additions.length > 0;
    for (const { path, images } of additions) {
      const relationships = findOrAddRelationships(path);
      const index = getNextRelationshipIndex(relationships);
      const newJson = imageReplacer.replace(JSON.stringify(parts.get(path)), images, index);
      parts.set(path, JSON.parse(newJson));
      images.forEach(({ fileName }, i3) => appendRelationship(relationships, index + i3, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", relativeTarget(path, `word/media/${fileName}`)));
    }
  };
  const writeReferences = () => {
    notes.write();
    lists.write();
    styles.write();
    writePictures();
    for (const { path, id, type, target, targetMode } of relationshipAdditions) appendRelationship(findOrAddRelationships(path), id, type, target, targetMode);
  };
  const writeContentTypes = () => {
    if (!hasMedia && contentTypeOverrides.length === 0) return;
    const contentTypes = readPart(parts, binaryParts, "[Content_Types].xml");
    if (!contentTypes) throw new Error("Could not find content types file");
    if (hasMedia) {
      appendContentType(contentTypes, "image/png", "png");
      appendContentType(contentTypes, "image/jpeg", "jpeg");
      appendContentType(contentTypes, "image/jpeg", "jpg");
      appendContentType(contentTypes, "image/bmp", "bmp");
      appendContentType(contentTypes, "image/gif", "gif");
      appendContentType(contentTypes, "image/svg+xml", "svg");
    }
    for (const { contentType, partName } of contentTypeOverrides) appendContentTypeOverride(contentTypes, contentType, partName);
  };
  const contentOf2 = (path, part) => {
    if (!parsedPaths.has(path)) return stringifyElement(part);
    if (!changedPaths.has(path)) {
      const bytes = files.get(path);
      const text = decodeUtf8(bytes);
      const xml = stringifyElement(part);
      if (xml === text || xml === stringifyElement(toJson(text))) return bytes;
    }
    addNamespaces(part);
    return stringifyElement(part);
  };
  const toZip = () => {
    const addedParts = xmlifyPackageParts(file, void 0);
    writeContentTypes();
    return zipFiles([
      ...[...parts].map(([path, part]) => [path, contentOf2(path, part)]),
      ...binaryParts,
      ...file.Media.Array.map(({ data, fileName }) => [`word/media/${fileName}`, data]),
      ...addedParts.map(({ path, data }) => [path, data])
    ]);
  };
  return {
    parts,
    binaryParts,
    file,
    helpers,
    prepareContentFor,
    addRelationship,
    writeReferences,
    toZip
  };
};
var PatchType = {
  /** Replace entire file-level elements (e.g., whole paragraphs) */
  DOCUMENT: "file",
  /** Replace content within paragraphs (inline replacement) */
  PARAGRAPH: "paragraph",
  /**
  * Repeat the rows of a table that hold the placeholder's fields, such as `{{items.name}}`, once for each row of
  * data. See {@link TableRowsPatch}
  */
  TABLE_ROWS: "tableRows",
  /**
  * Change a drawing whose alt text holds the placeholder, and the parts it refers to, such as the data of a chart made
  * in Word. See {@link DrawingPatch}
  */
  DRAWING: "drawing",
  /**
  * Replace the paragraph with content in sections of its own, such as a wide table on landscape pages, in the
  * template's section. See {@link SectionsPatch}
  */
  SECTIONS: "sections"
};
var DRAWING_PROPERTIES = /* @__PURE__ */ new Map([
  ["wp:inline", "wp:docPr"],
  ["wp:anchor", "wp:docPr"],
  ["wpg:graphicFrame", "wpg:cNvPr"],
  ["wpc:graphicFrame", "wpg:cNvPr"]
]);
var findDrawings = (element) => {
  var _element$elements;
  return ((_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : []).flatMap((child2) => {
    var _child$elements;
    const name = child2.name === void 0 ? void 0 : DRAWING_PROPERTIES.get(child2.name);
    const properties = name === void 0 ? void 0 : (_child$elements = child2.elements) === null || _child$elements === void 0 ? void 0 : _child$elements.find((e) => e.name === name);
    return [...properties ? [{
      element: child2,
      properties
    }] : [], ...findDrawings(child2)];
  });
};
var altTextOf = (properties) => {
  var _properties$attribute, _properties$attribute2;
  return [(_properties$attribute = properties.attributes) === null || _properties$attribute === void 0 ? void 0 : _properties$attribute.descr, (_properties$attribute2 = properties.attributes) === null || _properties$attribute2 === void 0 ? void 0 : _properties$attribute2.title].flatMap((text) => text === void 0 ? [] : [String(text)]);
};
var CONTENT_TYPES$1 = "[Content_Types].xml";
var relationshipsIn = (relationships) => {
  var _relationships$elemen;
  if (!((_relationships$elemen = relationships.elements) === null || _relationships$elemen === void 0 ? void 0 : _relationships$elemen.some((element) => localName(element) === "Relationships"))) {
    var _relationships$elemen2;
    relationships.elements = [...(_relationships$elemen2 = relationships.elements) !== null && _relationships$elemen2 !== void 0 ? _relationships$elemen2 : [], ...createRelationshipFile().elements];
  }
  return packageElementsOf(relationships, "Relationships");
};
var RELATIONSHIPS_NAMESPACE = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
var relationshipPrefixesIn = (element) => {
  var _element$attributes, _element$elements2;
  return /* @__PURE__ */ new Set([
    "r",
    ...Object.entries((_element$attributes = element.attributes) !== null && _element$attributes !== void 0 ? _element$attributes : {}).flatMap(([name, value]) => name.startsWith("xmlns:") && value === RELATIONSHIPS_NAMESPACE ? [name.slice(6)] : []),
    ...((_element$elements2 = element.elements) !== null && _element$elements2 !== void 0 ? _element$elements2 : []).flatMap((child2) => [...relationshipPrefixesIn(child2)])
  ]);
};
var relationshipIdsIn = (element, prefixes) => {
  var _element$attributes2, _element$elements3;
  return /* @__PURE__ */ new Set([...Object.entries((_element$attributes2 = element.attributes) !== null && _element$attributes2 !== void 0 ? _element$attributes2 : {}).flatMap(([name, value]) => name.includes(":") && prefixes.has(name.slice(0, name.indexOf(":"))) ? [String(value)] : []), ...((_element$elements3 = element.elements) !== null && _element$elements3 !== void 0 ? _element$elements3 : []).flatMap((child2) => [...relationshipIdsIn(child2, prefixes)])]);
};
var contentsOf = (parts, binaryParts) => {
  const has = (path) => parts.has(path) || binaryParts.has(path);
  const findPath = (path) => {
    if (has(path)) return path;
    const decoded = (() => {
      try {
        return decodeURI(path);
      } catch (_unused) {
        return;
      }
    })();
    if (decoded !== void 0 && has(decoded)) return decoded;
    const lower = path.toLowerCase();
    return [...parts.keys(), ...binaryParts.keys()].find((key) => key.toLowerCase() === lower);
  };
  const relationshipsPathFor = (from) => pathIn(relationshipsPathOf(from), parts);
  const findRelationship = (from, id) => relationshipsOf(parts.get(relationshipsPathFor(from))).find((relationship) => {
    var _relationship$attribu;
    return ((_relationship$attribu = relationship.attributes) === null || _relationship$attribu === void 0 ? void 0 : _relationship$attribu.Id) === id;
  });
  const pathOf = (from, relationship) => {
    var _relationship$attribu2, _relationship$attribu3;
    const target = (_relationship$attribu2 = relationship.attributes) === null || _relationship$attribu2 === void 0 ? void 0 : _relationship$attribu2.Target;
    return ((_relationship$attribu3 = relationship.attributes) === null || _relationship$attribu3 === void 0 ? void 0 : _relationship$attribu3.TargetMode) === "External" || target === void 0 ? void 0 : findPath(resolveTarget(from, String(target)));
  };
  const isReferenced = (path) => [...parts].some(([relationshipsPath, relationships]) => isRelationshipsPath(relationshipsPath) && relationshipsOf(relationships).some((relationship) => pathOf(sourceOfRelationships(relationshipsPath), relationship) === path));
  const hasUnreadRelationships = () => [...binaryParts.keys()].some(isRelationshipsPath);
  const removeIfUnreferenced = (from, path) => {
    if (path === void 0 || path === from || path === CONTENT_TYPES$1 || isRelationshipsPath(path) || isReferenced(path) || hasUnreadRelationships()) return;
    const relationshipsPath = relationshipsPathFor(path);
    const relationships = parts.get(relationshipsPath);
    parts.delete(path);
    binaryParts.delete(path);
    parts.delete(relationshipsPath);
    const contentTypes = parts.get(CONTENT_TYPES$1);
    if (contentTypes !== void 0) removeContentTypeOverride(contentTypes, `/${path}`);
    for (const relationship of relationshipsOf(relationships)) removeIfUnreferenced(path, pathOf(path, relationship));
  };
  const removeRelationships = (from, ids) => {
    var _parts$get, _relationships$elemen3;
    const relationships = (_parts$get = parts.get(relationshipsPathFor(from))) === null || _parts$get === void 0 || (_parts$get = _parts$get.elements) === null || _parts$get === void 0 ? void 0 : _parts$get.find((element) => localName(element) === "Relationships");
    const removed = ((_relationships$elemen3 = relationships === null || relationships === void 0 ? void 0 : relationships.elements) !== null && _relationships$elemen3 !== void 0 ? _relationships$elemen3 : []).filter((relationship) => {
      var _relationship$attribu4;
      return localName(relationship) === "Relationship" && ids.has(String((_relationship$attribu4 = relationship.attributes) === null || _relationship$attribu4 === void 0 ? void 0 : _relationship$attribu4.Id));
    });
    if (relationships === void 0 || removed.length === 0) return;
    relationships.elements = relationships.elements.filter((element) => !removed.includes(element));
    for (const relationship of removed) removeIfUnreferenced(from, pathOf(from, relationship));
  };
  return {
    findRelationship,
    pathOf,
    relationshipsPathFor,
    removeIfUnreferenced,
    removeRelationships
  };
};
var createTemplatePackage = (parts, { findRelationship, pathOf, relationshipsPathFor, removeIfUnreferenced }, file, context) => {
  const formatter2 = new Formatter();
  return {
    getRelatedPart: (from, relationshipId) => {
      const relationship = findRelationship(from.path, relationshipId);
      const path = relationship === void 0 ? void 0 : pathOf(from.path, relationship);
      return path === void 0 ? void 0 : {
        path,
        xml: parts.get(path)
      };
    },
    replaceRelatedPart: (from, relationshipId, part) => {
      const path = `word/${file.PackageParts.add(part)}`;
      const { relationshipType } = part.options;
      const target = relativeTarget(from.path, path);
      const relationship = relationshipId === void 0 ? void 0 : findRelationship(from.path, relationshipId);
      if (relationship === void 0) {
        var _parts$get2;
        const relationshipsPath = relationshipsPathFor(from.path);
        const relationships = (_parts$get2 = parts.get(relationshipsPath)) !== null && _parts$get2 !== void 0 ? _parts$get2 : createRelationshipFile();
        parts.set(relationshipsPath, relationships);
        const id = relationshipId !== null && relationshipId !== void 0 ? relationshipId : `rId${getNextRelationshipIndex(relationships)}`;
        const { elements, nameOf: nameOf2 } = relationshipsIn(relationships);
        elements.push({
          type: "element",
          name: nameOf2("Relationship"),
          attributes: {
            Id: id,
            Type: relationshipType,
            Target: target
          }
        });
        return id;
      }
      const previous = pathOf(from.path, relationship);
      relationship.attributes = _objectSpread2(_objectSpread2({}, Object.fromEntries(Object.entries(relationship.attributes).filter(([name]) => name !== "TargetMode"))), {}, {
        Type: relationshipType,
        Target: target
      });
      removeIfUnreferenced(from.path, previous);
      return String(relationship.attributes.Id);
    },
    format: (content) => toJson(stringifyXmlable(formatter2.format(content, context))).elements[0]
  };
};
var patchDrawings = ({ parts, binaryParts, file, patches, delimiters }, createContext) => {
  const placeholders = patches.map(([key, patch]) => ({
    placeholder: `${delimiters.start}${key}${delimiters.end}`,
    patch
  }));
  const found = [...parts].filter(([path]) => path.startsWith("word/") && !isRelationshipsPath(path)).flatMap(([path, xmlPart]) => findDrawings(xmlPart).flatMap((drawing) => {
    const altText = altTextOf(drawing.properties);
    const matches = placeholders.filter(({ placeholder }) => altText.some((text) => text.includes(placeholder)));
    if (matches.length > 1) {
      var _drawing$properties$a, _drawing$properties$a2;
      throw new Error(`The drawing "${(_drawing$properties$a = (_drawing$properties$a2 = drawing.properties.attributes) === null || _drawing$properties$a2 === void 0 ? void 0 : _drawing$properties$a2.name) !== null && _drawing$properties$a !== void 0 ? _drawing$properties$a : ""}" in ${path} has the placeholders ${matches.map(({ placeholder }) => placeholder).join(" and ")} in its alt text. A drawing can only be patched once`);
    }
    return matches.map(({ placeholder, patch }) => ({
      drawing: _objectSpread2(_objectSpread2({ placeholder }, drawing), {}, { part: {
        path,
        xml: xmlPart
      } }),
      patch
    }));
  }));
  const contents = contentsOf(parts, binaryParts);
  for (const { drawing, patch } of found) {
    const referenced = relationshipIdsIn(drawing.element, relationshipPrefixesIn(drawing.part.xml));
    patch.patch(drawing, createTemplatePackage(parts, contents, file, createContext(drawing.part.path)));
    const used = relationshipIdsIn(drawing.part.xml, relationshipPrefixesIn(drawing.part.xml));
    contents.removeRelationships(drawing.part.path, new Set([...referenced].filter((id) => !used.has(id))));
  }
};
var isStream = (data) => typeof data === "object" && data !== null && "on" in data && typeof data.on === "function";
var isZipArchive = (data) => typeof data === "object" && data !== null && "generateAsync" in data && typeof data.generateAsync === "function";
var isBlob = (data) => ["[object Blob]", "[object File]"].includes(Object.prototype.toString.call(data));
var readStream = (stream) => new Promise((resolve, reject) => {
  const chunks = [];
  stream.on("data", (chunk) => {
    if (ArrayBuffer.isView(chunk)) chunks.push(new Uint8Array(chunk.buffer, chunk.byteOffset, chunk.byteLength));
    else if (typeof chunk === "number") chunks.push(chunk);
    else reject(/* @__PURE__ */ new TypeError(`A template stream must give bytes, but it gave a ${typeof chunk}. A stream with an encoding set gives text, so do not set one.`));
  });
  stream.on("error", reject);
  stream.on("end", () => {
    const bytes = new Uint8Array(chunks.reduce((length, chunk) => length + (typeof chunk === "number" ? 1 : chunk.length), 0));
    chunks.reduce((offset, chunk) => {
      if (typeof chunk === "number") {
        bytes[offset] = chunk;
        return offset + 1;
      }
      bytes.set(chunk, offset);
      return offset + chunk.length;
    }, 0);
    resolve(bytes);
  });
});
var bytesOf$1 = (function() {
  var _ref = _asyncToGenerator(function* (data) {
    if (isZipArchive(data)) return data.generateAsync({ type: "uint8array" });
    if (isStream(data)) return readStream(data);
    if (isBlob(data)) return new Uint8Array(yield data.arrayBuffer());
    if (typeof data === "string") return Uint8Array.from({ length: data.length }, (_, index) => data.charCodeAt(index));
    if (Array.isArray(data)) return Uint8Array.from(data);
    return ArrayBuffer.isView(data) ? new Uint8Array(data.buffer, data.byteOffset, data.byteLength) : new Uint8Array(data);
  });
  return function bytesOf(_x) {
    return _ref.apply(this, arguments);
  };
})();
var loadZip = (function() {
  var _ref2 = _asyncToGenerator(function* (data, include) {
    return unzipFiles(yield bytesOf$1(data), include);
  });
  return function loadZip2(_x2, _x3) {
    return _ref2.apply(this, arguments);
  };
})();
var PARSED = {
  nameOf: (element) => element.type === "element" ? element.name : void 0,
  contentOf: (element) => element.elements,
  attributeOf: (element, attribute2) => {
    var _element$attributes;
    return (_element$attributes = element.attributes) === null || _element$attributes === void 0 ? void 0 : _element$attributes[attribute2];
  },
  textOf: (element) => {
    var _element$elements;
    return ((_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : []).filter(({ type }) => type === "text").map(({ text }) => String(text)).join("");
  },
  textElement: (text) => ({
    type: "element",
    name: "w:t",
    attributes: { "xml:space": "preserve" },
    elements: [{
      type: "text",
      text
    }]
  }),
  writeClean: (begin, instruction) => {
    var _begin$attributes;
    if (/^\s*(PAGEREF|TOC)\b/i.test(instruction) && ((_begin$attributes = begin.attributes) === null || _begin$attributes === void 0 ? void 0 : _begin$attributes["w:dirty"]) !== void 0) begin.attributes = Object.fromEntries(Object.entries(begin.attributes).filter(([key]) => key !== "w:dirty"));
  },
  setSimpleFieldResult: (element, text) => {
    element.elements = [{
      type: "element",
      name: "w:r",
      elements: [PARSED.textElement(text)]
    }];
  }
};
var DOCUMENT = "word/document.xml";
var IMPORT = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/aFChunk";
var ZIP = [
  80,
  75,
  3,
  4
];
var readPackage = (function() {
  var _ref = _asyncToGenerator(function* (data) {
    if (!ZIP.every((byte, index) => data[index] === byte)) return;
    try {
      const parts = /* @__PURE__ */ new Map();
      const binaryParts = /* @__PURE__ */ new Map();
      for (const [path, file] of unzipFiles(data)) if (/\.(xml|rels)$/.test(path)) parts.set(path, toJson(decodeUtf8(file)));
      else binaryParts.set(path, file);
      const importedDocuments = yield readImportedDocuments(parts, binaryParts);
      return _objectSpread2({
        parts,
        binaryParts
      }, importedDocuments.size > 0 ? { importedDocuments } : {});
    } catch (_unused) {
      return;
    }
  });
  return function readPackage2(_x) {
    return _ref.apply(this, arguments);
  };
})();
var readImportedDocuments = (function() {
  var _ref2 = _asyncToGenerator(function* (parts, binaryParts) {
    const imported = /* @__PURE__ */ new Map();
    for (const [path, relationships] of parts) {
      var _rootOf$elements, _rootOf;
      if (!isRelationshipsPath(path)) continue;
      for (const { attributes = {} } of (_rootOf$elements = (_rootOf = rootOf(relationships)) === null || _rootOf === void 0 ? void 0 : _rootOf.elements) !== null && _rootOf$elements !== void 0 ? _rootOf$elements : []) {
        const target = resolveTarget(sourceOfRelationships(path), String(attributes.Target));
        const data = binaryParts.get(target);
        const read = attributes.Type === IMPORT && attributes.TargetMode !== "External" && data ? yield readPackage(data) : void 0;
        if (read) imported.set(target, read);
      }
    }
    return imported;
  });
  return function readImportedDocuments2(_x2, _x3) {
    return _ref2.apply(this, arguments);
  };
})();
var rootOf = (part) => {
  var _part$elements;
  return part === null || part === void 0 || (_part$elements = part.elements) === null || _part$elements === void 0 ? void 0 : _part$elements.find(({ type }) => type === "element");
};
var fillTemplatePageNumbers = (function() {
  var _ref3 = _asyncToGenerator(function* (parts, estimator, binaryParts = /* @__PURE__ */ new Map()) {
    var _rootOf$elements2, _rootOf2;
    const document2 = rootOf(parts.get(DOCUMENT));
    if (!document2) return;
    const importedDocuments = yield readImportedDocuments(parts, binaryParts);
    const estimate = estimator(_objectSpread2({
      parts,
      binaryParts
    }, importedDocuments.size > 0 ? { importedDocuments } : {}));
    const partPageCounts = fillBodyFields(PARSED, document2, estimate, { blank: true });
    const relationships = (_rootOf$elements2 = (_rootOf2 = rootOf(parts.get(relationshipsPathOf(DOCUMENT)))) === null || _rootOf2 === void 0 ? void 0 : _rootOf2.elements) !== null && _rootOf$elements2 !== void 0 ? _rootOf$elements2 : [];
    for (const { attributes = {} } of relationships) {
      const part = /\/(header|footer)$/.test(String(attributes.Type)) ? rootOf(parts.get(resolveTarget(DOCUMENT, String(attributes.Target)))) : void 0;
      if (part) fillPartFields(PARSED, part, estimate, {
        blank: true,
        sectionPageCount: partPageCounts.get(String(attributes.Id))
      });
    }
  });
  return function fillTemplatePageNumbers2(_x4, _x5) {
    return _ref3.apply(this, arguments);
  };
})();
var ReplaceMode = {
  /** Looking for the start of the replacement text */
  START: 0,
  /** Processing runs in the middle of the replacement text */
  MIDDLE: 1,
  /** Reached the end of the replacement text */
  END: 2
};
var replaceTokenInParagraphElement = ({ paragraphElement, renderedParagraph, originalText, replacementText, fromIndex = 0 }) => {
  const startIndex = renderedParagraph.text.indexOf(originalText, fromIndex);
  const endIndex = startIndex + originalText.length - 1;
  let replaceMode = ReplaceMode.START;
  for (const run of renderedParagraph.runs) {
    const runElement = elementAtPath(paragraphElement, run.path);
    for (const { text, index, start, end } of run.parts) switch (replaceMode) {
      case ReplaceMode.START:
        if (startIndex >= start && startIndex <= end) {
          const offsetStartIndex = startIndex - start;
          const offsetEndIndex = Math.min(endIndex, end) - start;
          if (text.substring(offsetStartIndex, offsetEndIndex + 1) === "") continue;
          const firstPart = text.substring(0, offsetStartIndex) + replacementText + text.substring(offsetEndIndex + 1);
          patchTextElement(runElement.elements[index], firstPart);
          replaceMode = ReplaceMode.MIDDLE;
          continue;
        }
        break;
      case ReplaceMode.MIDDLE:
        if (endIndex <= end) {
          const lastPart = text.substring(endIndex - start + 1);
          patchTextElement(runElement.elements[index], lastPart);
          const currentElement = runElement.elements[index];
          runElement.elements[index] = patchSpaceAttribute(currentElement);
          replaceMode = ReplaceMode.END;
        } else patchTextElement(runElement.elements[index], "");
    }
  }
  return paragraphElement;
};
var patchTextElement = (element, text) => {
  element.elements = createTextElementContents(text);
  return element;
};
var _excluded = ["page", "grid"];
var PLACES = {
  "w:tc": "table",
  "w:hdr": "header",
  "w:ftr": "footer",
  "w:txbxContent": "text box",
  "w:footnote": "footnote",
  "w:endnote": "endnote",
  "w:comment": "comment",
  "w:sdtContent": "content control"
};
var BLOCK_CONTENT = /* @__PURE__ */ new Set([
  "w:p",
  "w:tbl",
  "w:sdt",
  "w:customXml",
  "w:altChunk"
]);
var SECTION_PROPERTY_ORDER = [
  ["w:headerReference", "w:footerReference"],
  "w:footnotePr",
  "w:endnotePr",
  "w:type",
  "w:pgSz",
  "w:pgMar",
  "w:paperSrc",
  "w:pgBorders",
  "w:lnNumType",
  "w:pgNumType",
  "w:cols",
  "w:formProt",
  "w:vAlign",
  "w:noEndnote",
  "w:titlePg",
  "w:textDirection",
  "w:bidi",
  "w:rtlGutter",
  "w:docGrid",
  "w:printerSettings",
  "w:sectPrChange"
];
var OPTION_ELEMENTS = {
  footnoteProperties: "w:footnotePr",
  endnoteProperties: "w:endnotePr",
  type: "w:type",
  lineNumbers: "w:lnNumType",
  column: "w:cols",
  verticalAlign: "w:vAlign",
  titlePage: "w:titlePg",
  grid: "w:docGrid",
  revision: "w:sectPrChange"
};
var PAGE_OPTION_ELEMENTS = {
  size: "w:pgSz",
  margin: "w:pgMar",
  pageNumbers: "w:pgNumType",
  borders: "w:pgBorders",
  textDirection: "w:textDirection"
};
var WRITTEN_WHOLE = /* @__PURE__ */ new Set(["w:titlePg", "w:sectPrChange"]);
var CHILD_ORDER = {
  "w:footnotePr": [
    "w:pos",
    "w:numFmt",
    "w:numStart",
    "w:numRestart"
  ],
  "w:endnotePr": [
    "w:pos",
    "w:numFmt",
    "w:numStart",
    "w:numRestart"
  ],
  "w:pgBorders": [
    "w:top",
    "w:left",
    "w:bottom",
    "w:right"
  ]
};
var MARGINS = {
  top: "w:top",
  right: "w:right",
  bottom: "w:bottom",
  left: "w:left",
  header: "w:header",
  footer: "w:footer",
  gutter: "w:gutter"
};
var assertSectionsCanStartIn = (parent, patchText) => {
  if (parent.name !== "w:body") {
    var _PLACES$String;
    const place = (_PLACES$String = PLACES[String(parent.name)]) !== null && _PLACES$String !== void 0 ? _PLACES$String : `"${parent.name}" element`;
    throw new Error(`The placeholder "${patchText}" of a PatchType.SECTIONS patch is in a ${place}, where a section can't start. Put it in a paragraph of the document's body`);
  }
};
var keepingSectionBreakOf = (paragraph, elements) => {
  const sectionProperties = sectionPropertiesOf(paragraph);
  return sectionProperties ? endingSection(elements, sectionProperties) : elements;
};
var patchSections = ({ body, index, sections, context, write: write2 }) => {
  var _ref;
  const elements = body.elements;
  const paragraph = elements[index];
  if (sections.length === 0) {
    elements.splice(index, 1, ...keepingSectionBreakOf(paragraph, []));
    return;
  }
  const endsSection2 = sectionPropertiesOf(paragraph);
  const template = (_ref = endsSection2 !== null && endsSection2 !== void 0 ? endsSection2 : elements.slice(index + 1).map((element) => element.name === "w:sectPr" ? element : sectionPropertiesOf(element)).find((element) => element !== void 0)) !== null && _ref !== void 0 ? _ref : {
    type: "element",
    name: "w:sectPr",
    elements: []
  };
  const written = sections.map(({ properties, children }) => ({
    properties,
    elements: write2(children, withTextWidthOf(sectionPropertiesFor(template, properties, context), context))
  }));
  let split = false;
  const propertiesOfPiece = (options) => {
    const properties = sectionPropertiesFor(split ? withoutStartOf(template) : template, options, context);
    split = true;
    return properties;
  };
  const before = [];
  if (sections[0].properties && hasContentBefore(elements, index)) {
    const properties = propertiesOfPiece(void 0);
    const previous = elements[index - 1];
    if (previous.name === "w:p") elements[index - 1] = withSectionProperties(previous, properties);
    else before.push(withSectionProperties({
      type: "element",
      name: "w:p",
      elements: []
    }, properties));
  }
  const inserted = written.flatMap(({ properties, elements: content }, i3) => i3 < sections.length - 1 || properties || endsSection2 ? endingSection(content, propertiesOfPiece(properties)) : content);
  if (split && !endsSection2) template.elements = withoutStartOf(template).elements;
  elements.splice(index, 1, ...before, ...inserted);
};
var withTextWidthOf = (sectionProperties, context) => {
  var _columns$attributes$w, _columns$attributes, _columns$attributes2;
  const columns = elementOf$1(sectionProperties, "w:cols");
  const body = new Body();
  body.addSection({
    page: {
      size: paperOf(elementOf$1(sectionProperties, "w:pgSz")),
      margin: marginsOf(elementOf$1(sectionProperties, "w:pgMar"))
    },
    column: columns && {
      count: Number((_columns$attributes$w = (_columns$attributes = columns.attributes) === null || _columns$attributes === void 0 ? void 0 : _columns$attributes["w:num"]) !== null && _columns$attributes$w !== void 0 ? _columns$attributes$w : 1),
      space: measureOf((_columns$attributes2 = columns.attributes) === null || _columns$attributes2 === void 0 ? void 0 : _columns$attributes2["w:space"])
    }
  });
  return _objectSpread2(_objectSpread2({}, context), {}, { stack: [body] });
};
var sectionPropertiesOf = (element) => {
  var _element$elements;
  return element.name === "w:p" ? (_element$elements = element.elements) === null || _element$elements === void 0 || (_element$elements = _element$elements.find((e) => e.name === "w:pPr")) === null || _element$elements === void 0 || (_element$elements = _element$elements.elements) === null || _element$elements === void 0 ? void 0 : _element$elements.find((e) => e.name === "w:sectPr") : void 0;
};
var hasContentBefore = (elements, index) => {
  const previousBlock = elements.slice(0, index).reverse().find((element) => BLOCK_CONTENT.has(element.name));
  return previousBlock !== void 0 && sectionPropertiesOf(previousBlock) === void 0;
};
var endingSection = (elements, sectionProperties) => {
  const last = elements[elements.length - 1];
  return (last === null || last === void 0 ? void 0 : last.name) === "w:p" ? [...elements.slice(0, -1), withSectionProperties(last, sectionProperties)] : [...elements, withSectionProperties({
    type: "element",
    name: "w:p",
    elements: []
  }, sectionProperties)];
};
var withSectionProperties = (paragraph, sectionProperties) => {
  var _paragraph$elements, _properties$elements;
  const children = (_paragraph$elements = paragraph.elements) !== null && _paragraph$elements !== void 0 ? _paragraph$elements : [];
  const properties = children.find((e) => e.name === "w:pPr");
  if (!properties) return _objectSpread2(_objectSpread2({}, paragraph), {}, { elements: [{
    type: "element",
    name: "w:pPr",
    elements: [sectionProperties]
  }, ...children] });
  const propertyElements = (_properties$elements = properties.elements) !== null && _properties$elements !== void 0 ? _properties$elements : [];
  const revision = propertyElements.findIndex((e) => e.name === "w:pPrChange");
  const at = revision === -1 ? propertyElements.length : revision;
  const withThem = _objectSpread2(_objectSpread2({}, properties), {}, { elements: [
    ...propertyElements.slice(0, at),
    sectionProperties,
    ...propertyElements.slice(at)
  ] });
  return _objectSpread2(_objectSpread2({}, paragraph), {}, { elements: children.map((e) => e === properties ? withThem : e) });
};
var withoutStartOf = (sectionProperties) => {
  var _sectionProperties$el;
  return _objectSpread2(_objectSpread2({}, sectionProperties), {}, { elements: ((_sectionProperties$el = sectionProperties.elements) !== null && _sectionProperties$el !== void 0 ? _sectionProperties$el : []).flatMap((element) => {
    if (element.name === "w:titlePg") return [];
    if (element.name === "w:pgNumType") {
      var _element$attributes;
      const attributes = Object.fromEntries(Object.entries((_element$attributes = element.attributes) !== null && _element$attributes !== void 0 ? _element$attributes : {}).filter(([name]) => name !== "w:start"));
      return Object.keys(attributes).length > 0 ? [_objectSpread2(_objectSpread2({}, element), {}, { attributes })] : [];
    }
    return [element];
  }) });
};
var sectionPropertiesFor = (template, options, context) => {
  var _options$page;
  const copy = copyOf$1(template);
  if (!options) return copy;
  const [written] = toJson(stringifyXmlable(new SectionProperties(optionsFrom(template, options)).prepForXml(context))).elements;
  const names = [...elementsGivenIn(options, OPTION_ELEMENTS), ...elementsGivenIn((_options$page = options.page) !== null && _options$page !== void 0 ? _options$page : {}, PAGE_OPTION_ELEMENTS)];
  return written.elements.filter((element) => names.includes(String(element.name))).reduce((properties, element) => withElement(properties, mergedWith(templateElementFor(properties, element, options), element)), copy);
};
var templateElementFor = (properties, element, options) => {
  var _options$column, _templateElement$attr;
  const templateElement = elementOf$1(properties, String(element.name));
  if (element.name !== "w:cols" || !templateElement || ((_options$column = options.column) === null || _options$column === void 0 ? void 0 : _options$column.count) === void 0 || options.column.children !== void 0) return templateElement;
  const attributes = Object.fromEntries(Object.entries((_templateElement$attr = templateElement.attributes) !== null && _templateElement$attr !== void 0 ? _templateElement$attr : {}).filter(([name]) => name !== "w:equalWidth"));
  return _objectSpread2(_objectSpread2({}, templateElement), {}, {
    attributes,
    elements: []
  });
};
var mergedWith = (templateElement, element) => {
  var _element$elements2, _CHILD_ORDER$String, _templateElement$elem;
  if (!templateElement || WRITTEN_WHOLE.has(element.name)) return element;
  const written = (_element$elements2 = element.elements) !== null && _element$elements2 !== void 0 ? _element$elements2 : [];
  const names = new Set(written.map((e) => e.name));
  const order = (_CHILD_ORDER$String = CHILD_ORDER[String(element.name)]) !== null && _CHILD_ORDER$String !== void 0 ? _CHILD_ORDER$String : [];
  const rank = (e) => order.includes(String(e.name)) ? order.indexOf(String(e.name)) : order.length;
  return _objectSpread2(_objectSpread2({}, element), {}, {
    attributes: _objectSpread2(_objectSpread2({}, templateElement.attributes), element.attributes),
    elements: [...((_templateElement$elem = templateElement.elements) !== null && _templateElement$elem !== void 0 ? _templateElement$elem : []).filter((e) => !names.has(e.name)), ...written].sort((a, b) => rank(a) - rank(b))
  });
};
var elementsGivenIn = (options, elements) => Object.entries(elements).flatMap(([option, name]) => options[option] === void 0 ? [] : [name]);
var optionsFrom = (template, _ref2) => {
  let { page, grid } = _ref2;
  return _objectSpread2(_objectSpread2({}, _objectWithoutProperties(_ref2, _excluded)), {}, {
    page: page && _objectSpread2(_objectSpread2({}, page), {}, {
      size: page.size && _objectSpread2(_objectSpread2({}, paperOf(elementOf$1(template, "w:pgSz"))), page.size),
      margin: page.margin && _objectSpread2(_objectSpread2({}, marginsOf(elementOf$1(template, "w:pgMar"))), page.margin)
    }),
    grid: grid && _objectSpread2(_objectSpread2({}, gridOf(elementOf$1(template, "w:docGrid"))), grid)
  });
};
var paperOf = (pageSize) => {
  var _pageSize$attributes, _pageSize$attributes2, _pageSize$attributes3, _pageSize$attributes4;
  const width = measureOf(pageSize === null || pageSize === void 0 || (_pageSize$attributes = pageSize.attributes) === null || _pageSize$attributes === void 0 ? void 0 : _pageSize$attributes["w:w"]);
  const height = measureOf(pageSize === null || pageSize === void 0 || (_pageSize$attributes2 = pageSize.attributes) === null || _pageSize$attributes2 === void 0 ? void 0 : _pageSize$attributes2["w:h"]);
  const orientation = pageSize === null || pageSize === void 0 || (_pageSize$attributes3 = pageSize.attributes) === null || _pageSize$attributes3 === void 0 ? void 0 : _pageSize$attributes3["w:orient"];
  const code = pageSize === null || pageSize === void 0 || (_pageSize$attributes4 = pageSize.attributes) === null || _pageSize$attributes4 === void 0 ? void 0 : _pageSize$attributes4["w:code"];
  const landscape = orientation === PageOrientation.LANDSCAPE;
  return {
    width: landscape ? height : width,
    height: landscape ? width : height,
    orientation,
    code: code === void 0 ? void 0 : Number(code)
  };
};
var marginsOf = (pageMargin) => Object.fromEntries(Object.entries(MARGINS).map(([option, attribute2]) => {
  var _pageMargin$attribute;
  return [option, measureOf(pageMargin === null || pageMargin === void 0 || (_pageMargin$attribute = pageMargin.attributes) === null || _pageMargin$attribute === void 0 ? void 0 : _pageMargin$attribute[attribute2])];
}));
var gridOf = (grid) => {
  var _grid$attributes2;
  const numberOf = (attribute2) => {
    var _grid$attributes;
    return (grid === null || grid === void 0 || (_grid$attributes = grid.attributes) === null || _grid$attributes === void 0 ? void 0 : _grid$attributes[attribute2]) === void 0 ? void 0 : Number(grid.attributes[attribute2]);
  };
  return {
    linePitch: numberOf("w:linePitch"),
    charSpace: numberOf("w:charSpace"),
    type: grid === null || grid === void 0 || (_grid$attributes2 = grid.attributes) === null || _grid$attributes2 === void 0 ? void 0 : _grid$attributes2["w:type"]
  };
};
var measureOf = (value) => value === void 0 ? void 0 : /^-?\d+$/.test(String(value)) ? Number(value) : String(value);
var elementOf$1 = (sectionProperties, name) => {
  var _sectionProperties$el2;
  return (_sectionProperties$el2 = sectionProperties.elements) === null || _sectionProperties$el2 === void 0 ? void 0 : _sectionProperties$el2.find((element) => element.name === name);
};
var rankOf = (element) => SECTION_PROPERTY_ORDER.findIndex((names) => typeof names === "string" ? names === element.name : names.includes(String(element.name)));
var withElement = (sectionProperties, element) => {
  var _sectionProperties$el3;
  const elements = (_sectionProperties$el3 = sectionProperties.elements) !== null && _sectionProperties$el3 !== void 0 ? _sectionProperties$el3 : [];
  const existing = elements.findIndex((e) => e.name === element.name);
  if (existing !== -1) return _objectSpread2(_objectSpread2({}, sectionProperties), {}, { elements: elements.map((e, i3) => i3 === existing ? element : e) });
  const at = elements.findIndex((e) => rankOf(e) > rankOf(element));
  return _objectSpread2(_objectSpread2({}, sectionProperties), {}, { elements: at === -1 ? [...elements, element] : [
    ...elements.slice(0, at),
    element,
    ...elements.slice(at)
  ] });
};
var copyOf$1 = (element) => JSON.parse(JSON.stringify(element));
var SPLIT_TOKEN = "\uFFFF";
var replacer = ({ json, patch, patchText, context, keepOriginalStyles = true, recursive = true, renumberIds = (elements) => elements, texts = /* @__PURE__ */ new Map() }) => {
  const renderedParagraphs = findLocationOfText(json, patchText, texts);
  if (renderedParagraphs.length === 0) return {
    element: json,
    didFindOccurrence: false
  };
  const paragraphsInPatchOrder = [...renderedParagraphs].reverse();
  const paragraphsToPatch = patch.type === PatchType.DOCUMENT || patch.type === PatchType.SECTIONS ? withoutNestedParagraphs(paragraphsInPatchOrder) : paragraphsInPatchOrder;
  let highestId;
  const newTrackedChangeId = () => {
    var _highestId;
    highestId = ((_highestId = highestId) !== null && _highestId !== void 0 ? _highestId : highestIdIn(json)) + 1;
    return String(highestId);
  };
  for (const renderedParagraph of paragraphsToPatch) {
    forgetTextsOnPath(texts, json, renderedParagraph.pathToParagraph);
    const elementsAround = elementsOnPath(json, renderedParagraph.pathToParagraph);
    const outerContentControls = elementsAround.filter((e) => e.name === "w:sdt");
    const outerControlOfPlaceholderText = controlOfPlaceholderText(elementsAround);
    switch (patch.type) {
      case PatchType.DOCUMENT: {
        var _children;
        const parentElement = goToParentElementFromPath(json, renderedParagraph.pathToParagraph);
        const elementIndex = getLastElementIndexFromPath(renderedParagraph.pathToParagraph);
        const children = keepingSectionBreakOf(parentElement.elements[elementIndex], formatChildren(patch.children, context, renumberIds));
        const endParagraph = parentElement.name === "w:tc" && elementIndex === parentElement.elements.length - 1 && ((_children = children[children.length - 1]) === null || _children === void 0 ? void 0 : _children.name) !== "w:p" ? [{
          type: "element",
          name: "w:p"
        }] : [];
        parentElement.elements.splice(elementIndex, 1, ...children, ...endParagraph);
        outerContentControls.forEach((contentControl) => fillContentControl(contentControl, children));
        children.forEach((child2) => insertedBlocks.add(child2));
        break;
      }
      case PatchType.SECTIONS: {
        const parentElement = goToParentElementFromPath(json, renderedParagraph.pathToParagraph);
        assertSectionsCanStartIn(parentElement, patchText);
        patchSections({
          body: parentElement,
          index: getLastElementIndexFromPath(renderedParagraph.pathToParagraph),
          sections: patch.sections,
          context,
          write: (children, sectionContext) => formatChildren(children, sectionContext, renumberIds)
        });
        break;
      }
      case PatchType.PARAGRAPH:
      default: {
        const paragraphElement = goToElementFromPath(json, renderedParagraph.pathToParagraph);
        let paragraph = renderedParagraph;
        let fromIndex = 0;
        do {
          fromIndex = replaceOccurrenceInParagraph({
            paragraphElement,
            renderedParagraph: paragraph,
            patchText,
            fromIndex,
            children: formatChildren(patch.children, context, renumberIds),
            keepOriginalStyles,
            newTrackedChangeId,
            outerContentControls,
            outerControlOfPlaceholderText
          });
          paragraph = renderParagraphNode({
            element: paragraphElement,
            index: renderedParagraph.index,
            parent: void 0
          });
        } while (recursive && paragraph.text.includes(patchText, fromIndex));
        break;
      }
    }
  }
  return {
    element: json,
    didFindOccurrence: true
  };
};
var formatChildren = (children, context, renumberIds) => renumberIds(children.flatMap((c) => {
  var _c$writtenAs;
  return (_c$writtenAs = c.writtenAs) !== null && _c$writtenAs !== void 0 ? _c$writtenAs : c;
}).flatMap((c) => {
  const formatted = c.prepForXml(context);
  return formatted ? [toJson(stringifyXmlable(formatted)).elements[0]] : [];
}));
var replaceOccurrenceInParagraph = ({ paragraphElement, renderedParagraph, patchText, fromIndex, children, keepOriginalStyles, newTrackedChangeId, outerContentControls, outerControlOfPlaceholderText }) => {
  const start = renderedParagraph.text.indexOf(patchText, fromIndex);
  replaceTokenInParagraphElement({
    paragraphElement,
    renderedParagraph,
    originalText: patchText,
    replacementText: SPLIT_TOKEN,
    fromIndex
  });
  const runPath = findRunElementPathWithToken(paragraphElement, SPLIT_TOKEN);
  const containerPath = runPath.slice(0, -1);
  const container = elementAtPath(paragraphElement, containerPath);
  const index = runPath[runPath.length - 1];
  const innerContentControls = containerPath.map((_, depth) => elementAtPath(paragraphElement, containerPath.slice(0, depth + 1))).filter((e) => e.name === "w:sdt");
  const controlShowingPlaceholder = [...innerContentControls].reverse().find(isShowingPlaceholder);
  const runElementToBeReplaced = container.elements[index];
  const { left, right } = splitRunElement(runElementToBeReplaced, SPLIT_TOKEN);
  const runProperties = runElementToBeReplaced.elements.find((e) => e.type === "element" && e.name === "w:rPr");
  const contentRunProperties = controlShowingPlaceholder ? runPropertiesOfContentControl(controlShowingPlaceholder) : outerControlOfPlaceholderText && !insertedRunProperties.has(runProperties) ? withoutPlaceholderStyle(runProperties, runPropertiesOfContentControl(outerControlOfPlaceholderText)) : runProperties;
  const newRunElements = keepOriginalStyles && contentRunProperties ? children.map((e) => withRunPropertiesOnRuns(e, contentRunProperties)) : children;
  if (outerControlOfPlaceholderText) newRunElements.flatMap(runPropertiesIn).forEach((properties) => insertedRunProperties.add(properties));
  const patchedRightElement = runProperties ? _objectSpread2(_objectSpread2({}, right), {}, { elements: [runProperties, ...right.elements] }) : right;
  container.elements.splice(index, 1, left, ...newRunElements, patchedRightElement);
  [...outerContentControls, ...innerContentControls].forEach((contentControl) => fillContentControl(contentControl, newRunElements));
  liftOutOfContainers(paragraphElement, containerPath, newTrackedChangeId);
  return start + renderParagraphNode({
    element: {
      name: "w:p",
      elements: [...newRunElements]
    },
    index: 0,
    parent: void 0
  }).text.length;
};
var propertiesOfContentControl = (contentControl) => {
  var _contentControl$eleme;
  return (_contentControl$eleme = contentControl.elements) === null || _contentControl$eleme === void 0 ? void 0 : _contentControl$eleme.find((e) => e.name === "w:sdtPr");
};
var isShowingPlaceholder = (contentControl) => {
  var _propertiesOfContentC;
  return !!((_propertiesOfContentC = propertiesOfContentControl(contentControl)) === null || _propertiesOfContentC === void 0 || (_propertiesOfContentC = _propertiesOfContentC.elements) === null || _propertiesOfContentC === void 0 ? void 0 : _propertiesOfContentC.some((e) => {
    var _e$attributes;
    return e.name === "w:showingPlcHdr" && !/^(?:0|false|off)$/.test(String((_e$attributes = e.attributes) === null || _e$attributes === void 0 ? void 0 : _e$attributes["w:val"]));
  }));
};
var runPropertiesOfContentControl = (contentControl) => {
  var _propertiesOfContentC2;
  return (_propertiesOfContentC2 = propertiesOfContentControl(contentControl)) === null || _propertiesOfContentC2 === void 0 || (_propertiesOfContentC2 = _propertiesOfContentC2.elements) === null || _propertiesOfContentC2 === void 0 ? void 0 : _propertiesOfContentC2.find((e) => e.name === "w:rPr");
};
var filledContentControls = /* @__PURE__ */ new WeakSet();
var insertedBlocks = /* @__PURE__ */ new WeakSet();
var insertedRunProperties = /* @__PURE__ */ new WeakSet();
var runPropertiesIn = (element) => element.name === "w:rPr" ? [element] : childElementsOf(element).flatMap(runPropertiesIn);
var controlOfPlaceholderText = (elementsAround) => {
  const innermostFirst = [...elementsAround].reverse();
  const inserted = innermostFirst.findIndex((e) => insertedBlocks.has(e));
  return innermostFirst.slice(0, inserted === -1 ? void 0 : inserted).find((e) => e.name === "w:sdt" && (isShowingPlaceholder(e) || filledContentControls.has(e)));
};
var withoutPlaceholderStyle = (runProperties, controlProperties) => {
  const elements = mergeRunProperties(childElementsOf(runProperties !== null && runProperties !== void 0 ? runProperties : {}).filter((e) => e.name !== "w:rStyle"), childElementsOf(controlProperties !== null && controlProperties !== void 0 ? controlProperties : {}));
  return elements.length === 0 ? void 0 : {
    type: "element",
    name: "w:rPr",
    elements
  };
};
var PLAIN_TEXT_RUN_CONTENT = /* @__PURE__ */ new Set([
  "w:rPr",
  "w:t",
  "w:tab",
  "w:br"
]);
var isPlainText = (element) => element.name === "w:bookmarkStart" || element.name === "w:bookmarkEnd" || element.name === "w:r" && childElementsOf(element).every((e) => PLAIN_TEXT_RUN_CONTENT.has(e.name));
var isParagraphOfPlainText = (element) => element.name === "w:p" && childElementsOf(element).every((e) => e.name === "w:pPr" || isPlainText(e));
var fillContentControl = (contentControl, insertedElements) => {
  const properties = propertiesOfContentControl(contentControl);
  if (!(properties === null || properties === void 0 ? void 0 : properties.elements)) return;
  if (isShowingPlaceholder(contentControl)) filledContentControls.add(contentControl);
  const isPlainTextControl2 = properties.elements.some((e) => e.name === "w:text");
  const isText = insertedElements.every(isPlainText) || insertedElements.length === 1 && isParagraphOfPlainText(insertedElements[0]);
  const needsRichText = isPlainTextControl2 && !isText;
  properties.elements = properties.elements.filter((e) => !/^(w:showingPlcHdr|w\d*:dataBinding)$/.test(String(e.name)) && !(needsRichText && e.name === "w:text"));
};
var NOT_IN_TRACKED_CHANGES = /* @__PURE__ */ new Set([
  "w:hyperlink",
  "w:fldSimple",
  "w:subDoc"
]);
var NOT_IN_CONTAINER = /* @__PURE__ */ new Map([
  ["w:ins", NOT_IN_TRACKED_CHANGES],
  ["w:moveTo", NOT_IN_TRACKED_CHANGES],
  ["w:hyperlink", /* @__PURE__ */ new Set(["w:hyperlink"])]
]);
var liftOutOfContainers = (paragraphElement, containerPath, newTrackedChangeId) => {
  for (let depth = containerPath.length; depth > 0; depth--) {
    var _container$elements;
    const parent = elementAtPath(paragraphElement, containerPath.slice(0, depth - 1));
    const index = containerPath[depth - 1];
    const container = parent.elements[index];
    const cantHold = NOT_IN_CONTAINER.get(container.name);
    const isLifted = (element) => !!(cantHold === null || cantHold === void 0 ? void 0 : cantHold.has(element.name));
    if (!((_container$elements = container.elements) === null || _container$elements === void 0 ? void 0 : _container$elements.some(isLifted))) continue;
    const { elements } = container;
    const starts = elements.flatMap((element, i3) => i3 === 0 || isLifted(element) || isLifted(elements[i3 - 1]) ? [i3] : []);
    const stretches = starts.map((start, i3) => elements.slice(start, starts[i3 + 1]));
    const isTrackedChange = cantHold === NOT_IN_TRACKED_CHANGES;
    let isFirstCopy = true;
    const pieces = stretches.map((stretch) => {
      if (isLifted(stretch[0])) return stretch[0];
      const attributes = isTrackedChange && !isFirstCopy ? _objectSpread2(_objectSpread2({}, container.attributes), {}, { "w:id": newTrackedChangeId() }) : container.attributes;
      isFirstCopy = false;
      return _objectSpread2(_objectSpread2({}, container), {}, {
        attributes,
        elements: [...stretch]
      });
    });
    parent.elements.splice(index, 1, ...pieces);
  }
};
var withRunPropertiesOnRuns = (element, originalRunProperties) => {
  if (element.name === "w:r") return withRunProperties(element, originalRunProperties);
  return element.elements ? _objectSpread2(_objectSpread2({}, element), {}, { elements: element.elements.map((e) => withRunPropertiesOnRuns(e, originalRunProperties)) }) : element;
};
var mergeRunProperties = (own, others) => {
  const ownNames = new Set(own.map((e) => e.name));
  return [...others.filter((e) => !ownNames.has(e.name)), ...own].sort((a, b) => runPropertyRank(a) - runPropertyRank(b));
};
var withRunProperties = (runElement, originalRunProperties) => {
  const ownRunProperties = childElementsOf(runElement).find((e) => e.type === "element" && e.name === "w:rPr");
  if (!ownRunProperties) return _objectSpread2(_objectSpread2({}, runElement), {}, { elements: [originalRunProperties, ...childElementsOf(runElement)] });
  const mergedRunProperties = _objectSpread2(_objectSpread2({}, ownRunProperties), {}, { elements: mergeRunProperties(childElementsOf(ownRunProperties), childElementsOf(originalRunProperties)) });
  return _objectSpread2(_objectSpread2({}, runElement), {}, { elements: childElementsOf(runElement).map((e) => e === ownRunProperties ? mergedRunProperties : e) });
};
var RUN_PROPERTY_ORDER = [
  "w:rStyle",
  "w:rFonts",
  "w:b",
  "w:bCs",
  "w:i",
  "w:iCs",
  "w:caps",
  "w:smallCaps",
  "w:strike",
  "w:dstrike",
  "w:outline",
  "w:shadow",
  "w:emboss",
  "w:imprint",
  "w:noProof",
  "w:snapToGrid",
  "w:vanish",
  "w:webHidden",
  "w:color",
  "w:spacing",
  "w:w",
  "w:kern",
  "w:position",
  "w:sz",
  "w:szCs",
  "w:highlight",
  "w:u",
  "w:effect",
  "w:bdr",
  "w:shd",
  "w:fitText",
  "w:vertAlign",
  "w:rtl",
  "w:cs",
  "w:em",
  "w:lang",
  "w:eastAsianLayout",
  "w:specVanish",
  "w:oMath",
  "w14:glow",
  "w14:shadow",
  "w14:reflection",
  "w14:textOutline",
  "w14:textFill",
  "w14:scene3d",
  "w14:props3d",
  "w14:ligatures",
  "w14:numForm",
  "w14:numSpacing",
  "w14:stylisticSets",
  "w14:cntxtAlts"
];
var runPropertyRank = (element) => {
  var _element$name;
  if (element.name === "w:rPrChange") return RUN_PROPERTY_ORDER.length + 1;
  const index = RUN_PROPERTY_ORDER.indexOf((_element$name = element.name) !== null && _element$name !== void 0 ? _element$name : "");
  return index === -1 ? RUN_PROPERTY_ORDER.length : index;
};
var childElementsOf = (element) => {
  var _element$elements;
  return (_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : [];
};
var highestIdIn = (element) => {
  var _element$attributes, _element$elements2;
  const id = Number((_element$attributes = element.attributes) === null || _element$attributes === void 0 ? void 0 : _element$attributes["w:id"]);
  return ((_element$elements2 = element.elements) !== null && _element$elements2 !== void 0 ? _element$elements2 : []).reduce((highest, child2) => Math.max(highest, highestIdIn(child2)), Number.isInteger(id) ? id : 0);
};
var isInsideElementAtPath = (path, ancestorPath) => path.length > ancestorPath.length && ancestorPath.every((index, i3) => path[i3] === index);
var withoutNestedParagraphs = (paragraphs) => paragraphs.filter((paragraph) => !paragraphs.some((other) => isInsideElementAtPath(paragraph.pathToParagraph, other.pathToParagraph)));
var goToElementFromPath = (json, path) => {
  let element = json;
  for (let i3 = 1; i3 < path.length; i3++) {
    const index = path[i3];
    element = element.elements[index];
  }
  return element;
};
var elementsOnPath = (json, path) => path.map((_, depth) => goToElementFromPath(json, path.slice(0, depth + 1)));
var goToParentElementFromPath = (json, path) => goToElementFromPath(json, path.slice(0, path.length - 1));
var getLastElementIndexFromPath = (path) => path[path.length - 1];
var EMPTY = {
  type: PatchType.PARAGRAPH,
  children: []
};
var patchTableRows = ({ json, key, patch, delimiters: { start, end }, patchPlaceholder, renumberDrawings }) => {
  const fieldStart = `${start}${key}.`;
  for (const rows of findRowsToRepeat(json, fieldStart)) {
    const fields = fieldsIn(rows.elements, fieldStart, end);
    const copies = patch.rows.flatMap((row2, index) => {
      const copy = {
        type: "element",
        name: "w:tbl",
        elements: [...index === 0 ? rows.elements.map(copyOf) : renumberDrawings(withoutIds(rows.elements))]
      };
      const fieldPatches = new Map(Object.entries(row2).flatMap(([field, p]) => p === void 0 ? [] : [[field, p]]));
      for (const [field, fieldPatch] of fieldPatches) patchPlaceholder(copy, `${key}.${field}`, fieldPatch);
      for (const field of fields.filter((f) => !fieldPatches.has(f))) patchPlaceholder(copy, `${key}.${field}`, EMPTY);
      return copy.elements;
    });
    rows.parent.elements.splice(rows.parent.elements.indexOf(rows.elements[0]), rows.elements.length, ...copies);
    if (rows.table && !hasRows(rows.table.element)) rows.table.parent.elements.splice(rows.table.parent.elements.indexOf(rows.table.element), 1);
  }
};
var findRowsToRepeat = (json, fieldStart) => {
  const found = findLocationOfText(json, fieldStart).flatMap((paragraph) => {
    const row2 = rowHolding(json, paragraph.pathToParagraph);
    return row2 ? [row2] : [];
  });
  const rows = found.filter((row2) => !found.some((other) => isInside(row2.path, other.path))).filter((row2, index, all) => all.findIndex((other) => other.row === row2.row) === index);
  return [...new Set(rows.map((row2) => row2.parent))].flatMap((parent) => {
    const siblingRows = parent.elements.filter((e) => e.name === "w:tr");
    const positions = rows.filter((row2) => row2.parent === parent).map((row2) => siblingRows.indexOf(row2.row)).sort((a, b) => a - b);
    const { table: table2 } = rows.find((row2) => row2.parent === parent);
    return positions.reduce((all, position) => {
      const previous = all[all.length - 1];
      return (previous === null || previous === void 0 ? void 0 : previous[previous.length - 1]) === position - 1 ? [...all.slice(0, -1), [...previous, position]] : [...all, [position]];
    }, []).map((group) => {
      const first = parent.elements.indexOf(siblingRows[group[0]]);
      const last = parent.elements.indexOf(siblingRows[group[group.length - 1]]);
      return {
        parent,
        table: table2,
        elements: parent.elements.slice(first, last + 1)
      };
    });
  });
};
var rowHolding = (json, pathToParagraph) => {
  let element = json;
  let row2;
  let table2;
  for (let i3 = 1; i3 < pathToParagraph.length; i3++) {
    const child2 = element.elements[pathToParagraph[i3]];
    if (child2.name === "w:tbl") table2 = {
      element: child2,
      parent: element
    };
    if (child2.name === "w:tr") row2 = {
      parent: element,
      table: table2,
      row: child2,
      path: pathToParagraph.slice(0, i3 + 1)
    };
    element = child2;
  }
  return row2;
};
var isInside = (path, ancestorPath) => path.length > ancestorPath.length && ancestorPath.every((index, i3) => path[i3] === index);
var hasRows = (table2) => {
  var _table$elements;
  return ((_table$elements = table2.elements) !== null && _table$elements !== void 0 ? _table$elements : []).some((e) => e.name === "w:tr" || e.name !== "w:tblPr" && e.name !== "w:tblGrid" && hasRows(e));
};
var fieldsIn = (elements, fieldStart, end) => {
  const fields = findLocationOfText({ elements: [...elements] }, fieldStart).flatMap(({ text }) => text.split(fieldStart).slice(1).flatMap((after) => {
    const fieldEnd = after.indexOf(end);
    return fieldEnd > 0 ? [after.slice(0, fieldEnd)] : [];
  }));
  return [...new Set(fields)];
};
var copyOf = (element) => JSON.parse(JSON.stringify(element));
var ATTRIBUTES_TO_REMOVE = ["w14:paraId", "w14:textId"];
var ELEMENTS_TO_REMOVE = ["w:bookmarkStart", "w:bookmarkEnd"];
var withoutIds = (elements, parent) => elements.filter((e) => {
  var _e$name;
  return !ELEMENTS_TO_REMOVE.includes((_e$name = e.name) !== null && _e$name !== void 0 ? _e$name : "") && !((parent === null || parent === void 0 ? void 0 : parent.name) === "w:sdtPr" && e.name === "w:id");
}).map((e) => _objectSpread2(_objectSpread2(_objectSpread2({}, e), e.attributes === void 0 ? {} : { attributes: Object.fromEntries(Object.entries(e.attributes).filter(([name]) => !ATTRIBUTES_TO_REMOVE.includes(name))) }), e.elements === void 0 ? {} : { elements: [...withoutIds(e.elements, e)] }));
var findSpacedPlaceholder = (text, from, { start, end }, isKey) => {
  for (let index = text.indexOf(start, from); index !== -1; index = text.indexOf(start, index + 1)) {
    const endIndex = text.indexOf(end, index + start.length);
    if (endIndex === -1) return;
    const content = text.slice(index + start.length, endIndex);
    const key = content.trim();
    if (key !== content && isKey(key)) return {
      index,
      placeholder: text.slice(index, endIndex + end.length),
      trimmed: `${start}${key}${end}`
    };
  }
};
var trimInText = (text, delimiters, isKey) => {
  let trimmed = text;
  for (let found = findSpacedPlaceholder(trimmed, 0, delimiters, isKey); found !== void 0; found = findSpacedPlaceholder(trimmed, found.index + found.trimmed.length, delimiters, isKey)) trimmed = `${trimmed.slice(0, found.index)}${found.trimmed}${trimmed.slice(found.index + found.placeholder.length)}`;
  return trimmed;
};
var paragraphsIn = (element) => {
  var _element$elements;
  return ((_element$elements = element.elements) !== null && _element$elements !== void 0 ? _element$elements : []).flatMap((child2) => [...child2.name === "w:p" ? [child2] : [], ...paragraphsIn(child2)]);
};
var trimInParagraph = (paragraph, delimiters, isKey) => {
  const render = () => renderParagraphNode({
    element: paragraph,
    index: 0,
    parent: void 0
  });
  for (let rendered = render(), found = findSpacedPlaceholder(rendered.text, 0, delimiters, isKey); found !== void 0; rendered = render(), found = findSpacedPlaceholder(rendered.text, found.index + found.trimmed.length, delimiters, isKey)) replaceTokenInParagraphElement({
    paragraphElement: paragraph,
    renderedParagraph: rendered,
    originalText: found.placeholder,
    replacementText: found.trimmed,
    fromIndex: found.index
  });
};
var trimPlaceholders = (json, { delimiters, textKeys, tableRowsKeys, drawingKeys }) => {
  const isTextKey = (key) => textKeys.has(key) || tableRowsKeys.some((tableRowsKey) => key.startsWith(`${tableRowsKey}.`));
  for (const paragraph of paragraphsIn(json)) trimInParagraph(paragraph, delimiters, isTextKey);
  const isDrawingKey = (key) => drawingKeys.has(key);
  for (const { properties } of findDrawings(json)) for (const name of ["descr", "title"]) {
    var _properties$attribute;
    const text = (_properties$attribute = properties.attributes) === null || _properties$attribute === void 0 ? void 0 : _properties$attribute[name];
    if (text !== void 0) properties.attributes[name] = trimInText(String(text), delimiters, isDrawingKey);
  }
};
var assertValidPatch = (key, patch, { inTableRow }) => {
  if ((patch === null || patch === void 0 ? void 0 : patch.type) === PatchType.SECTIONS && !inTableRow && Array.isArray(patch.sections)) {
    if (!patch.sections.every((section) => Array.isArray(section === null || section === void 0 ? void 0 : section.children))) throw new Error(`Invalid patch "${key}". Expected each of its sections to be { properties?, children: [...] }`);
    return;
  }
  if ((patch === null || patch === void 0 ? void 0 : patch.type) === PatchType.TABLE_ROWS && Array.isArray(patch.rows)) {
    for (const row2 of patch.rows) {
      if (typeof row2 !== "object" || row2 === null) throw new Error(`Invalid patch "${key}". Expected each of its rows to be an object of patches, by the name of their field`);
      for (const [field, fieldPatch] of Object.entries(row2)) if (fieldPatch !== void 0) assertValidPatch(`${key}.${field}`, fieldPatch, { inTableRow: true });
    }
    return;
  }
  if (!((patch === null || patch === void 0 ? void 0 : patch.type) === PatchType.DRAWING ? !inTableRow && typeof patch.patch === "function" : (patch === null || patch === void 0 ? void 0 : patch.type) !== PatchType.TABLE_ROWS && (patch === null || patch === void 0 ? void 0 : patch.type) !== PatchType.SECTIONS && Array.isArray(patch === null || patch === void 0 ? void 0 : patch.children))) throw new Error(`Invalid patch "${key}". Expected { type: PatchType.PARAGRAPH or PatchType.DOCUMENT, children: [...] }, ${inTableRow ? "or { type: PatchType.TABLE_ROWS, rows: [...] }" : "{ type: PatchType.TABLE_ROWS, rows: [...] }, { type: PatchType.SECTIONS, sections: [...] }, or a drawing patch such as ImagePatch, or ChartDataPatch from docx/charts"}`);
};
var patchDocument = (function() {
  var _ref = _asyncToGenerator(function* ({ outputType, data, patches, keepOriginalStyles, placeholderDelimiters = {
    start: "{{",
    end: "}}"
  }, recursive = true, trimPlaceholders: trimPlaceholders$1 = false, footnotes, endnotes, numbering, pageNumbers, properties, customProperties, comments = [] }) {
    const files = yield loadZip(data);
    checkPlaceholderDelimiters(placeholderDelimiters);
    const { start, end } = placeholderDelimiters;
    for (const [key, patch] of Object.entries(patches)) assertValidPatch(key, patch, { inTableRow: false });
    const documentPackage = openPackage(files, {
      footnotes,
      endnotes,
      numbering
    });
    const { parts, binaryParts, file, helpers, prepareContentFor, addRelationship } = documentPackage;
    if (trimPlaceholders$1) {
      const keysWhere = (test) => Object.entries(patches).flatMap(([key, patch]) => test(patch.type) ? [key] : []);
      const keys = {
        delimiters: {
          start,
          end
        },
        textKeys: new Set(keysWhere((type) => type !== PatchType.TABLE_ROWS && type !== PatchType.DRAWING)),
        tableRowsKeys: keysWhere((type) => type === PatchType.TABLE_ROWS),
        drawingKeys: new Set(keysWhere((type) => type === PatchType.DRAWING))
      };
      for (const [key, json] of parts) if (key.startsWith("word/") && !isRelationshipsPath(key)) trimPlaceholders(json, keys);
    }
    patchDrawings({
      parts,
      binaryParts,
      file,
      patches: Object.entries(patches).flatMap(([key, patch]) => patch.type === PatchType.DRAWING ? [[key, patch]] : []),
      delimiters: {
        start,
        end
      }
    }, helpers.createContext);
    const textPatches = Object.entries(patches).flatMap(([key, patch]) => patch.type === PatchType.DRAWING ? [] : [[key, patch]]);
    const patchesInOrder = [...textPatches.filter(([, patch]) => patch.type === PatchType.TABLE_ROWS), ...textPatches.filter(([, patch]) => patch.type !== PatchType.TABLE_ROWS)];
    for (const [key, json] of [...parts]) {
      if (!key.startsWith("word/") || isRelationshipsPath(key)) continue;
      const context = helpers.createContext(key);
      const renumberIds = prepareContentFor(key);
      const texts = /* @__PURE__ */ new Map();
      const patchPlaceholder = (element, patchKey, patchValue) => {
        if (patchValue.type === PatchType.TABLE_ROWS) {
          patchTableRows({
            json: element,
            key: patchKey,
            patch: patchValue,
            delimiters: {
              start,
              end
            },
            patchPlaceholder,
            renumberDrawings: helpers.renumberDrawings
          });
          texts.clear();
          return;
        }
        if (patchValue.type === PatchType.SECTIONS) {
          replacer({
            json: element,
            patch: patchValue,
            patchText: `${start}${patchKey}${end}`,
            context,
            renumberIds,
            texts
          });
          return;
        }
        const hyperlinkRelationships = [];
        const { didFindOccurrence } = replacer({
          json: element,
          patch: _objectSpread2(_objectSpread2({}, patchValue), {}, { children: patchValue.children.flatMap((child2) => child2 instanceof Bookmark ? child2.writtenAs : [child2]).map((child2) => {
            if (child2 instanceof ExternalHyperlink) {
              const { target, anchor } = externalHyperlinkTarget(child2.options.link);
              const concreteHyperlink = new ConcreteHyperlink(child2.options.children, uniqueId(), anchor, child2.options.link, child2.options.tooltip);
              hyperlinkRelationships.push({
                path: key,
                id: concreteHyperlink.linkId,
                type: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink",
                target,
                targetMode: TargetModeType.EXTERNAL
              });
              return concreteHyperlink;
            } else return child2;
          }) }),
          patchText: `${start}${patchKey}${end}`,
          context,
          keepOriginalStyles,
          recursive,
          renumberIds,
          texts
        });
        if (didFindOccurrence) hyperlinkRelationships.forEach(addRelationship);
      };
      for (const [patchKey, patchValue] of patchesInOrder) patchPlaceholder(json, patchKey, patchValue);
    }
    patchComments(comments, parts, helpers);
    documentPackage.writeReferences();
    if (pageNumbers) yield fillTemplatePageNumbers(parts, pageNumbers, binaryParts);
    if (properties) patchCoreProperties(parts, binaryParts, properties, helpers);
    if (customProperties && customProperties.length > 0) patchCustomProperties(parts, binaryParts, customProperties, helpers);
    return zipOutput(documentPackage.toZip(), outputType, "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
  });
  return function patchDocument2(_x) {
    return _ref.apply(this, arguments);
  };
})();
var isSearched = (path) => path.startsWith("word/") && /\.(xml|rels)$/.test(path) && !path.endsWith(".xml.rels");
var patchDetector = (function() {
  var _ref = _asyncToGenerator(function* ({ data, placeholderDelimiters = {
    start: "{{",
    end: "}}"
  }, trimPlaceholders: trimPlaceholders2 = false }) {
    checkPlaceholderDelimiters(placeholderDelimiters);
    const pattern = placeholderPattern(placeholderDelimiters);
    const zipContent = yield loadZip(data, isSearched);
    const patches = /* @__PURE__ */ new Set();
    for (const [, value] of zipContent) {
      const json = toJson(decodeUtf8(value));
      [...traverse(json).map((p) => p.text), ...findDrawings(json).flatMap(({ properties }) => altTextOf(properties))].flatMap((text) => {
        var _text$match;
        return (_text$match = text.match(pattern)) !== null && _text$match !== void 0 ? _text$match : [];
      }).map((patch) => trimPlaceholders2 ? patch.trim() : patch).filter((patch) => patch !== "").forEach((patch) => patches.add(patch));
    }
    return Array.from(patches);
  });
  return function patchDetector2(_x) {
    return _ref.apply(this, arguments);
  };
})();
var escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
var placeholderPattern = ({ start, end }) => new RegExp(`(?<=${escapeRegExp(start)})(?:(?!${escapeRegExp(start)}).)+?(?=${escapeRegExp(end)})`, "gs");
var DOCUMENT_PATH = "word/document.xml";
var STYLES_PATH = "word/styles.xml";
var DOCX = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
var openDocumentPackage = (function() {
  var _ref2 = _asyncToGenerator(function* (data, { numbering } = {}) {
    const openedPackage = openPackage(yield loadZip(data), { numbering });
    const { parts, helpers } = openedPackage;
    const childOf = (element, name) => {
      var _element$elements;
      return element === null || element === void 0 || (_element$elements = element.elements) === null || _element$elements === void 0 ? void 0 : _element$elements.find((child2) => child2.name === name);
    };
    const body = childOf(childOf(parts.get(DOCUMENT_PATH), "w:document"), "w:body");
    if (!body) throw new Error(`The file isn't a Word document docx can open: it has no body in ${DOCUMENT_PATH}`);
    const context = helpers.createContext(DOCUMENT_PATH);
    let prepareContent;
    let nextCommentId;
    const comments = /* @__PURE__ */ new Map();
    let isSaved = false;
    return {
      body,
      styles: childOf(parts.get(STYLES_PATH), "w:styles"),
      format: (content) => {
        var _prepareContent;
        return formatChildren(content, context, (_prepareContent = prepareContent) !== null && _prepareContent !== void 0 ? _prepareContent : prepareContent = openedPackage.prepareContentFor(DOCUMENT_PATH));
      },
      addComment: (comment) => {
        var _nextCommentId;
        (_nextCommentId = nextCommentId) !== null && _nextCommentId !== void 0 || (nextCommentId = commentIdsAfter(parts));
        const id = nextCommentId();
        comments.set(id, comment);
        return id;
      },
      save: (function() {
        var _ref = _asyncToGenerator(function* (outputType) {
          if (isSaved) throw new Error("The document has already been saved. Open it again to save it with more changes");
          isSaved = true;
          if (comments.size > 0) writeComments(comments, parts, helpers);
          openedPackage.writeReferences();
          return zipOutput(openedPackage.toZip(), outputType, DOCX);
        });
        return function save(_x) {
          return _ref.apply(this, arguments);
        };
      })()
    };
  });
  return function openDocumentPackage2(_x2) {
    return _ref2.apply(this, arguments);
  };
})();

// src/core/docx/common.ts
var FONT = "Times New Roman";
var PAGE = { width: 11910, height: 16840 };
var MARGIN = { top: 1e3, right: 850, bottom: 900, left: 1300, header: 0, footer: 652 };
var CONTENT_W = PAGE.width - MARGIN.left - MARGIN.right;
var NBSP = "\xA0";
function oneLineFio(fio) {
  return (fio || "").trim().replace(/\s+/g, " ").replace(/ /g, NBSP);
}
var CYR_EM = {
  \u0430: 0.44,
  \u0431: 0.5,
  \u0432: 0.48,
  \u0433: 0.42,
  \u0434: 0.5,
  \u0435: 0.44,
  \u0451: 0.44,
  \u0436: 0.72,
  \u0437: 0.44,
  \u0438: 0.5,
  \u0439: 0.5,
  \u043A: 0.46,
  \u043B: 0.5,
  \u043C: 0.68,
  \u043D: 0.5,
  \u043E: 0.5,
  \u043F: 0.5,
  \u0440: 0.48,
  \u0441: 0.44,
  \u0442: 0.42,
  \u0443: 0.5,
  \u0444: 0.58,
  \u0445: 0.5,
  \u0446: 0.44,
  \u0447: 0.46,
  \u0448: 0.72,
  \u0449: 0.74,
  \u044A: 0.5,
  \u044B: 0.56,
  \u044C: 0.42,
  \u044D: 0.5,
  \u044E: 0.68,
  \u044F: 0.46
};
function charEm(ch) {
  if (ch === " " || ch === NBSP) return 0.25;
  if (ch === "_") return 0.5;
  if (ch === "\u2014") return 1;
  if (ch === "\u2013") return 0.5;
  if (/[0-9]/.test(ch)) return 0.5;
  const low = ch.toLowerCase();
  const cyr = CYR_EM[low];
  if (cyr != null) return ch === low ? cyr : cyr * 1.22;
  if (/[a-z]/.test(low)) return ch === low ? 0.5 : 0.66;
  if (ch === "!" || ch === "?") return 0.33;
  if (".,:;|".includes(ch)) return 0.25;
  if ('()\xAB\xBB"`'.includes(ch)) return 0.4;
  if (ch === "-") return 0.33;
  return 0.5;
}
function textWidthTwips(text, sizeHpt = 24) {
  let em = 0;
  for (const ch of String(text ?? "")) em += charEm(ch);
  return Math.round(em * (sizeHpt / 2) * 20);
}
function underscoreWidthTwips(sizeHpt = 24) {
  return sizeHpt / 2 * 20 * 0.5;
}
function fitUnderscores(widthTwips, sizeHpt = 24, ideal) {
  const safe = Math.max(0, widthTwips * 0.95 - 40);
  const can = Math.max(0, Math.floor(safe / underscoreWidthTwips(sizeHpt)));
  const n = ideal != null ? Math.min(ideal, can) : can;
  return "_".repeat(Math.max(0, n));
}
function underscoresInRemainder(availableTwips, usedTwips, sizeHpt = 24) {
  const room = Math.max(0, (availableTwips - usedTwips) * 0.95 - 40);
  return Math.floor(room / underscoreWidthTwips(sizeHpt));
}
function tr(text, o = {}) {
  const raw = String(text ?? "");
  const value = o.noWrap ? raw.replace(/\s+/g, NBSP) : raw;
  return new TextRun({
    text: value,
    font: FONT,
    size: o.size ?? 24,
    bold: !!o.bold,
    italics: !!o.italics,
    underline: o.underline ? { type: "single" } : void 0
  });
}
function P(content, o = {}) {
  const items = Array.isArray(content) ? content : [content];
  const children = items.map((x3) => typeof x3 === "string" ? tr(x3) : x3);
  if (!children.length) children.push(tr(""));
  return new Paragraph({
    children,
    alignment: o.align || "left",
    spacing: { before: o.before ?? 0, after: o.after ?? 0 },
    keepNext: o.keepNext,
    keepLines: o.keepLines,
    indent: {
      left: o.indentLeft,
      right: o.indentRight,
      firstLine: o.firstLine,
      hanging: o.hanging
    },
    pageBreakBefore: o.pageBreakBefore,
    tabStops: o.tabStops?.map((t) => ({ type: t.type, position: t.position }))
  });
}
function caption(text, size = 18) {
  return P([tr(text, { size })], { align: "center", before: 0, after: 40 });
}
var DEFAULT_HEADER = [
  { text: "\u0414\u0415\u041F\u0410\u0420\u0422\u0410\u041C\u0415\u041D\u0422 \u041E\u0411\u0420\u0410\u0417\u041E\u0412\u0410\u041D\u0418\u042F \u0418 \u041D\u0410\u0423\u041A\u0418 \u0413\u041E\u0420\u041E\u0414\u0410 \u041C\u041E\u0421\u041A\u0412\u042B \u0413\u041E\u0421\u0423\u0414\u0410\u0420\u0421\u0422\u0412\u0415\u041D\u041D\u041E\u0415 \u0411\u042E\u0414\u0416\u0415\u0422\u041D\u041E\u0415 \u041F\u0420\u041E\u0424\u0415\u0421\u0421\u0418\u041E\u041D\u0410\u041B\u042C\u041D\u041E\u0415 \u041E\u0411\u0420\u0410\u0417\u041E\u0412\u0410\u0422\u0415\u041B\u042C\u041D\u041E\u0415 \u0423\u0427\u0420\u0415\u0416\u0414\u0415\u041D\u0418\u0415 \u0413\u041E\u0420\u041E\u0414\u0410 \u041C\u041E\u0421\u041A\u0412\u042B", size: 22 },
  { text: "\xAB\u041A\u041E\u041B\u041B\u0415\u0414\u0416 \u0410\u0412\u0422\u041E\u041C\u0410\u0422\u0418\u0417\u0410\u0426\u0418\u0418 \u0418 \u0418\u041D\u0424\u041E\u0420\u041C\u0410\u0426\u0418\u041E\u041D\u041D\u042B\u0425", size: 28 },
  { text: "\u0422\u0415\u0425\u041D\u041E\u041B\u041E\u0413\u0418\u0419 \u2116 20\xBB", size: 28 }
];
var headerOverride = null;
function setHeaderLines(lines) {
  const clean = Array.isArray(lines) ? lines.map((l) => ({ text: String(l?.text || "").trim(), size: l?.size })).filter((l) => l.text).slice(0, 3) : [];
  headerOverride = clean.length ? clean : null;
}
function getHeaderLines() {
  return (headerOverride || DEFAULT_HEADER).map((l) => ({ ...l }));
}
function resetHeaderLines() {
  headerOverride = null;
}
function collegeHeader() {
  const lines = getHeaderLines();
  return lines.map(
    (l, i3) => P([tr(l.text, { size: l.size ?? 28 })], { align: "center", after: i3 === lines.length - 1 ? 60 : 0 })
  );
}
var LINE = { style: "single", size: 4, color: "000000" };
var NONE = { style: "none", size: 0, color: "FFFFFF" };
var TABLE_BORDERS = {
  top: LINE,
  bottom: LINE,
  left: LINE,
  right: LINE,
  insideHorizontal: LINE,
  insideVertical: LINE
};
var NO_BORDERS = {
  top: NONE,
  bottom: NONE,
  left: NONE,
  right: NONE,
  insideHorizontal: NONE,
  insideVertical: NONE
};
function tc(width, paras, o = {}) {
  const children = paras.map(
    (p) => typeof p === "string" ? P([tr(p)], { align: o.align || "left" }) : p
  );
  if (!children.length) children.push(P([tr("")]));
  return new TableCell({
    width: { size: width, type: "dxa" },
    children,
    verticalAlign: o.valign === "center" ? "center" : "top",
    margins: {
      top: o.margins?.top ?? 60,
      bottom: o.margins?.bottom ?? 60,
      left: o.margins?.left ?? 90,
      right: o.margins?.right ?? 90
    }
  });
}
function row(cells, o = {}) {
  return new TableRow({
    children: cells,
    cantSplit: true,
    tableHeader: !!o.header,
    keepNext: o.keepNext,
    height: { value: o.height ?? 360, rule: "atLeast" }
  });
}
function table(cols, rows, o = {}) {
  const width = cols.reduce((a, b) => a + b, 0);
  return new Table({
    rows,
    columnWidths: cols,
    width: { size: width, type: "dxa" },
    layout: "fixed",
    alignment: o.align || "center",
    ...o.indent ? { indent: { size: o.indent, type: "dxa" } } : {},
    borders: o.borders === false ? NO_BORDERS : TABLE_BORDERS,
    margins: { top: 40, bottom: 40, left: 80, right: 80 }
  });
}
function newDocument(sections, title = "\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438") {
  return new File({
    creator: "formulyar",
    title,
    description: "\u0421\u0444\u043E\u0440\u043C\u0438\u0440\u043E\u0432\u0430\u043D\u043E \u0432 formulyar (itsformulyar)",
    styles: {
      default: {
        document: {
          run: { font: FONT, size: 22 },
          paragraph: { spacing: { after: 0, line: 240 } }
        }
      }
    },
    sections: sections.map((s, i3) => ({
      properties: {
        ...i3 > 0 ? { type: "nextPage" } : {},
        page: {
          size: { width: PAGE.width, height: PAGE.height },
          margin: s.margin || MARGIN
        }
      },
      children: s.children
    }))
  });
}
async function packDocument(doc) {
  const anyPacker = Packer;
  const isBrowser = typeof window !== "undefined" && typeof document !== "undefined";
  if (isBrowser && typeof anyPacker.toBlob === "function") {
    const blob = await anyPacker.toBlob(doc);
    return new Uint8Array(await blob.arrayBuffer());
  }
  const buf = await Packer.toBuffer(doc);
  return new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength).slice();
}
function signatureLine(label, name, size = 24, before = 160, available = CONTENT_W) {
  const shown = (name || "").trim() ? oneLineFio(name) : "";
  const nameRendered = shown || "_".repeat(Math.max(8, Math.floor(available * 0.2 / underscoreWidthTwips(size))));
  const fixedW = textWidthTwips(`${label} `, size) + textWidthTwips(`/${nameRendered}/`, size) + 120;
  const blanks = fitUnderscores(available - Math.min(fixedW, available - 1), size, 16) || "_".repeat(6);
  const runs = [
    tr(`${label} `, { size }),
    tr(blanks, { size, noWrap: true }),
    tr("/", { size, noWrap: true }),
    tr(nameRendered, { size, noWrap: true }),
    tr("/", { size, noWrap: true })
  ];
  return P(runs, { before, keepLines: true });
}
function choiceParagraph(before, options, o = {}) {
  const runs = [tr(before, { size: o.size ?? 24 })];
  options.forEach((opt, i3) => {
    if (i3 > 0) runs.push(tr("/", { size: o.size ?? 24 }));
    runs.push(tr(opt.text, { size: o.size ?? 24, underline: opt.selected }));
  });
  return P(runs, o);
}

// src/core/docx/assignment.ts
var MARGIN_ASSIGN = { top: 709, right: 221, bottom: 919, left: 1298, header: 0, footer: 652 };
var SIZE_FIELD = 28;
var SIZE_TABLE = 24;
var SIZE_CAPTION = 16;
var SIZE_SIGN = 24;
var VALUE_COL = 8542;
var VALUE_AVAIL = VALUE_COL - 180;
var NUM_COL = 766;
var PAGE_TEXT_W = 11910 - 221 - 1298;
function underlinesFor(value, size, available) {
  const text = value.trim();
  if (text) {
    const used = textWidthTwips(text, size);
    return "_".repeat(Math.max(6, underscoresInRemainder(available, used, size)));
  }
  return fitUnderscores(available, size);
}
function u(text, size = SIZE_FIELD) {
  return tr(text.trim(), { size, underline: true });
}
function fieldLine(label, value, opts = {}) {
  const size = opts.size ?? SIZE_FIELD;
  const avail = opts.available ?? VALUE_AVAIL;
  const shown = value.trim();
  const runs = shown ? [tr(label, { size }), u(shown, size)] : [tr(label, { size }), tr(underlinesFor("", size, avail * 0.6), { size, underline: true, noWrap: true })];
  return P(runs, { align: opts.align, before: opts.before, keepNext: opts.keepNext, indentLeft: opts.indentLeft });
}
function buildAssignmentDocument(ctx) {
  const { flow, student } = ctx;
  const fullName = student.fio.trim().replace(/\s+/g, " ");
  const orgName = student.organization.name.trim();
  const kind = flow.kind;
  const num2 = (n) => P([tr(n, { size: SIZE_FIELD })], { indentLeft: 200 });
  const rows = [];
  const fioText = fullName || "_".repeat(15);
  const tailCount = fitUnderscores(VALUE_AVAIL, SIZE_TABLE).length;
  rows.push(
    row(
      [
        tc(NUM_COL, [num2("1.")]),
        tc(VALUE_COL, [
          P([tr(fioText, { size: SIZE_FIELD, underline: true, noWrap: true })], { keepNext: true, keepLines: true }),
          P([tr("_".repeat(tailCount), { size: SIZE_TABLE, noWrap: true })], { keepLines: true })
        ])
      ],
      { height: 319 }
    )
  );
  rows.push(
    row(
      [
        tc(NUM_COL, [P([tr("")])]),
        tc(VALUE_COL, [P([tr("(\u0424\u0418\u041E \u043E\u0431\u0443\u0447\u0430\u044E\u0449\u0435\u0433\u043E\u0441\u044F)", { size: SIZE_CAPTION })], { align: "center" })])
      ],
      { height: 191 }
    )
  );
  rows.push(
    row(
      [
        tc(NUM_COL, [num2("2.")]),
        tc(VALUE_COL, [
          P([
            tr("\u0413\u0440\u0443\u043F\u043F\u0430 ", { size: SIZE_FIELD }),
            tr(flow.group.trim() || "__________", { size: SIZE_FIELD, underline: true, noWrap: true }),
            tr(" \u041A\u0443\u0440\u0441 ", { size: SIZE_FIELD }),
            tr(flow.course.trim() || "____", { size: SIZE_FIELD, underline: true, noWrap: true }),
            tr(" ", { size: SIZE_FIELD })
          ], { keepLines: true })
        ])
      ],
      { height: 321 }
    )
  );
  const specVal = `${flow.specialtyCode} ${flow.specialtyName}`.trim();
  rows.push(
    row(
      [
        tc(NUM_COL, [num2("3.")]),
        tc(VALUE_COL, [fieldLine("\u0421\u043F\u0435\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C/\u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u044F ", specVal)])
      ],
      { height: 321 }
    )
  );
  rows.push(
    row(
      [
        tc(NUM_COL, [num2("4.")]),
        tc(VALUE_COL, [
          P([tr("\u041C\u0435\u0441\u0442\u043E \u043F\u0440\u043E\u0445\u043E\u0436\u0434\u0435\u043D\u0438\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 (\u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u044F/", { size: SIZE_FIELD })], { keepNext: true }),
          fieldLine("\u041E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u044F) ", orgName, { before: 0 })
        ])
      ],
      { height: 643 }
    )
  );
  rows.push(row([tc(NUM_COL, [P([tr("")])]), tc(VALUE_COL, [P([tr("")])])], { height: 308 }));
  rows.push(
    row(
      [
        tc(NUM_COL, [num2("5.")]),
        tc(VALUE_COL, [
          P(
            [
              tr("\u0412\u0438\u0434 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 (", { size: SIZE_FIELD }),
              tr("\u0443\u0447\u0435\u0431\u043D\u0430\u044F", { size: SIZE_FIELD, underline: kind === "\u0443\u0447\u0435\u0431\u043D\u0430\u044F" }),
              tr("/ ", { size: SIZE_FIELD }),
              tr("\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F", { size: SIZE_FIELD, underline: kind === "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F" }),
              tr("/ ", { size: SIZE_FIELD }),
              tr("\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430 (\u043F\u0440\u0435\u0434\u0434\u0438\u043F\u043B\u043E\u043C\u043D\u0430\u044F)", { size: SIZE_FIELD, underline: kind === "\u043F\u0440\u0435\u0434\u0434\u0438\u043F\u043B\u043E\u043C\u043D\u0430\u044F" })
            ],
            { align: "both" }
          )
        ])
      ],
      { height: 963 }
    )
  );
  const pmVal = `${flow.pmCode} ${flow.pmName}`.trim();
  rows.push(
    row(
      [
        tc(NUM_COL, [num2("6.")]),
        tc(VALUE_COL, [fieldLine("\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435 \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u043C\u043E\u0434\u0443\u043B\u044F ", pmVal, { align: "both" })])
      ],
      { height: 321 }
    )
  );
  rows.push(
    row(
      [
        tc(NUM_COL, [num2("7.")]),
        tc(VALUE_COL, [fieldLine("\u0422\u0435\u043C\u0430 \u0438\u043D\u0434\u0438\u0432\u0438\u0434\u0443\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u0437\u0430\u0434\u0430\u043D\u0438\u044F: ", student.topic, { align: "both" })])
      ],
      { height: 628 }
    )
  );
  rows.push(
    row(
      [
        tc(NUM_COL, [num2("8.")]),
        tc(VALUE_COL, [fieldLine("\u041A\u0440\u0430\u0442\u043A\u043E\u0435 \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435: ", student.summary, { align: "both" })])
      ],
      { height: 952 }
    )
  );
  rows.push(
    row(
      [
        tc(NUM_COL, [num2("9.")]),
        tc(VALUE_COL, [fieldLine("\u041F\u0435\u0440\u0438\u043E\u0434 \u043F\u0440\u043E\u0432\u0435\u0434\u0435\u043D\u0438\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 ", periodDot(flow.periodFrom, flow.periodTo))])
      ],
      { height: 319 }
    )
  );
  rows.push(
    row(
      [
        tc(NUM_COL, [num2("10.")]),
        tc(VALUE_COL, [fieldLine("\u041E\u0431\u044A\u0435\u043C \u0447\u0430\u0441\u043E\u0432 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 ", `${flow.hours || "____"} \u0447\u0430\u0441\u043E\u0432`)])
      ],
      { height: 321 }
    )
  );
  rows.push(
    row(
      [
        tc(NUM_COL, [num2("11.")]),
        tc(VALUE_COL, [P([tr("\u041A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u043D\u044B\u0439 \u043F\u043B\u0430\u043D \u043F\u0440\u043E\u0432\u0435\u0434\u0435\u043D\u0438\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438", { size: SIZE_FIELD })])])
      ],
      { height: 316 }
    )
  );
  const mainTable = table([NUM_COL, VALUE_COL], rows, { borders: false, align: "left" });
  const planCols = [554, 5975, 2552];
  const planRows = [
    row(
      [
        tc(planCols[0], [P([tr("\u2116 \u043F/\u043F", { size: SIZE_TABLE })], { align: "center" })], { valign: "center" }),
        tc(planCols[1], [P([tr("\u0417\u0430\u0434\u0430\u043D\u0438\u0435 (\u0432\u0438\u0434 \u0434\u0435\u044F\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u0438)", { size: SIZE_TABLE })], { align: "center" })], { valign: "center" }),
        tc(planCols[2], [P([tr("\u041A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u043D\u044B\u0435 \u0441\u0440\u043E\u043A\u0438", { size: SIZE_TABLE })], { align: "center" })], { valign: "center" })
      ],
      { header: true, height: 1345 }
    )
  ];
  const schedule = student.schedule.filter((s) => s.work.trim() || s.start || s.end);
  const planItems = schedule.length ? schedule : [{ id: "empty", work: "", start: "", end: "", days: 1 }];
  planItems.forEach((item, i3) => {
    planRows.push(
      row(
        [
          tc(planCols[0], [P([tr(String(i3 + 1), { size: SIZE_TABLE })], { indentLeft: 107 })]),
          tc(planCols[1], [P([tr(item.work || "", { size: SIZE_TABLE })])]),
          tc(planCols[2], [P([tr(fmtRange(item.start, item.end), { size: SIZE_TABLE })], { align: "center" })])
        ],
        { height: 518 }
      )
    );
  });
  const planTable = table(planCols, planRows, { borders: true, align: "left", indent: 412 });
  const SIGN_W = PAGE_TEXT_W - 402 - 200;
  const LONG_LINE = fitUnderscores(PAGE_TEXT_W - 402, SIZE_SIGN);
  const signLabelW = textWidthTwips("\u041E\u0431\u0443\u0447\u0430\u044E\u0449\u0438\u0439\u0441\u044F ", SIZE_SIGN);
  const fioW = textWidthTwips(fullName || "_".repeat(20), SIZE_SIGN);
  const signTail = Math.max(8, underscoresInRemainder(SIGN_W - signLabelW - fioW, 0, SIZE_SIGN));
  const fioInline = P(
    [
      tr("\u041E\u0431\u0443\u0447\u0430\u044E\u0449\u0438\u0439\u0441\u044F ", { size: SIZE_SIGN }),
      tr(fullName || "_".repeat(20), { size: SIZE_SIGN, underline: true, noWrap: true }),
      tr(" ", { size: SIZE_SIGN }),
      tr("_".repeat(signTail), { size: SIZE_SIGN, noWrap: true })
    ],
    { before: 100, indentLeft: 402, keepNext: true, keepLines: true }
  );
  const signChildren = [
    P([tr("\u0421 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u043E\u0439 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 \u043E\u0437\u043D\u0430\u043A\u043E\u043C\u043B\u0435\u043D:", { size: SIZE_SIGN })], { before: 200, indentLeft: 402, keepNext: true }),
    fioInline,
    P([tr("\u0424\u0418\u041E", { size: 20 }), tr(NBSP.repeat(46), { size: 20 }), tr("\u043F\u043E\u0434\u043F\u0438\u0441\u044C", { size: 20 })], { indentLeft: 2300 }),
    P(
      [
        tr("\u0414\u0430\u0442\u0430 \u0441\u0434\u0430\u0447\u0438 \u043E\u0442\u0447\u0435\u0442\u0430 \u043F\u043E \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0435 ", { size: SIZE_SIGN }),
        tr(fmtLong(flow.periodTo) || "\xAB____\xBB ______________ 20___ \u0433.", { size: SIZE_SIGN, underline: true, noWrap: true })
      ],
      { before: 140, indentLeft: 402, keepLines: true }
    ),
    P(
      [
        tr("\u041E\u0442\u043C\u0435\u0442\u043A\u0430 \u043E \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0438: \u0437\u0430\u0434\u0430\u043D\u0438\u0435 ", { size: SIZE_SIGN }),
        tr("\u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E", { size: SIZE_SIGN, underline: true }),
        tr(" / \u043D\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E", { size: SIZE_SIGN })
      ],
      { before: 100, indentLeft: 402, keepLines: true }
    ),
    P([tr("\u0417\u0430\u043C\u0435\u0447\u0430\u043D\u0438\u044F \u0438 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u044F \u0440\u0443\u043A\u043E\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438:", { size: SIZE_SIGN })], { before: 160, indentLeft: 402, keepNext: true }),
    // две линии для замечаний — цельные, не рвутся на следующую строку
    P([tr(LONG_LINE, { size: SIZE_SIGN, noWrap: true })], { before: 100, indentLeft: 402, keepLines: true }),
    P([tr(LONG_LINE, { size: SIZE_SIGN, noWrap: true })], { before: 40, indentLeft: 402, keepLines: true }),
    P(
      [
        tr("\u0420\u0443\u043A\u043E\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 \u043E\u0442 \u0413\u0411\u041F\u041E\u0423 \u041A\u0410\u0418\u0422 \u2116 20 ", { size: SIZE_SIGN }),
        tr("______________", { size: SIZE_SIGN, underline: true, noWrap: true }),
        tr(" /", { size: SIZE_SIGN, noWrap: true }),
        tr(flow.collegeSupervisor.trim() || "________________", { size: SIZE_SIGN, noWrap: true }),
        tr("/", { size: SIZE_SIGN, noWrap: true })
      ],
      { before: 160, indentLeft: 402, keepLines: true }
    ),
    P(
      [
        tr("\u0420\u0443\u043A\u043E\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 \u043E\u0442 \u041E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u0438 ", { size: SIZE_SIGN }),
        tr("______________", { size: SIZE_SIGN, underline: true, noWrap: true }),
        tr(" /", { size: SIZE_SIGN, noWrap: true }),
        tr(student.organization.supervisor.trim() || "________________", { size: SIZE_SIGN, noWrap: true }),
        tr("/", { size: SIZE_SIGN, noWrap: true })
      ],
      { before: 80, indentLeft: 402, keepLines: true }
    )
  ];
  const children = [
    ...collegeHeader(),
    P([tr("\u0418\u043D\u0434\u0438\u0432\u0438\u0434\u0443\u0430\u043B\u044C\u043D\u043E\u0435 \u0437\u0430\u0434\u0430\u043D\u0438\u0435 \u043D\u0430 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0443", { size: 22 })], { align: "center", before: 100, after: 20 }),
    P(
      [
        tr("\u041D\u0430 ", { size: 22 }),
        tr("\u0443\u0447\u0435\u0431\u043D\u0443\u044E", { size: 22, underline: kind === "\u0443\u0447\u0435\u0431\u043D\u0430\u044F" }),
        tr("/", { size: 22 }),
        tr("\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0443\u044E \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0443", { size: 22, underline: kind === "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F" }),
        tr("/", { size: 22 }),
        tr(" ", { size: 22 }),
        tr("\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0443\u044E \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0443 (\u043F\u0440\u0435\u0434\u0434\u0438\u043F\u043B\u043E\u043C\u043D\u0443\u044E)", { size: 22, underline: kind === "\u043F\u0440\u0435\u0434\u0434\u0438\u043F\u043B\u043E\u043C\u043D\u0430\u044F" })
      ],
      { align: "center", after: 120 }
    ),
    mainTable,
    P([tr("")], { before: 80 }),
    planTable,
    ...signChildren
  ];
  return newDocument([{ children, margin: MARGIN_ASSIGN }], `\u0418\u043D\u0434\u0438\u0432\u0438\u0434\u0443\u0430\u043B\u044C\u043D\u043E\u0435 \u0437\u0430\u0434\u0430\u043D\u0438\u0435 \u2014 ${student.fio}`);
}

// src/core/docx/attestation.ts
function gradeValue(map, code) {
  const v = map?.[code];
  return typeof v === "number" && Number.isFinite(v) ? v : null;
}
function averageGrade(student, ctx) {
  const set = getCompetenceSet(ctx.flow.specialtyCode, ctx.flow.pmCode, ctx.flow.admissionYear, ctx.flow.practiceName, ctx.flow.kind);
  const nums = [];
  for (const c of set.pk) {
    const v = gradeValue(student.pkGrades, c.code);
    if (v != null) nums.push(v);
  }
  for (const c of set.ok) {
    const v = gradeValue(student.okGrades, c.code);
    if (v != null) nums.push(v);
  }
  if (!nums.length) return null;
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}
function formatAverage(avg) {
  if (avg == null) return "";
  const fixed = (Math.round(avg * 100) / 100).toFixed(2);
  return fixed.replace(".", ",").replace(/,00$/, "");
}
function buildAttestationDocument(ctx) {
  const { flow, student } = ctx;
  const orgLine = [student.organization.name, student.organization.address].filter(Boolean).join(", ");
  const set = getCompetenceSet(flow.specialtyCode, flow.pmCode, flow.admissionYear, flow.practiceName, flow.kind);
  const cols = [7700, 2060];
  const makeTable = (header, items, grades, withTotal = false) => {
    const rows = [
      row(
        [
          tc(cols[0], [P([tr(header, { size: 22, bold: true })], { align: "center" })], { valign: "center" }),
          tc(cols[1], [P([tr("\u0423\u0440\u043E\u0432\u0435\u043D\u044C \u043E\u0441\u0432\u043E\u0435\u043D\u0438\u044F (\u0432 \u0431\u0430\u043B\u043B\u0430\u0445 \u043E\u0442 2 \u0434\u043E 5)", { size: 22, bold: true })], { align: "center" })], { valign: "center" })
        ],
        { header: true, height: 520 }
      )
    ];
    const list = items.length ? items : [{ code: "", label: "", text: "\u2014" }];
    list.forEach((c) => {
      const g = c.code ? gradeValue(grades, c.code) : null;
      rows.push(
        row(
          [
            tc(cols[0], [P([tr(`${c.label} ${c.text}`.trim(), { size: 22 })])]),
            tc(cols[1], [P([tr(g != null ? String(g) : "", { size: 22 })], { align: "center" })], { valign: "center" })
          ],
          { height: 360 }
        )
      );
    });
    if (withTotal) {
      const avg = averageGrade(student, ctx);
      rows.push(
        row(
          [
            tc(cols[0], [P([tr("\u0418\u0442\u043E\u0433\u043E \u0441\u0440\u0435\u0434\u043D\u0438\u0439 \u0431\u0430\u043B\u043B:", { size: 22, bold: true })])]),
            tc(cols[1], [P([tr(formatAverage(avg), { size: 22, bold: true })], { align: "center" })], { valign: "center" })
          ],
          { height: 380 }
        )
      );
    }
    return table(cols, rows);
  };
  const children = [
    ...collegeHeader(),
    P(
      [tr(`\u0410\u0422\u0422\u0415\u0421\u0422\u0410\u0426\u0418\u041E\u041D\u041D\u042B\u0419 \u041B\u0418\u0421\u0422 \u041F\u041E \u041F\u0420\u0410\u041A\u0422\u0418\u0427\u0415\u0421\u041A\u041E\u0419 \u041F\u041E\u0414\u0413\u041E\u0422\u041E\u0412\u041A\u0415 \u0412 \u041F\u0420\u041E\u0424\u0418\u041B\u042C\u041D\u041E\u0419 \u041E\u0420\u0413\u0410\u041D\u0418\u0417\u0410\u0426\u0418\u0418 (${kindForTitle(flow.kind)})`, { size: 24, bold: true })],
      { align: "center", before: 140, after: 140 }
    ),
    P([tr(student.fio?.trim() ? oneLineFio(student.fio) : "________________________________", { size: 24, noWrap: !!student.fio?.trim() })], { before: 80, keepLines: true }),
    P([tr(`\u043E\u0431\u0443\u0447\u0430\u044E\u0449\u0438\u0439\u0441\u044F \u043F\u043E \u0441\u043F\u0435\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u0438/\u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u0438 ${flow.specialtyCode} ${flow.specialtyName}`, { size: 24 })], { before: 60 }),
    P(
      [tr(`\u0432 \u043E\u0431\u044A\u0435\u043C\u0435 ${flow.hours} \u0447\u0430\u0441. ${periodLong(flow.periodFrom, flow.periodTo)}`, { size: 24 })],
      { before: 60 }
    ),
    P([tr(`\u0432 \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u0438: ${orgLine || "________________________________"}`, { size: 24 })], { before: 60, keepNext: true }),
    caption("(\u043D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435 \u041F\u0440\u0435\u0434\u043F\u0440\u0438\u044F\u0442\u0438\u044F, \u044E\u0440\u0438\u0434\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0430\u0434\u0440\u0435\u0441)"),
    P([tr("")], { before: 80 }),
    makeTable("\u041E\u0446\u0435\u043D\u0438\u0432\u0430\u0435\u043C\u044B\u0435 \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0435 \u043A\u043E\u043C\u043F\u0435\u0442\u0435\u043D\u0446\u0438\u0438 (\u041F\u041A \u0438 \u0414\u041F\u041A)", set.pk, student.pkGrades),
    P([tr("")], { before: 120 }),
    makeTable("\u041E\u0446\u0435\u043D\u0438\u0432\u0430\u0435\u043C\u044B\u0435 \u043E\u0431\u0449\u0438\u0435 \u043A\u043E\u043C\u043F\u0435\u0442\u0435\u043D\u0446\u0438\u0438", set.ok, student.okGrades, true),
    signatureLine("\u0420\u0443\u043A\u043E\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 \u043E\u0442 \u0413\u0411\u041F\u041E\u0423 \u041A\u0410\u0418\u0422 \u2116 20", flow.collegeSupervisor, 24, 240),
    signatureLine("\u0420\u0443\u043A\u043E\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 \u043E\u0442 \u041E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u0438", student.organization.supervisor)
  ];
  return newDocument([{ children }], `\u0410\u0442\u0442\u0435\u0441\u0442\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0439 \u043B\u0438\u0441\u0442 \u2014 ${student.fio}`);
}

// src/core/docx/characteristic.ts
function buildCharacteristicDocument(ctx) {
  const { flow, student } = ctx;
  const org = student.organization;
  const ch = student.characteristic;
  const female = genderOf(student.fio) === "f";
  const verb = female ? "\u043F\u0440\u043E\u0445\u043E\u0434\u0438\u043B\u0430" : "\u043F\u0440\u043E\u0445\u043E\u0434\u0438\u043B";
  const doneVerb = female ? "\u0432\u044B\u043F\u043E\u043B\u043D\u0438\u043B\u0430" : "\u0432\u044B\u043F\u043E\u043B\u043D\u0438\u043B";
  const notDoneVerb = female ? "\u043D\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u0438\u043B\u0430" : "\u043D\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u0438\u043B";
  const attend = attendanceInfo(flow, student).value;
  const incentiveRuns = [tr("\u043F\u043E\u043E\u0449\u0440\u0435\u043D\u0438\u044F, \u0432\u044B\u0441\u043A\u0430\u0437\u044B\u0432\u0430\u043D\u0438\u044F: ", { size: 24 })];
  if (ch.incentives.trim()) {
    incentiveRuns.push(tr("\u0418\u041C\u0415\u0415\u0422 \u0417\u0410\u2026", { size: 24, underline: true }));
    incentiveRuns.push(tr(` ${ch.incentives.trim()}, `, { size: 24 }));
    incentiveRuns.push(tr("\u041D\u0415 \u0418\u041C\u0415\u0415\u0422", { size: 24 }));
  } else {
    incentiveRuns.push(tr("\u0418\u041C\u0415\u0415\u0422 \u0417\u0410\u2026, ", { size: 24 }));
    incentiveRuns.push(tr("\u041D\u0415 \u0418\u041C\u0415\u0415\u0422", { size: 24, underline: true }));
  }
  const specialLines = (ch.special || "").split(/\r?\n/).map((x3) => x3.trim()).filter(Boolean);
  const specialParas = specialLines.length ? specialLines.map((line) => P([tr(line, { size: 24 })], { align: "both", firstLine: 567, before: 60 })) : [P([tr(fitUnderscores(CONTENT_W, 24, 78), { size: 24, noWrap: true })], { before: 80, keepLines: true })];
  const children = [
    ...collegeHeader(),
    P([tr("\u0425\u0410\u0420\u0410\u041A\u0422\u0415\u0420\u0418\u0421\u0422\u0418\u041A\u0410", { size: 28, bold: true })], { align: "center", before: 260, after: 160 }),
    P([tr(student.fio?.trim() ? oneLineFio(student.fio) : "________________________________", { size: 24, noWrap: !!student.fio?.trim() })], { before: 80, keepNext: true, keepLines: true }),
    P(
      [tr(`${verb} ${kindAccusative(flow.kind)} \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0443 \u0432 ${org.name || "________________________________"}, ${org.position || "\u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430\u043D\u0442"}`, { size: 24 })],
      { before: 100, keepNext: true }
    ),
    caption("(\u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u041E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u0438 / \u043F\u043E\u0434\u0440\u0430\u0437\u0434\u0435\u043B\u0435\u043D\u0438\u044F, \u0434\u043E\u043B\u0436\u043D\u043E\u0441\u0442\u044C)"),
    P([tr(`\u0441\u0440\u043E\u043A\u0438 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438: ${periodDot(flow.periodFrom, flow.periodTo)}`, { size: 24 })], { before: 140 }),
    P([tr(`\u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0432\u044B\u0445\u043E\u0434\u043E\u0432 \u043D\u0430 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0443 ${attend} \u0434\u043D\u0435\u0439.`, { size: 24 })], { before: 80 }),
    P([tr(`\u043F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u043E \u0434\u043D\u0435\u0439 ${ch.missedDays},`, { size: 24 })], { before: 80 }),
    P([tr(`\u0438\u0437 \u043D\u0438\u0445 \u043F\u043E \u043D\u0435\u0443\u0432\u0430\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0439 \u043F\u0440\u0438\u0447\u0438\u043D\u0435 ${ch.missedDisrespect}`, { size: 24 })], { before: 80 }),
    choiceParagraph("\u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0443 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438: ", [
      { text: `${doneVerb} \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E`, selected: ch.programDone },
      { text: notDoneVerb, selected: !ch.programDone }
    ], { size: 24, before: 80 }),
    caption("(\u043D\u0443\u0436\u043D\u043E\u0435 \u043F\u043E\u0434\u0447\u0435\u0440\u043A\u043D\u0443\u0442\u044C)"),
    P([tr(`\u0441 \u043E\u0446\u0435\u043D\u043A\u043E\u0439 ${ch.grade.trim() || "________________"}`, { size: 24 })], { before: 80 }),
    choiceParagraph("\u0437\u0430\u043C\u0435\u0447\u0430\u043D\u0438\u044F \u043F\u043E \u0442\u0440\u0443\u0434\u043E\u0432\u043E\u0439 \u0434\u0438\u0441\u0446\u0438\u043F\u043B\u0438\u043D\u0435: ", [
      { text: "\u0418\u041C\u0415\u0415\u0422", selected: ch.disciplineRemark },
      { text: "\u041D\u0415 \u0418\u041C\u0415\u0415\u0422", selected: !ch.disciplineRemark }
    ], { size: 24, before: 60 }),
    choiceParagraph("\u0437\u0430\u043C\u0435\u0447\u0430\u043D\u0438\u044F \u043F\u043E \u0442\u0435\u0445\u043D\u0438\u043A\u0435 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438: ", [
      { text: "\u0418\u041C\u0415\u0415\u0422", selected: ch.safetyRemark },
      { text: "\u041D\u0415 \u0418\u041C\u0415\u0415\u0422", selected: !ch.safetyRemark }
    ], { size: 24, before: 60 }),
    P(incentiveRuns, { before: 60 }),
    P([tr("\u041E\u0441\u043E\u0431\u044B\u0435 \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u0438 \u0438 \u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0438:", { size: 24 })], { before: 160, keepNext: true }),
    ...specialParas,
    P([tr(`\u0420\u0443\u043A\u043E\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C ${kindGenitive(flow.kind)} \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 \u043E\u0442 \u041E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u0438`, { size: 24 })], { before: 300, keepNext: true }),
    P(
      [
        tr(fitUnderscores(2200, 24, 16), { size: 24, noWrap: true }),
        tr(" / ", { size: 24, noWrap: true }),
        tr(org.supervisor?.trim() ? oneLineFio(org.supervisor) : "________________", { size: 24, noWrap: true }),
        tr("/", { size: 24, noWrap: true })
      ],
      { before: 160, keepNext: true, keepLines: true }
    ),
    P([tr("\u041C.\u041F.", { size: 24 })], { before: 140 })
  ];
  return newDocument([{ children }], `\u0425\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0430 \u2014 ${student.fio}`);
}

// src/core/docx/diary.ts
function buildDiaryDocument(ctx) {
  const { flow, student } = ctx;
  const org = student.organization;
  const orgLine = [org.name, org.address].filter(Boolean).join(", ");
  const briefingDate = student.briefingDate || flow.periodFrom;
  const titleChildren = [
    ...collegeHeader(),
    P([tr("\u0414\u041D\u0415\u0412\u041D\u0418\u041A \u041F\u0420\u0410\u041A\u0422\u0418\u041A\u0418", { size: 28, bold: true })], { align: "center", before: 220, after: 160 }),
    choiceParagraph("\u0412\u0438\u0434 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438: ", diaryKindPhrase(flow.kind).options, { size: 24, before: 80 }),
    P([tr(`\u041F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u043C\u043E\u0434\u0443\u043B\u044C: ${flow.pmCode} ${flow.pmName}`, { size: 24 })], { before: 100 }),
    P([tr(`\u0421\u043F\u0435\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C / \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u044F: ${flow.specialtyCode} ${flow.specialtyName}`, { size: 24 })], { before: 100 }),
    P([tr(`\u041E\u0431\u0443\u0447\u0430\u044E\u0449\u0435\u0433\u043E\u0441\u044F ${flow.course} \u043A\u0443\u0440\u0441\u0430 ${flow.group} \u0433\u0440\u0443\u043F\u043F\u044B`, { size: 24 })], { before: 100 }),
    P([tr(student.fio?.trim() ? oneLineFio(student.fio) : "________________________________", { size: 24, underline: true, noWrap: !!student.fio?.trim() })], { align: "center", before: 140, keepNext: true, keepLines: true }),
    caption("(\u0424\u0418\u041E \u043E\u0431\u0443\u0447\u0430\u044E\u0449\u0435\u0433\u043E\u0441\u044F)"),
    P(
      [tr(`\u041C\u0435\u0441\u0442\u043E \u043F\u0440\u043E\u0432\u0435\u0434\u0435\u043D\u0438\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 (\u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u044F/ \u041E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u044F) ${orgLine || "________________________________"}`, { size: 24 })],
      { before: 160, keepNext: true }
    ),
    caption("(\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435 \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u0438 / \u043F\u0440\u0435\u0434\u043F\u0440\u0438\u044F\u0442\u0438\u044F, \u044E\u0440\u0438\u0434\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0430\u0434\u0440\u0435\u0441)"),
    P([tr(`\u0421\u0440\u043E\u043A\u0438 \u043F\u0440\u043E\u0432\u0435\u0434\u0435\u043D\u0438\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 ${periodLong(flow.periodFrom, flow.periodTo)}`, { size: 24 })], { before: 140 }),
    P([tr("\u0433. \u041C\u043E\u0441\u043A\u0432\u0430", { size: 28 })], { align: "center", before: 420 }),
    P([tr(`${yearOf(flow.periodFrom) || yearOf(flow.periodTo) || "____"} \u0433.`, { size: 28 })], { align: "center", before: 60 })
  ];
  const cols = [700, 1700, 5660, 1700];
  const workRows = [
    row(
      [
        tc(cols[0], [P([tr("\u2116 \u043F/\u043F", { size: 22, bold: true })], { align: "center" })], { valign: "center" }),
        tc(cols[1], [P([tr("\u0414\u0430\u0442\u0430", { size: 22, bold: true })], { align: "center" })], { valign: "center" }),
        tc(cols[2], [P([tr("\u0421\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435 \u0440\u0430\u0431\u043E\u0442\u044B", { size: 22, bold: true })], { align: "center" })], { valign: "center" }),
        tc(cols[3], [P([tr("\u041E\u0446\u0435\u043D\u043A\u0430 \u0440\u0430\u0431\u043E\u0442\u044B", { size: 22, bold: true })], { align: "center" })], { valign: "center" })
      ],
      { header: true, height: 460 }
    )
  ];
  const items = student.diary.filter((d) => d.work.trim() || d.start || d.end);
  const rowsData = items.length ? items : [{ id: "empty", work: "", start: "", end: "", grade: "" }];
  rowsData.forEach((item, i3) => {
    workRows.push(
      row(
        [
          tc(cols[0], [P([tr(String(i3 + 1), { size: 22 })], { align: "center" })]),
          tc(cols[1], [P([tr(fmtRange(item.start, item.end), { size: 22 })], { align: "center" })]),
          tc(cols[2], [P([tr(item.work || "", { size: 22 })])]),
          tc(cols[3], [P([tr(item.grade || "", { size: 22 })], { align: "center" })])
        ],
        { height: 400 }
      )
    );
  });
  const worksChildren = [
    P([tr("\u0420\u0410\u0411\u041E\u0422\u042B, \u0412\u042B\u041F\u041E\u041B\u041D\u042F\u0415\u041C\u042B\u0415 \u0412\u041E \u0412\u0420\u0415\u041C\u042F \u041F\u0420\u0410\u041A\u0422\u0418\u041A\u0418", { size: 24, bold: true })], { align: "center", after: 140 }),
    table(cols, workRows),
    signatureLine("\u0420\u0443\u043A\u043E\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 \u043E\u0442 \u0413\u0411\u041F\u041E\u0423 \u041A\u0410\u0418\u0422 \u2116 20", flow.collegeSupervisor, 22, 220),
    signatureLine("\u0420\u0443\u043A\u043E\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 \u043E\u0442 \u041E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u0438", org.supervisor, 22, 100),
    P(
      [tr("*\u0412 \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0435 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F \u043A \u0434\u043D\u0435\u0432\u043D\u0438\u043A\u0443 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u043E \u043E\u0444\u043E\u0440\u043C\u0438\u0442\u044C \u0438 \u043F\u0440\u0435\u0434\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0433\u0440\u0430\u0444\u0438\u0447\u0435\u0441\u043A\u0438\u0435, \u0444\u043E\u0442\u043E-, \u0432\u0438\u0434\u0435\u043E\u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B, \u043D\u0430\u0433\u043B\u044F\u0434\u043D\u044B\u0435 \u043E\u0431\u0440\u0430\u0437\u0446\u044B \u0438\u0437\u0434\u0435\u043B\u0438\u0439, \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0430\u044E\u0449\u0438\u0435 \u043F\u0440\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043E\u043F\u044B\u0442, \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u043D\u044B\u0439 \u043D\u0430 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0435.", { size: 20, italics: true })],
      { before: 180 }
    )
  ];
  const instructionChildren = [
    P([tr("\u041B\u0418\u0427\u041D\u0410\u042F \u041A\u0410\u0420\u0422\u041E\u0427\u041A\u0410 \u0418\u041D\u0421\u0422\u0420\u0423\u041A\u0422\u0410\u0416\u0410 \u041F\u041E \u0411\u0415\u0417\u041E\u041F\u0410\u0421\u041D\u042B\u041C \u041C\u0415\u0422\u041E\u0414\u0410\u041C \u0420\u0410\u0411\u041E\u0422\u042B,", { size: 26, bold: true })], { align: "center" }),
    P([tr("\u041F\u0420\u041E\u041C\u0421\u0410\u041D\u0418\u0422\u0410\u0420\u0418\u0418 \u0418 \u041F\u0420\u041E\u0422\u0418\u0412\u041E\u041F\u041E\u0416\u0410\u0420\u041D\u041E\u0419 \u0411\u0415\u0417\u041E\u041F\u0410\u0421\u041D\u041E\u0421\u0422\u0418", { size: 26, bold: true })], { align: "center", after: 220 }),
    P([tr(`\u0418\u043D\u0441\u0442\u0440\u0443\u043A\u0442\u0430\u0436 \u043D\u0430 \u0440\u0430\u0431\u043E\u0447\u0435\u043C \u043C\u0435\u0441\u0442\u0435 ${org.name || "________________________________"}`, { size: 24 })], { before: 100, keepNext: true }),
    P(
      [
        tr("\u0418\u043D\u0441\u0442\u0440\u0443\u043A\u0442\u0430\u0436 \u043F\u0440\u043E\u0432\u0435\u043B ", { size: 24 }),
        tr(org.supervisor?.trim() ? oneLineFio(org.supervisor) : "____________________", { size: 24, noWrap: true }),
        tr(" / ", { size: 24, noWrap: true }),
        tr("________________", { size: 24, noWrap: true })
      ],
      { before: 120, keepNext: true, keepLines: true }
    ),
    caption("(\u0424.\u0418.\u041E. \u043F\u0440\u0435\u0434\u0441\u0442\u0430\u0432\u0438\u0442\u0435\u043B\u044F \u043E\u0442 \u041E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u0438)                    (\u043F\u043E\u0434\u043F\u0438\u0441\u044C)"),
    P([tr(`\u0418\u043D\u0441\u0442\u0440\u0443\u043A\u0442\u0430\u0436 \u043F\u043E\u043B\u0443\u0447\u0438\u043B \u0438 \u0443\u0441\u0432\u043E\u0438\u043B ${student.fio?.trim() ? oneLineFio(student.fio) : "________________________________"}`, { size: 24, noWrap: !!student.fio?.trim() })], { before: 140, keepNext: true, keepLines: true }),
    caption("(\u0424.\u0418.\u041E. \u043E\u0431\u0443\u0447\u0430\u044E\u0449\u0435\u0433\u043E\u0441\u044F)"),
    P(
      [
        tr("\u041F\u043E\u0434\u043F\u0438\u0441\u044C ", { size: 24 }),
        tr("________________", { size: 24, noWrap: true }),
        tr(` ${fmtLong(briefingDate)}`, { size: 24 })
      ],
      { before: 100, keepLines: true }
    ),
    P([tr("\u0420\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u043E \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043A \u0441\u0430\u043C\u043E\u0441\u0442\u043E\u044F\u0442\u0435\u043B\u044C\u043D\u043E\u0439 \u0440\u0430\u0431\u043E\u0442\u0435 \u043E\u0431\u0443\u0447\u0430\u044E\u0449\u0435\u0433\u043E\u0441\u044F", { size: 24 })], { before: 240, keepNext: true }),
    P([tr(declineFioGenitive(student.fio)?.trim() ? oneLineFio(declineFioGenitive(student.fio)) : "________________________________", { size: 24, underline: true, noWrap: !!student.fio?.trim() })], { align: "center", before: 100, keepNext: true, keepLines: true }),
    caption("(\u0444\u0430\u043C\u0438\u043B\u0438\u044F, \u0438\u043C\u044F, \u043E\u0442\u0447\u0435\u0441\u0442\u0432\u043E)"),
    P([tr(`\u041F\u043E \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u0438/\u0441\u043F\u0435\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u0438 ${flow.specialtyCode} ${flow.specialtyName}`, { size: 24 })], { before: 180 })
  ];
  return newDocument(
    [
      { children: titleChildren, margin: MARGIN },
      { children: worksChildren, margin: MARGIN },
      { children: instructionChildren, margin: { ...MARGIN, top: 1300 } }
    ],
    `\u0414\u043D\u0435\u0432\u043D\u0438\u043A \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 \u2014 ${student.fio}`
  );
}

// src/core/grades.ts
function studentAverage(flow, st) {
  const set = getCompetenceSet(flow.specialtyCode, flow.pmCode, flow.admissionYear, flow.practiceName, flow.kind);
  const nums = [];
  for (const c of set.pk) {
    const v = st.pkGrades?.[c.code];
    if (typeof v === "number" && Number.isFinite(v)) nums.push(v);
  }
  for (const c of set.ok) {
    const v = st.okGrades?.[c.code];
    if (typeof v === "number" && Number.isFinite(v)) nums.push(v);
  }
  return nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : null;
}
function gradeFromAverage(avg) {
  if (avg >= 4.5) return { word: "\u043E\u0442\u043B\u0438\u0447\u043D\u043E", short: "5 (\u043E\u0442\u043B.)" };
  if (avg >= 3.5) return { word: "\u0445\u043E\u0440\u043E\u0448\u043E", short: "4 (\u0445\u043E\u0440.)" };
  if (avg >= 2.5) return { word: "\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u043E", short: "3 (\u0443\u0434\u043E\u0432\u043B.)" };
  return { word: "\u043D\u0435\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u043E", short: "2 (\u043D\u0435\u0443\u0434.)" };
}
function gradeHint(flow, st) {
  const avg = studentAverage(flow, st);
  if (avg == null) return null;
  const g = gradeFromAverage(avg);
  return { avg, avgText: (Math.round(avg * 100) / 100).toFixed(2).replace(".", ",").replace(/,00$/, ""), ...g };
}

// src/core/docx/summary.ts
function fmtAvg(avg) {
  if (avg == null) return "\u2014";
  return (Math.round(avg * 100) / 100).toFixed(2).replace(".", ",").replace(/,00$/, "");
}
function statusLabel(s) {
  return s === "ok" ? "\u0433\u043E\u0442\u043E\u0432\u043E" : s === "warn" ? "\u0437\u0430\u043C\u0435\u0442\u043A\u0438" : "\u043E\u0448\u0438\u0431\u043A\u0438";
}
var HEAD = ["\u2116", "\u0424\u0418\u041E", "\u0413\u043E\u0442\u043E\u0432\u043D\u043E\u0441\u0442\u044C", "\u0417\u0430\u0434\u0430\u043D\u0438\u0435", "\u0414\u043D\u0435\u0432\u043D\u0438\u043A", "\u0410\u0442\u0442\u0435\u0441\u0442\u0430\u0446\u0438\u044F", "\u0425\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0430", "\u0421\u0440\u0435\u0434\u043D\u0438\u0439 \u0431\u0430\u043B\u043B", "\u041E\u0446\u0435\u043D\u043A\u0430"];
var COLS = [420, 2920, 1120, 760, 760, 900, 1e3, 900, 980];
function buildSummaryDocument(file) {
  const { flow } = file;
  const set = getCompetenceSet(flow.specialtyCode, flow.pmCode, flow.admissionYear, flow.practiceName, flow.kind);
  const allItems = [...set.pk, ...set.ok];
  const rows = file.students.map((st, i3) => {
    const status = studentStatus(flow, st);
    const hasAssignment = !!(st.topic.trim() && st.summary.trim() && st.schedule.some((x3) => x3.work.trim() && x3.start && x3.end));
    const hasDiary = st.diary.some((d) => d.work.trim());
    const gradedCount = [...set.pk, ...set.ok].filter((c) => {
      const map = set.pk.some((p) => p.code === c.code) ? st.pkGrades : st.okGrades;
      const v = map?.[c.code];
      return typeof v === "number" && Number.isFinite(v);
    }).length;
    const hasAtt = gradedCount > 0;
    const hasChar = !!(st.characteristic.special.trim() || st.characteristic.grade.trim());
    const avg = studentAverage(flow, st);
    return { st, status, hasAssignment, hasDiary, hasAtt, hasChar, avg, grade: st.characteristic.grade || "\u2014", i: i3 };
  });
  const counts = { ok: 0, warn: 0, err: 0 };
  for (const r of rows) {
    if (r.status === "ok") counts.ok++;
    else if (r.status === "warn") counts.warn++;
    else counts.err++;
  }
  const cell = (width, text, o = {}) => tc(width, [P([tr(text, { size: 20, bold: o.bold })], { align: o.align || "center" })], { valign: "center" });
  const tableRows = [
    row(COLS.map((w, idx) => cell(w, HEAD[idx], { bold: true })), { header: true, height: 420 })
  ];
  if (rows.length === 0) {
    tableRows.push(row([cell(9760, "\u0412 \u043F\u043E\u0442\u043E\u043A\u0435 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u043E\u0431\u0443\u0447\u0430\u044E\u0449\u0438\u0445\u0441\u044F", { align: "left" })], { height: 360 }));
  }
  for (const r of rows) {
    tableRows.push(
      row(
        [
          cell(COLS[0], String(r.i + 1)),
          tc(COLS[1], [P([tr(r.st.fio || "\u0411\u0435\u0437 \u0424\u0418\u041E", { size: 20 })])], { valign: "center" }),
          cell(COLS[2], statusLabel(r.status)),
          cell(COLS[3], r.hasAssignment ? "\u0434\u0430" : "\u2014"),
          cell(COLS[4], r.hasDiary ? "\u0434\u0430" : "\u2014"),
          cell(COLS[5], r.hasAtt ? `\u0434\u0430 (${allItems.length ? `${graded(r.st, set)} \u0438\u0437 ${allItems.length}` : "\u043E\u0446\u0435\u043D\u043A\u0438"})` : "\u2014"),
          cell(COLS[6], r.hasChar ? "\u0434\u0430" : "\u2014"),
          cell(COLS[7], fmtAvg(r.avg)),
          cell(COLS[8], r.grade)
        ],
        { height: 340 }
      )
    );
  }
  function graded(st, comp) {
    let n = 0;
    for (const c of comp.pk) if (typeof st.pkGrades?.[c.code] === "number" && Number.isFinite(st.pkGrades[c.code])) n++;
    for (const c of comp.ok) if (typeof st.okGrades?.[c.code] === "number" && Number.isFinite(st.okGrades[c.code])) n++;
    return n;
  }
  const children = [
    ...collegeHeader(),
    P([tr(`\u0421\u0412\u041E\u0414\u041A\u0410 \u041F\u041E \u041F\u041E\u0422\u041E\u041A\u0423 \u2014 ${flow.title || "\u0431\u0435\u0437 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044F"}`, { size: 26, bold: true })], { align: "center", before: 160, after: 60 }),
    P(
      [
        tr(
          `\u0413\u0440\u0443\u043F\u043F\u0430 ${flow.group || "\u2014"} \xB7 ${flow.specialtyCode || "\u2014"} ${flow.specialtyName || ""} \xB7 ${flow.pmCode || "\u2014"} ${flow.pmName || ""}`.trim(),
          { size: 22 }
        )
      ],
      { align: "center", after: 40 }
    ),
    P(
      [
        tr(
          [periodDot(flow.periodFrom, flow.periodTo), fmtRange(flow.periodFrom, flow.periodTo) && ` (${fmtRange(flow.periodFrom, flow.periodTo)})`, ` \xB7 \u0440\u0443\u043A\u043E\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u043E\u0442 \u043A\u043E\u043B\u043B\u0435\u0434\u0436\u0430: ${flow.collegeSupervisor || "\u2014"}`].filter(Boolean).join("").trim(),
          { size: 22 }
        )
      ],
      { align: "center", after: 100 }
    ),
    P(
      [
        tr(
          `\u0421\u0442\u0443\u0434\u0435\u043D\u0442\u043E\u0432: ${rows.length} \xB7 \u0433\u043E\u0442\u043E\u0432\u043E: ${counts.ok} \xB7 \u0441 \u0437\u0430\u043C\u0435\u0442\u043A\u0430\u043C\u0438: ${counts.warn} \xB7 \u0441 \u043E\u0448\u0438\u0431\u043A\u0430\u043C\u0438: ${counts.err}`,
          { size: 22 }
        )
      ],
      { before: 60, after: 80 }
    ),
    ...deadlineInfo(flow).overdue ? [
      P(
        [
          tr(
            `\u0421\u0440\u043E\u043A \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 \u0438\u0441\u0442\u0451\u043A ${Math.abs(deadlineInfo(flow).daysLeft ?? 0)} \u0434\u043D. \u043D\u0430\u0437\u0430\u0434. \u041D\u0435 \u0433\u043E\u0442\u043E\u0432\u044B: ${rows.filter((r) => r.status !== "ok").length} \u0438\u0437 ${rows.length}.`,
            { size: 22, bold: true }
          )
        ],
        { align: "center", after: 80 }
      )
    ] : [],
    table(COLS, tableRows),
    P([tr(`\u0421\u0444\u043E\u0440\u043C\u0438\u0440\u043E\u0432\u0430\u043D\u043E: ${(/* @__PURE__ */ new Date()).toLocaleDateString("ru-RU")}`, { size: 20 })], { align: "right", before: 120 })
  ];
  return newDocument([{ children }], `\u0421\u0432\u043E\u0434\u043A\u0430 \u043F\u043E \u043F\u043E\u0442\u043E\u043A\u0443 \u2014 ${flow.title || ""}`);
}

// src/core/docx/index.ts
var DOC_KINDS = ["assignment", "diary", "attestation", "characteristic"];
var DOC_EXT = {
  assignment: "docx",
  diary: "docx",
  attestation: "docx",
  characteristic: "docx"
};
var DOC_TITLES = {
  assignment: "\u0418\u043D\u0434\u0438\u0432\u0438\u0434\u0443\u0430\u043B\u044C\u043D\u043E\u0435 \u0437\u0430\u0434\u0430\u043D\u0438\u0435",
  diary: "\u0414\u043D\u0435\u0432\u043D\u0438\u043A \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438",
  attestation: "\u0410\u0442\u0442\u0435\u0441\u0442\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0439 \u043B\u0438\u0441\u0442",
  characteristic: "\u0425\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0430"
};
function buildDocumentByKind(kind, ctx) {
  switch (kind) {
    case "assignment":
      return buildAssignmentDocument(ctx);
    case "diary":
      return buildDiaryDocument(ctx);
    case "attestation":
      return buildAttestationDocument(ctx);
    case "characteristic":
      return buildCharacteristicDocument(ctx);
    default:
      throw new Error(`\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442: ${kind}`);
  }
}
async function generateDocx(kind, ctx) {
  const doc = buildDocumentByKind(kind, ctx);
  return packDocument(doc);
}
async function generateSummaryDocx(file) {
  return packDocument(buildSummaryDocument(file));
}

// src/core/package.ts
var STUDENT_DOC_FILES = [
  { kind: "assignment", file: "01_\u0418\u043D\u0434\u0438\u0432\u0438\u0434\u0443\u0430\u043B\u044C\u043D\u043E\u0435_\u0437\u0430\u0434\u0430\u043D\u0438\u0435.docx", title: DOC_TITLES.assignment },
  { kind: "diary", file: "02_\u0414\u043D\u0435\u0432\u043D\u0438\u043A_\u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438.docx", title: DOC_TITLES.diary },
  { kind: "attestation", file: "03_\u0410\u0442\u0442\u0435\u0441\u0442\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0439_\u043B\u0438\u0441\u0442.docx", title: DOC_TITLES.attestation },
  { kind: "characteristic", file: "04_\u0425\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0430.docx", title: DOC_TITLES.characteristic }
];
var TAYBEL_FILE = "05_\u0422\u0430\u0431\u0435\u043B\u044C_\u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438.xlsx";
async function generateStudentDocs(flow, student, role) {
  const ctx = { flow, student, role };
  const out = [];
  for (const def of STUDENT_DOC_FILES) {
    const data = await generateDocx(def.kind, ctx);
    out.push({ path: def.file, data });
  }
  return out;
}
function zipFiles2(files) {
  const tree = {};
  for (const f of files) tree[f.path] = f.data;
  return zipSync(tree, { level: 6 });
}
function flowErrors(flow) {
  return validateFlow(flow).filter((i3) => i3.level === "error").map((i3) => i3.message);
}
function studentErrors(flow, st) {
  return validateStudent(flow, st).filter((i3) => i3.level === "error").map((i3) => i3.message);
}
async function buildSinglePackage(state, studentId) {
  const flow = state.flow;
  const errs = flowErrors(flow);
  if (errs.length) throw new Error(errs.join("; "));
  const student = state.students.find((s) => s.id === (studentId || state.activeStudentId)) || state.students[0];
  if (!student) throw new Error("\u041D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D \u043D\u0438 \u043E\u0434\u0438\u043D \u043E\u0431\u0443\u0447\u0430\u044E\u0449\u0438\u0439\u0441\u044F");
  const sErrs = studentErrors(flow, student);
  if (sErrs.length) throw new Error(sErrs.join("; "));
  const folder = fioFileStem(student.fio);
  const flat = await generateStudentDocs(flow, student, state.role);
  const files = flat.map((f) => ({ path: `${folder}/${f.path}`, data: f.data }));
  const tabyel = buildTabyelWorkbook(flow, [student]);
  files.push({ path: `${folder}/${TAYBEL_FILE}`, data: tabyel.data });
  const group = safeFolderName(flow.group || "\u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430");
  return {
    data: zipFiles2(files),
    files,
    fileName: `formulyar-${group}-${folder}.zip`
  };
}
async function buildFlowPackage(state) {
  const flow = state.flow;
  const errs = flowErrors(flow);
  if (errs.length) throw new Error(errs.join("; "));
  if (!state.students.length) throw new Error("\u0412 \u0441\u043F\u0438\u0441\u043A\u0435 \u043D\u0435\u0442 \u0441\u0442\u0443\u0434\u0435\u043D\u0442\u043E\u0432");
  const groupFolder = safeFolderName(flow.group || "\u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430");
  const files = [];
  const seenFolders = /* @__PURE__ */ new Map();
  for (const student of state.students) {
    const sErrs = studentErrors(flow, student);
    if (sErrs.length) {
      throw new Error(`${student.fio || "\u0421\u0442\u0443\u0434\u0435\u043D\u0442 \u0431\u0435\u0437 \u0424\u0418\u041E"}: ${sErrs.join("; ")}`);
    }
    const base = fioFileStem(student.fio);
    const count = (seenFolders.get(base) || 0) + 1;
    seenFolders.set(base, count);
    const folder = count > 1 ? `${base}-${count}` : base;
    const flat = await generateStudentDocs(flow, student, state.role);
    for (const f of flat) files.push({ path: `${groupFolder}/${folder}/${f.path}`, data: f.data });
  }
  const tabyel = buildTabyelWorkbook(flow, state.students);
  files.push({ path: `_\u0422\u0430\u0431\u0435\u043B\u0438/\u0422\u0430\u0431\u0435\u043B\u044C_\u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438_${groupFolder}.xlsx`, data: tabyel.data });
  return {
    data: zipFiles2(files),
    files,
    fileName: `formulyar-${groupFolder}.zip`
  };
}
async function buildSingleDocFile(flow, student, role, kind) {
  const def = STUDENT_DOC_FILES.find((d) => d.kind === kind);
  const data = await generateDocx(kind, { flow, student, role });
  return { fileName: `${fioFileStem(student.fio)}_${def.file}`, data };
}
function buildTabyelFile(state) {
  const res = buildTabyelWorkbook(state.flow, state.students);
  const group = safeFolderName(state.flow.group || "\u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430");
  return { fileName: `\u0422\u0430\u0431\u0435\u043B\u044C_\u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438_${group}.xlsx`, data: res.data, sheets: res.sheets };
}
function projectJson(state) {
  return strToU8(JSON.stringify({ ...state, savedAt: Date.now() }, null, 2));
}

// src/core/similar.ts
function normFio(s) {
  return (s || "").toLowerCase().replace(/ё/g, "\u0435").replace(/[^a-zа-я\s-]/g, " ").replace(/\s+/g, " ").trim();
}
function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i3) => i3);
  for (let i3 = 1; i3 <= a.length; i3++) {
    const cur = [i3];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i3 - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[b.length];
}
function findSimilarFios(candidate, existing, maxDist = 2) {
  const n = normFio(candidate);
  if (!n) return [];
  const out = [];
  for (const raw of existing) {
    const m = normFio(raw);
    if (!m || m === n) continue;
    const dist = levenshtein(n, m);
    const limit = Math.max(n.length, m.length) >= 12 ? maxDist : maxDist - 1;
    if (dist <= limit && Math.abs(n.length - m.length) <= maxDist) {
      if (!out.includes(raw)) out.push(raw);
      if (out.length >= 3) break;
    }
  }
  return out;
}
function parseCsvText(text, delim = ";") {
  const rows = [];
  let row2 = [];
  let cur = "";
  let q = false;
  for (let i3 = 0; i3 < text.length; i3++) {
    const ch = text[i3];
    if (q) {
      if (ch === '"' && text[i3 + 1] === '"') {
        cur += '"';
        i3++;
      } else if (ch === '"') q = false;
      else cur += ch;
    } else if (ch === '"') q = true;
    else if (ch === delim) {
      row2.push(cur);
      cur = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i3 + 1] === "\n") i3++;
      row2.push(cur);
      cur = "";
      if (row2.some((x3) => x3.trim())) rows.push(row2.map((x3) => x3.trim()));
      row2 = [];
    } else cur += ch;
  }
  row2.push(cur);
  if (row2.some((x3) => x3.trim())) rows.push(row2.map((x3) => x3.trim()));
  return rows;
}

// src/core/xlsx/reader.ts
function decodeXml(s) {
  return s.replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}
function colIndex(letters2) {
  let n = 0;
  for (const ch of letters2) n = n * 26 + (ch.charCodeAt(0) - 64);
  return Math.max(0, n - 1);
}
function parseSheetXml(xml, shared) {
  const cells = [];
  for (const rm of xml.matchAll(/<row[^>]*r="(\d+)"[^>]*>([\s\S]*?)<\/row>/g)) {
    const r = Number(rm[1]);
    for (const cm of rm[2].matchAll(/<c([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const attrs = cm[1];
      const body = cm[2] || "";
      const ref = /r="([A-Z]+)(\d+)"/.exec(attrs);
      const c = ref ? colIndex(ref[1]) : 0;
      const t = /t="([^"]+)"/.exec(attrs)?.[1];
      let text = "";
      if (t === "s") {
        const v = /<v>([\s\S]*?)<\/v>/.exec(body)?.[1];
        text = v != null ? shared[Number(v)] ?? "" : "";
      } else if (t === "inlineStr") {
        text = [...body.matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((x3) => decodeXml(x3[1])).join("");
      } else {
        const v = /<v>([\s\S]*?)<\/v>/.exec(body)?.[1];
        text = v != null ? decodeXml(v) : "";
      }
      if (text.trim()) cells.push({ r, c, v: text.replace(/\u00A0/g, " ").trim() });
    }
  }
  const maxR = cells.reduce((m, x3) => Math.max(m, x3.r), 0);
  const out = Array.from({ length: maxR }, () => []);
  for (const x3 of cells) out[x3.r - 1][x3.c] = x3.v;
  return out.map((row2) => Array.from(row2, (v) => v ?? ""));
}
function readSharedStrings(zip) {
  const shared = [];
  const ss = zip["xl/sharedStrings.xml"];
  if (ss) {
    for (const m of strFromU8(ss).matchAll(/<si>([\s\S]*?)<\/si>/g)) {
      const parts = [...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((x3) => decodeXml(x3[1]));
      shared.push(parts.join(""));
    }
  }
  return shared;
}
function sheetFiles(zip) {
  return Object.keys(zip).filter((n) => /^xl\/worksheets\/sheet\d+\.xml$/.test(n)).sort((a, b) => Number(a.match(/sheet(\d+)\.xml/)[1]) - Number(b.match(/sheet(\d+)\.xml/)[1]));
}
function readXlsxRows(data) {
  const bytes = data instanceof Uint8Array ? data : new Uint8Array(data);
  const zip = unzipSync(bytes);
  const shared = readSharedStrings(zip);
  const sheets = sheetFiles(zip);
  if (!sheets.length) return [];
  return parseSheetXml(strFromU8(zip[sheets[0]]), shared);
}
function readXlsxSheets(data) {
  const bytes = data instanceof Uint8Array ? data : new Uint8Array(data);
  const zip = unzipSync(bytes);
  const shared = readSharedStrings(zip);
  return sheetFiles(zip).map((name) => parseSheetXml(strFromU8(zip[name]), shared));
}
function rowsToRosterText(rows) {
  const head = /^(фио|ф\.?\s*и\.?\s*о\.?|обучающийся|студент|№|n)$/i;
  return rows.map((r) => r.map((x3) => String(x3 ?? "").replace(/;/g, ",").replace(/\s+/g, " ").trim())).filter((r) => r.some(Boolean)).filter((r) => !head.test(r[0] || "")).map((r) => r.filter((_, i3) => i3 < 5).join("; ")).join("\n");
}

// src/core/aiPrompts.ts
function defaultAiContext(overrides = {}) {
  const base = {
    kind: "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F",
    specialtyCode: "09.02.06",
    specialtyName: "\u0421\u0435\u0442\u0435\u0432\u043E\u0435 \u0438 \u0441\u0438\u0441\u0442\u0435\u043C\u043D\u043E\u0435 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435",
    pmCode: "\u041F\u041C.01",
    pmName: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0441\u0435\u0442\u0435\u0432\u043E\u0439 \u0438\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u044B",
    group: "\u0421\u0410292",
    course: "2",
    periodFrom: "2026-12-01",
    periodTo: "2026-12-28",
    hours: 144,
    collegeSupervisor: "\u041B\u0438\u0432\u0435\u043D\u0446\u0435\u0432 \u041A. \u0410.",
    organization: {
      name: "\u0410\u041D\u041E \xAB\u0410\u0441\u0442\u0440\u0430 \u0410\u043A\u0430\u0434\u0435\u043C\u0438\u044F\xBB",
      address: "\u0433. \u041C\u043E\u0441\u043A\u0432\u0430, \u041E\u0433\u043E\u0440\u043E\u0434\u043D\u044B\u0439 \u043F\u0440\u043E\u0435\u0437\u0434, \u0434. 16/1",
      supervisor: "\u0418\u043B\u044C\u0438\u043D \u0414. \u0410.",
      position: "\u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430\u043D\u0442"
    },
    studentCount: 3,
    fioList: [],
    pkCodes: [],
    okCodes: [],
    extra: "",
    onlyFictional: true
  };
  return {
    ...base,
    ...overrides,
    organization: { ...base.organization, ...overrides.organization || {} },
    fioList: Array.isArray(overrides.fioList) ? overrides.fioList.slice() : base.fioList,
    pkCodes: Array.isArray(overrides.pkCodes) ? overrides.pkCodes.slice() : base.pkCodes,
    okCodes: Array.isArray(overrides.okCodes) ? overrides.okCodes.slice() : base.okCodes
  };
}
function aiContextFromFlow(flow, overrides = {}) {
  return defaultAiContext({
    kind: flow.kind,
    specialtyCode: flow.specialtyCode,
    specialtyName: flow.specialtyName,
    pmCode: flow.pmCode,
    pmName: flow.pmName,
    group: flow.group,
    course: flow.course,
    periodFrom: flow.periodFrom,
    periodTo: flow.periodTo,
    hours: flow.hours,
    collegeSupervisor: flow.collegeSupervisor,
    organization: { ...flow.organization },
    ...overrides
  });
}
function parseFioList(text) {
  return String(text || "").split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
}
function pick(value, fallback = "\u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D\u043E") {
  const s = String(value ?? "").trim();
  return s || fallback;
}
function contextBlock(c) {
  const org = c.organization || { name: "", address: "", supervisor: "", position: "" };
  return [
    `\u0412\u0438\u0434 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438: ${pick(c.kind)}`,
    `\u0421\u043F\u0435\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C: ${pick(`${c.specialtyCode || ""} ${c.specialtyName || ""}`.trim())}`,
    `\u041F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u043C\u043E\u0434\u0443\u043B\u044C: ${pick(`${c.pmCode || ""} ${c.pmName || ""}`.trim())}`,
    `\u0413\u0440\u0443\u043F\u043F\u0430: ${pick(c.group)} \xB7 \u041A\u0443\u0440\u0441: ${pick(c.course)}`,
    `\u041F\u0435\u0440\u0438\u043E\u0434 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438: \u0441 ${pick(c.periodFrom)} \u043F\u043E ${pick(c.periodTo)}`,
    `\u041E\u0431\u044A\u0451\u043C \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438: ${Number.isFinite(Number(c.hours)) ? Number(c.hours) : 0} \u0447\u0430\u0441\u043E\u0432`,
    `\u0420\u0443\u043A\u043E\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u043E\u0442 \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0439 \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u0438: ${pick(c.collegeSupervisor)}`,
    `\u041E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u044F (\u043C\u0435\u0441\u0442\u043E \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438): ${pick(org.name)}; \u0430\u0434\u0440\u0435\u0441: ${pick(org.address)}; \u0440\u0443\u043A\u043E\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u043E\u0442 \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u0438: ${pick(org.supervisor)}; \u0434\u043E\u043B\u0436\u043D\u043E\u0441\u0442\u044C: ${pick(org.position, "\u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430\u043D\u0442")}`
  ].join("\n");
}
function competenciesBlock(c) {
  const pk = (c.pkCodes || []).map((s) => String(s || "").trim()).filter(Boolean);
  const ok = (c.okCodes || []).map((s) => String(s || "").trim()).filter(Boolean);
  if (!pk.length && !ok.length) {
    return "\u041F\u0435\u0440\u0435\u0447\u0435\u043D\u044C \u041F\u041A \u0438 \u041E\u041A \u043D\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u043D \u2014 \u043E\u0441\u0442\u0430\u0432\u044C \u043E\u0431\u044A\u0435\u043A\u0442\u044B pkGrades \u0438 okGrades \u043F\u0443\u0441\u0442\u044B\u043C\u0438 ({}).";
  }
  const lines = ["\u041A\u043E\u043C\u043F\u0435\u0442\u0435\u043D\u0446\u0438\u0438 \u0434\u043B\u044F \u043E\u0446\u0435\u043D\u043E\u043A (\u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439 \u0440\u043E\u0432\u043D\u043E \u044D\u0442\u0438 \u043A\u043E\u0434\u044B; \u0431\u0430\u043B\u043B\u044B \u2014 \u0446\u0435\u043B\u044B\u0435 \u0447\u0438\u0441\u043B\u0430 \u043E\u0442 2 \u0434\u043E 5):"];
  if (pk.length) lines.push(`\u041F\u041A: ${pk.join(", ")}`);
  if (ok.length) lines.push(`\u041E\u041A: ${ok.join(", ")}`);
  return lines.join("\n");
}
function namesBlock(c) {
  if (c.fioList && c.fioList.length) {
    return `\u0421\u043F\u0438\u0441\u043E\u043A \u0424\u0418\u041E \u0441\u0442\u0443\u0434\u0435\u043D\u0442\u043E\u0432 (\u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439 \u0438\u043C\u0435\u043D\u043D\u043E \u0438\u0445 \u043F\u043E \u043F\u043E\u0440\u044F\u0434\u043A\u0443):
${c.fioList.map((x3, i3) => `${i3 + 1}. ${x3}`).join("\n")}`;
  }
  return "\u0421\u043F\u0438\u0441\u043E\u043A \u0424\u0418\u041E \u043D\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u043D \u2014 \u043F\u0440\u0438\u0434\u0443\u043C\u0430\u0439 \u0432\u044B\u043C\u044B\u0448\u043B\u0435\u043D\u043D\u044B\u0435 \u0424\u0418\u041E (\u0444\u0430\u043C\u0438\u043B\u0438\u044F, \u0438\u043C\u044F, \u043E\u0442\u0447\u0435\u0441\u0442\u0432\u043E).";
}
function extraBlock(c) {
  const extra = String(c.extra || "").trim();
  return extra ? `
\u0414\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u0436\u0435\u043B\u0430\u043D\u0438\u044F \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F: ${extra}` : "";
}
function commonRules(c) {
  const privacy = c.onlyFictional !== false ? "\u041D\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439 \u0440\u0435\u0430\u043B\u044C\u043D\u044B\u0435 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435: \u0435\u0441\u043B\u0438 \u0424\u0418\u041E \u0438\u043B\u0438 \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u043D\u0435 \u0437\u0430\u0434\u0430\u043D\u044B \u044F\u0432\u043D\u043E, \u043F\u0440\u0438\u0434\u0443\u043C\u0430\u0439 \u0438\u0445. \u041D\u0435 \u0432\u044B\u0434\u0443\u043C\u044B\u0432\u0430\u0439 \u0440\u0435\u043A\u0432\u0438\u0437\u0438\u0442\u044B \u0438 \u0441\u0441\u044B\u043B\u043A\u0438 \u043D\u0430 \u043D\u043E\u0440\u043C\u0430\u0442\u0438\u0432\u043D\u044B\u0435 \u0430\u043A\u0442\u044B." : "\u041D\u0435 \u0432\u044B\u0434\u0443\u043C\u044B\u0432\u0430\u0439 \u0440\u0435\u043A\u0432\u0438\u0437\u0438\u0442\u044B \u0438 \u0441\u0441\u044B\u043B\u043A\u0438 \u043D\u0430 \u043D\u043E\u0440\u043C\u0430\u0442\u0438\u0432\u043D\u044B\u0435 \u0430\u043A\u0442\u044B; \u043E\u043F\u0438\u0440\u0430\u0439\u0441\u044F \u043D\u0430 \u043F\u0435\u0440\u0435\u0434\u0430\u043D\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435.";
  return [
    "\u0412\u0441\u0435 \u0434\u0430\u0442\u044B \u2014 \u0441\u0442\u0440\u043E\u0433\u043E \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 \u0413\u0413\u0413\u0413-\u041C\u041C-\u0414\u0414 (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, 2026-12-01).",
    "\u0414\u0430\u0442\u044B \u043A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u043D\u043E\u0433\u043E \u043F\u043B\u0430\u043D\u0430 \u0438 \u0434\u043D\u0435\u0432\u043D\u0438\u043A\u0430 \u0434\u043E\u043B\u0436\u043D\u044B \u0431\u044B\u0442\u044C \u0432\u043D\u0443\u0442\u0440\u0438 \u043F\u0435\u0440\u0438\u043E\u0434\u0430 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 \u0438 \u0438\u0434\u0442\u0438 \u043F\u043E \u0432\u043E\u0437\u0440\u0430\u0441\u0442\u0430\u043D\u0438\u044E; \u0434\u0430\u0442\u0430 \u043E\u043A\u043E\u043D\u0447\u0430\u043D\u0438\u044F \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u0440\u0430\u043D\u044C\u0448\u0435 \u0434\u0430\u0442\u044B \u043D\u0430\u0447\u0430\u043B\u0430.",
    "\u0421\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435 \u0434\u043E\u043B\u0436\u043D\u043E \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u043E\u0432\u0430\u0442\u044C \u0441\u043F\u0435\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u0438 \u0438 \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u043C\u0443 \u043C\u043E\u0434\u0443\u043B\u044E; \u043F\u0438\u0448\u0438 \u043F\u043E-\u0440\u0443\u0441\u0441\u043A\u0438, \u0433\u0440\u0430\u043C\u043E\u0442\u043D\u043E \u0438 \u0431\u0435\u0437 \u043A\u0430\u043D\u0446\u0435\u043B\u044F\u0440\u0441\u043A\u0438\u0445 \u0448\u0442\u0430\u043C\u043F\u043E\u0432.",
    privacy,
    "\u041E\u0442\u0432\u0435\u0442 \u2014 \u0442\u043E\u043B\u044C\u043A\u043E \u043E\u0434\u0438\u043D \u0432\u0430\u043B\u0438\u0434\u043D\u044B\u0439 JSON-\u043E\u0431\u044A\u0435\u043A\u0442: \u0431\u0435\u0437 Markdown-\u0440\u0430\u0437\u043C\u0435\u0442\u043A\u0438, \u0431\u0435\u0437 \u043A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0435\u0432, \u0431\u0435\u0437 \u0442\u0435\u043A\u0441\u0442\u0430 \u0434\u043E \u0438 \u043F\u043E\u0441\u043B\u0435 JSON."
  ].join("\n");
}
var TEMPLATE_SCHEMA = `{
  "version": 1,
  "templates": [
    {
      "name": "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0448\u0430\u0431\u043B\u043E\u043D\u0430 (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u0421\u0410292 \xB7 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430)",
      "kind": "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F",
      "specialtyCode": "09.02.06",
      "specialtyName": "\u2026",
      "pmCode": "\u041F\u041C.01",
      "pmName": "\u2026",
      "course": "2",
      "hours": 144,
      "organization": {
        "name": "\u2026",
        "address": "\u2026",
        "supervisor": "\u2026",
        "position": "\u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430\u043D\u0442"
      },
      "topic": "\u0422\u0435\u043C\u0430 \u0438\u043D\u0434\u0438\u0432\u0438\u0434\u0443\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u0437\u0430\u0434\u0430\u043D\u0438\u044F",
      "summary": "\u041A\u0440\u0430\u0442\u043A\u043E\u0435 \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435: 2\u20134 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u044F",
      "schedule": [
        { "work": "\u0427\u0442\u043E \u0434\u0435\u043B\u0430\u0435\u043C \u043D\u0430 \u044D\u0442\u0430\u043F\u0435", "start": "\u0413\u0413\u0413\u0413-\u041C\u041C-\u0414\u0414", "end": "\u0413\u0413\u0413\u0413-\u041C\u041C-\u0414\u0414", "days": 1 }
      ],
      "special": "\u041E\u0441\u043E\u0431\u044B\u0435 \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u0438 \u0438 \u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0430: 3\u20136 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0439"
    }
  ]
}`;
var STUDENT_SCHEMA = `{
  "version": 1,
  "app": "formulyar",
  "role": "student",
  "flow": {
    "title": "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0444\u0430\u0439\u043B\u0430 (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u041F\u0440\u0430\u043A\u0442\u0438\u043A\u0430 \xB7 \u0418\u0432\u0430\u043D\u043E\u0432 \u0418. \u0418.)",
    "kind": "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F",
    "specialtyCode": "09.02.06",
    "specialtyName": "\u2026",
    "pmCode": "\u041F\u041C.01",
    "pmName": "\u2026",
    "group": "\u2026",
    "course": "2",
    "periodFrom": "\u0413\u0413\u0413\u0413-\u041C\u041C-\u0414\u0414",
    "periodTo": "\u0413\u0413\u0413\u0413-\u041C\u041C-\u0414\u0414",
    "hours": 144,
    "collegeSupervisor": "\u2026",
    "organization": { "name": "\u2026", "address": "\u2026", "supervisor": "\u2026", "position": "\u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430\u043D\u0442" }
  },
  "students": [
    {
      "id": "st-1",
      "fio": "\u0424\u0430\u043C\u0438\u043B\u0438\u044F \u0418\u043C\u044F \u041E\u0442\u0447\u0435\u0441\u0442\u0432\u043E",
      "organization": { "name": "\u2026", "address": "\u2026", "supervisor": "\u2026", "position": "\u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430\u043D\u0442" },
      "topic": "\u0422\u0435\u043C\u0430 \u0438\u043D\u0434\u0438\u0432\u0438\u0434\u0443\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u0437\u0430\u0434\u0430\u043D\u0438\u044F",
      "summary": "\u041A\u0440\u0430\u0442\u043A\u043E\u0435 \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435: 2\u20134 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u044F",
      "schedule": [
        { "work": "\u0427\u0442\u043E \u0434\u0435\u043B\u0430\u0435\u043C \u043D\u0430 \u044D\u0442\u0430\u043F\u0435", "start": "\u0413\u0413\u0413\u0413-\u041C\u041C-\u0414\u0414", "end": "\u0413\u0413\u0413\u0413-\u041C\u041C-\u0414\u0414", "days": 1 }
      ],
      "diary": [
        { "work": "\u0421\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435 \u0440\u0430\u0431\u043E\u0442\u044B", "start": "\u0413\u0413\u0413\u0413-\u041C\u041C-\u0414\u0414", "end": "\u0413\u0413\u0413\u0413-\u041C\u041C-\u0414\u0414", "grade": "5 (\u043E\u0442\u043B.)" }
      ],
      "briefingDate": "\u0413\u0413\u0413\u0413-\u041C\u041C-\u0414\u0414",
      "pkGrades": { "\u041A\u043E\u0434 \u041F\u041A": 5 },
      "okGrades": { "\u041A\u043E\u0434 \u041E\u041A": 5 },
      "characteristic": {
        "attendDays": null,
        "missedDays": 0,
        "missedDisrespect": 0,
        "programDone": true,
        "grade": "\u043E\u0442\u043B\u0438\u0447\u043D\u043E",
        "disciplineRemark": false,
        "safetyRemark": false,
        "incentives": "",
        "special": "\u041E\u0441\u043E\u0431\u044B\u0435 \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u0438 \u0438 \u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0430"
      },
      "tabyelMarks": {}
    }
  ],
  "activeStudentId": "st-1"
}`;
var GROUP_SCHEMA = `{
  "app": "formulyar",
  "version": 1,
  "files": [
    {
      "version": 1,
      "app": "formulyar",
      "role": "teacher",
      "flow": {
        "title": "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0444\u0430\u0439\u043B\u0430 \u043F\u043E\u0442\u043E\u043A\u0430 (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u041F\u043E\u0442\u043E\u043A \xB7 \u0421\u0410292)",
        "kind": "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F",
        "specialtyCode": "09.02.06",
        "specialtyName": "\u2026",
        "pmCode": "\u041F\u041C.01",
        "pmName": "\u2026",
        "group": "\u2026",
        "course": "2",
        "periodFrom": "\u0413\u0413\u0413\u0413-\u041C\u041C-\u0414\u0414",
        "periodTo": "\u0413\u0413\u0413\u0413-\u041C\u041C-\u0414\u0414",
        "hours": 144,
        "collegeSupervisor": "\u2026",
        "organization": { "name": "\u2026", "address": "\u2026", "supervisor": "\u2026", "position": "\u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430\u043D\u0442" }
      },
      "students": [
        {
          "id": "st-1",
          "fio": "\u0424\u0430\u043C\u0438\u043B\u0438\u044F \u0418\u043C\u044F \u041E\u0442\u0447\u0435\u0441\u0442\u0432\u043E",
          "organization": { "name": "\u2026", "address": "\u2026", "supervisor": "\u2026", "position": "\u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430\u043D\u0442" },
          "topic": "\u2026",
          "summary": "\u2026",
          "schedule": [
            { "work": "\u2026", "start": "\u0413\u0413\u0413\u0413-\u041C\u041C-\u0414\u0414", "end": "\u0413\u0413\u0413\u0413-\u041C\u041C-\u0414\u0414", "days": 1 }
          ],
          "diary": [
            { "work": "\u2026", "start": "\u0413\u0413\u0413\u0413-\u041C\u041C-\u0414\u0414", "end": "\u0413\u0413\u0413\u0413-\u041C\u041C-\u0414\u0414", "grade": "5 (\u043E\u0442\u043B.)" }
          ],
          "briefingDate": "\u0413\u0413\u0413\u0413-\u041C\u041C-\u0414\u0414",
          "pkGrades": { "\u041A\u043E\u0434 \u041F\u041A": 5 },
          "okGrades": { "\u041A\u043E\u0434 \u041E\u041A": 5 },
          "characteristic": {
            "attendDays": null,
            "missedDays": 0,
            "missedDisrespect": 0,
            "programDone": true,
            "grade": "\u043E\u0442\u043B\u0438\u0447\u043D\u043E",
            "disciplineRemark": false,
            "safetyRemark": false,
            "incentives": "",
            "special": "\u2026"
          },
          "tabyelMarks": {}
        }
      ],
      "activeStudentId": "st-1"
    }
  ]
}`;
function buildAiPrompt(scenario, inputCtx) {
  const c = defaultAiContext(inputCtx);
  const ctxText = contextBlock(c);
  const rules = commonRules(c);
  const extra = extraBlock(c);
  if (scenario === "template") {
    return [
      "\u0422\u044B \u2014 \u043F\u043E\u043C\u043E\u0449\u043D\u0438\u043A \u043F\u043E \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u044E \u0443\u0447\u0435\u0431\u043D\u043E\u0439 \u0438 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0439 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 \u0432 \u043A\u043E\u043B\u043B\u0435\u0434\u0436\u0435.",
      "",
      "\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u044C \u0448\u0430\u0431\u043B\u043E\u043D \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 \u0434\u043B\u044F \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F formulyar: \u0442\u0435\u043C\u0443 \u0438\u043D\u0434\u0438\u0432\u0438\u0434\u0443\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u0437\u0430\u0434\u0430\u043D\u0438\u044F, \u043A\u0440\u0430\u0442\u043A\u043E\u0435 \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435, \u043A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u043D\u044B\u0439 \u043F\u043B\u0430\u043D \u0438 \u043E\u0441\u043E\u0431\u044B\u0435 \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u0438 \u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0438.",
      "",
      "\u041A\u043E\u043D\u0442\u0435\u043A\u0441\u0442 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438:",
      ctxText,
      extra,
      "",
      "\u0427\u0442\u043E \u0434\u043E\u043B\u0436\u043D\u043E \u0431\u044B\u0442\u044C \u0432 \u0448\u0430\u0431\u043B\u043E\u043D\u0435:",
      "- name \u2014 \u043A\u043E\u0440\u043E\u0442\u043A\u043E\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0448\u0430\u0431\u043B\u043E\u043D\u0430 (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u0433\u0440\u0443\u043F\u043F\u0430 \u0438 \u0432\u0438\u0434 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438);",
      "- topic \u2014 \u043A\u043E\u043D\u043A\u0440\u0435\u0442\u043D\u0430\u044F \u0442\u0435\u043C\u0430 \u0438\u043D\u0434\u0438\u0432\u0438\u0434\u0443\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u0437\u0430\u0434\u0430\u043D\u0438\u044F, \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u0430\u044F \u0441\u043E \u0441\u043F\u0435\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C\u044E \u0438 \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u043C \u043C\u043E\u0434\u0443\u043B\u0435\u043C (\u043E\u0434\u043D\u043E \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0435);",
      "- summary \u2014 \u043A\u0440\u0430\u0442\u043A\u043E\u0435 \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435 \u0437\u0430\u0434\u0430\u043D\u0438\u044F: 2\u20134 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u044F \u043E \u0442\u043E\u043C, \u0447\u0442\u043E \u0440\u0430\u0441\u0441\u043C\u0430\u0442\u0440\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0438 \u0447\u0442\u043E \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442\u0441\u044F;",
      "- schedule \u2014 5\u20137 \u043B\u043E\u0433\u0438\u0447\u0435\u0441\u043A\u0438 \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u0445 \u043F\u0443\u043D\u043A\u0442\u043E\u0432 (\u0438\u043D\u0441\u0442\u0440\u0443\u043A\u0442\u0430\u0436, \u043E\u0441\u043D\u043E\u0432\u043D\u044B\u0435 \u044D\u0442\u0430\u043F\u044B, \u0438\u0442\u043E\u0433\u043E\u0432\u043E\u0435 \u0442\u0435\u0441\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435/\u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435 \u0438 \u0441\u0434\u0430\u0447\u0430), \u043F\u043E\u043A\u0440\u044B\u0432\u0430\u044E\u0449\u0438\u0445 \u043F\u0435\u0440\u0438\u043E\u0434 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438; \u0443 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u043F\u0443\u043D\u043A\u0442\u0430 work, start, end \u0438 days (\u0446\u0435\u043B\u043E\u0435 \u0447\u0438\u0441\u043B\u043E \u0434\u043D\u0435\u0439);",
      "- special \u2014 \u043E\u0441\u043E\u0431\u044B\u0435 \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u0438/\u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0430: 3\u20136 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0439 \u043E\u0431 \u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0441\u0442\u0438, \u0434\u0438\u0441\u0446\u0438\u043F\u043B\u0438\u043D\u0435 \u0438 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0435;",
      "- organization \u2014 \u043D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435, \u0430\u0434\u0440\u0435\u0441, \u0440\u0443\u043A\u043E\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u0438 \u0434\u043E\u043B\u0436\u043D\u043E\u0441\u0442\u044C \u0438\u0437 \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0430 (\u0438\u043B\u0438 \u043F\u0440\u0430\u0432\u0434\u043E\u043F\u043E\u0434\u043E\u0431\u043D\u044B\u0435 \u0432\u044B\u043C\u044B\u0448\u043B\u0435\u043D\u043D\u044B\u0435, \u0435\u0441\u043B\u0438 \u043D\u0435 \u0437\u0430\u0434\u0430\u043D\u044B);",
      "- kind, specialtyCode, specialtyName, pmCode, pmName, course, hours \u2014 \u0438\u0437 \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0430.",
      "",
      "\u041F\u0440\u0430\u0432\u0438\u043B\u0430:",
      rules,
      "",
      "\u0424\u043E\u0440\u043C\u0430\u0442 \u043E\u0442\u0432\u0435\u0442\u0430 \u2014 \u0442\u043E\u043B\u044C\u043A\u043E JSON \u0442\u0430\u043A\u043E\u0433\u043E \u0432\u0438\u0434\u0430:",
      TEMPLATE_SCHEMA,
      "",
      "\u041F\u0435\u0440\u0435\u0434 \u043E\u0442\u0432\u0435\u0442\u043E\u043C \u043F\u0440\u043E\u0432\u0435\u0440\u044C: JSON \u043F\u0430\u0440\u0441\u0438\u0442\u0441\u044F, \u0432\u0441\u0435 \u0434\u0430\u0442\u044B \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 \u0413\u0413\u0413\u0413-\u041C\u041C-\u0414\u0414 \u0438 \u0432\u043D\u0443\u0442\u0440\u0438 \u043F\u0435\u0440\u0438\u043E\u0434\u0430 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438, \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043B\u0435\u0439 \u0441\u043E\u0432\u043F\u0430\u0434\u0430\u044E\u0442 \u0441\u043E \u0441\u0445\u0435\u043C\u043E\u0439."
    ].filter(Boolean).join("\n");
  }
  const comp = competenciesBlock(c);
  const names = namesBlock(c);
  const flowText = `flow (\u043E\u0431\u0449\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435): title \u2014 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0444\u0430\u0439\u043B\u0430; kind="${c.kind}"; specialtyCode="${pick(c.specialtyCode)}"; specialtyName="${pick(c.specialtyName)}"; pmCode="${pick(c.pmCode)}"; pmName="${pick(c.pmName)}"; group="${pick(c.group)}"; course="${pick(c.course)}"; periodFrom="${pick(c.periodFrom)}"; periodTo="${pick(c.periodTo)}"; hours=${Number.isFinite(Number(c.hours)) ? Number(c.hours) : 144}; collegeSupervisor="${pick(c.collegeSupervisor)}"; organization \u2014 \u043A\u0430\u043A \u0432 \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0435.`;
  if (scenario === "student") {
    return [
      "\u0422\u044B \u2014 \u043F\u043E\u043C\u043E\u0449\u043D\u0438\u043A \u043F\u043E \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u044E \u0443\u0447\u0435\u0431\u043D\u043E\u0439 \u0438 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0439 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 \u0432 \u043A\u043E\u043B\u043B\u0435\u0434\u0436\u0435.",
      "",
      "\u041F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E \u0437\u0430\u043F\u043E\u043B\u043D\u0438 \u043F\u0440\u043E\u0435\u043A\u0442 \u043E\u0434\u043D\u043E\u0433\u043E \u0441\u0442\u0443\u0434\u0435\u043D\u0442\u0430 \u0434\u043B\u044F \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F formulyar: \u0438\u043D\u0434\u0438\u0432\u0438\u0434\u0443\u0430\u043B\u044C\u043D\u043E\u0435 \u0437\u0430\u0434\u0430\u043D\u0438\u0435, \u0434\u043D\u0435\u0432\u043D\u0438\u043A, \u043E\u0446\u0435\u043D\u043A\u0438 \u041F\u041A/\u041E\u041A, \u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0443 \u0438 \u0442\u0430\u0431\u0435\u043B\u044C.",
      "",
      "\u041A\u043E\u043D\u0442\u0435\u043A\u0441\u0442 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438:",
      ctxText,
      names,
      extra,
      "",
      comp,
      "",
      "\u0427\u0442\u043E \u043D\u0443\u0436\u043D\u043E \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u0443 \u0441\u0442\u0443\u0434\u0435\u043D\u0442\u0430:",
      "- fio \u2014 \u0424\u0418\u041E \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430 \u0432\u044B\u0448\u0435 (\u0438\u043B\u0438 \u0432\u044B\u043C\u044B\u0448\u043B\u0435\u043D\u043D\u043E\u0435, \u0435\u0441\u043B\u0438 \u0441\u043F\u0438\u0441\u043E\u043A \u043F\u0443\u0441\u0442);",
      "- organization \u2014 \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u044E \u0438\u0437 \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0430 (\u0438\u043B\u0438 \u043F\u0440\u0430\u0432\u0434\u043E\u043F\u043E\u0434\u043E\u0431\u043D\u0443\u044E \u0432\u044B\u043C\u044B\u0448\u043B\u0435\u043D\u043D\u0443\u044E);",
      "- topic \u2014 \u0442\u0435\u043C\u0443 \u0437\u0430\u0434\u0430\u043D\u0438\u044F; summary \u2014 \u043A\u0440\u0430\u0442\u043A\u043E\u0435 \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435 (2\u20134 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u044F);",
      "- schedule \u2014 5\u20137 \u043F\u0443\u043D\u043A\u0442\u043E\u0432 \u0441 \u0434\u0430\u0442\u0430\u043C\u0438 \u0432\u043D\u0443\u0442\u0440\u0438 \u043F\u0435\u0440\u0438\u043E\u0434\u0430 (work, start, end, days);",
      "- diary \u2014 6\u201312 \u0437\u0430\u043F\u0438\u0441\u0435\u0439 \u0441 work, start, end \u0438 grade (\xAB5 (\u043E\u0442\u043B.)\xBB, \xAB4 (\u0445\u043E\u0440.)\xBB, \xAB3 (\u0443\u0434\u043E\u0432\u043B.)\xBB); \u0437\u0430\u043F\u0438\u0441\u0438 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u044E\u0442 \u044D\u0442\u0430\u043F\u0430\u043C \u043F\u043B\u0430\u043D\u0430;",
      "- briefingDate \u2014 \u0434\u0430\u0442\u0430 \u0438\u043D\u0441\u0442\u0440\u0443\u043A\u0442\u0430\u0436\u0430 (\u043E\u0431\u044B\u0447\u043D\u043E \u0434\u0430\u0442\u0430 \u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438);",
      "- pkGrades \u0438 okGrades \u2014 \u043E\u0431\u044A\u0435\u043A\u0442\u044B \xAB\u043A\u043E\u0434 \u043A\u043E\u043C\u043F\u0435\u0442\u0435\u043D\u0446\u0438\u0438 \u2192 \u0446\u0435\u043B\u043E\u0435 \u0447\u0438\u0441\u043B\u043E \u043E\u0442 2 \u0434\u043E 5\xBB \u043F\u043E \u0441\u043F\u0438\u0441\u043A\u0443 \u0432\u044B\u0448\u0435;",
      "- characteristic \u2014 attendDays: null (\u043F\u043E\u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u043F\u043E \u043A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u044E), missedDays: 0, missedDisrespect: 0, programDone: true/false, grade: \xAB\u043E\u0442\u043B\u0438\u0447\u043D\u043E\xBB/\xAB\u0445\u043E\u0440\u043E\u0448\u043E\xBB/\xAB\u0443\u0434\u043E\u0432\u043B\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u043E\xBB, disciplineRemark: true/false, safetyRemark: true/false, incentives \u2014 \u0441\u0442\u0440\u043E\u043A\u0430 (\u043C\u043E\u0436\u043D\u043E \u043F\u0443\u0441\u0442\u0443\u044E), special \u2014 3\u20136 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0439;",
      "- tabyelMarks \u2014 \u043E\u0441\u0442\u0430\u0432\u044C \u043F\u0443\u0441\u0442\u044B\u043C \u043E\u0431\u044A\u0435\u043A\u0442\u043E\u043C {} (\u043E\u0442\u043C\u0435\u0442\u043A\u0438 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u2014 \u0440\u0430\u0431\u043E\u0447\u0438\u0435 \u0434\u043D\u0438 X).",
      "",
      "\u041F\u0440\u0430\u0432\u0438\u043B\u0430:",
      rules,
      "",
      "\u0424\u043E\u0440\u043C\u0430\u0442 \u043E\u0442\u0432\u0435\u0442\u0430 \u2014 \u0442\u043E\u043B\u044C\u043A\u043E JSON \u0442\u0430\u043A\u043E\u0433\u043E \u0432\u0438\u0434\u0430:",
      STUDENT_SCHEMA,
      "",
      "\u041F\u0435\u0440\u0435\u0434 \u043E\u0442\u0432\u0435\u0442\u043E\u043C \u043F\u0440\u043E\u0432\u0435\u0440\u044C: JSON \u043F\u0430\u0440\u0441\u0438\u0442\u0441\u044F; \u0434\u0430\u0442\u044B \u0432\u043D\u0443\u0442\u0440\u0438 \u043F\u0435\u0440\u0438\u043E\u0434\u0430 \u0438 \u043F\u043E \u043F\u043E\u0440\u044F\u0434\u043A\u0443; \u043E\u0446\u0435\u043D\u043A\u0438 \u0432\u044B\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u044B \u0447\u0438\u0441\u043B\u0430\u043C\u0438 2\u20135 \u0434\u043B\u044F \u043A\u043E\u0434\u043E\u0432 \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430 (\u0438\u043B\u0438 \u043E\u0431\u044A\u0435\u043A\u0442\u044B \u043F\u0443\u0441\u0442\u044B\u0435, \u0435\u0441\u043B\u0438 \u0441\u043F\u0438\u0441\u043E\u043A \u043D\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u043D); \u0441\u0442\u0443\u0434\u0435\u043D\u0442\u043E\u0432 \u0440\u043E\u0432\u043D\u043E \u043E\u0434\u0438\u043D."
    ].filter(Boolean).join("\n");
  }
  const count = Number.isFinite(Number(c.studentCount)) && Number(c.studentCount) > 0 ? Math.round(Number(c.studentCount)) : 1;
  return [
    "\u0422\u044B \u2014 \u043F\u043E\u043C\u043E\u0449\u043D\u0438\u043A \u043F\u043E \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u044E \u0443\u0447\u0435\u0431\u043D\u043E\u0439 \u0438 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0439 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 \u0432 \u043A\u043E\u043B\u043B\u0435\u0434\u0436\u0435.",
    "",
    `\u041F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E \u0437\u0430\u043F\u043E\u043B\u043D\u0438 \u043F\u0440\u043E\u0435\u043A\u0442 \u043F\u043E\u0442\u043E\u043A\u0430 \u0433\u0440\u0443\u043F\u043F\u044B \u043D\u0430 ${count} \u0441\u0442\u0443\u0434\u0435\u043D\u0442\u043E\u0432 \u0434\u043B\u044F \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F formulyar: \u043E\u0431\u0449\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u043F\u043E\u0442\u043E\u043A\u0430 \u0438 \u0438\u043D\u0434\u0438\u0432\u0438\u0434\u0443\u0430\u043B\u044C\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0441\u0442\u0443\u0434\u0435\u043D\u0442\u0430.`,
    "",
    "\u041A\u043E\u043D\u0442\u0435\u043A\u0441\u0442 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438:",
    ctxText,
    `\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0441\u0442\u0443\u0434\u0435\u043D\u0442\u043E\u0432: ${count}`,
    names,
    `\u0415\u0441\u043B\u0438 \u0432 \u0441\u043F\u0438\u0441\u043A\u0435 \u0424\u0418\u041E \u043C\u0435\u043D\u044C\u0448\u0435 ${count} \u0447\u0435\u043B\u043E\u0432\u0435\u043A \u0438\u043B\u0438 \u0441\u043F\u0438\u0441\u043E\u043A \u043F\u0443\u0441\u0442 \u2014 \u0434\u043E\u043F\u043E\u043B\u043D\u0438 \u0441\u043F\u0438\u0441\u043E\u043A \u0432\u044B\u043C\u044B\u0448\u043B\u0435\u043D\u043D\u044B\u043C\u0438 \u0424\u0418\u041E \u0434\u043E ${count} \u0441\u0442\u0443\u0434\u0435\u043D\u0442\u043E\u0432.`,
    extra,
    "",
    comp,
    "",
    "\u0427\u0442\u043E \u043D\u0443\u0436\u043D\u043E \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u044C:",
    "- flow \u2014 \u043E\u0431\u0449\u0438\u0435 \u043F\u043E\u043B\u044F \u043F\u043E\u0442\u043E\u043A\u0430: title (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \xAB\u041F\u043E\u0442\u043E\u043A \xB7 \u0433\u0440\u0443\u043F\u043F\u0430\xBB), kind, specialtyCode, specialtyName, pmCode, pmName, group, course, periodFrom, periodTo, hours, collegeSupervisor, organization;",
    `- students \u2014 \u043C\u0430\u0441\u0441\u0438\u0432 \u0440\u043E\u0432\u043D\u043E \u0438\u0437 ${count} \u0441\u0442\u0443\u0434\u0435\u043D\u0442\u043E\u0432; \u0443 \u043A\u0430\u0436\u0434\u043E\u0433\u043E: id ("st-1", "st-2", \u2026), fio, organization, topic, summary, schedule (5\u20137 \u043F\u0443\u043D\u043A\u0442\u043E\u0432), diary (6\u201312 \u0437\u0430\u043F\u0438\u0441\u0435\u0439 \u0441 \u043E\u0446\u0435\u043D\u043A\u0430\u043C\u0438), briefingDate, pkGrades, okGrades, characteristic \u0438 tabyelMarks: {};`,
    "- \u0442\u0435\u043C\u044B \u0438 \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435 \u0437\u0430\u0434\u0430\u043D\u0438\u0439 \u0434\u043E\u043B\u0436\u043D\u044B \u0431\u044B\u0442\u044C \u0438\u043D\u0434\u0438\u0432\u0438\u0434\u0443\u0430\u043B\u044C\u043D\u044B\u043C\u0438 \u0438 \u043D\u0435 \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u0442\u044C\u0441\u044F \u0434\u043E\u0441\u043B\u043E\u0432\u043D\u043E; \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u0438 \u043C\u043E\u0433\u0443\u0442 \u0431\u044B\u0442\u044C \u043E\u0431\u0449\u0438\u043C\u0438 \u0438\u043B\u0438 \u0440\u0430\u0437\u043D\u044B\u043C\u0438 (\u043F\u0440\u0430\u0432\u0434\u043E\u043F\u043E\u0434\u043E\u0431\u043D\u044B\u043C\u0438);",
    '- activeStudentId \u2014 id \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u0441\u0442\u0443\u0434\u0435\u043D\u0442\u0430 ("st-1").',
    "",
    "\u041F\u0440\u0430\u0432\u0438\u043B\u0430:",
    rules,
    "",
    "\u0424\u043E\u0440\u043C\u0430\u0442 \u043E\u0442\u0432\u0435\u0442\u0430 \u2014 \u0442\u043E\u043B\u044C\u043A\u043E JSON \u0442\u0430\u043A\u043E\u0433\u043E \u0432\u0438\u0434\u0430:",
    GROUP_SCHEMA,
    "",
    `\u041F\u0435\u0440\u0435\u0434 \u043E\u0442\u0432\u0435\u0442\u043E\u043C \u043F\u0440\u043E\u0432\u0435\u0440\u044C: JSON \u043F\u0430\u0440\u0441\u0438\u0442\u0441\u044F; \u0441\u0442\u0443\u0434\u0435\u043D\u0442\u043E\u0432 \u0440\u043E\u0432\u043D\u043E ${count}; \u0443 \u0432\u0441\u0435\u0445 \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u044B \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043B\u044F; \u0434\u0430\u0442\u044B \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 \u0413\u0413\u0413\u0413-\u041C\u041C-\u0414\u0414 \u0438 \u0432\u043D\u0443\u0442\u0440\u0438 \u043F\u0435\u0440\u0438\u043E\u0434\u0430; \u043E\u0446\u0435\u043D\u043A\u0438 \u2014 \u0447\u0438\u0441\u043B\u0430 \u043E\u0442 2 \u0434\u043E 5 \u043F\u043E \u043A\u043E\u0434\u0430\u043C \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430 (\u0438\u043B\u0438 \u043F\u0443\u0441\u0442\u044B\u0435 \u043E\u0431\u044A\u0435\u043A\u0442\u044B, \u0435\u0441\u043B\u0438 \u0441\u043F\u0438\u0441\u043E\u043A \u043D\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u043D).`
  ].filter(Boolean).join("\n");
}
function exampleFlow(c) {
  return {
    title: `\u041F\u0440\u0430\u043A\u0442\u0438\u043A\u0430 \xB7 \u0433\u0440\u0443\u043F\u043F\u0430 ${pick(c.group, "\u0421\u0410292")}`,
    kind: c.kind,
    specialtyCode: pick(c.specialtyCode, "09.02.06"),
    specialtyName: pick(c.specialtyName, "\u0421\u0435\u0442\u0435\u0432\u043E\u0435 \u0438 \u0441\u0438\u0441\u0442\u0435\u043C\u043D\u043E\u0435 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435"),
    pmCode: pick(c.pmCode, "\u041F\u041C.01"),
    pmName: pick(c.pmName, "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0441\u0435\u0442\u0435\u0432\u043E\u0439 \u0438\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u044B"),
    group: pick(c.group, "\u0421\u0410292"),
    course: pick(c.course, "2"),
    periodFrom: pick(c.periodFrom, "2026-12-01"),
    periodTo: pick(c.periodTo, "2026-12-28"),
    hours: Number.isFinite(Number(c.hours)) && Number(c.hours) > 0 ? Number(c.hours) : 144,
    collegeSupervisor: pick(c.collegeSupervisor, "\u041B\u0438\u0432\u0435\u043D\u0446\u0435\u0432 \u041A. \u0410."),
    organization: {
      name: pick(c.organization?.name, "\u0410\u041D\u041E \xAB\u0410\u0441\u0442\u0440\u0430 \u0410\u043A\u0430\u0434\u0435\u043C\u0438\u044F\xBB"),
      address: pick(c.organization?.address, "\u0433. \u041C\u043E\u0441\u043A\u0432\u0430, \u041E\u0433\u043E\u0440\u043E\u0434\u043D\u044B\u0439 \u043F\u0440\u043E\u0435\u0437\u0434, \u0434. 16/1"),
      supervisor: pick(c.organization?.supervisor, "\u0418\u043B\u044C\u0438\u043D \u0414. \u0410."),
      position: pick(c.organization?.position, "\u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430\u043D\u0442")
    }
  };
}
function exampleSchedule(f) {
  const from = f.periodFrom <= f.periodTo ? f.periodFrom : f.periodTo;
  const to = f.periodFrom <= f.periodTo ? f.periodTo : f.periodFrom;
  return [
    { work: "\u041F\u0440\u043E\u0439\u0442\u0438 \u0438\u043D\u0441\u0442\u0440\u0443\u043A\u0442\u0430\u0436 \u043F\u043E \u043E\u0445\u0440\u0430\u043D\u0435 \u0442\u0440\u0443\u0434\u0430 \u0438 \u0442\u0435\u0445\u043D\u0438\u043A\u0435 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438. \u041E\u0437\u043D\u0430\u043A\u043E\u043C\u0438\u0442\u044C\u0441\u044F \u0441 \u0437\u0430\u0434\u0430\u043D\u0438\u0435\u043C.", start: from, end: from, days: 1 },
    { work: "\u0412\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u043E\u0441\u043D\u043E\u0432\u043D\u044B\u0435 \u044D\u0442\u0430\u043F\u044B \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 \u0441\u043E\u0433\u043B\u0430\u0441\u043D\u043E \u0438\u043D\u0434\u0438\u0432\u0438\u0434\u0443\u0430\u043B\u044C\u043D\u043E\u043C\u0443 \u0437\u0430\u0434\u0430\u043D\u0438\u044E.", start: from, end: to, days: 4 },
    { work: "\u041E\u0444\u043E\u0440\u043C\u0438\u0442\u044C \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B, \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u0438\u0442\u044C \u043E\u0442\u0447\u0451\u0442 \u0438 \u0441\u0434\u0430\u0442\u044C \u043F\u0430\u043A\u0435\u0442 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432.", start: to, end: to, days: 1 }
  ];
}
function exampleGrades(c) {
  const pk = {};
  const ok = {};
  for (const code of c.pkCodes || []) if (code) pk[code] = 5;
  for (const code of c.okCodes || []) if (code) ok[code] = 4;
  return { pk, ok };
}
function exampleStudent(c, f, index, fio) {
  const schedule = exampleSchedule(f);
  const grades = exampleGrades(c);
  return {
    id: `st-${index + 1}`,
    fio,
    organization: { ...f.organization },
    topic: index === 0 ? "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0438 \u0442\u0435\u0441\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043E\u0442\u043A\u0430\u0437\u043E\u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0439 \u043A\u043E\u0440\u043F\u043E\u0440\u0430\u0442\u0438\u0432\u043D\u043E\u0439 \u0441\u0435\u0442\u0438" : `\u0420\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u043A\u0430 \u0438 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u0435 \u0441\u0435\u0442\u0435\u0432\u043E\u0439 \u0438\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u044B (\u0432\u0430\u0440\u0438\u0430\u043D\u0442 ${index + 1})`,
    summary: "\u0412 \u0445\u043E\u0434\u0435 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 \u0440\u0430\u0441\u0441\u043C\u0430\u0442\u0440\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u043F\u0440\u0438\u043D\u0446\u0438\u043F\u044B \u043F\u043E\u0441\u0442\u0440\u043E\u0435\u043D\u0438\u044F \u0438 \u043E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u043D\u0438\u044F \u0441\u0435\u0442\u0435\u0432\u043E\u0439 \u0438\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u044B, \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u044E\u0442\u0441\u044F \u0437\u0430\u0434\u0430\u043D\u0438\u044F \u043F\u043E \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0435 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u044F \u0438 \u043E\u0444\u043E\u0440\u043C\u043B\u044F\u044E\u0442\u0441\u044F \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B.",
    schedule,
    diary: schedule.map((item, i3) => ({ work: item.work, start: item.start, end: item.end, grade: i3 === 1 ? "4 (\u0445\u043E\u0440.)" : "5 (\u043E\u0442\u043B.)" })),
    briefingDate: f.periodFrom,
    pkGrades: { ...grades.pk },
    okGrades: { ...grades.ok },
    characteristic: {
      attendDays: null,
      missedDays: 0,
      missedDisrespect: 0,
      programDone: true,
      grade: "\u043E\u0442\u043B\u0438\u0447\u043D\u043E",
      disciplineRemark: false,
      safetyRemark: false,
      incentives: "",
      special: "\u0412\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442 \u0437\u0430\u0434\u0430\u043D\u0438\u044F \u0432\u043E\u0432\u0440\u0435\u043C\u044F, \u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0435\u043D\u043D\u043E \u043E\u0442\u043D\u043E\u0441\u0438\u0442\u0441\u044F \u043A \u043F\u043E\u0440\u0443\u0447\u0435\u043D\u0438\u044F\u043C, \u0430\u043A\u043A\u0443\u0440\u0430\u0442\u043D\u043E \u0432\u0435\u0434\u0451\u0442 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430\u0446\u0438\u044E \u0438 \u0441\u043E\u0431\u043B\u044E\u0434\u0430\u0435\u0442 \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F \u043E\u0445\u0440\u0430\u043D\u044B \u0442\u0440\u0443\u0434\u0430."
    },
    tabyelMarks: {}
  };
}
var EXAMPLE_NAMES = ["\u0418\u0432\u0430\u043D\u043E\u0432 \u0418\u0432\u0430\u043D \u0418\u0432\u0430\u043D\u043E\u0432\u0438\u0447", "\u041F\u0435\u0442\u0440\u043E\u0432\u0430 \u0410\u043D\u043D\u0430 \u0421\u0435\u0440\u0433\u0435\u0435\u0432\u043D\u0430", "\u0421\u0438\u0434\u043E\u0440\u043E\u0432 \u041F\u0451\u0442\u0440 \u0410\u043B\u0435\u043A\u0441\u0435\u0435\u0432\u0438\u0447"];
function exampleTemplateFile(inputCtx = defaultAiContext()) {
  const c = defaultAiContext(inputCtx);
  const f = exampleFlow(c);
  const schedule = exampleSchedule(f);
  return {
    version: 1,
    templates: [
      {
        name: `${f.group} \xB7 ${f.kind} \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430`,
        kind: f.kind,
        specialtyCode: f.specialtyCode,
        specialtyName: f.specialtyName,
        pmCode: f.pmCode,
        pmName: f.pmName,
        course: f.course,
        hours: f.hours,
        organization: { ...f.organization },
        topic: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0438 \u0442\u0435\u0441\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043E\u0442\u043A\u0430\u0437\u043E\u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0439 \u043A\u043E\u0440\u043F\u043E\u0440\u0430\u0442\u0438\u0432\u043D\u043E\u0439 \u0441\u0435\u0442\u0438",
        summary: "\u0412 \u0445\u043E\u0434\u0435 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 \u0440\u0430\u0441\u0441\u043C\u0430\u0442\u0440\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u043F\u0440\u0438\u043D\u0446\u0438\u043F\u044B \u043F\u043E\u0441\u0442\u0440\u043E\u0435\u043D\u0438\u044F \u0438 \u043E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u043D\u0438\u044F \u0441\u0435\u0442\u0435\u0432\u043E\u0439 \u0438\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u044B, \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u044E\u0442\u0441\u044F \u0437\u0430\u0434\u0430\u043D\u0438\u044F \u043F\u043E \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0435 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u044F \u0438 \u043E\u0444\u043E\u0440\u043C\u043B\u044F\u044E\u0442\u0441\u044F \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B.",
        schedule,
        special: "\u0412\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442 \u0437\u0430\u0434\u0430\u043D\u0438\u044F \u0432\u043E\u0432\u0440\u0435\u043C\u044F, \u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0435\u043D\u043D\u043E \u043E\u0442\u043D\u043E\u0441\u0438\u0442\u0441\u044F \u043A \u043F\u043E\u0440\u0443\u0447\u0435\u043D\u0438\u044F\u043C, \u0430\u043A\u043A\u0443\u0440\u0430\u0442\u043D\u043E \u0432\u0435\u0434\u0451\u0442 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430\u0446\u0438\u044E \u0438 \u0441\u043E\u0431\u043B\u044E\u0434\u0430\u0435\u0442 \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F \u043E\u0445\u0440\u0430\u043D\u044B \u0442\u0440\u0443\u0434\u0430."
      }
    ]
  };
}
function exampleStudentProject(inputCtx = defaultAiContext()) {
  const c = defaultAiContext(inputCtx);
  const f = exampleFlow(c);
  const fio = c.fioList[0] || EXAMPLE_NAMES[0];
  const student = exampleStudent(c, f, 0, fio);
  return {
    version: 1,
    app: "formulyar",
    role: "student",
    flow: f,
    students: [student],
    activeStudentId: student.id
  };
}
function exampleGroupBackup(inputCtx = defaultAiContext()) {
  const c = defaultAiContext(inputCtx);
  const f = exampleFlow(c);
  const requested = Number.isFinite(Number(c.studentCount)) && Number(c.studentCount) > 0 ? Math.round(Number(c.studentCount)) : 2;
  const count = Math.max(1, Math.min(requested, 3));
  const names = [];
  for (let i3 = 0; i3 < count; i3++) {
    names.push(c.fioList[i3] || EXAMPLE_NAMES[i3 % EXAMPLE_NAMES.length]);
  }
  const students = names.map((fio, i3) => exampleStudent(c, f, i3, fio));
  return {
    app: "formulyar",
    version: 1,
    files: [
      {
        version: 1,
        app: "formulyar",
        role: "teacher",
        flow: { ...f, title: `\u041F\u043E\u0442\u043E\u043A \xB7 ${f.group}` },
        students,
        activeStudentId: students[0].id
      }
    ]
  };
}
function aiPromptFileName(scenario) {
  return scenario === "template" ? "formulyar-prompt-shablon.txt" : scenario === "student" ? "formulyar-prompt-student.txt" : "formulyar-prompt-gruppa.txt";
}
export {
  COMPETENCE_INDEX,
  DOC_EXT,
  DOC_KINDS,
  DOC_TITLES,
  KIND_LABEL,
  MONTHS_GEN,
  MONTHS_NOM,
  OK_ALL,
  PK_PM01,
  PRACTICE_KINDS,
  STUDENT_DOC_FILES,
  STYLE,
  TABYEL_MARK_LABELS,
  TAYBEL_DAY_COUNT,
  TAYBEL_FILE,
  TAYBEL_FIRST_DAY_COL,
  TAYBEL_MARKS,
  TAYBEL_TOTAL_COL,
  addDays,
  aiContextFromFlow,
  aiPromptFileName,
  allCompetenceSets,
  allPrograms,
  allocateDays,
  applyImportedTabyel,
  applyTemplateToStudent,
  assignmentKindPhrase,
  attendanceInfo,
  buildAiPrompt,
  buildDocumentByKind,
  buildFlowPackage,
  buildSingleDocFile,
  buildSinglePackage,
  buildSummaryDocument,
  buildTabyelFile,
  buildTabyelModel,
  buildTabyelWorkbook,
  buildXlsx,
  builtinCompetenceSets,
  builtinPrograms,
  cleanFio,
  cloneDiary,
  cloneOrganization,
  cloneSchedule,
  colName,
  compareIso,
  competenceKey,
  countWorkdays,
  createFlow,
  createProject,
  createStudent,
  customPrograms,
  deadlineInfo,
  declineFioGenitive,
  defaultAiContext,
  defaultSchedule,
  defaultTabyelMark,
  defaultTemplate,
  diaryFromSchedule,
  diaryKindPhrase,
  distributeSchedule,
  emptyCharacteristic,
  emptyDiaryItem,
  emptyOrganization,
  emptyScheduleItem,
  exampleGroupBackup,
  exampleStudentProject,
  exampleTemplateFile,
  findPracticeForModule,
  findProgramModule,
  findProgramModuleAnyYear,
  findSimilarFios,
  findSpecialtyProgram,
  fioFileStem,
  fmtDot,
  fmtLong,
  fmtRange,
  genderOf,
  generateDocx,
  generateStudentDocs,
  generateSummaryDocx,
  getCompetenceSet,
  getHeaderLines,
  getProgramModules,
  getProgramYears,
  gradeFromAverage,
  gradeHint,
  groupByOrg,
  isHoliday,
  isWeekend,
  isWorkday,
  isWorkedMark,
  isoDate,
  isoFromYmd,
  kindAccusative,
  kindForTitle,
  kindGenitive,
  levenshtein,
  listWorkdays,
  looksLikeFio,
  mergeProgramCatalogs,
  monthLabel,
  monthTitle,
  monthsBetween,
  normFio,
  normalizeCompetenceSets,
  normalizeGradeLabel,
  normalizePmCode,
  normalizePrograms,
  normalizeProject,
  normalizeTabyelMarks,
  parseCsvLoose,
  parseCsvText,
  parseFioList,
  parseIso,
  parseRoster,
  parseTabyelRows,
  periodDot,
  periodLong,
  programEditorSeed,
  programJsonExample,
  projectJson,
  readXlsxRows,
  readXlsxSheets,
  resetHeaderLines,
  rowsToRosterText,
  safeFolderName,
  sanitizeSheetName,
  setCustomCompetenceSets,
  setCustomPrograms,
  setHeaderLines,
  shortFio,
  splitFio,
  studentAverage,
  studentStatus,
  tabyelKind,
  tabyelMarkFor,
  tabyelRowTotal,
  tabyelStudentRow,
  toIso,
  todayIso,
  uid,
  validateFlow,
  validateStudent,
  weekdayLong,
  weekdayShort,
  workdaysInMonth,
  yearOf,
  zipFiles2 as zipFiles
};
/*! Bundled license information:

docx/dist/index.mjs:
  (**
  * @license MIT
  * Adapted from stream-browserify 3.0.0's base Stream and pipe implementation (MIT).
  * Copyright Joyent, Inc. and other Node contributors.
  * Copyright (c) James Halliday
  *
  * Permission is hereby granted, free of charge, to any person obtaining a
  * copy of this software and associated documentation files (the
  * "Software"), to deal in the Software without restriction, including
  * without limitation the rights to use, copy, modify, merge, publish,
  * distribute, sublicense, and/or sell copies of the Software, and to permit
  * persons to whom the Software is furnished to do so, subject to the
  * following conditions:
  *
  * The above copyright notice and this permission notice shall be included
  * in all copies or substantial portions of the Software.
  *
  * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
  * OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
  * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN
  * NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
  * DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
  * OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE
  * USE OR OTHER DEALINGS IN THE SOFTWARE.
  *)
*/
