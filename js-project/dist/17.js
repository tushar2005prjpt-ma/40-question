"use strict";
var principal_ = 1000;
var demicals = 2;
var Rate_ = 0.05;
var Time_ = 3;
var amount = principal_ * Math.pow((1 + Rate_), Time_);
var compoundInterest = amount - principal_;
console.log("Compound Interest: ", compoundInterest.toFixed(demicals));
