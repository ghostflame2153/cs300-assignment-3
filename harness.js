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

const data4 = fs.readFileSync("./data/empty.json", "utf-8");
const empty = JSON.parse(data4);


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


//Tests validateRecord on the first book.
//Notably uses validateTest.errors.join because it checks the entire first book to validate so it could error at minutes or something. 
runCase("Test 1: Checks that validateRecord works",() =>{
  const validateTest = validateRecord(books[0]);
  assert.equal(validateTest.isValid, true, `Validation Error: Fail( ${validateTest.errors.join(", ")})`)
//  console.log("Test 1: Success")
});

//Tests normalize Records on the third book in the boundary.json to remove the spaces.
runCase("Test 2: normalizeRecords check",() =>{
  const normalizeTest = normalizeRecord(boundary[2]);
  assert.equal(normalizeTest.title,"ROBOT GARDEN", `Normalization Error: Fail`);
//  console.log("Test 2: Success")
});


//Test filterRecords for books with 240 minutes, and double checks that the titles match what should be
runCase("Test 3: filterRecords check", () =>{
  const filterTest = filterRecords(books, (book) => book.minutes === 240);
  assert.equal(filterTest.length, 2, "Error, two books should show.");
  
  assert.deepEqual( filterTest.map((book) => book.title), ["Robot Garden", "Quiet Satellites"], 
  "Book titles error on filter");
//console.log("Test 3 Success")
});

runCase("Test 4: searchRecords", () => {
  const searchTest = searchRecords(books, "Fictional practice book for the science fiction collection.");
  assert.equal(searchTest.length > 0, true, "Search Error: No matching books found");
  assert.equal(searchTest[1].title, "Quiet Satellites", "Error, incorrect title for the test description.");
//  console.log("Test 4: success")
  });

  runCase("Test 5: sortRecords", () => {
    const sortTest = sortRecords(books, "title",)
    assert.equal(sortTest[0].title, "Cloud Atlas Practice", "Error, first value title is incorrect.")
  //  console.log("Test 5: Success")
  })

  runCase("Test 6: summarizeRecords", () => {
    const summaryTest = summarizeRecords(books);
    
    assert.equal(summaryTest.count, 8, "Incorrect number of books");
   // console.log("Test 6: Success")

  })

  runCase("Test 7: buildReport", () => {
    const buildTest = buildReport(books);
      assert.equal(buildTest.count, 8 ,"Incorrect number of books");
//console.log("Test 7: Success")
  })

  runCase("Test 8: edge1", () => {
    const emptyTest =  validateRecord(empty);
    assert.equal(emptyTest.isValid, true, `Validation Error: Fail( ${emptyTest.errors.join(", ")})`);
  })

  runCase("Test 9: missing", () => {
    const missingTest = validateRecord(boundary[0]);
     assert.equal(missingTest.isValid, true, `Validation Error: Fail( ${missingTest.errors.join(", ")})`)
  })

  runCase("Test 10: bad id", () => {
    const badid = validateRecord(boundary[1]);
    assert.equal(missingTest.isValid, true, `Validation Error: Fail( ${missingTest.errors.join(", ")})`)
  })

  runCase("Test 10.5: badnum", () => {
    const badnum = filterRecords(boundary, (book) => book.minutes === thirty); 

    })

    runCase("Test 11: caps", () => {
    const caps = searchRecords(boundary, "robot");
    assert.equal(caps.length > 0, true, "Error: no books shown");
    assert.equal(caps[0].title,"  ROBOT GARDEN  ", "Error: doesnt say Robot Garden or formatting issue");
    });

    runCase("Test 12: sort", () => {
      const sortBound = sortRecords(books, "description");
      assert.equal(sortBound.length, books.length, "Error: sorted array length changed");
      assert.equal(sortBound[0].id < sortBound[1].id, true, "Error: did not break ties by id ascending");
    })
// const report = buildReport(books);
//console.dir(report, { depth: null });
runCase ("nonmutible", () => {
  const originArray = structuredClone(books);
  const origin = structuredClone(books);

  const normalized = normalizeRecord(books);
  const sort = sortRecords(books, "title");

    assert.deepEqual(books, origin, "Error: Mutated");
  assert.deepEqual(books, originArray, "Error: Mutated");
})
