// Assignment 3: JavaScript Data Toolkit
//
// Write and export your seven functions in this file. You may use these names:
//
//   validateRecord(record)            returns useful error information for one record
//   normalizeRecord(record)           returns a cleaned copy; never changes the original record
//   filterRecords(records, condition) returns the records that match a condition you pass in
//   searchRecords(records, query)     matches 2+ properties, ignoring capitalization
//   sortRecords(records, property)    returns a new sorted array; never changes the original array
//   summarizeRecords(records)         returns a summary, such as a count, total, or average
//   buildReport(records, query)       combines at least two of the functions above
//
// Above each function, write a short comment: what it takes, what it returns,
// and whether it changes its input. Decide your tie rule for equal values
// and the shape of your validation errors before you write the code.


//validateRecords takes the information about the books and checks if its an object, whether it has a title or author that is a string, or pages that is a number.
// it then checks all of these, returns with the errors if there is any. 

function validateRecord(record) {
    const errors = [];
        if (!record || typeof record !=="object") {
            return { isValid: false, errors: ["Not an object"] };
        }
        if (typeof record.title !== "string") {
            errors.push("Error with Title"); 
        }
        if (typeof record.author !== "string") {
            errors.push("Error with Author");
        } 
        if (typeof record.pages !== "number") {
            errors.push("Error with Pages");
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    }