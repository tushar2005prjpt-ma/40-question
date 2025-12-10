"use strict";
let pri = 100000;
let rate_ = 12 / (12 * 100);
let n = 24;
console.log("EMI is =", pri * rate_ * Math.pow(1 + rate_, n) / (Math.pow(1 + rate_, n) - 1));
