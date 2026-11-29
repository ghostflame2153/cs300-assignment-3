// Assignment 3: verification harness. Run it with: node harness.js
//
// 1. Import your functions from "./toolkit.js" and load your scenario's dataset from data/.
// 2. Write at least 12 named cases: normal inputs plus the five edge cases
//    (empty array, missing property, invalid number or wrong type,
//    different capitalization, equal values when sorting) and a nonmutation check.
// 3. Each case prints its name, the expected result, the actual result,
//    and the word PASS or FAIL, for example:
//    PASS  search ignores capitalization  expected: 1  actual: 1
// 4. Work out each expected result from the data before you run the case.
import fs from "node:fs";
import assert from "node:assert/strict";
import {
  validateRecord,
  normalizeRecord,
  filterRecords,
  searchRecords,
  sortRecords,
  summarizeRecords,
  buildReport
} from "./toolkit.js";

const data = fs.readFileSync("./data/books.json", "utf-8");
const books = JSON.parse(data);

const data2 = fs.readFileSync("./data/boundary-records.json", "utf-8");
const boundary = JSON.parse(data2);

const data3 = fs.readFileSync("./data/incomplete.json", "utf-8");
const incomplete = JSON.parse(data3);



function runCase(name, fn) {
  try {
    fn();
    console.log(`PASS - ${name}: Success`);
  } catch (err) {
    console.error(`FAIL - ${name}: ${err.message}`);
    process.exitCode = 1;
  }
}
console.log("Starter ready. Implement the operations and your checks before claiming any pass.");

runCase("Test 1: Checks that validateRecord works",() =>{
  const validateTest = validateRecord(books[0]);
  assert.equal(validateTest.isValid, true, `Validation Error: Fail( ${validateTest.errors.join(", ")})`);
  console.log("Test 1: Success")
});



